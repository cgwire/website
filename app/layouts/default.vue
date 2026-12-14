<script setup>
const head = useLocaleHead()
const availableLocales = useAvailableLocales()

// Leaves out the hreflang and og:locale:alternate tags of the locales a content
// page has no translation in: i18n would point them at a URL that does not exist.
const isAvailable = tag => {
  const code = tag.id?.match(/^i18n-(?:og-)?alt-([a-z]+)/)?.[1]
  return (
    !code || !availableLocales.value || availableLocales.value.includes(code)
  )
}

// og:locale, canonical and hreflang for the pages that do not call
// useSetI18nParams (same keys, so the dynamic pages override them).
useHead(() => ({
  meta: head.value.meta.filter(isAvailable),
  link: head.value.link.filter(isAvailable)
}))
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

<style scoped>
/* First stop of the keyboard, shown only when it has the focus, over the
   fixed header. */
div.body .skip-link {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2001;
  padding: 0.5em 1em;
  background: #232323;
  color: white;
  transform: translateY(-100%);

  &:focus {
    transform: none;
  }
}

/* The main block takes the focus from the skip link, it shows no ring. */
main:focus {
  outline: none;
}
</style>
