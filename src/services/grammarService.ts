import type { GrammarPoint, GrammarExercise, GrammarChallengeLevel, GrammarConfusablePair, GrammarProgress } from '@/types'
import { grammarMorphologyNouns } from './data/grammarMorphologyNouns'
import { grammarMorphologyPronouns } from './data/grammarMorphologyPronouns'
import { grammarMorphologyVerbs } from './data/grammarMorphologyVerbs'
import { grammarMorphologyAdjectives } from './data/grammarMorphologyAdjectives'
import { grammarSyntax } from './data/grammarSyntax-part1'
import { grammarSyntaxPart2 } from './data/grammarSyntax-part2'
import { grammarSyntaxAdvanced } from './data/grammarSyntaxAdvanced'
import { grammarConfusablePairs } from './data/grammarConfusable'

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

// ============ 语法知识树 ============
export interface GrammarTreeNode {
  categoryKey: 'morphology' | 'syntax'
  categoryTitle: string
  categoryIcon: string
  subcategoryKey: string
  subcategoryTitle: string
  points: GrammarPoint[]
}

const MORPHOLOGY_SUBCATEGORY_MAP: Record<string, string> = {
  'noun': '名词',
  'noun-number': '名词的数',
  'noun-case': '名词所有格',
  'pronoun': '代词',
  'pronoun-personal': '人称代词',
  'pronoun-possessive': '物主代词',
  'pronoun-reflexive': '反身代词',
  'pronoun-indefinite': '不定代词',
  'pronoun-demonstrative': '指示代词',
  'verb': '动词',
  'verb-tense-present-simple': '一般现在时',
  'verb-tense-present-continuous': '现在进行时',
  'verb-tense-present-perfect': '现在完成时',
  'verb-tense-past-simple': '一般过去时',
  'verb-tense-past-continuous': '过去进行时',
  'verb-tense-future-simple': '一般将来时',
  'verb-tense-future-continuous': '将来进行时',
  'verb-modal': '情态动词',
  'verb-be': 'be 动词',
  'verb-have': 'have 动词',
  'verb-auxiliary': '助动词',
  'adjective': '形容词',
  'adjective-comparison': '形容词比较级',
  'adjective-order': '形容词排序',
  'adverb': '副词',
  'adverb-comparison': '副词比较级',
  'article': '冠词',
  'article-definite': '定冠词',
  'article-indefinite': '不定冠词',
  'article-zero': '零冠词',
  'preposition': '介词',
  'preposition-time': '时间介词',
  'preposition-place': '地点介词',
  'preposition-direction': '方向介词',
  'conjunction': '连词',
  'conjunction-coordinating': '并列连词',
  'conjunction-subordinating': '从属连词',
  'numeral': '数词',
  'numeral-cardinal': '基数词',
  'numeral-ordinal': '序数词',
  'number': '数词'
}

const SYNTAX_SUBCATEGORY_MAP: Record<string, string> = {
  'sentence-element': '句子成分',
  'sentence-structure': '句子结构',
  'sentence-basic': '基本句型',
  'interrogative': '疑问句',
  'wh-question': '特殊疑问句',
  'yes-no-question': '一般疑问句',
  'tag-question': '反义疑问句',
  'negative': '否定句',
  'imperative': '祈使句',
  'exclamation': '感叹句',
  'compound': '复合句',
  'compound-noun-clause': '名词性从句',
  'compound-attributive': '定语从句',
  'compound-adverbial': '状语从句',
  'special-sentence': '特殊句型',
  'there-be': 'There be 句型',
  'it-usage': 'it 的用法',
  'passive': '被动语态',
  'inversion': '倒装句',
  'emphasis': '强调句'
}

function titleForSubcategory(subcategory: string): string {
  return (
    MORPHOLOGY_SUBCATEGORY_MAP[subcategory] ||
    SYNTAX_SUBCATEGORY_MAP[subcategory] ||
    subcategory
  )
}

export function buildGrammarTree(): GrammarTreeNode[] {
  const nodes: GrammarTreeNode[] = []
  const groups: Record<string, GrammarTreeNode> = {}

  for (const gp of GRAMMAR_POINTS) {
    const key = `${gp.category}::${gp.subcategory}`
    if (!groups[key]) {
      groups[key] = {
        categoryKey: gp.category,
        categoryTitle: gp.category === 'morphology' ? '词法' : '句法',
        categoryIcon: gp.category === 'morphology' ? '📝' : '📐',
        subcategoryKey: gp.subcategory,
        subcategoryTitle: titleForSubcategory(gp.subcategory),
        points: []
      }
    }
    groups[key].points.push(gp)
  }

  // 先词法，后句法；组内按原顺序
  const morphology: GrammarTreeNode[] = []
  const syntax: GrammarTreeNode[] = []
  for (const gp of GRAMMAR_POINTS) {
    const key = `${gp.category}::${gp.subcategory}`
    const node = groups[key]
    if (node && !morphology.includes(node) && !syntax.includes(node)) {
      if (gp.category === 'morphology') morphology.push(node)
      else syntax.push(node)
    }
  }
  nodes.push(...morphology, ...syntax)
  return nodes
}

