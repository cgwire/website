<script setup>
const head = useLocaleHead()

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

main:focus
  outline none
</style>
