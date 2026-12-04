/**
 * Fetches the FAQ entries of a locale as links: `stem`, `slug` and `title`
 * only. The footer renders this list on every page, so it must never carry the
 * markdown bodies. One cache entry, shared by the footer, FAQSection and the
 * FAQ pages.
 *
 * `locale` can be a ref, a getter or a plain value.
 *
 * Usage:
 *   const { data: faqs } = await useFaqLinks(locale)
 */
export function useFaqLinks(locale) {
  return useAsyncData(
    () => `faq-links-${toValue(locale)}`,
    () =>
      queryCollection('faq')
        .where('stem', 'LIKE', `faq/${toValue(locale)}/%`)
        .select('stem', 'slug', 'title')
        .all(),
    { watch: [() => toValue(locale)] }
  )
}
