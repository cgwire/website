// Dynamic routes whose page comes from a content collection, by route base
// name. A page may be missing in some locales (e.g. a new FAQ entry written in
// English only).
const CONTENT_ROUTES = {
  'features-slug': { collection: 'jsonPages', pageType: 'features' },
  'slug-alternative': { collection: 'jsonPages', pageType: 'alternatives' },
  'for-slug': { collection: 'jsonPages', pageType: 'audiences' },
  'studios-slug': { collection: 'jsonPages', pageType: 'studios' },
  'faq-slug': { collection: 'faq' }
}

// FAQ entries have no `lang` field: `faq/fr/migration` -> `fr`
const localeOf = (page) => page.lang ?? page.stem?.split('/')[1]

/**
 * Returns the locale codes the current page exists in, as a computed array,
 * or `null` when every locale is available (static pages, or while loading).
 *
 * The language switcher uses it to leave out the locales a content page has
 * no translation for. It runs its own query rather than reading what the page
 * sets with useSetI18nParams: during SSR the header is rendered before the
 * page's async setup has run.
 */
export function useAvailableLocales() {
  const route = useRoute()
  const getRouteBaseName = useRouteBaseName()
  const { locale } = useI18n()

  const target = computed(() => {
    const config = CONTENT_ROUTES[getRouteBaseName(route)]
    const slug = route.params.slug
    return config && slug ? { ...config, slug: String(slug) } : null
  })

  const { data } = useAsyncData(
    () => {
      const t = target.value
      return t
        ? `available-locales-${t.collection}-${t.pageType ?? 'any'}-${locale.value}-${t.slug}`
        : 'available-locales-none'
    },
    async () => {
      const t = target.value
      if (!t) return null

      let current = queryCollection(t.collection).where('slug', '=', t.slug)
      current =
        t.collection === 'faq'
          ? current.where('stem', 'LIKE', `faq/${locale.value}/%`)
          : current
              .where('lang', '=', locale.value)
              .where('pageType', '=', t.pageType)
      const page = await current.select('stem').first()
      const filename = getPageFilename(page)
      if (!filename) return null

      let translations = queryCollection(t.collection).where(
        'stem',
        'LIKE',
        `%/${filename}`
      )
      translations = t.pageType
        ? translations.where('pageType', '=', t.pageType).select('lang', 'slug')
        : translations.select('stem', 'slug')
      // A translation without a slug has no URL in its locale.
      const pages = await translations.all()
      return pages.filter((p) => p.slug).map(localeOf)
    },
    { default: () => null }
  )

  return computed(() => data.value)
}
