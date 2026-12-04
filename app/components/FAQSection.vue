<template>
  <section class="section content use-case">
    <h2>
      <span class="section-subtitle">
        {{ $t('faq-section.subtitle') }}
      </span>
      <span class="section-title">
        {{ $t('faq-section.title') }}
      </span>
    </h2>

    <!-- Same wrapper as the pricing page FAQ, so both share one style. -->
    <div class="faq">
      <FAQItem v-for="faq in shownFaqs" :key="faq.stem" :faq="faq" />
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  // Filenames of the questions to show, in order (e.g. `migration` for
  // `faq/fr/migration.md`): the same in every locale, unlike the slugs.
  // All of them when omitted.
  slugs: Array
})

const { locale } = useI18n()

// Same query as the footer: FAQItem only needs the slug and the title.
const { data: faqs } = await useFaqLinks(locale)

const shownFaqs = computed(() =>
  props.slugs
    ? props.slugs
        .map(key => faqs.value?.find(faq => getPageFilename(faq) === key))
        .filter(Boolean)
    : faqs.value
)
</script>

<style scoped>
h2 {
  text-align: center;
  margin-top: 4rem;
  margin-bottom: 2rem;
}
</style>
