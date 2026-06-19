import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { WordEntry, WordMastery } from '@/types'
import {
  getWordsByGrade, getWordsByTopic, saveCachedWordList, saveMastery, getCachedWordList, getAllMasteries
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

export const useVocabularyStore = defineStore('vocabulary', () => {
  const words = ref<WordEntry[]>([])
  const mastery = ref<Record<string, WordMastery>>({})
  const currentWordId = ref<string | null>(null)
  const loading = ref(false)

  const masteredCount = computed(() => {
    return Object.values(mastery.value).filter((m) => m.level >= MASTERY_LEVEL).length
  })

  const wordsByTopic = computed(() => {
    const map: Record<string, WordEntry[]> = {}
    for (const word of words.value) {
      if (!map[word.topicCategory]) map[word.topicCategory] = []
      map[word.topicCategory].push(word)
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

  async function loadInitial() {
    loading.value = true
    try {
      const cached = await getCachedWordList()
      const savedMastery = await getAllMasteries()
      if (cached.length > 0) {
      words.value = cached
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
    loading.value = true
    try {
      let result: WordEntry[]
      if (grade !== undefined) {
      result = getWordsByGrade(grade)
      } else if (topic !== undefined) {
        result = getWordsByTopic(topic)
      } else {
      result = []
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

  function getDailyWords(): WordEntry[] {
    const review = dailyReviewWords.value
    const fresh = newWords.value
    return [...review, ...fresh]
  }

  loadInitial()

  return {
    words,
    mastery,
    currentWordId,
    loading,
    masteredCount,
    wordsByTopic,
    wordsByGrade,
    dailyReviewWords,
    newWords,
    loadWords,
    selectWord,
    reviewWord,
    getDailyWords
  }
})
