<template>
  <div class="kitsu-page tutorials">
    <div class="tutorials-header has-text-centered">
      <p class="section-subtitle">{{ page.meta.subtitle }}</p>
      <h1 class="section-title">{{ page.meta.tagline }}</h1>
      <p class="tutorials-lead">{{ page.meta.explanationOne }}</p>
    </div>

    <div class="tutorials-grid">
      <a
        class="tutorial-card"
        data-aos="fade-up"
        v-for="playlist in page.meta.playlists"
        :key="playlist.playlistId"
        :href="`https://www.youtube.com/watch?v=${playlist.videoId}&list=${playlist.playlistId}`"
      >
        <span class="tutorial-thumb">
          <img
            :src="`https://i.ytimg.com/vi/${playlist.videoId}/hqdefault.jpg`"
            :alt="playlist.title"
            loading="lazy"
          />
        </span>
        <h2>{{ playlist.title }}</h2>
        <p>{{ playlist.explanation }}</p>
        <span class="tutorial-cta">{{ page.meta.cta }} &#8594;</span>
      </a>
    </div>

    <Trial class="mt4" :cta="false" />
  </div>
</template>

<script setup>
const LOCALES = ['en', 'fr', 'ja']
const PAGE_TYPE = 'pages'

const { locale } = useI18n()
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
  LOCALES.map((loc) =>
    usePageTranslation(filename, loc, { pageType: PAGE_TYPE })
  )
)

setI18nParams(
  Object.fromEntries(
    LOCALES.map((loc, i) => [
      loc,
      {
        slug:
          loc === locale.value ? slug.value : translations[i].data.value?.slug
      }
    ])
  )
)

useSEO({
  title: 'CGWire | ' + page.value.meta.tagline,
  description: page.value.meta.explanationOne,
  imagePath: 'logo.png'
})
</script>

<style lang="stylus" scoped>
.tutorials-header
    max-width 760px
    margin 4rem auto 3rem
    padding 0 1.5rem

.tutorials-lead
    margin-top 1.5rem
    font-size 1.15rem
    line-height 1.7

.tutorials-grid
    display grid
    grid-template-columns repeat(auto-fit, minmax(280px, 1fr))
    gap 2.5rem
    max-width 1200px
    margin 0 auto
    padding 0 1.5rem

.tutorial-card
    display flex
    flex-direction column
    color inherit

    h2
        margin 1.25rem 0 .5rem
        font-size 1.4rem
        font-weight bold

    p
        flex 1
        line-height 1.6
        opacity .8

.tutorial-thumb
    display block
    overflow hidden
    aspect-ratio 16 / 9
    border-radius 16px

    img
        width 100%
        height 100%
        object-fit cover
        transition transform .3s

.tutorial-card:hover
    .tutorial-thumb img
        transform scale(1.04)

.tutorial-cta
    margin-top 1rem
    font-weight bold
    color #00B242
</style>
