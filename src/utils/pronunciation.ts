import type { SpeechScore, MispronouncedWord } from '@/types'
import { wordLevelLevenshtein, findMispronouncedWords, levenshtein } from './levenshtein'

export interface PronunciationEvalResult {
  score: SpeechScore
  details: {
    expectedWords: string[]
    actualWords: string[]
    wordAccuracies: number[]
  }
}

export function evaluatePronunciation(expected: string, actual: string): PronunciationEvalResult {
  const expectedWords = expected.toLowerCase().trim().split(/\s+/).filter(w => w.length > 0)
  const actualWords = actual.toLowerCase().trim().split(/\s+/).filter(w => w.length > 0)

  const completenessScore = calculateCompleteness(expectedWords, actualWords)
  const accuracyScore = calculateAccuracy(expectedWords, actualWords)
  const fluencyScore = calculateFluency(expected, actual)

  const overall = Math.round((completenessScore * 0.3 + accuracyScore * 0.5 + fluencyScore * 0.2))
  const mispronounced = findMispronouncedWords(expected, actual).map(word => {
    const error: MispronouncedWord = {
      word,
      expected: word,
      actual: '',
      errorType: 'pronunciation' as const
    }
    return error
  })

  const wordAccuracies = expectedWords.map(ew => {
    const matches = actualWords.map(aw => {
      const sim = 1 - levenshtein(ew, aw) / Math.max(ew.length, aw.length)
      return sim
    })
    return matches.length > 0 ? Math.max(...matches) : 0
  })

  const result: PronunciationEvalResult = {
    score: {
      overall,
      completeness: completenessScore,
      accuracy: accuracyScore,
      fluency: fluencyScore,
      mispronouncedWords: mispronounced
    },
    details: {
      expectedWords,
      actualWords,
      wordAccuracies
    }
  }

  return result
}

function calculateCompleteness(expectedWords: string[], actualWords: string[]): number {
  if (expectedWords.length === 0) return 100
  const wordLevel = wordLevelLevenshtein(expectedWords.join(' '), actualWords.join(' '))
  return Math.round(Math.max(0, Math.min(100, wordLevel.similarity * 100)))
}

function calculateAccuracy(expectedWords: string[], actualWords: string[]): number {
  if (expectedWords.length === 0) return 100

  let totalAccuracy = 0
  let matchedCount = 0

  for (const ew of expectedWords) {
    let bestMatch = 0
    for (const aw of actualWords) {
      const sim = 1 - levenshtein(ew, aw) / Math.max(ew.length, aw.length)
      if (sim > bestMatch) bestMatch = sim
    }
    totalAccuracy += bestMatch
    if (bestMatch > 0.7) matchedCount++
  }

  const avgAccuracy = (totalAccuracy / expectedWords.length) * 100
  return Math.round(Math.max(0, Math.min(100, avgAccuracy)))
}

function calculateFluency(expected: string, actual: string): number {
  const expectedLen = expected.length
  const actualLen = actual.length

  if (expectedLen === 0) return 100

  const lengthRatio = Math.min(actualLen / expectedLen, 1)
  const baseScore = lengthRatio * 100

  const expectedPunctuation = (expected.match(/[.!?,;]/g) || []).length
  const actualPunctuation = (actual.match(/[.!?,;]/g) || []).length
  const punctuationScore = expectedPunctuation === 0 ? 100 :
    (1 - Math.abs(expectedPunctuation - actualPunctuation) / (expectedPunctuation + 1)) * 100

  return Math.round(Math.max(0, Math.min(100, baseScore * 0.8 + punctuationScore * 0.2)))
}

export function getScoreLevel(score: number): 'excellent' | 'good' | 'fair' | 'poor' {
  if (score >= 85) return 'excellent'
  if (score >= 70) return 'good'
  if (score >= 50) return 'fair'
  return 'poor'
}

export function getScoreMessage(score: number): string {
  const level = getScoreLevel(score)
  switch (level) {
    case 'excellent': return '发音非常标准！继续保持 🌟'
    case 'good': return '发音不错，再多练习会更好 ✨'
    case 'fair': return '继续努力，注意薄弱单词的发音 💪'
    case 'poor': return '多听多模仿，打好发音基础 🎧'
  }
}

export function normalizeText(text: string): string {
  return text.toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function calculateDifficultyScore(text: string, userWPM: number, userScore: number): number {
  const words = text.trim().split(/\s+/).length
  const baseDifficulty = Math.min(5, Math.ceil(words / 20))
  const performanceFactor = userScore < 50 ? 1 : userScore < 70 ? 0.5 : 0
  const wpmFactor = userWPM < 80 ? 1 : userWPM < 120 ? 0.5 : 0
  return Math.max(1, Math.min(5, baseDifficulty + performanceFactor + wpmFactor))
}
