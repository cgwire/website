<template>
  <section class="hero">
    <span class="eyebrow">{{ page.meta.subtitle }}</span>
    <h1 class="hero-title">{{ page.meta.tagline }}</h1>
    <p class="hero-lead">{{ page.meta.explanation.one }}</p>
  </section>

  <section class="section content about">
    <div class="has-text-centered">
      <NuxtImg
        alt=""
        src="/images/illustrations/about.png"
        width="480"
        format="webp"
      />
    </div>
    <div class="has-text-centered mt2">
      <p>
        {{ page.meta.explanation.two }}
      </p>
      <p>
        {{ page.meta.explanation.three }}
      </p>
      <p>
        {{ page.meta.explanation.four }}
      </p>
    </div>
  </section>

  <div class="band-light values">
    <section class="section">
      <h2>
        <span class="section-title has-text-centered">{{
          page.meta.values.title
        }}</span>
      </h2>
      <ul class="section-list tile is-ancestor">
        <li class="section-item tile is-4 is-vertical" data-aos="fade-up">
          <div class="section-item-img">
            <NuxtImg
              src="/images/illustrations/illustration-simplicity.png"
              alt=""
              format="webp"
            />
          </div>
          <h3 class="section-item-title">
            {{ page.meta.values.one.title }}
          </h3>
          <p class="section-item-text">
            {{ page.meta.values.one.text }}
          </p>
        </li>
        <li class="section-item tile is-4 is-vertical" data-aos="fade-up">
          <div class="section-item-img">
            <NuxtImg
              src="/images/illustrations/illustration-handshake.png"
              alt=""
              format="webp"
            />
          </div>
          <h3 class="section-item-title">
            {{ page.meta.values.two.title }}
          </h3>
          <p class="section-item-text">
            {{ page.meta.values.two.text }}
          </p>
        </li>
        <li class="section-item tile is-4 is-vertical" data-aos="fade-up">
          <div class="section-item-img">
            <NuxtImg
              src="/images/illustrations/illustration-craftmanship.png"
              alt=""
              format="webp"
            />
          </div>
          <h3 class="section-item-title">
            {{ page.meta.values.three.title }}
          </h3>
          <p class="section-item-text">
            {{ page.meta.values.three.text }}
          </p>
        </li>
      </ul>
    </section>
  </div>

  <section class="section values values-white">
    <h2 data-aos="fade-up">
      <span class="section-title has-text-centered">
        {{ page.meta.work.title }}
      </span>
    </h2>

    <ul class="section-list tile is-ancestor" data-aos="fade-up">
      <li class="section-item tile is-4 is-vertical">
        <div class="section-item-img">
          <NuxtImg
            src="/images/illustrations/illustration-open.png"
            alt=""
            format="webp"
          />
        </div>
        <h3 class="section-item-title">
          {{ page.meta.work.one.title }}
        </h3>
        <p class="section-item-text">
          {{ page.meta.work.one.text }}
        </p>
      </li>
      <li class="section-item tile is-4 is-vertical">
        <div class="section-item-img">
          <NuxtImg
            src="/images/illustrations/illustration-remote.png"
            alt=""
            format="webp"
          />
        </div>
        <h3 class="section-item-title">
          {{ page.meta.work.two.title }}
        </h3>
        <p class="section-item-text">
          {{ page.meta.work.two.text }}
        </p>
      </li>
      <li class="section-item tile is-4 is-vertical">
        <div class="section-item-img">
          <NuxtImg
            src="/images/illustrations/illustration-deliberate.png"
            alt=""
            format="webp"
          />
        </div>
        <h3 class="section-item-title">
          {{ page.meta.work.three.title }}
        </h3>
        <p class="section-item-text">
          {{ page.meta.work.three.text }}
        </p>
      </li>
    </ul>
  </section>

  <section class="section content about">
    <h2 data-aos="fade-up">
      <span class="section-title has-text-centered">
        {{ page.meta.team.title }}
      </span>
    </h2>
    <p class="has-text-centered" data-aos="fade-up">
      {{ page.meta.team.intro }}
    </p>

    <div class="tile is-ancestor" data-aos="fade-up">
      <TeamMember :member="page.meta.team.team.frank" />
      <TeamMember :member="page.meta.team.team.gwen" />
    </div>
    <div class="tile is-ancestor" data-aos="fade-up">
      <TeamMember :member="page.meta.team.team.nicolas" />
      <TeamMember :member="page.meta.team.team.nicolaspennec" />
    </div>
    <div class="tile is-ancestor" data-aos="fade-up">
      <TeamMember :member="page.meta.team.team.basile" />
      <TeamMember :member="page.meta.team.team.elsa" />
    </div>

    <div class="credits">
      <h2 class="credits-title">{{ page.meta.design.title }}</h2>
      <p>
        {{ page.meta.design.information }}
      </p>
      <p>
        {{ page.meta.blender.information }}
      </p>
    </div>
  </section>

  <section class="section transparency">
    <h2>
      <span class="section-title has-text-centered">
        {{ page.meta.transparency.title }}
      </span>
    </h2>
    <div class="transparency-tiles">
      <NuxtLink
        class="transparency-tile tile-metrics"
        :to="$localePath('metrics')"
        data-aos="fade-up"
      >
        <div class="tile-text">
          <h3>{{ page.meta.transparency.metrics.title }}</h3>
          <p>{{ page.meta.transparency.metrics.text }}</p>
          <span class="tile-link">{{
            page.meta.transparency.metrics.link
          }}</span>
        </div>
        <img class="tile-img" :src="metricsArt" alt="" />
      </NuxtLink>
      <NuxtLink
        class="transparency-tile tile-carbon"
        :to="$localePath('carbon-report')"
        data-aos="fade-up"
      >
        <div class="tile-text">
          <h3>{{ page.meta.transparency.carbon.title }}</h3>
          <p>{{ page.meta.transparency.carbon.text }}</p>
          <span class="tile-link">{{
            page.meta.transparency.carbon.link
          }}</span>
        </div>
        <img class="tile-img" :src="carbonArt" alt="" />
      </NuxtLink>
    </div>
  </section>

  <Trial :cta="false" />
