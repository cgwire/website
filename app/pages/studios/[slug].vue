<template>
  <div v-if="studio" class="studio-page">
    <section class="section content narrower">
      <div class="section-subtitle has-text-centered mt2">
        {{
          Array.isArray(studio.meta.type)
            ? studio.meta.type.join(', ')
            : studio.meta.type
        }}
      </div>

      <h2 class="section-title has-text-centered">
        {{ studio.meta.name }}
      </h2>

      <div class="studio-links has-text-centered mt2">
        <a
          v-if="studio.meta.link"
          :href="studio.meta.link"
          target="_blank"
          rel="noopener noreferrer"
          class="button is-primary"
        >
          {{ t('studio.visitWebsite') }}
        </a>

        <NuxtLink
          v-if="studio.meta.case_study"
          :to="studio.meta.case_study"
          class="button is-secondary ml2"
        >
          {{ t('studio.viewCaseStudy') }}
        </NuxtLink>
      </div>
    </section>
  </div>

  <Trial />
</template>

<script setup>
const PAGE_TYPE = 'studios'

const { t, locale, locales } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

const slug = computed(() => route.params.slug)

const { data: studio } = await usePage(locale, slug, { pageType: PAGE_TYPE })

if (!studio.value) {
  throw createError({ statusCode: 404, statusMessage: 'Studio not found' })
}

// Language switcher: the translations of a studio share the same filename
// (e.g. `studios/fr/foo.json` <-> `studios/ja/foo.json`), so look up the slug
// of each locale through it.
const pageLocale = locale.value
const localeCodes = locales.value.map(l => (typeof l === 'string' ? l : l.code))
const filename = computed(() => getPageFilename(studio.value))

const translations = await Promise.all(
  localeCodes.map(loc =>
    usePageTranslation(filename, loc, { pageType: PAGE_TYPE })
  )
)

setI18nParams(
  Object.fromEntries(
    localeCodes.map((loc, i) => [
      loc,
      {
        slug:
          loc === pageLocale
            ? slug.value
            : (translations[i].data.value?.slug ?? '') // no translation: an empty slug drops its hreflang link
      }
    ])
  )
)

useSEO({
  title: `${studio.value.meta.name} | CGWire Studios`,
  description: t('studio.metaDescription', { name: studio.value.meta.name })
})
</script>
