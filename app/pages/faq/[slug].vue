<template>
  <div v-if="page" class="compare-page">
    <section class="section content narrower">
      <div></div>

      <div class="section-subtitle has-text-centered mt2">
        {{ page.meta.subtitle }}
      </div>

      <h2 class="section-title has-text-centered">
        {{ page.title }}
      </h2>

      <ContentRenderer :value="page" class="section" />
    </section>
  </div>

  <Trial />
</template>

<script setup>
const { locale, locales } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

// The slug in the URL is the localized one, stored in the entry's frontmatter.
const slug = computed(() => route.params.slug)

// FAQ entry: looked up by localized slug within the current locale's folder
const { data: page } = await useAsyncData(
  () => `faq-${locale.value}-${slug.value}`,
  () =>
    queryCollection('faq')
      .where('stem', 'LIKE', `faq/${locale.value}/%`)
      .where('slug', '=', slug.value)
      .first()
)

console.log(page.value)

// if (!page.value) {
//   throw createError({ statusCode: 404, statusMessage: 'FAQ entry not found' })
// }

// // Language-independent key shared by every translation of this entry
// // (e.g. `custom-integration` for `faq/fr/custom-integration.md`).
// const filename = computed(() => page.value?.stem?.split('/').pop())

// // Localized slugs for the language switcher
// const localeCodes = locales.value.map(l => (typeof l === 'string' ? l : l.code))
// const pageLocale = locale.value
// const otherLocales = localeCodes.filter(loc => loc !== pageLocale)

// const useFaqTranslation = loc =>
//   useAsyncData(
//     () => `faq-translation-${loc}-${filename.value}`,
//     () =>
//       queryCollection('faq')
//         .where('stem', '=', `faq/${loc}/${filename.value}`)
//         .select('slug')
//         .first()
//   )

// const translations = await Promise.all(otherLocales.map(useFaqTranslation))

// const i18nParams = Object.fromEntries([
//   [pageLocale, { slug: slug.value }],
//   ...otherLocales.map((loc, i) => [
//     loc,
//     { slug: translations[i].data.value?.slug }
//   ])
// ])

// setI18nParams(i18nParams)

// // SEO
// useSEO({
//   title: `CGWire | ${page.value.title}`,
//   description: page.value.meta.subtitle
// })
</script>