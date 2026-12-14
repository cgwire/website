<script setup>
defineProps({
  question: String,
  answer: String
})
const isExpanded = ref(false)
</script>

<template>
  <div class="faq-item">
    <button
      type="button"
      class="question"
      :aria-expanded="isExpanded"
      @click="isExpanded = !isExpanded"
    >
      {{ question }}
      <span class="expand" v-if="!isExpanded">+</span>
      <span class="contract" v-else>−</span>
    </button>
    <p class="answer" v-show="isExpanded">{{ answer }}</p>
  </div>
</template>

<style scoped>
/* The box itself is styled by pages/faq.css. */

/* A real button for keyboard users: undo the native button look. */
button.question {
  display: block;
  font: inherit;
  text-align: left;
  width: 100%;
  cursor: pointer;
}

.expand,
.contract {
  text-align: center;
}

.answer {
  margin-bottom: 2rem;
  font-size: 1rem;
}
</style>
