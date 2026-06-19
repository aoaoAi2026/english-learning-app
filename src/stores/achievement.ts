import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Achievement } from '@/types'
import { useVocabularyStore } from './vocabulary'

interface Milestone {
  id: string
  name: string
  description: string
  target: number
}

const MILESTONES: Milestone[] = [
  { id: 'word-100', name: '初露锋芒', description: '掌握 100 个单词', target: 100 },
  { id: 'word-300', name: '小有所成', description: '掌握 300 个单词', target: 300 },
  { id: 'word-500', name: '词汇达人', description: '掌握 500 个单词', target: 500 },
  { id: 'word-1000', name: '词汇大师', description: '掌握 1000 个单词', target: 1000 },
  { id: 'word-2000', name: '词汇王者', description: '掌握 2000 个单词', target: 2000 },
  { id: 'word-3000', name: '词汇之神', description: '掌握 3000 个单词', target: 3000 },
  { id: 'word-5000', name: '英语宇宙', description: '掌握 5000 个单词', target: 5000 }
]

const STORAGE_KEY = 'achievements'

function buildAchievements(): Achievement[] {
  return MILESTONES.map((m) => ({
    id: m.id,
    type: 'milestone',
    name: m.name,
    description: m.description,
    target: m.target,
    progress: 0
  }))
}

export const useAchievementStore = defineStore('achievement', () => {
  const achievements = ref<Achievement[]>(buildAchievements())
  const unlockedIds = ref<Set<string>>(new Set())

  function loadFromStorage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        const existing = buildAchievements()
        achievements.value = existing.map((a) => {
          const source = data?.achievements?.find((x: Achievement) => x.id === a.id)
          return source ? { ...a, ...source } : a
        })
        unlockedIds.value = new Set<string>(data?.unlockedIds || [])
      }
    } catch (_err) {
      // ignore
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          achievements: achievements.value,
          unlockedIds: Array.from(unlockedIds.value)
        })
      )
    } catch (_err) {
      // ignore
    }
  }

  function unlockAchievement(id: string) {
    if (unlockedIds.value.has(id)) return
    const target = achievements.value.find((a) => a.id === id)
    if (!target) return
    unlockedIds.value = new Set(unlockedIds.value).add(id)
    target.unlockedAt = Date.now()
    saveToStorage()
  }

  function getAchievements(): Achievement[] {
    return achievements.value.map((a) => ({ ...a, unlocked: unlockedIds.value.has(a.id) })) as Achievement[]
  }

  function updateFromVocabulary(count: number) {
    let changed = false
    achievements.value.forEach((a) => {
      if (a.type === 'milestone' && a.target !== undefined) {
        const next = Math.min(count, a.target)
        if (a.progress !== next) {
          a.progress = next
          changed = true
        }
        if (count >= a.target && !unlockedIds.value.has(a.id)) {
          unlockAchievement(a.id)
          changed = true
        }
      }
    })
    if (changed) saveToStorage()
  }

  const unlockedCount = computed(() => unlockedIds.value.size)

  loadFromStorage()

  const vocabulary = useVocabularyStore()
  watch(
    () => vocabulary.masteredCount,
    (count) => {
      updateFromVocabulary(count)
    },
    { immediate: true }
  )

  return {
    achievements,
    unlockedIds,
    unlockedCount,
    unlockAchievement,
    getAchievements
  }
})
