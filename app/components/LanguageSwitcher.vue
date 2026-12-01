<template>
  <div v-if="isReady" class="flexrow-item navbar-langs">
    <span class="navbar-lang-current" tabindex="0" aria-haspopup="true">
      {{ locale.toUpperCase() }}
    </span>
    <div class="navbar-langs-list">
      <NuxtLink
        v-for="loc in locales"
        :key="loc.code"
        :to="$switchLocalePath(loc.code)"
        :lang="loc.code"
        :hreflang="loc.language"
        class="navbar-lang-item"
        :class="{ active: loc.code === locale }"
      >
        {{ loc.code.toUpperCase() }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const { locale, locales } = useI18n()
const { isReady } = await useI18NSlug()
</script>

<style lang="stylus">
// Seven codes side by side push the sign up button out of the 1200px bar:
// on the desktop bar only the current one shows, the others open under it.
// The collapsed menu keeps them all on one line.
.navbar-lang-current
  display none

@media (min-width: 1216px)
  div.body header .navbar-langs
    position relative
    // Less than the 2em of .flexrow-item: with the padding of the theme
    // toggle, the same space as between the toggle and the Discord icon.
    margin-right 0.5rem

    .navbar-lang-current
      display block
      position relative
      cursor pointer
      font-size 0.8em
      padding 3px 1.5em 0 0.5em
      color #BBB

      // Same arrow as the menus of the bar: without it nothing shows that
      // the code opens a list.
      &::after
        content ''
        position absolute
        top 50%
        right 0.5em
        width 0.45em
        height 0.45em
        margin-top -0.2em
        border-bottom 2px solid
        border-left 2px solid
        transform rotate(-45deg)

    .navbar-langs-list
      display none
      position absolute
      top 100%
      left 50%
      transform translateX(-50%)
      z-index 30
      padding 0.4em
      background white
      border 1px solid lightgrey - 5%
      border-radius 1em
      box-shadow 0 2px 4px rgba(10, 10, 10, 0.1)

      a.navbar-lang-item
        display block
        margin 0
        padding 0.3em 0
        text-align center

        &:hover
          color cgwiregreen

    &:hover
    &:focus-within
      .navbar-langs-list
        display block

html.has-dark-mode.theme-dark div.body header .navbar-langs-list
  background #36393F
  border-color #4E5159
</style>
