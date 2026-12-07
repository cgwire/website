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

const { locale, t } = useI18n()
const route = useRoute()

// The slug in the URL is the localized one, so it can be used directly.
const slug = computed(() => route.params.slug)

const { data: page } = await usePage(locale, slug, { pageType: PAGE_TYPE })

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Feature not found' })
}

await useTranslatedSlugs(page, { pageType: PAGE_TYPE })

const pageKey = getPageFilename(page.value)
const customerStory = page.value.meta.customerStory

// Optional testimonial featured in the header, referenced by slug (header.quote).
const quoteSlug = computed(() => page.value?.meta?.header?.quote || null)

const { data: headerQuote } = await usePageByFilename(locale, quoteSlug, {
  pageType: 'testimonials',
  select: ['meta']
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
