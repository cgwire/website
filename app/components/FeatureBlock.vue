<template>
  <div class="first-wave" v-if="feature.colored">
    <svg viewBox="0 40 1440 160">
      <path :style="{ fill: topWaveColor }" :d="topPath" />
    </svg>
  </div>
  <section
    :class="{
      'block-colored': feature.colored,
      [`gradient-${gradientStep}`]: gradientStep,
      block: !feature.colored,
      'block-last': last && !feature.colored
    }"
  >
    <section class="section">
      <div
        class="tile flex-aic"
        :class="{
          content: !feature.reverted,
          'content-reverse': feature.reverted
        }"
      >
        <div class="tile is-5 is-child content" data-aos="fade-up">
          <h2>
            <span class="section-subtitle">
              {{ feature.subtitle }}
            </span>
            <span class="section-title">
              {{ feature.title }}
            </span>
          </h2>
          <p>
            {{ feature.content }}
          </p>
        </div>
        <div
          class="tile is-7 is-child content-image has-text-centered"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <NuxtImg
            :class="{
              screenshot: feature.shadow,
              'only-light': feature.imageDark
            }"
            :src="'/images/screenshots/' + feature.image"
            :alt="feature.title"
            :format="feature.image.endsWith('.svg') ? undefined : 'webp'"
          />
          <NuxtImg
            class="only-dark"
            :class="{ screenshot: feature.shadow }"
            :src="'/images/screenshots/' + feature.imageDark"
            :alt="feature.title"
            :format="feature.imageDark.endsWith('.svg') ? undefined : 'webp'"
            v-if="feature.imageDark"
          />
        </div>
      </div>
    </section>
  </section>
  <svg
    viewBox="0 40 1440 160"
    :class="{ 'wave-last': last }"
    v-if="feature.colored"
  >
    <path :style="{ fill: bottomWaveColor }" :d="bottomPath" />
  </svg>
</template>

<script setup>
const props = defineProps({
  feature: Object,
  last: Boolean
})

// Open curves, closed into a filled shape below (top wave) or above (bottom
// wave). Consecutive blocks share a curve: the wave closing block N and the one
// opening block N+1 are the same shape, so the white band between them keeps a
// constant thickness and the two nest however close they get.
const CURVES = [
  'M0,84C110,116,210,176,360,192C520,208,740,150,960,104C1120,70,1280,48,1440,40',
  'M0,40C160,44,320,72,480,104C700,148,900,192,1120,196C1240,198,1340,168,1440,140',
  'M0,60C140,72,300,132,460,172C560,196,640,200,720,196C900,186,1160,104,1440,44',
  'M0,52C180,60,360,100,540,132C760,172,1020,200,1240,198C1310,197,1380,180,1440,164'
]

const waveIndex = computed(() => {
  const step =
    typeof props.feature.gradient === 'number' ? props.feature.gradient : 1
  return step - 1
})

const topPath = computed(
  () => CURVES[waveIndex.value % CURVES.length] + 'L1440,200L0,200Z'
)

const bottomPath = computed(
  () => CURVES[(waveIndex.value + 1) % CURVES.length] + 'L1440,40L0,40Z'
)

const gradientStep = computed(() => {
  if (typeof props.feature.gradient === 'number') return props.feature.gradient
  return null
})

// Each wave has the color of the band edge it touches (variables.css).
const topWaveColor = computed(() => {
  if (gradientStep.value === 2) return 'var(--band-mid1)'
  if (gradientStep.value === 3) return 'var(--band-mid2)'
  return 'var(--band-blue)'
})

const bottomWaveColor = computed(() => {
  if (gradientStep.value === 1) return 'var(--band-mid1)'
  if (gradientStep.value === 2) return 'var(--band-mid2)'
  if (gradientStep.value === 3) return 'var(--band-purple)'
  return 'var(--band-blue)'
})
</script>

<style scoped>
.first-wave {
  position: relative;
  top: 10px;
}

.block-colored.gradient-1 {
  background: linear-gradient(0deg, var(--band-mid1), var(--band-blue));
}

.block-colored.gradient-2 {
  background: linear-gradient(0deg, var(--band-mid2), var(--band-mid1));
}

.block-colored.gradient-3 {
  background: linear-gradient(0deg, var(--band-purple), var(--band-mid2));
}

/* The last block of the page needs air before whatever section follows. A plain
   block has no wave at all, a colored one has a wave cropped tight to its curve:
   neither leaves any slack, so both get an explicit bottom margin.
   Doubled class to outweigh the global "div.body .block { margin 0 }" rule. */
.block.block-last {
  margin-bottom: 16rem;
}

svg.wave-last {
  margin-bottom: 8rem;
}

.screenshot {
  border-radius: 10px;
}
</style>
