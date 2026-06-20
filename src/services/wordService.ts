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
import { GRADE3_EXPANSION_WORDS } from './data/grade3ExpansionWords'
import FlexSearch from 'flexsearch'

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
  ...ADVANCED_WORDS,
  ...GRADE3_EXPANSION_WORDS
]

const GRADE3_WORDS: WordEntry[] = [
  ...FAMILY_WORDS,
  ...DAILY_WORDS,
  ...COLOR_NUMBER_WORDS
]

type SearchIndex = {
  add: (id: number, doc: string) => unknown
  search: (q: string, opts?: { limit?: number }) => unknown
}

let searchIndex: SearchIndex | null = null

function buildSearchIndex(): SearchIndex {
  const index = new FlexSearch.Index({
    tokenize: 'full',
    preset: 'default',
    cache: true
  }) as unknown as SearchIndex
  ALL_WORDS.forEach((w, idx) => {
    const doc = [
      w.word,
      w.phoneticUK,
      w.phoneticUS,
      w.partOfSpeech,
      w.definitionCN,
      w.definitionEN || '',
      w.topicCategory,
      (w.collocations || []).join(' '),
      (w.synonyms || []).join(' '),
      (w.examTags || []).join(' ')
    ].join(' ')
    index.add(idx, doc)
  })
  return index
}

function getSearchIndex(): SearchIndex {
  if (!searchIndex) {
    searchIndex = buildSearchIndex()
  }
  return searchIndex
}

export function getAllWords(): WordEntry[] {
  return ALL_WORDS
}

export function getGrade3Words(): WordEntry[] {
  return GRADE3_WORDS
}

export function getWordsByGrade(grade: number): WordEntry[] {
  return ALL_WORDS.filter((w) => w.gradeLevel === grade)
}

export function getWordsByTopic(topic: string): WordEntry[] {
  return ALL_WORDS.filter((w) => w.topicCategory === topic)
}

export function getWordById(id: string): WordEntry | undefined {
  return ALL_WORDS.find((w) => w.id === id)
}

export function searchWords(query: string, limit = 50): WordEntry[] {
  const q = (query || '').trim()
  if (!q) return []
  try {
    const index = getSearchIndex()
    const matches = index.search(q, { limit: limit * 2 }) as unknown
    const ids = new Set<number>()
    if (Array.isArray(matches)) {
      function walk(arr: unknown[]) {
        for (const item of arr) {
          if (Array.isArray(item)) walk(item)
          else if (typeof item === 'number') ids.add(item)
          else if (typeof item === 'string') {
            const n = Number(item)
            if (!isNaN(n)) ids.add(n)
          }
        }
      }
      walk(matches)
    }
    const lower = q.toLowerCase()
    const fallback = ALL_WORDS.filter(
      (w) => w.word.toLowerCase().includes(lower) || w.definitionCN.includes(q)
    )
    fallback.forEach((w) => ids.add(Number(ALL_WORDS.indexOf(w))))
    const result: WordEntry[] = []
    for (const n of ids) {
      if (n >= 0 && n < ALL_WORDS.length) result.push(ALL_WORDS[n])
      if (result.length >= limit) break
    }
    return result
  } catch {
    const lower = q.toLowerCase()
    return ALL_WORDS.filter(
      (w) => w.word.toLowerCase().includes(lower) || w.definitionCN.includes(q)
    ).slice(0, limit)
  }
}

export function filterWords(options: {
  grade?: number
  topic?: string
  difficulty?: number
  partOfSpeech?: string
  examFrequency?: string
}): WordEntry[] {
  return ALL_WORDS.filter((w) => {
    if (options.grade !== undefined && w.gradeLevel !== options.grade) return false
    if (options.topic && w.topicCategory !== options.topic) return false
    if (options.difficulty !== undefined && w.difficulty !== options.difficulty) return false
    if (options.partOfSpeech && w.partOfSpeech !== options.partOfSpeech) return false
    if (options.examFrequency && w.examFrequency !== options.examFrequency) return false
    return true
  })
}

export function speak(word: string, accent: 'uk' | 'us' = 'us', rate = 0.9): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const u = new SpeechSynthesisUtterance(word)
  u.lang = accent === 'uk' ? 'en-GB' : 'en-US'
  u.rate = rate
  window.speechSynthesis.speak(u)
}
