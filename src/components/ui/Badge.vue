<template>
  <span class="badge" :style="badgeStyle">{{ text }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    text: string
    color?: string
  }>(),
  {
    color: ''
  }
)

const badgeStyle = computed(() => {
  if (!props.color) return {}
  if (props.color === 'primary') {
    return { background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)' }
  }
  if (props.color === 'secondary') {
    return { background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }
  }
  if (props.color === 'success') {
    return { background: 'color-mix(in srgb, var(--success) 18%, transparent)', color: 'var(--success)' }
  }
  if (props.color === 'warning') {
    return { background: 'color-mix(in srgb, var(--warning) 18%, transparent)', color: 'var(--warning)' }
  }
  if (props.color === 'danger') {
    return { background: 'color-mix(in srgb, var(--danger) 18%, transparent)', color: 'var(--danger)' }
  }
  return { background: props.color, color: '#fff' }
})
</script>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--accent) 15%, transparent);
  color: var(--accent);
  white-space: nowrap;
}
</style>
