<<<<<<< HEAD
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
  console.log(toValue(locale))
  console.log(toValue(slug))
  return useAsyncData(
    () => `page-${pageType ?? 'any'}-${toValue(locale)}-${toValue(slug)}`,
    () => {
      let query = queryCollection('jsonPages')
        .where('lang', '=', toValue(locale))
        .where('slug', '=', toValue(slug))

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }
=======
export function usePage(locale, slug) {
  function pageQuery() {
    return queryCollection('jsonPages')
      .where('lang', '=', locale.value)
      .where('slug', '=', slug.value)
      .first()
  }
>>>>>>> main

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
 * Usage:
 *   const { data: studios } = await usePages(locale, { pageType: 'studios' })
 */
export function usePages(locale, { pageType } = {}) {
  return useAsyncData(
    () => `pages-${pageType ?? 'any'}-${toValue(locale)}`,
    () => {
      let query = queryCollection('jsonPages').where(
        'lang',
        '=',
        toValue(locale)
      )

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }

      return query.all()
    },
    { watch: [() => toValue(locale)] }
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