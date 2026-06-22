<template>
  <div id="app-root">
    <AppLayout />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import AppLayout from './components/layout/AppLayout.vue'
import { useSettingsStore } from './stores'

const settingsStore = useSettingsStore()

const themeClass = computed(() => {
  if (settingsStore.settings.theme === 'auto') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return settingsStore.settings.theme
})

function applyTheme() {
  document.body.classList.remove('light', 'dark', 'sunset', 'night', 'rainbow')
  document.body.classList.add(themeClass.value)
}

onMounted(() => {
  applyTheme()
})

watch(themeClass, () => {
  applyTheme()
})
</script>

<style>
#app-root {
  min-height: 100vh;
}
</style>
