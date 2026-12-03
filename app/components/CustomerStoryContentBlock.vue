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

const { data: pages } = await usePages(locale, {
    pageType: 'customer_stories'
  })

  
  const customerStory = computed(() => {
    for (const page of pages.value ?? []) {
      const id = page.id.split('/')[3].replace(/\.json$/i, "")
      if (id == props.slug) return page
    }
    return null
  })
</script>

<style lang="stylus" scoped></style>
