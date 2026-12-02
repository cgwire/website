<!-- A wide markdown table scrolls inside its own box instead of making the
     whole page wider than a phone screen (privacy page). -->
<template>
  <div class="table-scroll">
    <table>
      <slot />
    </table>
  </div>
</template>

<style scoped>
/* The table is alone in the box, so Bulma gives it no bottom margin. */
.table-scroll {
  margin-bottom: 1em;
  overflow-x: auto;
}
</style>
