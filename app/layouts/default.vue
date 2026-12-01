<script setup>
const head = useLocaleHead()
// og:locale, canonical and hreflang for the pages that do not call
// useSetI18nParams (same keys, so the dynamic pages override them).
useHead(() => ({ meta: head.value.meta, link: head.value.link }))
useDarkMode()
</script>

<template>
  <div>
    <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
      <a class="skip-link" href="#main">{{ $t('header.skipToContent') }}</a>
      <Header />
      <Body>
        <main id="main" tabindex="-1">
          <slot />
        </main>

        <Footer />

        <CookieConsent />
      </Body>
    </Html>
  </div>
</template>

<style lang="stylus" scoped>
// First stop of the keyboard, shown only when it has the focus, over the
// fixed header.
div.body .skip-link
  position fixed
  top 0
  left 0
  z-index 2001
  padding 0.5em 1em
  background #232323
  color white
  transform translateY(-100%)

  &:focus
    transform none

// The main block takes the focus from the skip link, it shows no ring.
main:focus
  outline none
</style>
