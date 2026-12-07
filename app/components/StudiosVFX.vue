<template>
  <ul class="customers">
    <CustomerLogoBlock
      v-for="studio in orderedStudios"
      :key="studio.meta.elementKey"
      :link="studio.meta.link"
      :element-key="studio.meta.elementKey"
      :name="studio.name"
    />
  </ul>
</template>

<script setup>
const TYPE = 'vfx'

const { locale } = useI18n()

// Same cached query as StudiosList, so no extra fetch.
const { data: allStudios } = await usePages(locale, {
  pageType: 'studios',
  select: ['name', 'meta']
})

// Reuse the curated ranking from the VFX audience page: listed studios
// first, in that order, the rest in their natural order. Found by filename,
// since the slug of the page is localized.
const { data: ranking } = await usePageByFilename(locale, TYPE, {
  pageType: 'audiences',
  select: ['meta'],
  key: 'studios',
  transform: page => page?.meta?.studios ?? []
})

const orderedStudios = computed(() => {
  const studios = (allStudios.value ?? []).filter(studio =>
    studio.meta?.type?.includes(TYPE)
  )
  const order = ranking.value ?? []
  const rank = studio => {
    const index = order.indexOf(studio.meta.elementKey)
    return index === -1 ? order.length : index
  }
  return studios.sort((a, b) => rank(a) - rank(b))
})
</script>
