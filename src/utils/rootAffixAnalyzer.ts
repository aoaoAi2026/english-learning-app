import { getAllPrefixes, getAllSuffixes, getAllRoots } from '@/services/rootsService'
import type { RootAffixEntry, RootAffix } from '@/types'

// 预加载词根词缀数据
let prefixes: RootAffixEntry[] = []
let suffixes: RootAffixEntry[] = []
let roots: RootAffixEntry[] = []
let initialized = false

// 分析结果缓存
const analysisCache = new Map<string, WordAnalysis | null>()

// 同步初始化
function ensureInitialized(): void {
  if (!initialized) {
    prefixes = getAllPrefixes()
    suffixes = getAllSuffixes()
    roots = getAllRoots()
    initialized = true
  }
}

export async function initAnalyzer(): Promise<void> {
  ensureInitialized()
}

export interface WordAnalysis {
  word: string
  prefix?: RootAffixEntry
  root?: RootAffixEntry
  suffix?: RootAffixEntry
  breakdown: string
  meaning: string
  relatedWords: string[]
}

export async function analyzeWord(word: string): Promise<WordAnalysis | null> {
  ensureInitialized()

  const lowerWord = word.toLowerCase()

  // 检查缓存
  if (analysisCache.has(lowerWord)) {
    return analysisCache.get(lowerWord)!
  }

  let foundPrefix: RootAffixEntry | undefined
  let foundRoot: RootAffixEntry | undefined
  let foundSuffix: RootAffixEntry | undefined
  let remaining = lowerWord

  // 首先检查单词是否直接在词根/前缀/后缀的示例中
  // 这对于基础词汇如 father, mother 等很重要
  for (const root of roots) {
    if (root.examples.some(ex => ex.word.toLowerCase() === lowerWord)) {
      foundRoot = root
      break
    }
  }
  
  if (!foundRoot) {
    for (const prefix of prefixes) {
      if (prefix.examples.some(ex => ex.word.toLowerCase() === lowerWord)) {
        foundPrefix = prefix
        break
      }
    }
  }
  
  if (!foundRoot && !foundPrefix) {
    for (const suffix of suffixes) {
      if (suffix.examples.some(ex => ex.word.toLowerCase() === lowerWord)) {
        foundSuffix = suffix
        break
      }
    }
  }

  // 如果通过示例匹配到了，直接返回结果
  if (foundPrefix || foundRoot || foundSuffix) {
    const parts: string[] = []
    const meanings: string[] = []
    const relatedWords: string[] = []

    if (foundPrefix) {
      parts.push(`<span class="prefix-part">${foundPrefix.symbol}</span>`)
      meanings.push(foundPrefix.meaning)
      relatedWords.push(...foundPrefix.relatedWords)
    }

    if (foundRoot) {
      parts.push(`<span class="root-part">${foundRoot.symbol}</span>`)
      meanings.push(foundRoot.meaning)
      relatedWords.push(...foundRoot.relatedWords)
    } else if (remaining) {
      parts.push(`<span class="root-part">${remaining}</span>`)
    }

    if (foundSuffix) {
      parts.push(`<span class="suffix-part">${foundSuffix.symbol}</span>`)
      meanings.push(foundSuffix.meaning)
      relatedWords.push(...foundSuffix.relatedWords)
    }

    const result: WordAnalysis = {
      word,
      prefix: foundPrefix,
      root: foundRoot,
      suffix: foundSuffix,
      breakdown: parts.join(' + '),
      meaning: meanings.join(' + '),
      relatedWords: [...new Set(relatedWords)].slice(0, 8)
    }

    analysisCache.set(lowerWord, result)
    return result
  }

  // 标准分析流程：先查找后缀（从最长的开始匹配）
  const sortedSuffixes = [...suffixes].sort((a, b) => b.symbol.length - a.symbol.length)
  for (const suffix of sortedSuffixes) {
    const symbol = suffix.symbol.replace('-', '')
    if (remaining.endsWith(symbol)) {
      foundSuffix = suffix
      remaining = remaining.slice(0, -symbol.length)
      break
    }
  }

  // 查找前缀（从最长的开始匹配）
  const sortedPrefixes = [...prefixes].sort((a, b) => b.symbol.length - a.symbol.length)
  for (const prefix of sortedPrefixes) {
    const symbol = prefix.symbol.replace('-', '')
    if (remaining.startsWith(symbol)) {
      foundPrefix = prefix
      remaining = remaining.slice(symbol.length)
      break
    }
  }

  // 查找词根（在剩余部分中查找）
  const sortedRoots = [...roots].sort((a, b) => b.symbol.length - a.symbol.length)
  for (const root of sortedRoots) {
    const symbol = root.symbol.replace('-', '')
    if (remaining.includes(symbol)) {
      foundRoot = root
      break
    }
  }

  // 如果没有找到任何词根词缀，缓存并返回null
  if (!foundPrefix && !foundRoot && !foundSuffix) {
    analysisCache.set(lowerWord, null)
    return null
  }

  // 构建分解字符串
  const parts: string[] = []
  const meanings: string[] = []
  const relatedWords: string[] = []

  if (foundPrefix) {
    parts.push(`<span class="prefix-part">${foundPrefix.symbol}</span>`)
    meanings.push(foundPrefix.meaning)
    relatedWords.push(...foundPrefix.relatedWords)
  }

  if (foundRoot) {
    parts.push(`<span class="root-part">${foundRoot.symbol}</span>`)
    meanings.push(foundRoot.meaning)
    relatedWords.push(...foundRoot.relatedWords)
  } else if (remaining) {
    parts.push(`<span class="root-part">${remaining}</span>`)
  }

  if (foundSuffix) {
    parts.push(`<span class="suffix-part">${foundSuffix.symbol}</span>`)
    meanings.push(foundSuffix.meaning)
    relatedWords.push(...foundSuffix.relatedWords)
  }

  const result: WordAnalysis = {
    word,
    prefix: foundPrefix,
    root: foundRoot,
    suffix: foundSuffix,
    breakdown: parts.join(' + '),
    meaning: meanings.join(' + '),
    relatedWords: [...new Set(relatedWords)].slice(0, 8)
  }

  // 缓存结果
  analysisCache.set(lowerWord, result)
  return result
}

export function getRootAffixDisplay(analysis: WordAnalysis): RootAffix {
  return {
    prefix: analysis.prefix?.symbol,
    root: analysis.root?.symbol,
    suffix: analysis.suffix?.symbol,
    meaning: analysis.meaning
  }
}

export function generateMemoryTip(word: string, analysis: WordAnalysis): string {
  const parts: string[] = []
  
  if (analysis.prefix) {
    parts.push(`${analysis.prefix.symbol}（${analysis.prefix.meaning}）`)
  }
  if (analysis.root) {
    parts.push(`${analysis.root.symbol}（${analysis.root.meaning}）`)
  }
  if (analysis.suffix) {
    parts.push(`${analysis.suffix.symbol}（${analysis.suffix.meaning}）`)
  }
  
  return `${word} = ${parts.join(' + ')} → 合起来就是：${analysis.meaning}`
}