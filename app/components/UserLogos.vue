<template>
  <section class="section content trusted">
    <h2 class="section-subtitle has-text-centered" v-if="withTitle">
      {{ $t('main.explanation.trusted') }}
    </h2>

    <div class="brand-wheel-container">
      <div class="brand-wheel">
        <div class="brand-slide">
          <div
            v-for="(logo, i) in marqueeLogos"
            :key="i"
            class="logo-div"
            :class="{ duplicate: i >= brands.length }"
          >
            <NuxtImg
              :src="logo.src"
              :alt="i < brands.length ? logo.name : ''"
              :aria-hidden="i >= brands.length ? 'true' : null"
              format="webp"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  withTitle: {
    type: Boolean,
    default: true
  }
})

// Studios shown in the "trusted by" marquee. The list is rendered twice so the
// CSS translateX(-50%) animation loops seamlessly; the second pass is decorative
// (alt="" + aria-hidden) to avoid double-announcing each logo to screen readers.
const brands = [
  { src: '/images/studios/logo-miyu.png', name: 'Miyu' },
  { src: '/images/studios/logo-fost.png', name: 'Fost' },
  { src: '/images/studios/logo-bobbypills.png', name: 'Bobbypills' },
  { src: '/images/studios/logo-lofi-studio.png', name: 'Lofi Studio' },
  { src: '/images/studios/logo-blender.png', name: 'Blender' },
  { src: '/images/studios/logo-gobelins-black.png', name: 'Gobelins' },
  { src: '/images/studios/logo-sparx-black.png', name: 'Virtuos Sparx' },
  { src: '/images/studios/logo-mdhr-black.png', name: 'Studio MDHR' },
  { src: '/images/studios/logo-miraculous.png', name: 'Miraculous' },
  { src: '/images/studios/logo-lachouette.png', name: 'La Chouette Compagnie' },
  { src: '/images/studios/logo-ankama.png', name: 'Ankama Animations' }
]

const marqueeLogos = [...brands, ...brands]
</script>

<style scoped>
.brand-wheel-container {
  max-width: 960px;
  margin: auto;
}

.brand-wheel {
  flex-direction: row;
  align-items: center;
  display: flex;
  overflow: hidden;
  position: relative;
  height: 80px;
}

.brand-wheel::before {
  position: absolute;
  background-image: linear-gradient(
    to right,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  content: '';
  height: 100%;
  width: 5%;
  z-index: 2;
  pointer-events: none;
}

.brand-wheel::after {
  position: absolute;
  background-image: linear-gradient(
    to left,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0) 100%
  );
  content: '';
  height: 100%;
  width: 5%;
  z-index: 2;
  pointer-events: none;
  right: 0;
}

.brand-slide {
  flex-shrink: 0;
  position: absolute;
  animation: scrolling 60s linear infinite;
  min-width: 100%;
  display: flex;
  justify-content: space-around;
}

.brand-wheel:hover .brand-slide {
  animation-play-state: paused;
}

.logo-div {
  display: inline-flex;
  align-self: center;
  animation: fade-in 0.5s cubic-bezier(0.455, 0.03, 0.515, 0.955) forwards;
  padding: 0 20px;

  img {
    width: 120px;
    max-width: 120px;
    min-width: 120px;
  }
}

@keyframes scrolling {
  from {
    transform: translateX(0%);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes fade-in {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

/* For the visitors who ask for less motion: one static set of logos on
   several rows, in place of the scrolling one. The rows keep the height of
   the scrolling band, which cuts the empty top and bottom of the square logos. */
@media (prefers-reduced-motion: reduce) {
  .brand-wheel {
    height: auto;

    &::before,
    &::after {
      display: none;
    }
  }

  .brand-slide {
    animation: none;
    position: static;
    width: 100%;
    flex-wrap: wrap;
    justify-content: center;
  }

  .logo-div {
    height: 80px;
    align-items: center;
    overflow: hidden;

    &.duplicate {
      display: none;
    }
  }
}

/* Three smaller logos per row on a phone, else the block is six rows tall. */
@media (prefers-reduced-motion: reduce) and (max-width: 800px) {
  .logo-div {
    height: 60px;
    padding: 0 10px;

    img {
      width: 90px;
      max-width: 90px;
      min-width: 90px;
    }
  }
}

@media (max-width: 768px) {
  .trusted {
    .section-subtitle {
      display: none;
    }
  }
}
</style>
