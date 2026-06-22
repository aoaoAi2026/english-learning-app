/// <reference types="vite/client" />

import type { WordEntry } from '@/types'
import FlexSearch from 'flexsearch'

// ============================================================
// 动态懒加载机制
// --------------------------------------------------------------
// 使用 Vite 原生的 import.meta.glob 实现懒加载，按需加载单词数据。
// ============================================================

type DataModule = { WORDS: WordEntry[] }

// 使用懒加载模式（eager: false），只在需要时加载
const modules = import.meta.glob<DataModule>('./data/grade*Words-part*.ts', {
  eager: false,
})

const legacyModules = import.meta.glob<DataModule>(
  [
    './data/familyWords.ts',
    './data/dailyWords.ts',
    './data/colorNumberWords.ts',
    './data/schoolWords.ts',
    './data/foodWords.ts',
    './data/weatherWords.ts',
    './data/hobbyWords.ts',
    './data/travelWords.ts',
    './data/healthWords.ts',
    './data/techWords.ts',
    './data/environmentWords.ts',
    './data/cultureWords.ts',
    './data/advancedWords.ts',
    './data/vocabulary_bundle_A.ts',
    './data/grade3ExpansionWords.ts',
    './data/grade1Words.ts',
    './data/grade2Words.ts',
    './data/grade3Words.ts',
    './data/grade4Words.ts',
    './data/grade5Words.ts',
    './data/grade6Words.ts',
    './data/grade7Words.ts',
    './data/grade8Words.ts',
    './data/grade9Words.ts',
  ],
  { eager: false },
)

const sortedKeys = (m: Record<string, unknown>): string[] => Object.keys(m).sort()

// 缓存已加载的单词数据
let allWordsCache: WordEntry[] | null = null
const loadedModules = new Set<string>()

// 懒加载所有单词数据
async function loadAllWordsInternal(): Promise<WordEntry[]> {
  if (allWordsCache) return allWordsCache

  const words: WordEntry[] = []
  
  for (const key of sortedKeys(modules)) {
    if (!loadedModules.has(key)) {
      const mod = await modules[key]()
      if (mod && Array.isArray(mod.WORDS)) {
        words.push(...mod.WORDS)
      }
      loadedModules.add(key)
    }
  }
  
  for (const key of sortedKeys(legacyModules)) {
    if (!loadedModules.has(key)) {
      const mod = await legacyModules[key]()
      if (mod && Array.isArray(mod.WORDS)) {
        words.push(...mod.WORDS)
      }
      loadedModules.add(key)
    }
  }

  allWordsCache = words
  return words
}

// 按年级懒加载的映射
const gradeModules: Record<number, string[]> = {}

function buildGradeModuleMap() {
  const gradePattern = /grade(\d+)Words/
  for (const key of sortedKeys(modules)) {
    const match = key.match(gradePattern)
    if (match) {
      const grade = parseInt(match[1])
      if (!gradeModules[grade]) gradeModules[grade] = []
      gradeModules[grade].push(key)
    }
  }
}
buildGradeModuleMap()

const wordsByGradeCache = new Map<number, WordEntry[]>()

async function loadWordsByGradeInternal(grade: number): Promise<WordEntry[]> {
  const cached = wordsByGradeCache.get(grade)
  if (cached) return cached

  const words: WordEntry[] = []
  const gradeMods = gradeModules[grade] || []

  for (const key of gradeMods) {
    if (!loadedModules.has(key)) {
      const mod = await modules[key]()
      if (mod && Array.isArray(mod.WORDS)) {
        words.push(...mod.WORDS)
      }
      loadedModules.add(key)
    }
  }

  wordsByGradeCache.set(grade, words)
  return words
}

// ============================================================
// 全文搜索索引（懒加载）
// ============================================================

type SearchIndex = {
  add: (id: number, doc: string) => unknown
  search: (q: string, opts?: { limit?: number }) => unknown
}

let searchIndex: SearchIndex | null = null

async function buildSearchIndex(): Promise<SearchIndex> {
  const index = new FlexSearch.Index({
    tokenize: 'full',
    preset: 'default',
    cache: true,
  }) as unknown as SearchIndex
  
  const words = await loadAllWordsInternal()
  words.forEach((w, idx) => {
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
      (w.examTags || []).join(' '),
    ].join(' ')
    index.add(idx, doc)
  })
  return index
}

async function getSearchIndex(): Promise<SearchIndex> {
  if (!searchIndex) {
    searchIndex = await buildSearchIndex()
  }
  return searchIndex
}

