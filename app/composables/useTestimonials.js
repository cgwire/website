function queryTestimonials(lang) {
  return queryCollection('jsonPages')
    .where('lang', '=', lang)
    .where('pageType', '=', 'testimonials')
    .all()
}

/**
 * Fetches all testimonials for a locale.
 *
 * Usage:
 *   const { data: testimonials } = await useTestimonials(locale)
 */
export function useTestimonials(locale) {
  return useAsyncData(
    () => `testimonials-${toValue(locale)}`,
    () => queryTestimonials(toValue(locale)),
    { watch: [() => toValue(locale)] }
  )
}

/**
 * Fetches a single testimonial by slug (the last segment of its stem).
 * Resolves to null when the slug is empty or nothing matches.
 *
 * Usage:
 *   const { data: testimonial } = await useTestimonial(quoteSlug, locale)
 */
export function useTestimonial(slug, locale) {
  return useAsyncData(
    () => `testimonial-${toValue(locale)}-${toValue(slug) ?? 'none'}`,
    async () => {
      const slugValue = toValue(slug)
      if (!slugValue) return null

      const testimonials = await queryTestimonials(toValue(locale))
      return testimonials.find(t => t.stem.split('/')[2] === slugValue) ?? null
    },
    { watch: [() => toValue(locale), () => toValue(slug)] }
  )
}