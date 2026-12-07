// Every value returned by these composables is serialized into the payload of
// each prerendered page, so a query only fetches what the page renders.
//
// The columns a page can use. The others Nuxt Content adds to a record (`id`,
// `path`, `body`, `extension`, `navigation`, `localizedSlug`, `__hash__`) are
// never read, and on a list of 175 studios they weigh more than the data.
const PAGE_FIELDS = [
  'stem',
  'slug',
  'name',
  'tool',
  'title',
  'description',
  'seo',
  'meta',
  'pageType',
  'lang'
]

// Builds a cache key from its parts. The selected fields and the `key` of a
// transform are part of it, so a partial or transformed fetch never shares its
// cache entry with a full fetch of the same pages.
const cacheKey = (...parts) =>
  parts
    .flat()
    .filter(part => part != null && part !== '')
    .join('-')

const asyncDataOptions = ({ transform, key }, options) => {
  if (transform && !key) {
    throw new Error('[usePage] a `transform` needs a `key`')
  }
  return transform ? { ...options, transform } : options
}

/**
 * Fetches a single page from the `jsonPages` collection by its localized slug.
 *
 * `locale` and `slug` can be refs, getters or plain values. The data is
 * refetched whenever either of them changes.
 *
 * `select` restricts the returned fields. `transform` keeps only what the
 * caller needs from the page (it is what ends up in the payload); it needs a
 * `key` naming it.
 *
 * Usage:
 *   const { data: page } = await usePage(locale, slug, { pageType: 'features' })
 */
export function usePage(
  locale,
  slug,
  { pageType, select = PAGE_FIELDS, transform, key } = {}
) {
  return useAsyncData(
    () =>
      cacheKey(
        'page',
        pageType ?? 'any',
        toValue(locale),
        toValue(slug),
        select === PAGE_FIELDS ? null : select,
        key
      ),
    () => {
      let query = queryCollection('jsonPages')
        .where('lang', '=', toValue(locale))
        .where('slug', '=', toValue(slug))

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }

      return query.select(...select).first()
    },
    asyncDataOptions(
      { transform, key },
      { watch: [() => toValue(locale), () => toValue(slug)] }
    )
  )
}

/**
 * Fetches a single page from the `jsonPages` collection by its filename, the
 * key shared by every translation (e.g. `wizz-1` in `testimonials`). Use it
 * when a component references one entry, rather than loading the whole type
 * to find it. Returns `null` when `filename` is empty.
 *
 * Usage:
 *   const { data: quote } = await usePageByFilename(locale, 'wizz-1', {
 *     pageType: 'testimonials'
 *   })
 */
export function usePageByFilename(
  locale,
  filename,
  { pageType, select = PAGE_FIELDS, transform, key } = {}
) {
  return useAsyncData(
    () =>
      cacheKey(
        'page-file',
        pageType,
        toValue(locale),
        toValue(filename) || 'none',
        select === PAGE_FIELDS ? null : select,
        key
      ),
    () => {
      const name = toValue(filename)
      if (!name) return Promise.resolve(null)

      return queryCollection('jsonPages')
        .where('stem', '=', `${toValue(locale)}/${pageType}/${name}`)
        .select(...select)
        .first()
    },
    asyncDataOptions(
      { transform, key },
      { watch: [() => toValue(locale), () => toValue(filename)] }
    )
  )
}

/**
 * Fetches every page of a given type from the `jsonPages` collection.
 *
 * `locale` can be a ref, a getter or a plain value. The data is refetched
 * whenever it changes.
 *
 * `select` restricts the returned fields, `filenames` the returned pages (in
 * the collection order, not the order of the list). `transform` keeps only
 * what the caller needs; it needs a `key` naming it.
 *
 * Usage:
 *   const { data: studios } = await usePages(locale, {
 *     pageType: 'studios',
 *     select: ['stem', 'name', 'meta']
 *   })
 */
export function usePages(
  locale,
  { pageType, select = PAGE_FIELDS, filenames, transform, key } = {}
) {
  return useAsyncData(
    () =>
      cacheKey(
        'pages',
        pageType ?? 'any',
        select === PAGE_FIELDS ? null : select,
        filenames,
        key,
        toValue(locale)
      ),
    () => {
      let query = queryCollection('jsonPages').where(
        'lang',
        '=',
        toValue(locale)
      )

      if (pageType) {
        query = query.where('pageType', '=', pageType)
      }

      if (filenames?.length) {
        query = query.where(
          'stem',
          'IN',
          filenames.map(name => `${toValue(locale)}/${pageType}/${name}`)
        )
      }

      return query.select(...select).all()
    },
    asyncDataOptions({ transform, key }, { watch: [() => toValue(locale)] })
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
      transform: pages => {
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
 * Sets the localized slugs of a content page for the language switcher and
 * the hreflang links, from one query over its translations (they share its
 * filename). A locale without a translation gets an empty slug: i18n then
 * leaves its hreflang link out instead of pointing it at a 404.
 *
 * Usage:
 *   await useTranslatedSlugs(page, { pageType: 'features' })
 *   await useTranslatedSlugs(page, { collection: 'faq' })
 */
export async function useTranslatedSlugs(
  page,
  { collection = 'jsonPages', pageType } = {}
) {
  // Both before the await: they need the component instance.
  const { localeCodes } = useI18n()
  const setI18nParams = useSetI18nParams()
  const filename = getPageFilename(toValue(page))
  const isFaq = collection === 'faq'

  const { data: translations } = await useAsyncData(
    `translated-slugs-${collection}-${pageType ?? 'any'}-${filename}`,
    () => {
      let query = queryCollection(collection).where(
        'stem',
        'LIKE',
        `%/${filename}`
      )
      if (pageType) query = query.where('pageType', '=', pageType)
      return query.select(isFaq ? 'stem' : 'lang', 'slug').all()
    }
  )

  // FAQ entries have no `lang` field: `faq/fr/migration` -> `fr`
  const slugs = Object.fromEntries(
    (translations.value ?? []).map(t => [
      isFaq ? t.stem.split('/')[1] : t.lang,
      t.slug
    ])
  )
  setI18nParams(
    Object.fromEntries(
      localeCodes.value.map(loc => [loc, { slug: slugs[loc] ?? '' }])
    )
  )
}
