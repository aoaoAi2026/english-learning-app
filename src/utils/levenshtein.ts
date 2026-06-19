export interface LevenshteinResult {
  distance: number
  similarity: number
  operations: number
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length

  const aLower = a.toLowerCase()
  const bLower = b.toLowerCase()

  let prev = new Array(bLower.length + 1)
  let curr = new Array(bLower.length + 1)

  for (let j = 0; j <= bLower.length; j++) {
    prev[j] = j
  }

  for (let i = 1; i <= aLower.length; i++) {
    curr[0] = i
    for (let j = 1; j <= bLower.length; j++) {
      const cost = aLower[i - 1] === bLower[j - 1] ? 0 : 1
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      )
    }
    const tmp = prev
    prev = curr
    curr = tmp
  }

  return prev[bLower.length]
}

export function levenshteinResult(a: string, b: string): LevenshteinResult {
  const distance = levenshtein(a, b)
  const maxLen = Math.max(a.length, b.length)
  const similarity = maxLen === 0 ? 1 : 1 - distance / maxLen
  return {
    distance,
    similarity,
    operations: distance
  }
}

export function wordLevelLevenshtein(a: string, b: string): LevenshteinResult {
  const wordsA = a.toLowerCase().trim().split(/\s+/)
  const wordsB = b.toLowerCase().trim().split(/\s+/)

  if (wordsA.length === 0) return { distance: wordsB.length, similarity: wordsB.length === 0 ? 1 : 0, operations: wordsB.length }
  if (wordsB.length === 0) return { distance: wordsA.length, similarity: 0, operations: wordsA.length }

  let prev = new Array(wordsB.length + 1)
  let curr = new Array(wordsB.length + 1)

  for (let j = 0; j <= wordsB.length; j++) {
    prev[j] = j
  }

  for (let i = 1; i <= wordsA.length; i++) {
    curr[0] = i
    for (let j = 1; j <= wordsB.length; j++) {
      const cost = wordsA[i - 1] === wordsB[j - 1] ? 0 : 1
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      )
    }
    const tmp = prev
    prev = curr
    curr = tmp
  }

  const distance = prev[wordsB.length]
  const maxLen = Math.max(wordsA.length, wordsB.length)
  return {
    distance,
    similarity: 1 - distance / maxLen,
    operations: distance
  }
}

export function findMispronouncedWords(expected: string, actual: string): string[] {
  const expectedWords = expected.toLowerCase().trim().split(/\s+/)
  const actualWords = actual.toLowerCase().trim().split(/\s+/)
  const missed: string[] = []

  for (const ew of expectedWords) {
    let foundMatch = false
    for (const aw of actualWords) {
      if (ew === aw) {
        foundMatch = true
        break
      }
      const sim = 1 - levenshtein(ew, aw) / Math.max(ew.length, aw.length)
      if (sim >= 0.7) {
        foundMatch = true
        break
      }
    }
    if (!foundMatch) {
      missed.push(ew)
    }
  }

  return missed
}