</template>

<script setup>
import metricsArt from '~/assets/images/metrics/header-right.png'
import carbonArt from '~/assets/images/carbon-report/carbon-header-illustration.png'

const PAGE_TYPE = 'pages'

const { locale, t, localeCodes } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

const slug = computed(() =>
  decodeURIComponent(route.path.split('/').filter(Boolean).pop() ?? '')
)

const { data: page } = await usePage(locale, slug, {
  pageType: PAGE_TYPE
})

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

// Translations of a page share the same filename (e.g. `pages/fr/about.json`).
const filename = computed(() => getPageFilename(page.value))

const translations = await Promise.all(
  localeCodes.value.map((loc) =>
    usePageTranslation(filename, loc, { pageType: PAGE_TYPE })
  )
)

setI18nParams(
  Object.fromEntries(
    localeCodes.value.map((loc, i) => [
      loc,
      {
        slug:
          loc === locale.value ? slug.value : translations[i].data.value?.slug
      }
    ])
  )
)

useSEO({
  title: 'CGWire | ' + page.value.meta.tagline,
  description: t('seo.about'),
  imagePath: 'about.png'
})
</script>

<style lang="stylus" scoped>
$hero-top = var(--pg-purple, #f1eafa)

// --- HERO ---
.hero
  background linear-gradient(180deg, $hero-top 0%, var(--pg-bg, #fff) 100%)
  padding 5rem 1.5rem 2.5rem
  text-align center

.eyebrow
  display block
  text-transform uppercase
  letter-spacing 0.18em
  font-size 0.9rem
  font-weight 700
  color purple
  margin-bottom 1rem

.hero-title
  font-size 3rem
  font-weight 900
  line-height 1.1
  margin 0 auto 1.5rem

.hero-lead
  font-size 1.25rem
  line-height 1.6
  max-width 760px
  margin 0 auto

// --- BANDS & SECTIONS ---
// Same max width as the metrics bands (capped by the global .section rule),
// centered with auto margins at any viewport.
.band-light
  background var(--pg-blue, lightblue)
  border-radius 32px
  margin 0 auto
  width calc(100% - 3rem)
  max-width 1400px

.values
  img
    max-width 300px

// On white, the global white circle behind each illustration disappears:
// tint it so the cards keep their shape outside the colored band.
.values-white
  .section-item-img:before
    background-color var(--pg-blue, lightblue)

.about
  p
    max-width 800px
    margin-left auto
    margin-right auto

// --- TRANSPARENCY TILES ---
.transparency
  text-align center

// Same visible width as the metrics content (1160px container minus its 2rem
// side paddings).
.transparency-tiles
  display flex
  gap 1.5rem
  max-width 1096px
  margin 0 auto

.transparency-tile
  flex 1
  display flex
  align-items center
  gap 1.5rem
  border-radius 20px
  padding 2rem
  text-align left
  color inherit
  transition transform 0.2s ease

  &:hover
    transform translateY(-4px)

  h3
    font-size 1.35rem
    font-weight 700
    margin-bottom 0.5rem

  p
    margin-bottom 1rem

  .tile-text
    flex 1

  .tile-link
    color cgwiregreen
    font-weight 700

  .tile-img
    max-height 170px
    width auto
    max-width 35%

// Each tile takes the hue of the page it links to.
.tile-metrics
  background var(--pg-blue, lightblue)

.tile-carbon
  background var(--pg-green, #ecffd9)

@media (max-width 860px)
  .band-light
    width calc(100% - 1.5rem)
    border-radius 20px

  .transparency-tiles
    flex-direction column

// --- CREDITS ---
.credits
  margin 5rem auto 0
  max-width 640px
  text-align center
  color var(--pg-text-light, mediumgrey)
  font-size 0.9rem

  p
    margin-bottom 0.5rem

.credits-title
  font-size 0.8rem
  font-weight 700
  letter-spacing 0.18em
  text-transform uppercase
  color var(--pg-text-light, text-slate)
  margin-bottom 0.75rem
</style>
