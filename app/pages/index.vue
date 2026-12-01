<template>
  <div class="home">
    <section class="section content introduction">
      <div class="flexrow">
        <div class="flexrow-item introduction-text">
          <h1 class="title">{{ page.meta.main.title }}</h1>
          <h2 class="main-subtitle">{{ page.meta.main.subtitle }}</h2>
          <a
            href="https://www.youtube.com/watch?v=YJQJ3OciGR0"
            target="_blank"
            class="button button--with-icon is-large watch-button"
          >
            <NuxtImg src="/images/icons/play.svg" alt="" format="webp" />
            <span>{{ page.meta.kitsu.watch.cta }}</span>
          </a>
        </div>
        <div class="flexrow-item introduction-picture" ref="teasers">
          <video
            class="only-light"
            src="~/assets/images/screenshots/teaser.webm"
            :poster="videoPoster"
            loop
            muted
            playsinline
            preload="none"
            width="800"
            height="800"
          />
          <video
            class="only-dark"
            src="~/assets/images/screenshots/teaser-dark.webm"
            :poster="videoPosterDark"
            loop
            muted
            playsinline
            preload="none"
            width="800"
            height="800"
          />
        </div>
      </div>
    </section>

    <UserLogos />

    <div class="production-success" id="flow">
      <NuxtImg
        class="production-cover"
        src="/images/backgrounds/flow.png"
        format="webp"
        alt=""
      />
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="#fff"
          fill-opacity="1"
          class="shadow"
          d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,154.7C672,117,768,75,864,96C960,117,1056,203,1152,202.7C1248,203,1344,117,1392,74.7L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        ></path>
      </svg>

      <p class="mt2">&nbsp;</p>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        class="second-wave"
      >
        <path
          fill="#fff"
          fill-opacity="1"
          class="shadow-up"
          d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,154.7C672,192,768,256,864,234.7C960,213,1056,107,1152,58.7C1248,11,1344,21,1392,26.7L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>

    <div class="production-type">
      Flow - 3D Feature Film, 1h 25'<br />
      <em>Dream Well Studio</em> <br />
      {{ page.meta.kitsu.tracked }}
    </div>

    <section class="section content">
      <h2 class="subtitle main-tagline">
        {{ page.meta.main.tagline }}
      </h2>
      <p class="has-text-centered main-tagline-explanation">
        {{ page.meta.main.explanation.one }}
      </p>
    </section>

    <section class="section content landing-block mt4" data-aos="fade-up">
      <div class="flexrow">
        <div class="flexrow-item landing-text">
          <h2 class="subtitle">
            {{ page.meta.main.explanation.title.one }}
          </h2>
          <p>
            {{ page.meta.main.explanation.text.one }}
          </p>
        </div>
        <div class="flexrow-item landing-picture">
          <NuxtImg
            class="only-light"
            src="/images/illustrations/kitsu-decisions-animated.svg"
            style="aspect-ratio: auto 1440 / 891; width: 1440px"
            alt=""
            loading="lazy"
          />
          <NuxtImg
            class="only-dark"
            src="/images/illustrations/kitsu-decisions-animated-dark.svg"
            style="aspect-ratio: auto 1440 / 891; width: 1440px"
            alt=""
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <section class="section content landing-block" data-aos="fade-up">
      <div class="flexrow reverse">
        <div class="flexrow-item landing-picture">
          <NuxtImg
            class="only-light"
            src="/images/illustrations/kitsu-everywhere-animated.svg"
            style="aspect-ratio: auto 1440 / 803; width: 1440px"
            alt=""
            loading="lazy"
          />
          <NuxtImg
            class="only-dark"
            src="/images/illustrations/kitsu-everywhere-animated-dark.svg"
            style="aspect-ratio: auto 1440 / 803; width: 1440px"
            alt=""
            loading="lazy"
          />
        </div>
        <div class="flexrow-item landing-text">
          <h2 class="subtitle">
            {{ page.meta.main.explanation.title.two }}
          </h2>
          <p>
            {{ page.meta.main.explanation.text.two }}
          </p>
        </div>
      </div>
    </section>

    <section class="section content landing-block" data-aos="fade-up">
      <div class="flexrow">
        <div class="flexrow-item landing-text">
          <h2 class="subtitle">
            {{ page.meta.main.explanation.title.three }}
          </h2>
          <p>
            {{ page.meta.main.explanation.text.three }}
          </p>
        </div>
        <div class="flexrow-item landing-picture">
          <NuxtImg
            class="only-light"
            src="/images/illustrations/kitsu-start-animated.svg"
            style="aspect-ratio: auto 1440 / 885; width: 1440px"
            alt=""
            loading="lazy"
          />
          <NuxtImg
            class="only-dark"
            src="/images/illustrations/kitsu-start-animated-dark.svg"
            style="aspect-ratio: auto 1440 / 885; width: 1440px"
            alt=""
            loading="lazy"
          />
        </div>
      </div>
    </section>

    <div class="production-success" id="sevenbears">
      <NuxtImg
        class="production-cover"
        src="/images/backgrounds/sevenbears.png"
        format="webp"
        alt=""
        loading="lazy"
      />
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="#fff"
          fill-opacity="1"
          class="shadow"
          d="M0,32L48,37.3C96,43,192,53,288,53.3C384,53,480,43,576,58.7C672,75,768,117,864,133.3C960,149,1056,139,1152,149.3C1248,160,1344,192,1392,208L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        ></path>
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        class="second-wave"
      >
        <path
          fill="#fff"
          class="shadow-up"
          fill-opacity="1"
          d="M0,0L48,10.7C96,21,192,43,288,85.3C384,128,480,192,576,181.3C672,171,768,85,864,85.3C960,85,1056,171,1152,208C1248,245,1344,235,1392,229.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>
    <div class="production-type">
      7 bears - 3D Netflix Series - 10x27'<br />
      <em>Folivari</em><br />
      {{ page.meta.kitsu.tracked }}
    </div>

    <section class="section content landing-block" data-aos="fade-up">
      <h2 class="subtitle main-tagline">
        {{ page.meta.main.explanation.title.four }}
      </h2>
      <p class="has-text-centered main-tagline-explanation">
        {{ page.meta.main.explanation.text.four }}
      </p>
    </section>

    <section class="mt4 features">
      <div class="tabs flexcolumn">
        <div class="flexrow tab-list">
          <div
            :class="{
              tab: true,
              'flexrow-item': true,
              selected: featureTab === 'forecast'
            }"
            @click="featureTab = 'forecast'"
          >
            {{ page.meta.kitsu.scale.forecast }}
          </div>

          <div
            :class="{
              tab: true,
              'flexrow-item': true,
              selected: featureTab === 'todos'
            }"
            @click="featureTab = 'todos'"
          >
            {{ page.meta.kitsu.scale.todos }}
          </div>
          <div
            :class="{
              tab: true,
              'flexrow-item': true,
              selected: featureTab === 'reviews'
            }"
            @click="featureTab = 'reviews'"
          >
            {{ page.meta.kitsu.scale.reviews }}
          </div>
          <div
            :class="{
              tab: true,
              'flexrow-item': true,
              selected: featureTab === 'reports'
            }"
            @click="featureTab = 'reports'"
          >
            {{ page.meta.kitsu.scale.reports }}
          </div>
          <div
            :class="{
              tab: true,
              'flexrow-item': true,
              selected: featureTab === 'api'
            }"
            @click="featureTab = 'api'"
          >
            {{ page.meta.kitsu.scale.api }}
          </div>
        </div>
        <div class="tab-info">
          <Transition name="fade" mode="out-in">
            <div v-if="featureTab === 'todos'">
              <p class="has-text-centered">
                {{ page.meta.kitsu.scale.todosText }}
              </p>
              <div class="feature-img-wrapper">
                <NuxtImg
                  class="only-light"
                  src="/images/screenshots/kitsu-todos-animated.svg"
                  style="aspect-ratio: auto 792 / 552"
                  alt=""
                  loading="lazy"
                />
                <NuxtImg
                  class="only-dark"
                  src="/images/screenshots/kitsu-todos-animated-dark.svg"
                  style="aspect-ratio: auto 792 / 552"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>

            <div v-else-if="featureTab === 'forecast'">
              <p class="has-text-centered">
                {{ page.meta.kitsu.scale.forecastText }}
              </p>
              <div class="feature-img-wrapper">
                <NuxtImg
                  class="only-light"
                  src="/images/screenshots/kitsu-schedule-animated.svg"
                  style="aspect-ratio: auto 792 / 452"
                  alt=""
                />
                <NuxtImg
                  class="only-dark"
                  src="/images/screenshots/kitsu-schedule-animated-dark.svg"
                  style="aspect-ratio: auto 792 / 452"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>

            <div v-else-if="featureTab === 'reports'">
              <p class="has-text-centered">
                {{ page.meta.kitsu.scale.reportsText }}
              </p>
              <div class="feature-img-wrapper">
                <NuxtImg
                  class="only-light"
                  src="/images/screenshots/kitsu-report-animated.svg"
                  style="aspect-ratio: auto 792 / 594"
                  alt=""
                />
                <NuxtImg
                  class="only-dark"
                  src="/images/screenshots/kitsu-report-animated-dark.svg"
                  style="aspect-ratio: auto 792 / 594"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>

            <div v-else-if="featureTab === 'reviews'">
              <p class="has-text-centered">
                {{ page.meta.kitsu.scale.reviewsText }}
              </p>
              <div class="feature-img-wrapper">
                <NuxtImg
                  src="/images/screenshots/kitsu-compare-animated.svg"
                  style="aspect-ratio: auto 792 / 492"
                  alt=""
                />
              </div>
            </div>
            <div v-else-if="featureTab === 'api'">
              <p class="has-text-centered">
                {{ page.meta.kitsu.scale.apiText }}
              </p>
              <div class="feature-img-wrapper">
                <NuxtImg
                  src="/images/screenshots/kitsu-python-animated.svg"
                  style="aspect-ratio: auto 792 / 316"
                  alt=""
                />
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </section>

    <section class="section content landing-block" data-aos="fade-up">
      <h2 class="subtitle main-tagline">
        {{ page.meta.kitsu.stats.title }}
      </h2>
      <p class="has-text-centered main-tagline-explanation">
        {{ page.meta.kitsu.stats.text }}
      </p>

      <StatsBlock :stats="page.meta.kitsu.stats" />
    </section>

    <section
      class="section content testimonials-section mt8"
      data-aos="fade-up"
    >
      <h2 class="subtitle main-tagline has-text-centered">
        {{ page.meta.kitsu.testimonials.title }}
      </h2>
      <div class="testimonials-grid">
        <div
          v-for="testimonial in homeTestimonials.slice(0, 5)"
          :key="testimonial.stem"
          class="testimonial-item"
        >
          <blockquote class="lean-quote-text block-colored">
            <p>{{ testimonial.meta.quote }}</p>
            <footer class="lean-quote-author">
              <NuxtImg
                class="lean-quote-avatar"
                :src="testimonial.meta.image"
                :alt="testimonial.meta.interviewee"
                format="webp"
                loading="lazy"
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
      </div>
    </section>

    <section class="flexcolumn landing-block mt8">
      <h2 class="subtitle main-tagline">
        {{ page.meta.kitsu.scale.stories }}
      </h2>
      <p class="has-text-centered tagline-explanation mb4" data-aos="fade-up">
        {{ page.meta.kitsu.scale.storiesText }}
      </p>

      <div
        v-for="(pair, index) in pairedStudies"
        :key="index"
        class="mt1 mb1"
        data-aos="fade-up"
      >
        <div class="flexrow stories">
          <CustomerStorySmallBlock
            v-for="study in pair"
            :key="study.stem.split('/')[2]"
            :studio-name="study.meta.studio"
            :story-key="study.stem.split('/')[2]"
            :image-path="study.meta.image.split('/').pop()"
            :interviewee="study.meta.interviewee"
            :story-url="study.meta.link"
          />
        </div>
      </div>
      <p class="has-text-centered mt2 mb4" data-aos="fade-up">
        <nuxt-link
          class="read-more-stories"
          :to="$localePath('customer-stories')"
        >
          {{ page.meta.kitsu.scale.storiesReadMore }}
        </nuxt-link>
      </p>
    </section>

    <div class="production-success" id="mushmush">
      <NuxtImg
        class="production-cover"
        src="/images/backgrounds/mushmush.jpg"
        format="webp"
        alt=""
        loading="lazy"
      />
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
        <path
          fill="#fff"
          fill-opacity="1"
          class="shadow"
          d="M0,288L48,266.7C96,245,192,203,288,197.3C384,192,480,224,576,224C672,224,768,192,864,176C960,160,1056,160,1152,138.7C1248,117,1344,75,1392,53.3L1440,32L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        ></path>
      </svg>
      <p class="mt8">&nbsp;</p>

      <svg
        class="second-wave"
        style="transform: rotate(0deg); transition: 0.3s"
        viewBox="0 0 1440 170"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          style="transform: translate(0, 0px); opacity: 1"
          fill="#fff"
          d="M0,153L34.3,138.8C68.6,125,137,96,206,82.2C274.3,68,343,68,411,79.3C480,91,549,113,617,124.7C685.7,136,754,136,823,121.8C891.4,108,960,79,1029,68C1097.1,57,1166,62,1234,68C1302.9,74,1371,79,1440,90.7C1508.6,102,1577,119,1646,127.5C1714.3,136,1783,136,1851,113.3C1920,91,1989,45,2057,45.3C2125.7,45,2194,91,2263,102C2331.4,113,2400,91,2469,85C2537.1,79,2606,91,2674,79.3C2742.9,68,2811,34,2880,22.7C2948.6,11,3017,23,3086,45.3C3154.3,68,3223,102,3291,119C3360,136,3429,136,3497,113.3C3565.7,91,3634,45,3703,34C3771.4,23,3840,45,3909,62.3C3977.1,79,4046,91,4114,79.3C4182.9,68,4251,34,4320,42.5C4388.6,51,4457,102,4526,102C4594.3,102,4663,51,4731,51C4800,51,4869,102,4903,127.5L4937.1,153L4937.1,170L4902.9,170C4868.6,170,4800,170,4731,170C4662.9,170,4594,170,4526,170C4457.1,170,4389,170,4320,170C4251.4,170,4183,170,4114,170C4045.7,170,3977,170,3909,170C3840,170,3771,170,3703,170C3634.3,170,3566,170,3497,170C3428.6,170,3360,170,3291,170C3222.9,170,3154,170,3086,170C3017.1,170,2949,170,2880,170C2811.4,170,2743,170,2674,170C2605.7,170,2537,170,2469,170C2400,170,2331,170,2263,170C2194.3,170,2126,170,2057,170C1988.6,170,1920,170,1851,170C1782.9,170,1714,170,1646,170C1577.1,170,1509,170,1440,170C1371.4,170,1303,170,1234,170C1165.7,170,1097,170,1029,170C960,170,891,170,823,170C754.3,170,686,170,617,170C548.6,170,480,170,411,170C342.9,170,274,170,206,170C137.1,170,69,170,34,170L0,170Z"
        ></path>
      </svg>
    </div>

    <div class="production-type">
      Mush Mush, 3D TV Series - 52x11 minutes <br />
      2 seasons<br />
      <em>La Cabane</em><br />
      {{ page.meta.kitsu.tracked }}
    </div>

    <section class="section supporters" data-aos="fade-up">
      <h2 class="subtitle tagline mb1">
        {{ page.meta.about.supporters.title }}
      </h2>
      <div>
        <ul class="flexrow supporter-list has-text-centered">
          <li class="flexrow-item mr0">
            <a href="https://www.cnc.fr">
              <NuxtImg
                src="/images/studios/logo-cnc.png"
                alt="CNC"
                format="webp"
                width="180"
                style="aspect-ratio: auto 1 / 1"
                loading="lazy"
              />
            </a>
          </li>
          <li class="flexrow-item mr0">
            <a href="https://www.unrealengine.com/en-US/megagrants">
              <NuxtImg
                src="/images/studios/logo-epic-games.png"
                alt="Epic Games"
                format="webp"
                width="200"
                style="aspect-ratio: auto 1 / 1"
                loading="lazy"
              />
            </a>
          </li>
          <li class="flexrow-item mr0">
            <a href="https://studio.blender.org/">
              <NuxtImg
                src="/images/studios/logo-blender-black.png"
                alt="Blender Studio"
                format="webp"
                width="250"
                style="aspect-ratio: auto 1 / 1"
                loading="lazy"
              />
            </a>
          </li>
        </ul>
      </div>
    </section>

    <section class="section content conclusion conclusion-text">
      <h2 class="subtitle tagline" data-aos="fade-up">
        {{ page.meta.main.conclusion.tagline }}
      </h2>
      <p class="has-text-centered tagline-explanation" data-aos="fade-up">
        {{ page.meta.main.conclusion.text }}
      </p>
    </section>
  </div>
  <Trial class="mt4" :is-big="true" />
