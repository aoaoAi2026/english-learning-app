import type { WordEntry, WordMastery } from '@/types'

const INITIAL_EASE_FACTOR = 2.5
const MIN_EASE_FACTOR = 1.3
const DAY_MS = 24 * 60 * 60 * 1000

function clampQuality(quality: number): number {
  return Math.max(0, Math.min(5, quality))
}

function todayStart(): number {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return now.getTime()
}

export function calculateNextReview(mastery: WordMastery, quality: number): Partial<WordMastery> {
  const q = clampQuality(Math.floor(quality))
  const now = Date.now()

  let easeFactor = mastery.easeFactor || INITIAL_EASE_FACTOR
  let interval = mastery.interval || 0
  let level = mastery.level || 0

  if (q < 3) {
    level = 0
    interval = 1
    easeFactor = Math.max(MIN_EASE_FACTOR, easeFactor - 0.2)
  } else {
    if (level === 0) {
      interval = 1
    } else if (level === 1) {
      interval = 6
    } else {
      interval = Math.max(1, Math.round(interval * easeFactor))
    }
    level = Math.min(5, level + 1)
    easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    easeFactor = Math.max(MIN_EASE_FACTOR, easeFactor)
  }

  const nextReviewDate = todayStart() + interval * DAY_MS

  return {
    level: level as WordMastery['level'],
    easeFactor: Math.round(easeFactor * 100) / 100,
    interval,
    lastReviewDate: now,
    nextReviewDate,
    correctCount: mastery.correctCount + (q >= 3 ? 1 : 0),
    wrongCount: mastery.wrongCount + (q < 3 ? 1 : 0)
  }
}

export function shouldReviewToday(mastery: WordMastery): boolean {
  const startOfDay = todayStart()
  const endOfDay = startOfDay + DAY_MS - 1
  return mastery.nextReviewDate <= endOfDay
}

interface WordsForToday {
  review: WordEntry[]
  new: WordEntry[]
}

export function getWordsForToday(words: WordEntry[], masteries: WordMastery[]): WordsForToday {
  const masteryMap = new Map(masteries.map((m) => [m.wordId, m]))
  const review: WordEntry[] = []
  const newWords: WordEntry[] = []

  for (const word of words) {
    const mastery = masteryMap.get(word.id)
    if (!mastery || mastery.level === 0) {
      newWords.push(word)
    } else if (shouldReviewToday(mastery)) {
      review.push(word)
    }
  }

  return {
    review,
    new: newWords
  }
}
