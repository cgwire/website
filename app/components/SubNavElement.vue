<template>
  <component
    v-if="link || to"
    :is="link ? 'a' : NuxtLink"
    class="navbar-item flexrow subnav-element"
    v-bind="link ? { href: link, target: '_blank', rel: 'noopener' } : { to }"
  >
    <img
      class="flexrow-item"
      :src="'/images/icons/' + elementKey + '.' + imageExt"
      alt=""
    />
    <div class="flexrow-item flexcolumn text">
      <span class="flexrow-item subnav-title">
        {{ $t('header.title.' + elementKey) }}
      </span>
      <span class="flexrow-item subnav-text">
        {{ $t('header.text.' + elementKey) }}
      </span>
    </div>
  </component>
</template>

<script setup>
import { NuxtLink } from '#components'

const props = defineProps({
  elementKey: String,
  pathObject: String,
  link: {
    type: String,
    default: ''
  },
  imageExt: {
    type: String,
    default: 'svg'
  }
})

// Page type, in the `jsonPages` collection, of the pages each route displays.
const PAGE_TYPES = {
  'features-slug': 'features',
  'for-slug': 'audiences'
}

const { locale } = useI18n()
const localePath = useLocalePath()

// Shared by every SubNavElement (same key): one small query per locale.
// Not awaited on purpose: the server still waits for it before rendering
// (onServerPrefetch) and the client reads it from the payload, so the
// component stays synchronous.
const { data: slugs } = usePageSlugs(locale, Object.values(PAGE_TYPES))

const to = computed(() => {
  if (props.link) return null
  if (!props.pathObject) return localePath(props.elementKey)

  // `elementKey` is the page filename, e.g. `elite-hosting` for
  // `features/fr/elite-hosting.json`.
  const pageType = PAGE_TYPES[props.pathObject]
  const slug = slugs.value?.[pageType]?.[props.elementKey]

  // No translation of this page in the current locale: hide the entry.
  if (!slug) return null

  return localePath({ name: props.pathObject, params: { slug } })
})
</script>

<style scoped>
.subnav-element:first-child {
  margin-top: 5px;
}

.subnav-element:last-child {
  margin-bottom: 5px;
}

.subnav-element {
  border-radius: 0.5rem;
  width: 380px;
  margin-left: 5px;
}

img.flexrow-item {
  min-width: 48px;
  min-height: 48px;
  margin-right: 1rem;
  border-radius: 0.75rem;
}

.flexrow-item.text {
  align-items: flex-start;
  flex-wrap: wrap;
  overflow: hidden;
  padding: 0.5em 0;
  margin-right: 0;

  .subnav-title {
    font-weight: 600;
    margin-right: 0;
  }

  .subnav-text {
    color: #808080;
    margin-right: 0;
    white-space: normal;
  }
}

@media (max-width: 769px) {
  img.flexrow-item {
    display: none;
  }

  .flexrow-item.text {
    padding: 0.1em 0;
  }
}
</style>
