/// <reference types="vite/client" />

import type { GrammarPoint } from '@/types'
import { grammarMorphologyNouns } from './data/grammarMorphologyNouns'
import { grammarMorphologyPronouns } from './data/grammarMorphologyPronouns'
import { grammarMorphologyVerbs } from './data/grammarMorphologyVerbs'
import { grammarMorphologyAdjectives } from './data/grammarMorphologyAdjectives'
import { grammarSyntax } from './data/grammarSyntax-part1'
import { grammarSyntaxPart2 } from './data/grammarSyntax-part2'
import { grammarSyntaxAdvanced } from './data/grammarSyntaxAdvanced'

const ALL_GRAMMAR_POINTS: GrammarPoint[] = [
  ...grammarMorphologyNouns,
  ...grammarMorphologyPronouns,
  ...grammarMorphologyVerbs,
  ...grammarMorphologyAdjectives,
  ...grammarSyntax,
  ...grammarSyntaxPart2,
  ...grammarSyntaxAdvanced
]

function dedupe(items: GrammarPoint[]): GrammarPoint[] {
  const seen = new Set<string>()
  const result: GrammarPoint[] = []
  for (const item of items) {
    if (!seen.has(item.id)) {
      seen.add(item.id)
      result.push(item)
    }
  }
  return result
}

const GRAMMAR_POINTS: GrammarPoint[] = dedupe(ALL_GRAMMAR_POINTS)

export function getGrammarPoints(): GrammarPoint[] {
  return GRAMMAR_POINTS
}

export function getGrammarById(id: string): GrammarPoint | undefined {
  return GRAMMAR_POINTS.find(g => g.id === id)
}

export function getGrammarByGrade(gradeLevel: number): GrammarPoint[] {
  return GRAMMAR_POINTS.filter(g => g.gradeLevel === gradeLevel)
}

export function getGrammarByCategory(category: 'morphology' | 'syntax'): GrammarPoint[] {
  return GRAMMAR_POINTS.filter(g => g.category === category)
}

export function getGrammarBySubcategory(subcategory: string): GrammarPoint[] {
  return GRAMMAR_POINTS.filter(g => g.subcategory === subcategory)
}

export interface GrammarQuery {
  gradeLevel?: number
  category?: 'morphology' | 'syntax'
  subcategory?: string
  difficulty?: 1 | 2 | 3 | 4 | 5
}

export function getGrammarByQuery(query: GrammarQuery): GrammarPoint[] {
  return GRAMMAR_POINTS.filter(g => {
    if (query.gradeLevel !== undefined && g.gradeLevel !== query.gradeLevel) return false
    if (query.category && g.category !== query.category) return false
    if (query.subcategory && g.subcategory !== query.subcategory) return false
    if (query.difficulty !== undefined && g.difficulty !== query.difficulty) return false
    return true
  })
}

export function getGrammarByPrerequisite(prerequisiteId: string): GrammarPoint[] {
  return GRAMMAR_POINTS.filter(g => g.prerequisiteIds.includes(prerequisiteId))
}

export function getTotalCount(): number {
  return GRAMMAR_POINTS.length
}
