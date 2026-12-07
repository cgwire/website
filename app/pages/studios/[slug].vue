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

const { t, locale } = useI18n()
const route = useRoute()

const slug = computed(() => route.params.slug)

const { data: studio } = await usePage(locale, slug, { pageType: PAGE_TYPE })

if (!studio.value) {
  throw createError({ statusCode: 404, statusMessage: 'Studio not found' })
}

await useTranslatedSlugs(studio, { pageType: PAGE_TYPE })

useSEO({
  title: `${studio.value.meta.name} | CGWire Studios`,
  description: t('studio.metaDescription', { name: studio.value.meta.name })
})
</script>
