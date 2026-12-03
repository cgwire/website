<template>
  <section class="section content narrower">
    <h2 class="subtitle">
      {{ page.meta.tagline }}
    </h2>

    <h3 class="strong">{{ page.meta.emails }}</h3>
    <p>
      {{ page.meta.sales }}:
      <a href="mailto:sales@cg-wire.com">sales@cg-wire.com</a>
    </p>
    <p>
      {{ page.meta.support }}:
      <a href="mailto:support@cg-wire.com">support@cg-wire.com</a>
    </p>

    <h3 class="strong">{{ page.meta.address }}</h3>
    <p>
      CGWire<br />
      84 avenue de la République<br />
      75011 Paris<br />
      France
    </p>

    <h3 class="strong">{{ page.meta.companyIdentifier }}</h3>
    <p>N° RCS: Paris 831 995 303</p>
  </section>

  <Trial class="mt4" :cta="false" />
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
  title: 'CGWire | ' + page.value.title,
  description: t('seo.contact'),
  imagePath: 'logo.png'
})
</script>
