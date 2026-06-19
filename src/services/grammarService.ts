/// <reference types="vite/client" />

import type { GrammarPoint, CommonMistake, GrammarExercise, ExampleSentence } from '@/types'

function examples(list: Array<[string, string]>): ExampleSentence[] {
  return list.map(([en, zh]) => ({ en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }))
}

function mistakes(list: Array<[string, string, string]>): CommonMistake[] {
  return list.map(([wrong, correct, reason]) => ({
    wrong, correct, reason, errorLayer: 'L2' as const
  }))
}

function fillExercise(id: string, q: string, a: string, hint: string): GrammarExercise {
  return { id, type: 'fill', question: q, answer: a, explanation: hint }
}

function choiceExercise(id: string, q: string, opts: string[], a: string, hint: string): GrammarExercise {
  return { id, type: 'choice', question: q, options: opts, answer: a, explanation: hint }
}

const GRAMMAR_POINTS: GrammarPoint[] = [
  {
    id: 'g3-grammar-01',
    title: '可数名词的复数形式（Plural Forms of Countable Nouns）',
    category: 'morphology',
    subcategory: 'noun-number',
    gradeLevel: 3,
    difficulty: 1,
    prerequisiteIds: [],
    rule:
      '大多数可数名词在词尾加 -s 变成复数。以 s / x / ch / sh 结尾的名词加 -es。以辅音字母 + y 结尾的名词，把 y 变成 i 再加 -es。一些名词有特殊复数形式（如 man → men, child → children）。',
    examples: examples([
      ['book → books', '书 → 书（复数）'],
      ['box → boxes', '盒子 → 盒子（复数）'],
      ['bus → buses', '公共汽车 → 公共汽车（复数）'],
      ['baby → babies', '婴儿 → 婴儿（复数）'],
      ['child → children', '孩子 → 孩子们'],
      ['man → men', '男人 → 男人们']
    ]),
    commonMistakes: mistakes([
      ['I have two book.', 'I have two books.', '数字 two 后面必须用复数形式 books。'],
      ['There are many boxs.', 'There are many boxes.', '以 -x 结尾的名词复数加 -es，不是 -s。'],
      ['I see three babys.', 'I see three babies.', '辅音字母 + y 结尾，要变 y 为 i，再加 -es。'],
      ['He has two childs.', 'He has two children.', 'child 是特殊变化，复数是 children。']
    ]),
    exercises: [
      fillExercise('g3-grammar-01-e1', 'I have three ___ (book).', 'books', '大多数名词直接加 -s。'),
      fillExercise('g3-grammar-01-e2', 'There are many ___ (box) in the room.', 'boxes', '以 -x 结尾，复数加 -es。'),
      fillExercise('g3-grammar-01-e3', 'She has two ___ (baby).', 'babies', '辅音字母 + y → 变 y 为 i，再加 -es。'),
      choiceExercise(
        'g3-grammar-01-e4',
        'The ___ are playing.',
        ['child', 'childs', 'children', 'childes'],
        'children',
        'child 是不规则变化，复数为 children。'
      )
    ]
  },
  {
    id: 'g3-grammar-02',
    title: '一般现在时（Simple Present Tense）',
    category: 'syntax',
    subcategory: 'tense-aspect',
    gradeLevel: 3,
    difficulty: 1,
    prerequisiteIds: [],
    rule:
      '一般现在时用来表示经常性、习惯性的动作或客观事实。当主语是第三人称单数（he / she / it 或单数名词）时，动词需要加 -s 或 -es。以 s / x / ch / sh / o 结尾的动词加 -es；以辅音字母 + y 结尾的动词，变 y 为 i 再加 -es。否定句与疑问句使用助动词 do / does。',
    examples: examples([
      ['I like apples.', '我喜欢苹果。'],
      ['She likes bananas.', '她喜欢香蕉。'],
      ['He goes to school every day.', '他每天去学校。'],
      ['The sun rises in the east.', '太阳从东方升起。'],
      ['We do not eat meat.', '我们不吃肉。'],
      ['Does he speak English?', '他说英语吗？']
    ]),
    commonMistakes: mistakes([
      ['She like apples.', 'She likes apples.', '主语 she 是第三人称单数，动词要加 -s。'],
      ['He go to school.', 'He goes to school.', '以 o 结尾的动词第三人称单数加 -es。'],
      ['Tom do his homework.', 'Tom does his homework.', 'do 的第三人称单数为 does。'],
      ['Does he likes English?', 'Does he like English?', '使用助动词 does 后，动词要恢复原形。']
    ]),
    exercises: [
      fillExercise('g3-grammar-02-e1', 'She ___ (like) oranges.', 'likes', '第三人称单数，like 加 -s。'),
      fillExercise('g3-grammar-02-e2', 'Tom ___ (go) to school by bus.', 'goes', '以 o 结尾，第三人称单数加 -es。'),
      choiceExercise(
        'g3-grammar-02-e3',
        'He ___ not eat meat.',
        ['do', 'does', 'doing', 'done'],
        'does',
        '主语 he 是第三人称单数，否定句用 does not。'
      ),
      choiceExercise(
        'g3-grammar-02-e4',
        'Does your father ___ in a hospital?',
        ['works', 'work', 'working', 'worked'],
        'work',
        '使用助动词 does 后，动词恢复原形。'
      )
    ]
  }
]

export function getGrammarPoints(): GrammarPoint[] {
  return GRAMMAR_POINTS
}

export function getGrammarById(id: string): GrammarPoint | undefined {
  return GRAMMAR_POINTS.find(g => g.id === id)
}
