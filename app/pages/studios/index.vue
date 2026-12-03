<template>
  <div class="studios">
    <section class="section">
      <h2>
        <span class="section-subtitle">
          {{ page.meta.subtitle }}
        </span>
        <span class="section-title">
          {{ page.title }}
        </span>
      </h2>
    </section>

    <section class="section mt0">
      <h2 class="section-subtitle has-text-centered user-title">
        {{ $t('header.title.tvshows') }}
      </h2>
      <StudiosList type="tvshows" />

      <h2 class="section-subtitle has-text-centered user-title">
        {{ $t('header.title.feature-films') }}
      </h2>
      <StudiosList type="feature-films" />

      <h2 class="section-subtitle has-text-centered user-title">
        {{ $t('header.title.shorts') }}
      </h2>
      <StudiosList type="shorts" />

      <h2 class="section-subtitle has-text-centered user-title">
        {{ $t('header.title.vfx') }}
      </h2>
      <StudiosVFX />

      <h2 class="section-subtitle has-text-centered user-title">
        {{ $t('header.title.video-games') }}
      </h2>
      <StudiosList type="video-games" />

      <h2 class="section-subtitle has-text-centered user-title">
        {{ $t('header.title.schools') }}
      </h2>
      <StudiosList type="schools" />
    </section>
  </div>

  <Trial />
</template>

<script setup>
const PAGE_TYPE = 'pages'

const { locale, t, localeCodes } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

// The localized slug is the last segment of the URL (e.g. `制作会社` in JA).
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
  title: 'CGWire | Kitsu / ' + page.value.title,
  description: t('seo.studios')
})
</script>

<style lang="stylus" scoped>
.customers
  margin auto

.body h2.section-subtitle.user-title
  margin-bottom 1em
  margin-top 3em

.body h2.section-subtitle.user-title:first-child
  margin-top 0
</style>
