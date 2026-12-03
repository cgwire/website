<template>
  <ul class="customers">
    <CustomerLogoBlock
      v-for="studio in orderedStudios"
      :key="studio.meta.elementKey"
      :link="studio.meta.link"
      :element-key="studio.meta.elementKey"
      :name="studio.meta.name"
    />
  </ul>
</template>

<script setup>
const TYPE = 'vfx'

const { locale } = useI18n()

// Same cached query as StudiosList, so no extra fetch.
const { data: allStudios } = await usePages(locale, { pageType: 'studios' })

// Reuse the curated ranking from the VFX audience page: listed studios
// first, in that order, the rest in their natural order.
const { data: audience } = await usePage(locale, TYPE, {
  pageType: 'audiences'
})

const orderedStudios = computed(() => {
  const studios = (allStudios.value ?? []).filter(studio =>
    studio.meta?.type?.includes(TYPE)
  )
  const order = audience.value?.meta?.studios ?? []
  const rank = studio => {
    const index = order.indexOf(studio.meta.elementKey)
    return index === -1 ? order.length : index
  }
  return studios.sort((a, b) => rank(a) - rank(b))
})
</script>