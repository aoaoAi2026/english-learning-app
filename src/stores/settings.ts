import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { UserSettings } from '@/types'

const STORAGE_KEY = 'settings'
const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  fontSize: 'medium',
  accentType: 'uk',
  speechRate: 1.0,
  dailyWordGoal: 10,
  dailyStudyTime: 30
}

function loadFromStorage(): UserSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
    }
  } catch (_err) {
    // ignore parse errors
  }
  return { ...DEFAULT_SETTINGS }
}

function clampSpeechRate(value: number): number {
  return Math.max(0.5, Math.min(2.0, value))
}

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref<UserSettings>(loadFromStorage())

  watch(
    settings,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch (_err) {
        // ignore
      }
    },
    { deep: true }
  )

  function updateSettings(partial: Partial<UserSettings>) {
    settings.value = { ...settings.value, ...partial }
  }

  function toggleTheme() {
    const order: UserSettings['theme'][] = ['light', 'dark', 'sunset', 'night', 'rainbow', 'auto']
    const idx = order.indexOf(settings.value.theme)
    settings.value.theme = order[(idx + 1) % order.length]
  }

  function setAccentType(accentType: UserSettings['accentType']) {
    settings.value.accentType = accentType
  }

  function setSpeechRate(rate: number) {
    settings.value.speechRate = clampSpeechRate(rate)
  }

  return {
    settings,
    updateSettings,
    toggleTheme,
    setAccentType,
    setSpeechRate
  }
})
