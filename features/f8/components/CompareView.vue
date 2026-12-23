<script setup lang="ts">
import { computed } from 'vue'
import CompareCard from './CompareCard.vue'

defineProps({
  strains: {
    type: Array,
    required: true
  }
})

// Silently cap selection at 3 strains
const cappedStrains = computed(() => strains.value.slice(0, 3))
</script>

<template>
  <section class="compare-view" aria-labelledby="compare-title">
    <h2 id="compare-title">Compare strains</h2>
    <p class="compare-caption">
      Compare {{ cappedStrains.length }} strains selected
    </p>
    <div class="compare-cards" role="tablist">
      <CompareCard
        v-for="strain in cappedStrains"
        :key="strain.strain_name"
        :strain="strain"
        @remove="($emit('remove', $index))"
      />
      <!-- Inert placeholder slots for remaining capacity -->
      <div
        v-for="i in 3 - cappedStrains.length"
        :key="i"
        class="compare-card placeholder"
        aria-disabled="true"
        tabindex="-1"
      >
        Add a strain
      </div>
    </div>
  </section>
</template>

<style scoped>
.compare-view {
  padding: 1rem;
  max-width: 100%;
}
.compare-caption {
  margin: 0.5rem 0;
  font-size: 0.875rem;
  color: #666;
}
.compare-cards {
  display: grid;
  gap: 1rem;
}
.compare-card {
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  padding: 1rem;
  min-height: 120px;
  outline: none;
}
.compare-card:focus-visible {
  outline: 2px solid #e8a14c;
  outline-offset: 2px;
}
.compare-card.placeholder {
  background: #f8fafc;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>