</template>

<script setup>
const { locale, t } = useI18n()
const slug = ref('index')

const { pageQuery } = usePage(locale, slug)

const { data: page } = await useAsyncData(
  `${slug.value}-${locale.value}`,
  pageQuery,
  { watch: [slug, locale] }
)

useSEO({
  title: 'CGWire | ' + page.value.title,
  description: t('seo.home'),
  imagePath: 'teaser.png'
})

const img = useImage()

const poster = path => img(path, { format: 'webp', width: 376, height: 376 })
const videoPoster = poster('/images/screenshots/teaser.png')
const videoPosterDark = poster('/images/screenshots/teaser-dark.png')

// Preload the hero poster (the LCP element) with high priority.
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: videoPoster,
      fetchpriority: 'high'
    }
  ]
})

// Only the teaser of the active theme is fetched and played: with autoplay on
// both, the hidden one was downloaded too. A hidden video never intersects,
// so the observer also follows the theme toggle.
const teasers = ref(null)
let teaserObserver
onMounted(() => {
  const videos = teasers.value.querySelectorAll('video')
  // The visitors who ask for less motion get the controls and no autoplay.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const video of videos) video.controls = true
    return
  }
  teaserObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {})
      else target.pause()
    }
  })
  for (const video of videos) teaserObserver.observe(video)
})
onBeforeUnmount(() => teaserObserver?.disconnect())

