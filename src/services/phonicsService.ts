import { phonicsLevels } from './data/phonicsData'
import type { PhonicsLevel, PhonicsRule } from '@/types'

export function getAllPhonicsLevels(): PhonicsLevel[] {
  return phonicsLevels
}

export function getPhonicsLevelByIndex(index: number): PhonicsLevel | undefined {
  return phonicsLevels[index]
}

export function getTotalPhonicsRules(): number {
  return phonicsLevels.reduce((sum, level) => sum + level.rules.length, 0)
}

export function searchPhonicsRules(keyword: string): PhonicsRule[] {
  const lower = keyword.toLowerCase()
  const results: PhonicsRule[] = []
  for (const level of phonicsLevels) {
    for (const rule of level.rules) {
      if (
        rule.rule.toLowerCase().includes(lower) ||
        rule.sound.toLowerCase().includes(lower) ||
        rule.examples.some((ex) => ex.word.toLowerCase().includes(lower) || ex.zh.includes(lower))
      ) {
        results.push(rule)
      }
    }
  }
  return results
}
