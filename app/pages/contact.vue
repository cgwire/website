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
const { locale, t } = useI18n()

const { data: page } = await usePageByFilename(locale, 'contact', {
  pageType: 'pages'
})

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

useSEO({
  title: 'CGWire | ' + page.value.title,
  description: t('seo.contact'),
  imagePath: 'logo.png'
})
</script>