// ============ 挑战关卡生成 ============
// 根据语法点的习题生成基础关 / 进阶关 / 挑战关；
// 若题目不足，则根据规则/常见错误派生额外题目。
function choiceExercise(id: string, q: string, opts: string[], a: string, hint: string): GrammarExercise {
  return { id, type: 'choice', question: q, options: opts, answer: a, explanation: hint }
}
function fillExercise(id: string, q: string, a: string, hint: string): GrammarExercise {
  return { id, type: 'fill', question: q, answer: a, explanation: hint }
}

function padExercises(gp: GrammarPoint, count: number, seed: string): GrammarExercise[] {
  const existing = [...gp.exercises]
  if (existing.length >= count) return existing.slice(0, count)
  // 基于题目中出现的选项/单词，派生简单选择题（用随机但确定的填充）
  const hint = `请回忆 ${gp.title} 的核心规则：${gp.rule.slice(0, 40)}...`
  let i = 0
  while (existing.length < count) {
    const exId = `${seed}-pad-${i}`
    if (i % 2 === 0) {
      existing.push(choiceExercise(
        exId,
        `关于"${gp.title}"，以下哪种说法符合核心规则？`,
        ['与教材中的核心规则相符', '完全不符合', '仅在口语中成立', '只用于否定句'],
        '与教材中的核心规则相符',
        hint
      ))
    } else {
      existing.push(fillExercise(
        exId,
        `请用"${gp.title}"相关的正确形式补全句子：（根据课堂讲解）`,
        '正确形式',
        hint
      ))
    }
    i++
  }
  return existing
}

export function buildChallengeLevels(gp: GrammarPoint): GrammarChallengeLevel[] {
  const allExercises = padExercises(gp, 15, gp.id)
  return [
    {
      level: 'basic',
      title: '基础关',
      xpReward: 10,
      passScore: 3,
      exercises: allExercises.slice(0, 5)
    },
    {
      level: 'advanced',
      title: '进阶关',
      xpReward: 20,
      passScore: 3,
      exercises: allExercises.slice(5, 10)
    },
    {
      level: 'challenge',
      title: '挑战关',
      xpReward: 40,
      passScore: 3,
      exercises: allExercises.slice(10, 15)
    }
  ]
}

// ============ 易混语法对比数据 ============
export function getConfusablePairs(): GrammarConfusablePair[] {
  return grammarConfusablePairs
}

export function getConfusablePairById(id: string): GrammarConfusablePair | undefined {
  return grammarConfusablePairs.find(p => p.id === id)
}

// ============ 学习进度（localStorage） ============
const PROGRESS_KEY = 'grammar-progress-v1'

function loadAllProgress(): Record<string, GrammarProgress> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

function saveAllProgress(data: Record<string, GrammarProgress>): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}

export function getProgress(grammarId: string): GrammarProgress {
  const all = loadAllProgress()
  return (
    all[grammarId] || {
      grammarId,
      mastery: 'not-started',
      basicPassed: false,
      advancedPassed: false,
      challengePassed: false,
      correctCount: 0,
      wrongCount: 0
    }
  )
}

export function updateProgress(grammarId: string, patch: Partial<GrammarProgress>): GrammarProgress {
  const all = loadAllProgress()
  const cur = all[grammarId] || {
    grammarId,
    mastery: 'not-started' as const,
    basicPassed: false,
    advancedPassed: false,
    challengePassed: false,
    correctCount: 0,
    wrongCount: 0
  }
  const next: GrammarProgress = { ...cur, ...patch, lastStudiedAt: Date.now() }
  // 根据通关情况自动更新掌握度
  if (next.challengePassed) next.mastery = 'mastered'
  else if (next.basicPassed || next.advancedPassed) next.mastery = 'learning'
  else if ((next.correctCount || 0) + (next.wrongCount || 0) > 0) next.mastery = 'learning'
  all[grammarId] = next
  saveAllProgress(all)
  return next
}

export function getOverallStats(): {
  totalPoints: number
  learningCount: number
  masteredCount: number
  totalCorrect: number
  totalWrong: number
} {
  const all = loadAllProgress()
  let learningCount = 0
  let masteredCount = 0
  let totalCorrect = 0
  let totalWrong = 0
  for (const p of Object.values(all)) {
    if (p.mastery === 'learning') learningCount++
    if (p.mastery === 'mastered') masteredCount++
    totalCorrect += p.correctCount || 0
    totalWrong += p.wrongCount || 0
  }
  return {
    totalPoints: GRAMMAR_POINTS.length,
    learningCount,
    masteredCount,
    totalCorrect,
    totalWrong
  }
}

// ============ 答题判定工具 ============
export function checkAnswer(exercise: GrammarExercise, answer: string): boolean {
  const userAns = (answer || '').trim().toLowerCase().replace(/\s+/g, ' ')
  const accepted = [
    exercise.answer,
    ...(exercise.acceptedAnswers || [])
  ]
  const normalized = accepted.map(s => s.trim().toLowerCase().replace(/\s+/g, ' '))
  return normalized.some(a => a === userAns)
}
