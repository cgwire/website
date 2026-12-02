<template>
  <customer-story-block
    :story-url="customerStory.meta.link"
    :studio-name="customerStory.meta.studio"
    :quote="customerStory.meta.quote"
    :interviewee="`${customerStory.meta.interviewee}, ${customerStory.meta.role}`"
    :image="customerStory.meta.image"
  />
</template>

<script setup>
const props = defineProps({
  slug: String
})

const { locale } = useI18n()

const { data: customerStory } = await usePage(locale, () => props.slug, {
    pageType: 'customer_stories'
  })
</script>

<style lang="stylus" scoped></style>
