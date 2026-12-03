<template>
  <div class="kitsu-page customer-stories">
    <div class="section-title has-text-centered mt4 mb4">
      {{ page.meta.header.title }}
    </div>

    <VideoCustomerStories />

    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      Advertisement
    </div>
    <CustomerStoryBlock
      studio-name="Ryff"
      story-key="ryff"
      interviewee="Pete Draper, VFX Supervisor"
      image-path="pete-draper.jpg"
      :quote="page.meta.quotes['ryff']"
      story-url="https://blog.cg-wire.com/how-vfx-supervisor-manages-hundreds-of-projects-with-kitsu/"
    />
    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      Feature Films (2D)
    </div>
    <CustomerStoryBlock
      studio-name="Remembers"
      story-key="remembers"
      interviewee="Audrey Tondre, Production Director"
      image-path="audrey-tondre.jpg"
      :quote="page.meta.quotes['remembers']"
      story-url="https://blog.cg-wire.com/remembers-kitsu-arco-production"
    />
    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      TV Series (2D)
    </div>
    <CustomerStoryBlock
      studio-name="Tant Mieux Prod"
      story-key="tant-mieux"
      interviewee="Tristan Mercier, Production Director"
      image-path="tant-mieux.png"
      :quote="page.meta.quotes['tant-mieux']"
      story-url="https://blog.cg-wire.com/customer-story-tant-mieux-prod/"
    />
    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      Feature Films, Shorts (2D)
    </div>
    <CustomerStoryBlock
      studio-name="Miyu studio"
      story-key="miyu"
      interviewee="Carole Faure, Production Manager"
      image-path="miyu.png"
      :quote="page.meta.quotes['miyu']"
      story-url="https://blog.cg-wire.com/customer-story-miyu-studio/"
    />
    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      TV Series (2D)
    </div>
    <CustomerStoryBlock
      studio-name="Fost studio"
      story-key="fost"
      interviewee="Céline Durieux, Head Of Studio"
      image-path="fost.png"
      :quote="page.meta.quotes['fost']"
      story-url="https://blog.cg-wire.com/customer-story-fost-studio/"
    />
    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      TV Series, Feature Films (2D, 3D)
    </div>
    <CustomerStoryBlock
      studio-name="Autour De Minuit"
      story-key="adm"
      interviewee="Fiona Cohen, Production Manager"
      image-path="adm.jpg"
      :quote="page.meta.quotes['adm']"
      story-url="https://blog.cg-wire.com/customer-story-autour-de-minuit/"
    />
    <div class="section-subtitle has-text-centered mt4" data-aos="fade-up">
      Feature Fims (VFX)
    </div>
    <CustomerStoryBlock
      studio-name="Makuta VFX (RRR Movie)"
      story-key="makuta"
      interviewee="Pete Draper, Head of VFX"
      image-path="makuta.png"
      :quote="page.meta.quotes['makuta']"
      story-url="https://blog.cg-wire.com/customer-story-makuta-vfx-studio/"
    />
    <Trial />
  </div>
</template>

<script setup>
const PAGE_TYPE = 'pages'

const { locale, t, localeCodes } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

const slug = computed(() =>
  decodeURIComponent(route.path.split('/').filter(Boolean).pop() ?? '')
)

const { data: page } = await usePage(locale, slug, {
  pageType: PAGE_TYPE
})

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

// Translations of a page share the same filename (e.g. `pages/fr/about.json`).
const filename = computed(() => getPageFilename(page.value))

const translations = await Promise.all(
  localeCodes.value.map((loc) =>
    usePageTranslation(filename, loc, { pageType: PAGE_TYPE })
  )
)

setI18nParams(
  Object.fromEntries(
    localeCodes.value.map((loc, i) => [
      loc,
      {
        slug:
          loc === locale.value ? slug.value : translations[i].data.value?.slug
      }
    ])
  )
)

useSEO({
  title: 'CGWire | Kitsu / ' + page.value.meta.header.title,
  description: t('seo.customerStories'),
  imagePath: 'photo-customer-story-fost.jpg'
})
</script>

<style lang="stylus" scoped>
// No section around these labels: this padding is their side gutter.
.section-subtitle
  padding 0 1em

.subtitle
  font-size 2em
  font-weight bold
  margin-bottom 0
  position relative
  top 40px
</style>
