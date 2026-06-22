import { prefixes, suffixes, roots } from './data/rootsAffixesData'
import type { RootAffixEntry } from '@/types'

export function getAllPrefixes(): RootAffixEntry[] {
  return prefixes
}

export function getAllSuffixes(): RootAffixEntry[] {
  return suffixes
}

export function getAllRoots(): RootAffixEntry[] {
  return roots
}

export function getByKind(kind: 'prefix' | 'suffix' | 'root'): RootAffixEntry[] {
  switch (kind) {
    case 'prefix':
      return prefixes
    case 'suffix':
      return suffixes
    case 'root':
      return roots
    default:
      return []
  }
}

export function getAllRootAffixes(): RootAffixEntry[] {
  return [...prefixes, ...suffixes, ...roots]
}

export function getTotalCounts(): { prefixes: number; suffixes: number; roots: number } {
  return {
    prefixes: prefixes.length,
    suffixes: suffixes.length,
    roots: roots.length
  }
}

export function searchRootAffixes(keyword: string): RootAffixEntry[] {
  const lower = keyword.toLowerCase()
  return getAllRootAffixes().filter((entry) => {
    return (
      entry.symbol.toLowerCase().includes(lower) ||
      entry.meaning.includes(lower) ||
      entry.origin.toLowerCase().includes(lower) ||
      entry.examples.some((ex) => ex.word.toLowerCase().includes(lower) || ex.meaning.includes(lower)) ||
      entry.relatedWords.some((rw) => rw.toLowerCase().includes(lower))
    )
  })
}

export function getRootAffixById(id: string): RootAffixEntry | undefined {
  return getAllRootAffixes().find((entry) => entry.id === id)
}
