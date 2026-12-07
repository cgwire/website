<template>
  <ul class="customers">
    <CustomerLogoBlock
      v-for="studio in studios"
      :key="studio.meta.elementKey"
      :link="studio.meta.link"
      :element-key="studio.meta.elementKey"
      :name="studio.name"
    />
  </ul>
</template>

<script setup>
const props = defineProps({
  type: { type: String, required: true }
})

const { locale } = useI18n()

// Every studio for the locale, in one cached query shared by all lists:
// switching `type` only re-filters, it never refetches.
const { data: allStudios } = await usePages(locale, {
  pageType: 'studios',
  select: ['name', 'meta']
})

const studios = computed(() =>
  (allStudios.value ?? []).filter(studio =>
    studio.meta?.type?.includes(props.type)
  )
)
</script>
