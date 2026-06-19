<template>
  <button
    type="button"
    :class="['base-btn', `base-btn-${variant}`, `base-btn-${size}`, { 'is-disabled': disabled }]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>()

defineEmits<{
  (e: 'click', event: MouseEvent): void
}>()
</script>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  outline: none;
  font-weight: 500;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.1s;
  font-family: inherit;
  white-space: nowrap;
}

.base-btn:active:not(.is-disabled) {
  transform: scale(0.97);
}

.base-btn.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.base-btn-sm {
  padding: 6px 12px;
  font-size: 13px;
}

.base-btn-md {
  padding: 10px 18px;
  font-size: 14px;
}

.base-btn-lg {
  padding: 14px 24px;
  font-size: 16px;
}

.base-btn-primary {
  background: var(--accent);
  color: #fff;
}

.base-btn-primary:hover:not(.is-disabled) {
  background: var(--accent-hover);
}

.base-btn-secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.base-btn-secondary:hover:not(.is-disabled) {
  background: var(--border);
}

.base-btn-ghost {
  background: transparent;
  color: var(--text-primary);
}

.base-btn-ghost:hover:not(.is-disabled) {
  background: var(--bg-secondary);
}

.base-btn-danger {
  background: var(--danger);
  color: #fff;
}

.base-btn-danger:hover:not(.is-disabled) {
  opacity: 0.9;
}
</style>
