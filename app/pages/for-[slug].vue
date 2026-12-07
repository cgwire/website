<template>
  <div v-if="audiencePage">
    <section class="section content use-case">
      <h2>
        <span class="section-subtitle">
          {{ audiencePage.hero.subtitle }}
        </span>
        <span class="section-title">
          {{ audiencePage.hero.title }}
        </span>
      </h2>

      <div
        class="js-tabs"
        data-existing-hx="h3"
        data-tabs-prefix-class="example-tabs"
      >
        <ul class="js-tablist">
          <li
            v-for="item in audiencePage.panels"
            :key="item.id"
            class="js-tablist__item"
          >
            <a
              class="js-tablist__link"
              :aria-selected="panel === item.id"
              @click="selectPanel(item.id)"
            >
              <NuxtImg :src="`/images/avatars/${item.avatar}`" alt="" />
              {{ item.title }}
            </a>
          </li>
        </ul>

        <div v-for="tab in audiencePage.panels" :key="tab.id">
          <div class="js-tabcontent" v-if="panel === tab.id">
            <h3>{{ tab.title }}</h3>

            <p v-for="desc in tab.descriptions" :key="desc">
              {{ desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="quote">
      <section>
        <blockquote class="quote-text">
          <p>
            {{ audiencePage.quote.text }}
          </p>
          <footer class="quote-author">
            <NuxtImg
              class="quote-avatar"
              :src="'/images/testimonials/' + audiencePage.quote.avatar"
              :alt="audiencePage.quote.author"
            />
            {{ audiencePage.quote.author }}
          </footer>
        </blockquote>
      </section>
    </div>

    <section class="section">
      <h2 class="title">
        {{ audiencePage.reasons.title }}
      </h2>

      <ul class="check-list">
        <li v-for="reason in audiencePage.reasons.items" :key="reason">
          {{ reason }}
        </li>
      </ul>

      <p>
        <a
          class="button button--alt is-large"
          :href="audiencePage.reasons.ctaUrl"
        >
          {{ audiencePage.reasons.cta }}
        </a>
      </p>
    </section>

    <section class="section">
      <ul class="customers">
        <CustomerLogoBlock
          v-for="studio in orderedStudios"
          :key="studio.meta.elementKey"
          :name="studio.name"
          :element-key="studio.meta.elementKey"
          :link="studio.meta.link"
          :case-study="studio.meta.case_study"
        />
      </ul>
    </section>

    <div class="video">
      <section class="section">
        <div class="flexrow">
          <div class="flex-item">
            <iframe
              :src="`https://player.vimeo.com/video/${audiencePage.video.vimeoId}`"
              width="640"
              height="360"
              frameborder="0"
              allow="autoplay; fullscreen"
              allowfullscreen
              v-if="audiencePage.video.vimeoId"
            />
            <iframe
              width="640"
              height="480"
              :src="`https://www.youtube.com/embed/${audiencePage.video.youtubeId}`"
              title="YouTube video player"
              frameborder="0"
              allow="
                accelerometer;
                autoplay;
                clipboard-write;
                encrypted-media;
                gyroscope;
                picture-in-picture;
                web-share;
              "
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
              v-else
            />
          </div>

          <div class="flex-item video-text">
            <p>
              {{ t('usecase.demo') }}
              <a :href="audiencePage.video.partnerUrl">
                {{ audiencePage.video.partnerName }}
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>

    <Trial />
  </div>
</template>

<script setup>
const PAGE_TYPE = 'audiences'

const { t, locale, locales } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

// The slug in the URL is the localized one, stored in the page's JSON.
const slug = computed(() => route.params.slug)

// Audience page
const { data: audience } = await usePage(locale, slug, { pageType: PAGE_TYPE })

if (!audience.value) {
  throw createError({ statusCode: 404, statusMessage: 'Audience not found' })
}

const audiencePage = computed(() => audience.value?.meta)

// Language-independent key shared by every translation of this page
// (e.g. `animation-studios` for `audiences/fr/animation-studios.json`).
const filename = computed(() => getPageFilename(audience.value))

// Localized slugs for the language switcher
const localeCodes = locales.value.map(l => (typeof l === 'string' ? l : l.code))
const pageLocale = locale.value
const otherLocales = localeCodes.filter(loc => loc !== pageLocale)

const translations = await Promise.all(
  otherLocales.map(loc =>
    usePageTranslation(filename, loc, { pageType: PAGE_TYPE })
  )
)

const i18nParams = Object.fromEntries([
  [pageLocale, { slug: slug.value }],
  ...otherLocales.map((loc, i) => [
    loc,
    { slug: translations[i].data.value?.slug ?? '' } // no translation: an empty slug drops its hreflang link
  ])
])

setI18nParams(i18nParams)

// Studios of this audience only: the filter runs in the transform, so the
// payload does not carry the whole list.
// A studio's `type` is a string or an array of audience keys. It is matched
// against the filename rather than the slug: the slug is now localized, the
// filename is the same in every language.
const audienceKey = filename.value
const { data: audienceStudios } = await usePages(locale, {
  pageType: 'studios',
  select: ['name', 'meta'],
  key: `type-${audienceKey}`,
  transform: studios =>
    (studios ?? []).filter(studio => {
      const studioType = studio.meta?.type
      return studioType === audienceKey || studioType?.includes?.(audienceKey)
    })
})

// The audience's optional `studios` array is a curated ranking: studios
// listed there come first, in that order. The rest keep their natural order.
const orderedStudios = computed(() => {
  const order = audiencePage.value?.studios || []
  const rank = studio => {
    const index = order.indexOf(studio.meta.elementKey)
    return index === -1 ? order.length : index
  }
  return [...(audienceStudios.value ?? [])].sort((a, b) => rank(a) - rank(b))
})

// SEO
useSEO({
  title: `CGWire | Kitsu / ${audiencePage.value.i18n.title}`,
  description: audiencePage.value.i18n.metaDescription,
  // public/og/<filename>.png is generated from the matching header icon in
  // app/assets/icons
  imagePath: `${filename.value}.png`
})

// Tabs
const panel = ref(null)

watchEffect(() => {
  const panels = audiencePage.value?.panels
  if (panels?.length) {
    panel.value = panels[0].id
  }
})

function selectPanel(section) {
  panel.value = section
}
</script>
