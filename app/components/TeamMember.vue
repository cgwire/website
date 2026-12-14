<template>
  <div class="tile is-vertical ppl">
    <div class="ppl-image">
      <NuxtImg :src="'/images/team/' + member.key + '.png'" alt="" />
    </div>
    <div class="ppl-id">
      <h3 class="ppl-id-name">{{ member.name }}</h3>
      <p class="ppl-id-role">{{ member.role }}</p>
    </div>
    <div class="ppl-description">
      <p>
        {{ member.description }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  member: Object
})
</script>

<style scoped>
.ppl {
  background: var(--surface-blue);
  border-radius: 20px;
  margin: 1em;
}

img {
  box-shadow: 0 0 4px #b4b8bf;
}
</style>