// ============================================================
// 话题规范化：统一中英文不同写法为标准中文话题名
// ============================================================
const TOPIC_MAP: Record<string, string> = {
  '红色': '颜色', '蓝色': '颜色', '黄色': '颜色', '绿色': '颜色',
  '橙色': '颜色', '粉色': '颜色', '紫色': '颜色', '白色': '颜色',
  '黑色': '颜色', '棕色': '颜色',
  'color': '颜色', 'colors': '颜色', 'colour': '颜色',
  '数字': '数字', 'number': '数字', 'numbers': '数字',
  '家人': '家庭', 'family': '家庭', 'home': '家庭',
  '动物': '动物', 'animal': '动物', 'animals': '动物',
  '时间': '时间', 'time': '时间',
  '动作': '动作', 'action': '动作', 'actions': '动作',
  '食物': '食物', 'food': '食物', 'foods': '食物',
  '饮料': '饮料', 'drink': '饮料', 'drinks': '饮料',
  '学校': '学校', 'school': '学校', 'schools': '学校',
  '身体': '身体', 'body': '身体',
  '衣物': '衣物', 'clothing': '衣物', 'clothes': '衣物', 'cloth': '衣物',
  'place': '场所', 'places': '场所', '场所': '场所',
  'emotion': '情感', 'emotions': '情感', 'feeling': '情感', '情感': '情感',
  'weather': '天气', '天气': '天气',
  'nature': '自然', '自然': '自然',
  'health': '健康', 'healthy': '健康', '健康': '健康',
  'science': '科学', '科学': '科学',
  'sport': '运动', 'sports': '运动', '运动': '运动',
  'travel': '旅行', 'traveling': '旅行', '旅行': '旅行',
  'job': '职业', 'jobs': '职业', '职业': '职业',
  'transport': '交通', 'transportation': '交通', '交通': '交通',
  'daily': '日常', 'daily_life': '日常', '日常': '日常',
  'abstract': '抽象', 'abstract_noun': '抽象', '抽象': '抽象',
  'economy': '经济', 'economy_related': '经济', '经济': '经济',
  'history': '历史', '历史': '历史',
  'tech': '科技', 'technology': '科技', '科技': '科技',
  'academic': '学习', 'study': '学习', '学习': '学习',
  'advanced_vocab': '高级词汇', '高级词汇': '高级词汇',
  'festival': '节日', 'festivals': '节日', '节日': '节日',
}

export function normalizeTopic(raw: string | null | undefined): string {
  if (!raw) return ''
  const trimmed = raw.trim()
  return TOPIC_MAP[trimmed] || TOPIC_MAP[trimmed.toLowerCase()] || trimmed
}

// ============================================================
// 对外 API
// ============================================================

export async function getAllWords(): Promise<WordEntry[]> {
  return loadAllWordsInternal()
}

export async function getWordsByGrade(grade: number): Promise<WordEntry[]> {
  return loadWordsByGradeInternal(grade)
}

export async function getWordsByTopic(topic: string): Promise<WordEntry[]> {
  const words = await loadAllWordsInternal()
  const normalized = normalizeTopic(topic)
  return words.filter((w) => normalizeTopic(w.topicCategory) === normalized)
}

export async function getWordById(id: string): Promise<WordEntry | undefined> {
  const words = await loadAllWordsInternal()
  return words.find((w) => w.id === id)
}

export async function getWordTotalCount(): Promise<number> {
  const words = await loadAllWordsInternal()
  return words.length
}

export async function getSummaryByGrade(): Promise<{ grade: number; count: number }[]> {
  const words = await loadAllWordsInternal()
  const grades = new Set<number>()
  words.forEach((w) => grades.add(w.gradeLevel))
  return Array.from(grades)
    .sort((a, b) => a - b)
    .map((g) => ({ 
      grade: g, 
      count: words.filter(w => w.gradeLevel === g).length 
    }))
}

export async function searchWords(query: string, limit = 50): Promise<WordEntry[]> {
  const q = (query || '').trim()
  if (!q) return []
  
  const words = await loadAllWordsInternal()
  
  try {
    const index = await getSearchIndex()
    const matches = index.search(q, { limit: limit * 2 }) as unknown
    const ids = new Set<number>()
    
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
    
    if (Array.isArray(matches)) {
      walk(matches)
    }
    
    const lower = q.toLowerCase()
    const fallback = words.filter(
      (w) => w.word.toLowerCase().includes(lower) || w.definitionCN.includes(q),
    )
    fallback.forEach((w) => ids.add(words.indexOf(w)))
    
    const result: WordEntry[] = []
    for (const n of ids) {
      if (n >= 0 && n < words.length) result.push(words[n])
      if (result.length >= limit) break
    }
    return result
  } catch {
    const lower = q.toLowerCase()
    return words.filter(
      (w) => w.word.toLowerCase().includes(lower) || w.definitionCN.includes(q),
    ).slice(0, limit)
  }
}

export async function filterWords(options: {
  grade?: number
  topic?: string
  difficulty?: number
  partOfSpeech?: string
  examFrequency?: string
}): Promise<WordEntry[]> {
  const words = await loadAllWordsInternal()
  return words.filter((w) => {
    if (options.grade !== undefined && w.gradeLevel !== options.grade) return false
    if (options.topic && normalizeTopic(w.topicCategory) !== normalizeTopic(options.topic)) return false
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

// 同步版本（保持向后兼容，用于不需要异步的场景）
let syncWords: WordEntry[] = []
let syncLoaded = false

export function getAllWordsSync(): WordEntry[] {
  return syncWords
}

export function setSyncWords(words: WordEntry[]): void {
  syncWords = words
  syncLoaded = true
}

export function isSyncLoaded(): boolean {
  return syncLoaded
}