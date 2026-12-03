<template>
  <div v-if="testimonial" class="lean-quote">
    <blockquote class="lean-quote-text block-colored">
      <p>
        {{ testimonial.meta.quote }}
      </p>
      <footer class="lean-quote-author">
        <NuxtImg
          class="lean-quote-avatar"
          :src="testimonial.meta.image"
          :alt="testimonial.meta.interviewee"
        />
        {{ testimonial.meta.interviewee }},
        {{
          $t('main.roleAt', {
            role: testimonial.meta.role,
            studio: testimonial.meta.studio
          })
        }}
      </footer>
    </blockquote>
  </div>
</template>

<script setup>
const props = defineProps({
  // Key of the testimonial in the `testimonials` object (e.g. `wizz-1`)
  slug: String
})

const { locale } = useI18n()

const { data: pages } = await usePages(locale, { pageType: 'testimonials' })

const testimonial = computed(() => {
  for (const page of pages.value ?? []) {
      const id = page.id.split('/')[3].replace(/\.json$/i, "")
      if (id == props.slug) return page
    }
  return null
})
</script>

<style lang="stylus" scoped>
.lean-quote
    padding 0
</style>