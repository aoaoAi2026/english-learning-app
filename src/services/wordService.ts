/// <reference types="vite/client" />

import type { WordEntry } from '@/types'
import { FAMILY_WORDS } from './data/familyWords'
import { DAILY_WORDS } from './data/dailyWords'
import { COLOR_NUMBER_WORDS } from './data/colorNumberWords'
import { SCHOOL_WORDS } from './data/schoolWords'
import { FOOD_WORDS } from './data/foodWords'
import { WEATHER_WORDS } from './data/weatherWords'
import { HOBBY_WORDS } from './data/hobbyWords'
import { TRAVEL_WORDS } from './data/travelWords'
import { HEALTH_WORDS } from './data/healthWords'
import { TECH_WORDS } from './data/techWords'
import { ENVIRONMENT_WORDS } from './data/environmentWords'
import { CULTURE_WORDS } from './data/cultureWords'
import { GRADE8_WORDS } from './data/grade8Words'
import { GRADE9_WORDS } from './data/grade9Words'
import { ADVANCED_WORDS } from './data/advancedWords'

const ALL_WORDS: WordEntry[] = [
  ...FAMILY_WORDS,
  ...DAILY_WORDS,
  ...COLOR_NUMBER_WORDS,
  ...SCHOOL_WORDS,
  ...FOOD_WORDS,
  ...WEATHER_WORDS,
  ...HOBBY_WORDS,
  ...TRAVEL_WORDS,
  ...HEALTH_WORDS,
  ...TECH_WORDS,
  ...ENVIRONMENT_WORDS,
  ...CULTURE_WORDS,
  ...GRADE8_WORDS,
  ...GRADE9_WORDS,
  ...ADVANCED_WORDS
]

const GRADE3_WORDS: WordEntry[] = [
  ...FAMILY_WORDS,
  ...DAILY_WORDS,
  ...COLOR_NUMBER_WORDS
]

export function getAllWords(): WordEntry[] {
  return ALL_WORDS
}

export function getGrade3Words(): WordEntry[] {
  return GRADE3_WORDS
}

export function getWordsByGrade(grade: number): WordEntry[] {
  return ALL_WORDS.filter(w => w.gradeLevel === grade)
}

export function getWordsByTopic(topic: string): WordEntry[] {
  return ALL_WORDS.filter(w => w.topicCategory === topic)
}

export function getWordById(id: string): WordEntry | undefined {
  return ALL_WORDS.find(w => w.id === id)
}

export function searchWords(query: string): WordEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return []
  return ALL_WORDS.filter(w =>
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
