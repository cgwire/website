/**
 * Fetches a single page from the `jsonPages` collection.
 *
 * `locale` and `slug` can be refs, getters or plain values. The data is
 * refetched whenever either of them changes.
 *
 * Usage:
 *   const { data: page } = await usePage(locale, slug, { pageType: 'features' })
 */
export function usePage(locale, slug, { pageType } = {}) {
  return useAsyncData(
    () => `page-${pageType ?? 'any'}-${toValue(locale)}-${toValue(slug)}`,
    () => {
      let query = queryCollection('jsonPages')
        .where('lang', '=', toValue(locale))
        .where('slug', '=', toValue(slug))

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }

      return query.first()
    },
    { watch: [() => toValue(locale), () => toValue(slug)] }
  )
}

/**
 * Fetches every page of a given type from the `jsonPages` collection.
 *
 * `locale` can be a ref, a getter or a plain value. The data is refetched
 * whenever it changes.
 *
 * `select` optionally restricts the returned fields, to keep the payload small
 * when the pages are only used to build links (e.g. in the footer).
 *
 * Usage:
 *   const { data: studios } = await usePages(locale, { pageType: 'studios' })
 *   const { data: features } = await usePages(locale, {
 *     pageType: 'features',
 *     select: ['stem', 'slug', 'name']
 *   })
 */
export function usePages(locale, { pageType, select } = {}) {
  // The selected fields are part of the key, so a partial fetch never shares
  // its cache entry with a full fetch of the same pages.
  const fields = select?.length ? `-${select.join('-')}` : ''

  return useAsyncData(
    () => `pages-${pageType ?? 'any'}${fields}-${toValue(locale)}`,
    () => {
      let query = queryCollection('jsonPages').where(
        'lang',
        '=',
        toValue(locale)
      )

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }

      if (select?.length) {
        query = query.select(...select)
      }

      return query.all()
    },
    { watch: [() => toValue(locale)] }
  )
}

/**
 * Fetches the localized slug of every page of the given types, in one query,
 * indexed by page type then by filename:
 *   { features: { 'elite-hosting': 'hebergement-elite', ... }, audiences: {...} }
 *
 * Only `stem`, `slug` and `pageType` are selected, so the payload stays small
 * enough to be used in the header, on every page.
 *
 * `locale` can be a ref, a getter or a plain value. The data is refetched
 * whenever it changes.
 *
 * Usage:
 *   const { data: slugs } = await usePageSlugs(locale, ['features', 'audiences'])
 *   slugs.value.features?.['elite-hosting']
 */
export function usePageSlugs(locale, pageTypes) {
  return useAsyncData(
    () => `page-slugs-${pageTypes.join('-')}-${toValue(locale)}`,
    () =>
      queryCollection('jsonPages')
        .where('lang', '=', toValue(locale))
        .where('pageType', 'IN', pageTypes)
        .select('stem', 'slug', 'pageType')
        .all(),
    {
      watch: [() => toValue(locale)],
      default: () => ({}),
      transform: (pages) => {
        const slugs = {}
        for (const page of pages ?? []) {
          const filename = getPageFilename(page)
          if (!filename || !page.slug) continue
          slugs[page.pageType] ??= {}
          slugs[page.pageType][filename] = page.slug
        }
        return slugs
      }
    }
  )
}

/**
 * Returns the base filename of a page (e.g. `elite-hosting` for
 * `features/fr/elite-hosting.json`). This is the shared key that links the
 * translations of a page together.
 */
export function getPageFilename(page) {
  const source = page?.stem ?? page?.path
  return source?.split('/').filter(Boolean).pop() ?? null
}

/**
 * Fetches the translation of a page in another locale, found by its filename.
 * Only `slug` is selected, since this is used to build the localized URLs for
 * the language switcher.
 *
 * Usage:
 *   const { data } = await usePageTranslation(filename, 'fr', { pageType: 'features' })
 *   data.value?.slug
 */
export function usePageTranslation(filename, locale, { pageType } = {}) {
  return useAsyncData(
    () =>
      `page-translation-${pageType ?? 'any'}-${toValue(locale)}-${toValue(filename)}`,
    () => {
      const name = toValue(filename)
      if (!name) return null

      let query = queryCollection('jsonPages')
        .where('lang', '=', toValue(locale))
        .where('stem', 'LIKE', `%/${name}`)

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }

      return query.select('slug').first()
    },
    { watch: [() => toValue(locale), () => toValue(filename)] }
  )
}