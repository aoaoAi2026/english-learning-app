/// <reference types="vite/client" />

import type { WordEntry } from '@/types'
import { FAMILY_WORDS } from './data/familyWords'
import { DAILY_WORDS } from './data/dailyWords'
import { COLOR_NUMBER_WORDS } from './data/colorNumberWords'

const GRADE3_WORDS: WordEntry[] = [
  ...FAMILY_WORDS,
  ...DAILY_WORDS,
  ...COLOR_NUMBER_WORDS
]

export function getAllWords(): WordEntry[] {
  return GRADE3_WORDS
}

export function getGrade3Words(): WordEntry[] {
  return GRADE3_WORDS
}

export function getWordsByGrade(grade: number): WordEntry[] {
  return GRADE3_WORDS.filter(w => w.gradeLevel === grade)
}

export function getWordsByTopic(topic: string): WordEntry[] {
  return GRADE3_WORDS.filter(w => w.topicCategory === topic)
}

export function getWordById(id: string): WordEntry | undefined {
  return GRADE3_WORDS.find(w => w.id === id)
}

export function searchWords(query: string): WordEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return []
  return GRADE3_WORDS.filter(w =>
    w.word.toLowerCase().includes(q) ||
    w.definitionCN.includes(query)
  )
}

export function speak(word: string, accent: 'uk' | 'us' = 'us', rate = 0.9): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const u = new SpeechSynthesisUtterance(word)
  u.lang = accent === 'uk' ? 'en-GB' : 'en-US'
  u.rate = rate
  window.speechSynthesis.speak(u)
}
