<template>
  <customer-story-block
    v-if="customerStory"
    :story-url="customerStory.meta.link"
    :studio-name="customerStory.meta.studio"
    :quote="customerStory.meta.quote"
    :interviewee="`${customerStory.meta.interviewee}, ${customerStory.meta.role}`"
    :image="customerStory.meta.image"
  />
</template>

<script setup>
const props = defineProps({
  // Key of the story in the `customer_stories` object (e.g. `miyu`)
  slug: String
})

const { locale } = useI18n()

const { data: customerStory } = await usePageByFilename(
  locale,
  () => props.slug,
  { pageType: 'customer_stories', select: ['meta'] }
)
</script>

<style lang="stylus" scoped></style>