const featureTab = ref('todos')

const { queryCustomerStories } = useCustomerStories(locale)

const { data: customerStories } = await useAsyncData(
  `index-customer-stories-${locale.value}`,
  queryCustomerStories,
  { watch: [locale] }
)

const pairedStudies = computed(() =>
  customerStories.value
    .filter(story => {
      return ['Fost', 'Miyu', 'Ryff', 'Remembers'].includes(story.title)
    })
    .reduce(
      (rows, study, i) =>
        i % 2 === 0
          ? [...rows, [study]]
          : [...rows.slice(0, -1), [...rows.at(-1), study]],
      []
    )
)

const { queryTestimonials } = useTestimonials(locale)

const { data: testimonials } = await useAsyncData(
  `index-testimonials-${locale.value}`,
  queryTestimonials,
  { watch: [locale] }
)

// One quote per studio so the homepage stays varied: the collection is ordered
// by stem, so without this a studio with many quotes (cube-1..5) would fill the
// whole row.
const homeTestimonials = computed(() => {
  const seen = new Set()
  return (testimonials.value || []).filter(t => {
    if (seen.has(t.meta.studio)) return false
    seen.add(t.meta.studio)
    return true
  })
})
</script>

<style lang="stylus" scoped>
div.body
    // The weight is set here: the title of the stories block is not in a
    // .content section and was thinner than the other ones.
    h2.subtitle.main-tagline
        font-size 4em
        font-weight 600
        margin-bottom 0.5em

    h2.subtitle.tagline
        font-size 3em
        margin-bottom 0.5em

    .main-tagline-explanation
        font-size 1.5em

    .tagline-explanation
        font-size 1.3em

    .conclusion-text
        margin-top 12rem

    .read-more-stories
        font-size 1.1em
        font-weight 600

    .tab-list
        margin auto

    .tabs
        .tab-info
            width 100%

    // Feature tabs: classes of <Transition name="fade">.
    .fade-enter-active
    .fade-leave-active
        transition opacity 0.15s

    .fade-enter-from
    .fade-leave-to
        opacity 0

    .watch-button
        display none

    // The stories block is not a .section: it gets the same gutter and
    // the same width, else its title and its text (a long line in
    // Japanese) touch both edges of the screen.
    @media(min-width 801px)
        .landing-block.flexcolumn
            margin-left auto
            margin-right auto
            max-width 1200px
            padding 0 1.5rem

        // The margin of the last card moved the centered row to the left.
        .stories section.customer-story:last-child
            margin-right 0

    @media(min-width 1024px)
        .landing-block.flexcolumn
            padding 0 3rem

    @media(max-width 800px)

        .features
            .tabs
              padding-left 1rem
              padding-top 1rem

        .introduction h1.title
            font-size 2.8em

        h2.subtitle.main-tagline
            font-weight bold
            font-size 2.6em

        .main-tagline-explanation
            margin-bottom 2em
            font-size 1.1em

        h2.subtitle.tagline
            font-size 2em

        .tagline-explanation
            font-size 1.2em

        .stories
            flex-direction column

            section.customer-story
                margin 0 1em 1em 1em

        .tabs
            padding .5em
            margin 1em

            .tab
                font-size 0.8em

            .tab-info
              p
                  font-size 0.75em

              img
                  max-width 98%
                  min-width 98%
                  width 98%

