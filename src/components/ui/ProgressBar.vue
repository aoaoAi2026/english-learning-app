<template>
  <div class="progress-wrapper">
    <div v-if="label" class="progress-label">
      <span>{{ label }}</span>
      <span>{{ displayValue }}%</span>
    </div>
    <div class="progress-bar">
      <div
        class="progress-fill"
        :style="{
          width: `${displayValue}%`,
          background: fillColor
        }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    label?: string
    color?: string
  }>(),
  {
    label: '',
    color: ''
  }
)

const displayValue = computed(() => Math.max(0, Math.min(100, Math.round(props.value))))

const fillColor = computed(() => {
  if (props.color) return props.color
  return 'var(--accent)'
})
</script>

<style scoped>
.progress-wrapper {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--bg-secondary);
  border-radius: 9999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 9999px;
  transition: width 0.4s ease;
}
</style>
