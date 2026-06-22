import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { WordEntry, WordMastery } from '@/types'
import {
  getWordsByGrade, getWordsByTopic, saveCachedWordList, saveMastery, getCachedWordList, getAllMasteries,
  getAllWords, getAllWordsSync, setSyncWords, normalizeTopic
} from '@/services'

const MASTERY_LEVEL = 4
const DAY_MS = 24 * 60 * 60 * 1000

function createEmptyMastery(wordId: string): WordMastery {
  return {
    wordId,
    level: 0,
    correctCount: 0,
    wrongCount: 0,
    lastReviewDate: 0,
    nextReviewDate: 0,
    easeFactor: 2.5,
    interval: 0,
    pronunciationScoreHistory: [],
    spellingAccuracy: 0,
    errorTypes: []
  }
}

function clampLevel(level: number): WordMastery['level'] {
  const clamped = Math.max(0, Math.min(5, Math.round(level)))
  return clamped as WordMastery['level']
}

function sm2Update(mastery: WordMastery, correct: boolean): { easeFactor: number; interval: number; level: number; nextReviewDate: number } {
  const quality = correct ? 4 : 1
  let easeFactor = Math.max(1.3, mastery.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
  let interval = mastery.interval

  if (correct) {
    if (interval === 0) {
      interval = 1
    } else if (interval === 1) {
      interval = 6
    } else {
      interval = Math.round(interval * easeFactor)
    }
  } else {
    interval = 1
  }

  const levelDelta = correct ? mastery.level + 1 : Math.max(0, mastery.level - 1)
  return {
    easeFactor,
    interval,
    level: clampLevel(levelDelta),
    nextReviewDate: Date.now() + interval * DAY_MS
  }
}

const FAVORITES_KEY = 'english-learning-app:favorites'
const PRESET_TAGS = ['易错词', '作文高级词', '听力常考词']

function loadFavorites(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // noop
  }
  return {}
}

function saveFavorites(data: Record<string, string[]>): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(data))
  } catch {
    // noop
  }
}