.shadow
    filter drop-shadow(3px 3px 3px rgba(0, 0, 0, .3))
    background-position 0 -80px

.shadow-up
    filter drop-shadow(0 -3px 3px rgba(0,0,0,0.3))

@media(max-width 1120px)
    .production-type
        display none

// The covers are images and not CSS backgrounds, to load the ones under
// the fold lazily.
.production-success
    position relative

    .production-cover
        position absolute
        inset 0
        width 100%
        height 100%
        max-width none
        object-fit cover

    svg
        position relative

.second-wave
    position relative
    top 10px

.production-type
    background lightblue
    border-radius 1em
    width 350px
    float right
    padding 1em
    font-size 0.9em
    position relative
    right 1em
    top -80px

.features
    min-height 300px

.landing-text
  flex 1

.landing-picture
  max-width 600px

.section.supporters
  margin-top 6rem

  @media(max-width 800px)
    margin-left 1em
    margin-right 1em

.supporter-list
  .flexrow-item
    flex 1

.feature-img-wrapper
  display flex
  justify-content center

.feature-img-wrapper img
  width 100%

video
  -webkit-filter brightness(101.5%)
  width 100%
  max-width 550px

.introduction
  max-width 1200px

.testimonials-grid
    display grid
    grid-template-columns 1fr 1fr
    gap 2em
    margin-top 2em

    .testimonial-item:first-child
        grid-column 1 / -1

    @media(max-width 800px)
        grid-template-columns 1fr

        .testimonial-item:first-child
            grid-column auto
</style>
