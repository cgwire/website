<script setup>
import { ChevronRight } from 'lucide-vue-next'

defineProps({
  faq: Object
})
</script>

<template>
  <div class="faq-item">
    <NuxtLink
      class="question"
      :to="
        $localePath({
          name: 'faq-slug',
          params: { slug: faq.slug }
        })
      "
    >
      {{ faq.title }}
      <chevron-right class="chevron" />
    </NuxtLink>
  </div>
</template>

<style scoped>
/* The box itself is styled by pages/faq.css. */
.question {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.chevron {
  flex-shrink: 0;
  width: 1.2em;
  height: 1.2em;
}
</style>
