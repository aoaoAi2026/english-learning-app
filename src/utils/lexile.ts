export interface LexileEstimate {
  lexile: number
  level: string
  description: string
  gradeRange: string
}

const COMMON_WORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'their', 'our', 'its',
  'in', 'on', 'at', 'to', 'of', 'for', 'and', 'or', 'but', 'with', 'from', 'by', 'as',
  'do', 'does', 'did', 'has', 'have', 'had', 'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might', 'must',
  'very', 'big', 'small', 'good', 'bad', 'many', 'much', 'some', 'any', 'this', 'that', 'these', 'those',
  'not', 'no', 'yes', 'so', 'if', 'then', 'than', 'go', 'goes', 'went', 'come', 'comes', 'came',
  'see', 'saw', 'look', 'looks', 'like', 'likes', 'love', 'loves', 'want', 'wants',
  'play', 'plays', 'eat', 'eats', 'say', 'says', 'tell', 'tells', 'make', 'makes', 'take', 'takes',
  'give', 'gives', 'get', 'gets', 'let', 'lets', 'put', 'puts', 'keep', 'keeps',
  'what', 'when', 'where', 'who', 'how', 'why', 'which',
  'up', 'down', 'out', 'over', 'under', 'about', 'into', 'through', 'after', 'before',
  'new', 'old', 'first', 'last', 'long', 'short', 'more', 'less', 'most', 'least',
  'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'
])

export function estimateLexile(text: string): LexileEstimate {
  const cleanText = text.trim()
  if (!cleanText) {
    return {
      lexile: 100,
      level: 'BR',
      description: '入门级',
      gradeRange: '学龄前'
    }
  }

  const words = cleanText.toLowerCase().replace(/[^a-z\s']/g, '').split(/\s+/).filter(w => w.length > 0)
  const sentences = cleanText.split(/[.!?]+/).filter(s => s.trim().length > 0)

  if (words.length === 0 || sentences.length === 0) {
    return {
      lexile: 200,
      level: 'L1',
      description: '初级',
      gradeRange: '小学低年级'
    }
  }

  const avgSentenceLength = words.length / sentences.length

  const longWordCount = words.filter(w => w.length >= 7).length
  const uniqueWordsRatio = new Set(words).size / words.length
  const rareWordsRatio = words.filter(w => !COMMON_WORDS.has(w)).length / words.length

  let totalSyllables = 0
  words.forEach(word => {
    totalSyllables += countSyllables(word)
  })
  const avgSyllablesPerWord = totalSyllables / words.length

  const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / words.length

  let lexile = 200
  lexile += avgSentenceLength * 15
  lexile += avgWordLength * 35
  lexile += longWordCount * 8
  lexile += uniqueWordsRatio * 200
  lexile += rareWordsRatio * 150
  lexile += avgSyllablesPerWord * 80
  lexile = Math.round(lexile / 10) * 10
  lexile = Math.max(0, Math.min(1700, lexile))

  let level = 'BR'
  let description = '入门级'
  let gradeRange = '学龄前'

  if (lexile < 200) {
    level = 'BR'
    description = '入门级'
    gradeRange = '学龄前'
  } else if (lexile < 450) {
    level = 'L1'
    description = '初级'
    gradeRange = '小学 1-3 年级'
  } else if (lexile < 650) {
    level = 'L2'
    description = '中级'
    gradeRange = '小学 4-6 年级'
  } else if (lexile < 850) {
    level = 'L3'
    description = '中高级'
    gradeRange = '初中 7-9 年级'
  } else if (lexile < 1100) {
    level = 'L4'
    description = '高级'
    gradeRange = '高中'
  } else if (lexile < 1400) {
    level = 'L5'
    description = '高阶'
    gradeRange = '大学'
  } else {
    level = 'L6'
    description = '专家级'
    gradeRange = '成人进阶'
  }

  return { lexile, level, description, gradeRange }
}

function countSyllables(word: string): number {
  const w = word.toLowerCase()
  if (w.length <= 3) return 1
  const vowels = 'aeiouy'
  let count = 0
  let prevWasVowel = false
  for (let i = 0; i < w.length; i++) {
    const isVowel = vowels.includes(w[i])
    if (isVowel && !prevWasVowel) {
      count++
    }
    prevWasVowel = isVowel
  }
  if (w.endsWith('e') && count > 1) {
    count--
  }
  if (w.endsWith('le') && w.length > 3 && !vowels.includes(w[w.length - 3])) {
    count++
  }
  return Math.max(1, count)
}

export function getLexileColor(lexile: number): string {
  if (lexile < 200) return '#22c55e'
  if (lexile < 450) return '#84cc16'
  if (lexile < 650) return '#eab308'
  if (lexile < 850) return '#f97316'
  if (lexile < 1100) return '#ef4444'
  return '#7c3aed'
}

export function isTextAtRightLevel(text: string, studentLexile: number, tolerance = 100): boolean {
  const estimated = estimateLexile(text)
  return Math.abs(estimated.lexile - studentLexile) <= tolerance
}

export function getGradeLevelFromLexile(lexile: number): number {
  if (lexile < 200) return 1
  if (lexile < 350) return 2
  if (lexile < 450) return 3
  if (lexile < 550) return 4
  if (lexile < 650) return 5
  if (lexile < 750) return 6
  if (lexile < 850) return 7
  if (lexile < 950) return 8
  if (lexile < 1100) return 9
  return 10
}
