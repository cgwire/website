<template>
  <div
    class="locale-selector"
    :class="{ 'is-open': isOpen }"
    ref="selectorRef"
    @keydown.esc="close"
    @focusout="onFocusOut"
  >
    <button
      type="button"
      class="locale-current"
      :aria-label="`${$t('header.language')}: ${currentLocale?.name}`"
      :aria-expanded="isOpen"
      aria-controls="locale-dropdown"
      @click="isOpen = !isOpen"
    >
      <img
        class="locale-flag"
        :src="flagOf(currentLocale)"
        alt=""
        width="20"
        height="15"
      />
      <span class="locale-code">{{ locale }}</span>
      <chevron-down class="locale-chevron" :size="14" aria-hidden="true" />
    </button>
    <ul
      id="locale-dropdown"
      class="locale-dropdown"
      :aria-label="$t('header.language')"
    >
      <li v-for="loc in switchableLocales" :key="loc.code">
        <!-- Unlike $switchLocalePath, this waits on the server for
                     the localized slugs the page sets with useSetI18nParams:
                     the header renders before the page's async setup. -->
        <SwitchLocalePathLink
          :locale="loc.code"
          class="locale-option"
          :class="{ 'is-current': loc.code === locale }"
          :hreflang="loc.language"
          :lang="loc.code"
          :aria-current="loc.code === locale ? 'true' : undefined"
          @click="close"
        >
          <img
            class="locale-flag"
            :src="flagOf(loc)"
            alt=""
            width="20"
            height="15"
          />
          <span class="locale-name">{{ loc.name }}</span>
          <span class="locale-code">{{ loc.code }}</span>
          <check
            v-if="loc.code === locale"
            class="locale-check"
            :size="14"
            aria-hidden="true"
          />
        </SwitchLocalePathLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { Check, ChevronDown } from 'lucide-vue-next'

const { locale, locales } = useI18n()
const route = useRoute()

// One flag per country, named by the country of the locale's `language`
// (en-US -> us.svg). See i18n/locales.js.
const flagUrls = import.meta.glob('~/assets/images/flags/*.svg', {
  eager: true,
  import: 'default'
})
const flags = Object.fromEntries(
  Object.entries(flagUrls).map(([path, url]) => [
    path.split('/').pop().replace('.svg', ''),
    url
  ])
)
const flagOf = loc => flags[loc?.language?.split('-')[1]?.toLowerCase()]

const currentLocale = computed(() =>
  locales.value.find(loc => loc.code === locale.value)
)

// A content page without a translation in some locales (e.g. an FAQ entry
// written in English only) only lists the locales it exists in.
const availableLocales = useAvailableLocales()
const switchableLocales = computed(() =>
  availableLocales.value
    ? locales.value.filter(loc => availableLocales.value.includes(loc.code))
    : locales.value
)

// The dropdown opens on hover with a mouse, and on click for touch screens
// and keyboards. Under 1216px it is not a dropdown: the burger menu lists
// every locale on its own line.
const isOpen = ref(false)
const selectorRef = ref(null)

function close() {
  isOpen.value = false
}

// Keyboard: tabbing out of the open list closes it.
function onFocusOut(event) {
  if (!selectorRef.value?.contains(event.relatedTarget)) close()
}

function onDocumentClick(event) {
  if (!selectorRef.value?.contains(event.target)) close()
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onUnmounted(() => document.removeEventListener('click', onDocumentClick))
watch(() => route.path, close)
</script>

<style lang="stylus">
// Global: the header's own rules are global and nested deep, and the menu
// layout below 1216px follows the navbar breakpoint of bulma.css.
.locale-selector
    position relative
    display flex
    align-items center
    font-family var(--font-sans, inherit)

    ul
        list-style none
        margin 0
        padding 0

.locale-flag
    display block
    flex-shrink 0
    width 20px
    height 15px
    border-radius 2px
    object-fit cover
    // Keeps the white of the Japanese and Korean flags visible on white.
    box-shadow 0 0 0 1px rgba(0, 0, 0, 0.12)

.locale-code
    font-size 13px
    font-weight 600
    letter-spacing 0.03em
    text-transform uppercase

.locale-current
    appearance none
    display flex
    align-items center
    gap 6px
    background none
    border 0
    border-radius 6px
    color var(--color-text, #4a4a4a)
    cursor pointer
    font inherit
    padding 6px 6px

    .locale-chevron
        transition transform 0.2s ease

    &:hover
    &:focus-visible
        color var(--color-primary, #00b242)

.locale-dropdown
    position absolute
    top 100%
    left 0
    z-index 100
    min-width 180px
    margin-top 4px !important
    padding 4px !important
    background-color var(--color-bg, white)
    border 1px solid var(--color-border, #e5e5e5)
    border-radius 8px
    box-shadow 0 8px 24px rgba(0, 0, 0, 0.12)
    opacity 0
    pointer-events none
    transform translateY(-4px)
    visibility hidden
    transition opacity 0.15s ease, transform 0.15s ease, visibility 0s linear 0.15s

    // Bridges the gap above the menu, so the pointer keeps the hover on its
    // way down from the button.
    &::before
        content ""
        position absolute
        top -8px
        left 0
        right 0
        height 8px

.locale-option
    display flex
    align-items center
    gap 10px
    padding 8px 10px
    border-radius 6px
    color var(--color-text, #4a4a4a)
    font-size 15px
    text-decoration none
    white-space nowrap

    .locale-name
        flex 1

    .locale-code
        color var(--color-muted, #999)
        font-size 12px

    .locale-check
        color var(--color-primary, #00b242)

    &:hover
    &:focus-visible
        background var(--color-surface, #f5f5f5)
        color var(--color-primary, #00b242)

    &.is-current
        font-weight 600

// Desktop bar: a dropdown, on hover (mouse) or click (touch, keyboard).
@media (min-width: 1216px)
    .locale-selector.is-open
        .locale-dropdown
            opacity 1
            pointer-events auto
            transform translateY(0)
            visibility visible
            transition opacity 0.15s ease, transform 0.15s ease

        .locale-chevron
            transform rotate(180deg)

    @media (hover: hover)
        .locale-selector:hover
            .locale-dropdown
                opacity 1
                pointer-events auto
                transform translateY(0)
                visibility visible
                transition opacity 0.15s ease, transform 0.15s ease

            .locale-chevron
                transform rotate(180deg)

// Burger menu: no dropdown in a menu that already scrolls. Every locale is a
// flag chip, the row wraps on narrow phones.
@media (max-width: 1215px)
    .locale-selector
        flex 1 1 auto
        min-width 0
        padding 0.5rem 0

    .locale-current
        display none

    .locale-dropdown
        position static
        display flex
        flex-wrap wrap
        gap 8px
        min-width 0
        margin 0 !important
        padding 0 !important
        background none
        border 0
        box-shadow none
        opacity 1
        pointer-events auto
        transform none
        visibility visible

        &::before
            display none

    .locale-option
        gap 8px
        padding 8px 12px
        border 1px solid var(--color-border, #e5e5e5)
        border-radius 999px
        min-height 40px

        .locale-name
        .locale-check
            display none

        .locale-code
            color inherit
            font-size 13px

        &.is-current
            border-color var(--color-primary, #00b242)
            color var(--color-primary, #00b242)
</style>
