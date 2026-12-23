<script setup lang="ts">
// No props: the skip link is identical on every page.
// Anchor behavior (hash + scroll) is left intact; the click handler additionally
// moves keyboard focus onto #main-content so the target becomes the new focus.
function handleActivate() {
  const target = document.getElementById('main-content')
  if (!target) return
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: false })
}
</script>

<template>
  <a class="skip-link visually-hidden" href="#main-content" @click="handleActivate">Skip to main content</a>
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.skip-link:focus,
.skip-link:focus-visible {
  position: fixed;
  left: 8px;
  top: 8px;
  width: auto;
  height: auto;
  min-width: 44px;
  min-height: 44px;
  overflow: visible;
  clip-path: none;
  white-space: normal;
  padding: 12px 16px;
  font-size: 1rem;
  line-height: 1.4;
  font-weight: 600;
  color: #ffffff;
  background: #78350f;
  border: 2px solid #ffffff;
  border-radius: 6px;
  text-decoration: none;
  z-index: 1000;
}

@media (prefers-reduced-motion: reduce) {
  .skip-link { transition: none; }
}
</style>