export const useVocabularyStore = defineStore('vocabulary', () => {
  const words = ref<WordEntry[]>([])
  const mastery = ref<Record<string, WordMastery>>({})
  const currentWordId = ref<string | null>(null)
  const loading = ref(false)
  const favorites = ref<Record<string, string[]>>(loadFavorites())
  const favoriteTags = ref<string[]>([...PRESET_TAGS])

  const masteredCount = computed(() => {
    return Object.values(mastery.value).filter((m) => m.level >= MASTERY_LEVEL).length
  })

  const learnedCount = computed(() => Object.keys(mastery.value).length)

  const favoriteCount = computed(() => Object.keys(favorites.value).length)

  const wordsByTopic = computed(() => {
    const map: Record<string, WordEntry[]> = {}
    for (const word of words.value) {
      const t = normalizeTopic(word.topicCategory)
      if (!t) continue
      if (!map[t]) map[t] = []
      map[t].push(word)
    }
    return map
  })

  const wordsByGrade = computed(() => {
    const map: Record<number, WordEntry[]> = {}
    for (const word of words.value) {
      if (!map[word.gradeLevel]) map[word.gradeLevel] = []
      map[word.gradeLevel].push(word)
    }
    return map
  })

  const masteredByGrade = computed(() => {
    const map: Record<number, number> = {}
    const masteryData = mastery.value
    const allWords = words.value
    for (const word of allWords) {
      if (!map[word.gradeLevel]) map[word.gradeLevel] = 0
    }
    for (const word of allWords) {
      const m = masteryData[word.id]
      if (m && m.level >= MASTERY_LEVEL) {
        map[word.gradeLevel] = (map[word.gradeLevel] || 0) + 1
      }
    }
    return map
  })

  const totalByGrade = computed(() => {
    const map: Record<number, number> = {}
    for (const word of words.value) {
      map[word.gradeLevel] = (map[word.gradeLevel] || 0) + 1
    }
    return map
  })

  const dailyReviewWords = computed(() => {
    const now = Date.now()
    return words.value.filter((w) => {
      const m = mastery.value[w.id]
      return m && m.nextReviewDate > 0 && m.nextReviewDate <= now
    })
  })

  const newWords = computed(() => {
    return words.value.filter((w) => !mastery.value[w.id])
  })

  const favoriteWords = computed(() => {
    const ids = new Set(Object.keys(favorites.value))
    return words.value.filter((w) => ids.has(w.id))
  })

  async function loadInitial() {
    if (loading.value) return
    
    loading.value = true
    try {
      // 先尝试从缓存加载
      const cached = await getCachedWordList()
      const savedMastery = await getAllMasteries()
      
      if (cached.length > 0) {
        words.value = cached
        setSyncWords(cached)
      }
      
      mastery.value = savedMastery.reduce<Record<string, WordMastery>>((acc: Record<string, WordMastery>, m: WordMastery) => {
        acc[m.wordId] = m
        return acc
      }, {})
    } finally {
      loading.value = false
    }
  }

  async function loadWords(grade?: number, topic?: string) {
    if (loading.value) return
    
    loading.value = true
    try {
      let result: WordEntry[]
      if (grade !== undefined) {
        result = await getWordsByGrade(grade)
      } else if (topic !== undefined) {
        result = await getWordsByTopic(topic)
      } else {
        result = await getAllWords()
        setSyncWords(result)
      }
      words.value = result
      await saveCachedWordList(result)
      
      const savedMastery = await getAllMasteries()
      mastery.value = savedMastery.reduce<Record<string, WordMastery>>((acc: Record<string, WordMastery>, m: WordMastery) => {
        acc[m.wordId] = m
        return acc
      }, {})
    } finally {
      loading.value = false
    }
  }

  async function loadAllWords() {
    if (loading.value) return
    
    loading.value = true
    try {
      const result = await getAllWords()
      words.value = result
      setSyncWords(result)
      
      const savedMastery = await getAllMasteries()
      mastery.value = savedMastery.reduce<Record<string, WordMastery>>((acc: Record<string, WordMastery>, m: WordMastery) => {
        acc[m.wordId] = m
        return acc
      }, {})
    } finally {
      loading.value = false
    }
  }

  function selectWord(id: string) {
    currentWordId.value = id
  }

  async function reviewWord(wordId: string, correct: boolean, pronunciationScore?: number) {
    const existing = mastery.value[wordId] || createEmptyMastery(wordId)
    const updated = sm2Update(existing, correct)
    const next: WordMastery = {
      ...existing,
      level: clampLevel(updated.level),
      easeFactor: updated.easeFactor,
      interval: updated.interval,
      nextReviewDate: updated.nextReviewDate,
      lastReviewDate: Date.now(),
      correctCount: existing.correctCount + (correct ? 1 : 0),
      wrongCount: existing.wrongCount + (correct ? 0 : 1),
      pronunciationScoreHistory:
        pronunciationScore !== undefined
          ? [...existing.pronunciationScoreHistory, { date: Date.now(), score: pronunciationScore }]
          : existing.pronunciationScoreHistory
    }
    mastery.value = { ...mastery.value, [wordId]: next }
    await saveMastery(next)
  }

  function getDailyWords(goal = 10): { review: WordEntry[]; fresh: WordEntry[] } {
    const review = dailyReviewWords.value
    const fresh = newWords.value.slice(0, Math.max(0, goal - review.length))
    return { review, fresh }
  }

  function isFavorite(wordId: string): boolean {
    return !!favorites.value[wordId]
  }

  function getFavoriteTags(wordId: string): string[] {
    return favorites.value[wordId] || []
  }

  function toggleFavorite(wordId: string, tag = '收藏'): void {
    const next = { ...favorites.value }
    if (next[wordId]) {
      delete next[wordId]
    } else {
      next[wordId] = [tag]
      if (!favoriteTags.value.includes(tag)) {
        favoriteTags.value = [...favoriteTags.value, tag]
      }
    }
    favorites.value = next
    saveFavorites(next)
  }

  function setFavoriteTags(wordId: string, tags: string[]): void {
    const next = { ...favorites.value }
    if (tags.length === 0) {
      delete next[wordId]
    } else {
      next[wordId] = tags
      const existing = new Set(favoriteTags.value)
      tags.forEach((t) => existing.add(t))
      favoriteTags.value = Array.from(existing)
    }
    favorites.value = next
    saveFavorites(next)
  }

  function addFavoriteTag(tag: string): void {
    if (!favoriteTags.value.includes(tag)) {
      favoriteTags.value = [...favoriteTags.value, tag]
    }
  }

  function removeFavoriteTag(tag: string): void {
    favoriteTags.value = favoriteTags.value.filter((t) => t !== tag)
    const next = { ...favorites.value }
    for (const id of Object.keys(next)) {
      const filtered = next[id].filter((t) => t !== tag)
      if (filtered.length === 0) {
        delete next[id]
      } else {
        next[id] = filtered
      }
    }
    favorites.value = next
    saveFavorites(next)
  }

  function getMastery(wordId: string): WordMastery | undefined {
    return mastery.value[wordId]
  }

  function getMasteryLevel(wordId: string): number {
    return mastery.value[wordId]?.level ?? 0
  }

  function isMasteredWord(wordId: string): boolean {
    const m = mastery.value[wordId]
    return m ? m.level >= MASTERY_LEVEL : false
  }

  function getWordById(wordId: string): WordEntry | undefined {
    return words.value.find((w) => w.id === wordId)
  }

  // 延迟初始化，不在定义时立即调用
  let initialized = false
  
  async function init() {
    if (initialized) return
    initialized = true
    await loadInitial()
  }

  return {
    words,
    mastery,
    currentWordId,
    loading,
    masteredCount,
    learnedCount,
    favoriteCount,
    wordsByTopic,
    wordsByGrade,
    masteredByGrade,
    totalByGrade,
    dailyReviewWords,
    newWords,
    favoriteWords,
    favorites,
    favoriteTags,
    loadWords,
    loadAllWords,
    selectWord,
    reviewWord,
    getDailyWords,
    isFavorite,
    getFavoriteTags,
    toggleFavorite,
    setFavoriteTags,
    addFavoriteTag,
    removeFavoriteTag,
    getMastery,
    getMasteryLevel,
    isMasteredWord,
    getWordById,
    init,
    // 同步版本获取已加载的数据
    getAllWordsSync
  }
})