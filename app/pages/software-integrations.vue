<template>
  <div class="kitsu-page software-integrations integrations">
    <SolutionHeaderBlock
      :page-key="getPageFilename(page)"
      :header="page.meta.header"
    />

    <section class="section mt8 pt0">
      <div
        v-for="group in groupedIntegrations"
        :key="group.title"
        class="integration-group"
      >
        <div class="section-subtitle">{{ group.subtitle }}</div>
        <h2 class="section-title">{{ group.title }}</h2>

        <template
          v-for="section in group.sections"
          :key="section.label || 'official'"
        >
          <div v-if="section.label" class="community-subtitle">
            {{ section.label }}
          </div>

          <div class="software-grid">
            <component
              :is="item.href ? 'a' : 'div'"
              v-for="item in section.items"
              :key="item.alt"
              :href="item.href"
              class="software"
            >
              <NuxtImg :src="item.image" :alt="item.alt" />
              <span v-if="item.comingSoon" class="soon">
                {{ page.meta.comingSoon }}
              </span>
              <span v-if="item.authors?.length" class="authors">
                <span
                  v-for="author in item.authors"
                  :key="author.username || author.name"
                  class="author"
                >
                  <img
                    class="author-avatar"
                    :src="authorAvatar(author)"
                    alt=""
                    width="20"
                    height="20"
                    loading="lazy"
                  />
                  <span class="author-name">
                    by <strong>{{ author.username || author.name }}</strong>
                  </span>
                </span>
              </span>
            </component>
          </div>
        </template>
      </div>
    </section>

    <Trial />
  </div>
</template>

<script setup>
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

const groupedIntegrations = computed(() => {
  if (!page.value) return []

  return page.value.meta.integrations.groups.map(group => {
    const items = group.rows.flat().filter(item => item?.alt)

    return {
      ...group,
      sections: [
        { items: items.filter(item => !item.community) },
        {
          label: page.value.meta.communityContribution,
          items: items.filter(item => item.community)
        }
      ].filter(section => section.items.length)
    }
  })
})

const authorAvatar = author =>
  author.avatar || `https://github.com/${author.username}.png?size=48`

useSEO({
  title: 'CGWire | Kitsu / ' + page.value.meta.header.tagline,
  description: t('seo.integrations'),
  imagePath: 'software-integrations.png'
})
</script>
