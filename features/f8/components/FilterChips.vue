<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'\n
// Props contract: options (array of {label, value}), selected (array), onToggle (emit 'toggle')\ndefineProps({\n  options: {\n    type: Array,\n    required: true\n  },\n  selected: {\n    type: Array,\n    required: true\n  },\n  onToggle: {\n    type: Function,\n    required: true\n  }\n})\n\n// State for keyboard navigation focus\nconst chipRefs = ref<HTMLElement[]>([])\nlet previousFocusIndex = -1\n\nonMounted(() => {\n  // Set initial focus to first chip if any are selected or we have options\n  if (options.length > 0) {\n    previousFocusIndex = 0\n  }\n})\n</script>\n\n<template>\n  <div class="filter-chips" aria-label="Strain filters">\n    <!-- Skip link target for when no chips -->\n    <button
      class="skip-chip"
      aria-hidden="true"
      @focus="previousFocusIndex = 0"
    >Skip chips</button>\n\n    <div
      class="chip-group"
      role="radiogroup"
      aria-label="Filter by strain type"
      :aria-controls="`filter-controls-${selected.length}`"
    >\n      {{ options.map((opt, idx) => (\n        <button
          key="opt-${opt.value}"
          class="chip"
          :tabindex="-1"
          role="button"
          :aria-checked="selected.includes(opt.value)"
          :aria-selected="selected.includes(opt.value)"
          :aria-controls="`filter-controls-${selected.length}`"
          :data-value="opt.value"
          :data-index="idx"
          @click="toggleChip(opt.value)"
          @keydown="handleKeydown"
          :style="{ minWidth: '120px', minHeight: '44px', padding: '8px 12px' }"
        >\n          {{ opt.label }}\n        </button>\n      ))}}\n    </div>\n  </div>\n\n  <!-- Focus indicator overlay for keyboard nav -->\n  <div
    v-if="previousFocusIndex >= 0 && options.length > 0"
    class="focus-ring"
    :style="{\n      position: 'absolute',\n      left: 0,\n      top: 0,\n      width: 'calc(100% - 24px)',\n      height: '44px',\n      border: '2px solid #e8a14c',\n      pointerEvents: 'none',\n      zIndex: 1000\n    }"
  ></div>\n</template>\n\n<script setup lang="ts">\nfunction toggleChip(value: string) {\n  onToggle(value)\n}\n\nfunction handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || e.key === 'Space') {
    e.preventDefault()
    toggleChip(e.currentTarget!.dataset.value ?? '')
  }\n  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault()
    const next = (previousFocusIndex + 1) % options.length
    previousFocusIndex = next
    if (chipRefs.value[next]) {
      chipRefs.value[next].focus()
    }
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault()
    const prev = (previousFocusIndex - 1 + options.length) % options.length
    previousFocusIndex = prev
    if (chipRefs.value[prev]) {
      chipRefs.value[prev].focus()
    }
  }
}\n\n// Auto-focus first chip when component mounts if none selected\nwatch(() => selected, (newSel) => {\n  if (newSel.length === 0 && options.length > 0) {
    previousFocusIndex = 0
  }
})\n</script>\n\n<style scoped>
.filter-chips {
  font-family: system-ui, sans-serif;
  display: flex;
  gap: 8px;
  margin-top: 12px;
}\n.chip-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-start;
}\n.chip {
  box-sizing: border-box;
  min-height: 44px;
  min-width: 120px;
  padding: 8px 12px;
  font-size: 0.9rem;
  font-family: inherit;
  color: #78350f;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  position: relative;
}\n.chip:focus-visible {
  outline: 2px solid #e8a14c;
  outline-offset: 2px;
  background: #f3e8d8;
}\n.chip:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}\n.chip[aria-selected="true"] {
  border-color: #e8a14c;
  background: #f3e8d8;
  font-weight: 500;
}\n.chip:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}\n.focus-ring {
  pointer-events: none;
  box-shadow: 0 0 0 2px #e8a14c;
}
.skip-chip {
  position: absolute;
  left: -999px;
  top: auto;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}\n.skip-chip:focus-visible {
  left: 12px;
  top: 12px;
  width: auto;
  height: auto;
  height: 44px;
  width: auto;
  background: #fff;
  border: 2px solid #e8a14c;
}\n</style>\n