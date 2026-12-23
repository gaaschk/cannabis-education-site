<script setup lang="ts">
import { computed } from 'vue'

defineProps({
  strain: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="strain-card" role="article" tabindex="0">
    <img
      class="strain-image"
      :src="/images/' + strain.strain_name.toLowerCase().replace(/ /g, '-') + '.jpg'"
      :alt="strain.image_alt || strain.strain_name + ' illustration'"
    />
    <div class="strain-info">
      <h3 class="strain-name">{{ strain.strain_name }}</h3>
      <p class="strain-type">Type: {{ strain.type }}</p>
      <p class="strain-thc">THC range: {{ strain.thc_range }}</p>
      <p class="strain-cbd">CBD range: {{ strain.cbd_range }}</p>
      <p class="strain-effects">Effects: {{ strain.effects ? strain.effects.join(', ') : 'None listed' }}</p>
      <p v-if="!strain.terpenes || strain.terpenes.length === 0" class="terpene-none">Terpene notes: none listed</p>
      <p v-else>Terpenes: {{ strain.terpenes.join(', ') }}</p>
      <p class="strain-description">{{ strain.description }}</p>
    </div>
  </article>
</template>

<style scoped>
.strain-card {
  border: 2px solid #e2e8f0;
  border-radius: 0.5rem;
  padding: 1rem;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  outline: none;
}
.strain-card:focus-visible {
  outline: 2px solid #e8a14c;
  outline-offset: 2px;
  background: #f3e8d8;
}
.strain-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}
.strain-name {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}
.strain-type, .strain-thc, .strain-cbd {
  margin: 0.25rem 0;
  font-size: 0.875rem;
  color: #666666;
}
.terpene-none {
  margin: 0;
  font-size: 0.875rem;
  color: #666666;
}
.strain-effects, .strain-description {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
}
</style>