import { phoneticsGroups, phoneticsComparisons } from './data/phoneticsData'
import type { PhoneticsGroup, PhoneticsSymbol, PhoneticsCategory, PhoneticsComparison } from '@/types'

export function getAllPhoneticsGroups(): PhoneticsGroup[] {
  return phoneticsGroups
}

export function getPhoneticsComparisons(): PhoneticsComparison[] {
  return phoneticsComparisons
}

export function getPhoneticsGroupById(id: PhoneticsCategory): PhoneticsGroup | undefined {
  return phoneticsGroups.find((g) => g.id === id)
}

export function getAllPhoneticsSymbols(): PhoneticsSymbol[] {
  return phoneticsGroups.flatMap((g) => g.symbols)
}

export function searchPhoneticsSymbols(keyword: string): PhoneticsSymbol[] {
  const lower = keyword.toLowerCase()
  return getAllPhoneticsSymbols().filter((s) => {
    return (
      s.symbol.includes(lower) ||
      s.name.toLowerCase().includes(lower) ||
      s.description.toLowerCase().includes(lower) ||
      s.mouth.toLowerCase().includes(lower) ||
      s.examples.some((ex) => ex.word.toLowerCase().includes(lower) || ex.zh.includes(lower))
    )
  })
}

export function countTotalPhoneticsSymbols(): number {
  return getAllPhoneticsSymbols().length
}
