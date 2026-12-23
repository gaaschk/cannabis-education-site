<script setup lang="ts">
// No props: the disclaimer is identical on every page.
</script>

<template>
  <aside class="disclaimer" role="alert" aria-label="Educational content disclaimer">
    <p class="disclaimer__text">This is educational content, not medical advice.</p>
  </aside>
</template>

<style scoped>
.disclaimer {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: 12px 16px;
  background: #fffbeb; /* light warm background */
  border: 1px solid #b45309; /* >=3:1 UI boundary against text */
  border-radius: 8px;
  color: #78350f; /* ~8.8:1 on #fffbeb (WCAG AA) */
}

.disclaimer__text {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
}
</style>
