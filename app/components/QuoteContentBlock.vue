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

const { data: testimonial } = await usePageByFilename(
  locale,
  () => props.slug,
  { pageType: 'testimonials', select: ['meta'] }
)
</script>

<style lang="stylus" scoped>
.lean-quote
    padding 0
</style>
