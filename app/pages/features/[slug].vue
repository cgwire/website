<template>
  <div v-if="page" :class="`kitsu-page ${pageKey}`">
    <SolutionHeaderBlock
      :page-key="pageKey"
      :header="page.meta.header"
      :quote="headerQuote"
    />

    <FeatureBlock
      v-for="(feature, index) in page.meta.features"
      :key="index"
      :feature="feature"
      :last="index === page.meta.features.length - 1"
    />

    <CustomerStoryBlock
      v-if="customerStory"
      :studio-name="customerStory.studioName"
      :story-key="customerStory.storyKey"
      :interviewee="customerStory.interviewee"
      :image-path="customerStory.imagePath"
      :story-url="customerStory.storyUrl"
      :quote="customerStory.quote"
    />

    <Trial :contact="hasContactCta" />
  </div>
</template>

<script setup>
const PAGE_TYPE = 'features'

const { locale, locales, t } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

// The slug in the URL is the localized one, so it can be used directly.
const slug = computed(() => route.params.slug)

const { data: page } = await usePage(locale, slug, { pageType: PAGE_TYPE })

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Feature not found' })
}

// Localized slugs for the language switcher. Translations of a page share the
// same filename, so other locales are looked up by it.
const pageLocale = locale.value
const filename = computed(() => getPageFilename(page.value))
const localeCodes = locales.value.map((l) => (typeof l === 'string' ? l : l.code))
const otherLocales = localeCodes.filter((loc) => loc !== pageLocale)

const translations = await Promise.all(
  otherLocales.map((loc) =>
    usePageTranslation(filename, loc, { pageType: PAGE_TYPE })
  )
)

const i18nParams = {
  [pageLocale]: { slug: slug.value },
  ...Object.fromEntries(
    otherLocales.map((loc, i) => [
      loc,
      { slug: translations[i].data.value?.slug }
    ])
  )
}

setI18nParams(i18nParams)

const pageKey = page.value.path.split('/')[3]
const customerStory = page.value.meta.customerStory

// Optional testimonial featured in the header, referenced by slug (header.quote).
const quoteSlug = computed(() => page.value?.meta?.header?.quote || null)

const { data: pages } = await usePages(locale, { pageType: 'testimonials' })

const headerQuote = computed(() => {
  for (const page of pages.value ?? []) {
      const id = page.id.split('/')[3].replace(/\.json$/i, "")
      if (id == quoteSlug) return page
    }
  return null
})

// Pages selling the managed service and the human relationship close on a
// contact CTA rather than the signup form.
const CONTACT_CTA_PAGES = [
  'elite-hosting',
  'tailor-made-architecture',
  'top-notch-support'
]
const hasContactCta = CONTACT_CTA_PAGES.includes(pageKey)

useSEO({
  title: 'CGWire | Kitsu / ' + page.value.meta.header.tagline,
  description: t(`seo.features.${pageKey}`),
  imagePath: page.value.meta.image
})
</script>