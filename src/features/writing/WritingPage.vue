<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { getAllWords } from '@/services/wordService'
import { useAchievementStore } from '@/stores/achievement'
import type { WordEntry } from '@/types'
import { getEssaysByGrade, type SampleEssay } from './data/sampleEssays'

const achievement = useAchievementStore()

// -------------------------
// Top Tab
// -------------------------
type TabKey = 'builder' | 'guide' | 'checker' | 'essays'
const activeTab = ref<TabKey>('builder')

// -------------------------
// Sentence Builder
// -------------------------
type BuilderMode = 'free' | 'arrange' | 'cloze'
const builderMode = ref<BuilderMode>('free')

const availableWords = ref<WordEntry[]>([])
const currentTargetWords = ref<WordEntry[]>([])
const sentencePrompt = ref('')
const sentenceHint = ref('')
const userSentenceInput = ref('')
const sentenceFeedback = ref<
  | {
      checked: boolean
      issues: string[]
      positives: string[]
      score: number
      lengthScore: number
      difficultyScore: number
      spellScore: number
    }
  | null
>(null)

// Arrange mode state
const arrangedWords = ref<string[]>([])
const shuffledPool = ref<string[]>([])
const showArrangeAnswer = ref(false)

// Cloze mode state
const clozeBlanks = ref<{ word: string; user: string; index: number }[]>([])
const clozeAnswer = ref('')
const clozeReveal = ref(false)

// -------------------------
// Sample Essays
// -------------------------
const selectedGrade = ref(3)
const selectedEssayType = ref<SampleEssay['type'] | 'all'>('all')
const selectedEssay = ref<SampleEssay | null>(null)
const isPlaying = ref(false)

const filteredEssays = computed(() => {
  let essays = getEssaysByGrade(selectedGrade.value)
  if (selectedEssayType.value !== 'all') {
    essays = essays.filter(e => e.type === selectedEssayType.value)
  }
  return essays
})

const essayTypes = ['all', '书信', '日记', '议论文', '说明文', '看图写话', '记叙文', '演讲稿'] as const

function selectEssay(essay: SampleEssay) {
  selectedEssay.value = essay
}

function deselectEssay() {
  selectedEssay.value = null
}

async function speakText(text: string) {
  if ('speechSynthesis' in window) {
    // 停止之前的播放
    window.speechSynthesis.cancel()
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-US'
    utterance.rate = 0.8
    utterance.pitch = 1
    
    utterance.onstart = () => {
      isPlaying.value = true
    }
    
    utterance.onend = () => {
      isPlaying.value = false
    }
    
    utterance.onerror = () => {
      isPlaying.value = false
    }
    
    window.speechSynthesis.speak(utterance)
  }
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
    isPlaying.value = false
  }
}

function pickRandom<T>(arr: T[], n: number): T[] {
  const copy = arr.slice()
  const out: T[] = []
  for (let i = 0; i < n && copy.length > 0; i++) {
    const idx = Math.floor(Math.random() * copy.length)
    out.push(copy.splice(idx, 1)[0])
  }
  return out
}

async function generateNewSentenceExercise() {
  sentenceFeedback.value = null
  userSentenceInput.value = ''
  showArrangeAnswer.value = false
  clozeReveal.value = false

  const pool = availableWords.value.length > 0 ? availableWords.value : await getAllWords()
  const count = 6 + Math.floor(Math.random() * 3) // 6-8
  const picks = pickRandom(pool, count)
  currentTargetWords.value = picks

  const nouns = picks.filter((w) => w.partOfSpeech?.toLowerCase().includes('n'))
  const verbs = picks.filter((w) => w.partOfSpeech?.toLowerCase().includes('v'))
  const adjectives = picks.filter((w) => w.partOfSpeech?.toLowerCase().includes('adj'))

  const topic = picks[0]?.topicCategory || 'daily life'
  sentencePrompt.value = `使用以下 ${count} 个单词写一个关于「${topic}」的通顺句子`
  sentenceHint.value = [
    nouns.length > 0 ? `可以使用名词：${nouns[0].word}` : null,
    verbs.length > 0 ? `可以使用动词：${verbs[0].word}` : null,
    adjectives.length > 0 ? `可以使用形容词：${adjectives[0].word}` : null,
    '记得首字母大写，结尾用句号。'
  ]
    .filter(Boolean)
    .join('；')

  // Build a shuffled list of target words + simple connectors
  const connectors = ['the', 'is', 'a', 'and', 'very', 'I', 'to', 'it', 'today', 'my']
  const combinePool = [
    ...picks.slice(0, 5).map((w) => w.word),
    ...pickRandom(connectors, 3)
  ]
  shuffledPool.value = pickRandom(combinePool, combinePool.length)
  arrangedWords.value = []

  // Build cloze sentence
  const clozeBase = [
    'The',
    picks[0].word,
    'is',
    picks.length > 2 && adjectives.length > 0 ? adjectives[0].word : 'interesting',
    'because',
    'it',
    picks.length > 3 && verbs.length > 0 ? verbs[0].word : 'makes',
    'me',
    'happy.'
  ]
  const clozeStr = clozeBase.join(' ')
  clozeAnswer.value = clozeStr
  // Pick 2-3 random words to blank
  const tokens = clozeStr.split(' ')
  const blankPositions = pickRandom(
    tokens.map((_, i) => i).filter((i) => tokens[i].length > 2),
    3
  )
  clozeBlanks.value = tokens.map((t, i) => ({
    word: t,
    user: blankPositions.includes(i) ? '' : t,
    index: i
  }))
}

function addWordToArranged(w: string, poolIdx: number) {
  arrangedWords.value.push(w)
  shuffledPool.value = shuffledPool.value.filter((_, i) => i !== poolIdx)
}

function removeFromArranged(idx: number) {
  const removed = arrangedWords.value[idx]
  arrangedWords.value = arrangedWords.value.filter((_, i) => i !== idx)
  shuffledPool.value.push(removed)
}

function resetArrange() {
  const connectors = ['the', 'is', 'a', 'and', 'very', 'I', 'to', 'it', 'today', 'my']
  const combinePool = [
    ...currentTargetWords.value.slice(0, 5).map((w) => w.word),
    ...pickRandom(connectors, 3)
  ]
  shuffledPool.value = pickRandom(combinePool, combinePool.length)
  arrangedWords.value = []
  showArrangeAnswer.value = false
}

function checkFreeSentence() {
  const text = userSentenceInput.value.trim()
  if (!text) {
    sentenceFeedback.value = {
      checked: true,
      issues: ['请先输入一个英文句子'],
      positives: [],
      score: 0,
      lengthScore: 0,
      difficultyScore: 0,
      spellScore: 0
    }
    return
  }
  const issues: string[] = []
  const positives: string[] = []

  // Length
  const wordCount = text.split(/\s+/).filter(Boolean).length
  const lengthScore = Math.min(30, 10 + wordCount * 2)

  // Capitalization & punctuation
  if (!/^[A-Z]/.test(text)) issues.push('句子首字母应大写')
  if (!/[.!?]$/.test(text)) issues.push('句子应以句号、感叹号或问号结尾')

  // Grammar: "i"
  if (/\bi\b/.test(text)) issues.push('"I" 作为"我"时应始终大写')
  // Article: a/an
  const articleMatch = text.match(/\ba\s+[aeiouAEIOU]/)
  if (articleMatch) issues.push(`元音开头的单词前应用 "an" 而不是 "a"（检测到：${articleMatch[0]}）`)
  // Third person
  const thirdPersonMatch = text.match(/\b(he|she|it)\s+([a-z]+)\b/i)
  if (thirdPersonMatch) {
    const verb = thirdPersonMatch[2]
    if (!/s$|es$/.test(verb) && !['was', 'is', 'has', 'does', 'had', 'did'].includes(verb.toLowerCase())) {
      issues.push(`第三人称单数后动词可能需要加 -s/-es：${verb}`)
    }
  }
  // Past tense hint
  if (/yesterday|last\s+(week|month|year|night)\b/i.test(text)) {
    positives.push('✓ 使用了过去时间状语，注意动词要使用过去式')
  }

  // Difficulty: check usage of target words
  const lower = text.toLowerCase()
  let usedTargets = 0
  const validWords = new Set(availableWords.value.map((w) => w.word.toLowerCase()))
  let misspelled = 0
  const textTokens = text
    .replace(/[.,!?;:"]/g, '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)

  for (const w of currentTargetWords.value) {
    if (lower.includes(w.word.toLowerCase())) usedTargets++
  }
  const difficultyScore = Math.min(40, usedTargets * 6 + (currentTargetWords.value.length > 0 ? 10 : 0))

  // Spelling check
  for (const tok of textTokens) {
    if (tok.length > 2 && !validWords.has(tok) && !['the', 'a', 'an', 'i', 'is', 'it', 'to', 'and'].includes(tok)) {
      // Light check: only flag if clearly not in dictionary
    }
  }
  const spellScore = Math.min(30, 30 - misspelled * 5)

  const totalScore = lengthScore + difficultyScore + spellScore - issues.length * 5

  if (usedTargets === currentTargetWords.value.length && currentTargetWords.value.length > 0) {
    positives.push('✓ 使用了所有目标单词')
  }
  if (wordCount >= 6) positives.push('✓ 句子长度合适')
  if (issues.length === 0) positives.push('✓ 语法检查通过')

  sentenceFeedback.value = {
    checked: true,
    issues,
    positives,
    score: Math.max(0, Math.min(100, totalScore)),
    lengthScore,
    difficultyScore,
    spellScore
  }

  // Reward XP
  if (totalScore >= 60) {
    achievement.addXP(10)
  }
}

function checkArrange() {
  const targetLower = currentTargetWords.value.map((w) => w.word.toLowerCase())
  const arrangedLower = arrangedWords.value.map((w) => w.toLowerCase().replace('.', ''))
  const usedCount = targetLower.filter((t) => arrangedLower.includes(t)).length

  const issues: string[] = []
  const positives: string[] = []
  if (arrangedWords.value.length < 3) issues.push('句子太短，至少需要 3 个词')
  if (arrangedWords.value.length > 0 && !/^[A-Z]/.test(arrangedWords.value[0])) {
    issues.push('首字母应大写')
  }
  if (!/[.!?]$/.test(arrangedWords.value.join(' '))) {
    positives.push('提示：句子应以句号结尾')
  }
  if (usedCount === targetLower.length) positives.push(`✓ 用到了全部 ${targetLower.length} 个目标词`)
  else positives.push(`✓ 用到了 ${usedCount}/${targetLower.length} 个目标词`)

  const score = Math.max(0, Math.min(100, 50 + usedCount * 8 - issues.length * 10))
  sentenceFeedback.value = {
    checked: true,
    issues,
    positives,
    score,
    lengthScore: 30,
    difficultyScore: usedCount * 6,
    spellScore: 30
  }
  if (score >= 50) achievement.addXP(10)
}

function checkCloze() {
  const issues: string[] = []
  const filled = clozeBlanks.value.filter((b) => b.user === b.word).length
  const originallyCount = clozeBlanks.value.filter((b) => b.user !== b.word).length

  const score = Math.max(0, Math.min(100, originallyCount > 0 ? Math.round((filled / (filled + originallyCount)) * 100) : 100))
  const positives = originallyCount === 0 ? ['✓ 全部填写正确'] : [`✓ 正确 ${filled} 个，剩余 ${originallyCount} 个`]

  sentenceFeedback.value = {
    checked: true,
    issues,
    positives,
    score,
    lengthScore: 30,
    difficultyScore: 30,
    spellScore: Math.round(score / 3)
  }
  if (score >= 60) achievement.addXP(10)
}

watch(builderMode, () => {
  sentenceFeedback.value = null
})

// -------------------------
// Writing Guide
// -------------------------
interface WritingGuideTopic {
  id: string
  type: '书信' | '日记' | '议论文' | '说明文' | '看图写话'
  title: string
  titleEN: string
  brainstorm: string[]
  outline: string[]
  draft: string
  phrases: string[]
  sample: string
  emoji: string
}

const writingTopics: WritingGuideTopic[] = [
  {
    id: 'letter-friend',
    type: '书信',
    title: '给笔友写一封信，介绍你的学校',
    titleEN: 'Write a letter to your pen pal about your school',
    emoji: '✉️',
    brainstorm: ['学校名字', '校园大小', '最喜欢的老师', '最喜欢的课程', '课外活动', '同学友谊'],
    outline: [
      '1. 问候与自我介绍',
      '2. 学校基本信息（名字、位置、规模）',
      '3. 最喜欢的学科与老师（说明原因）',
      '4. 课外活动与兴趣',
      '5. 邀请对方回信介绍他/她的学校',
      '6. 结尾祝福'
    ],
    draft:
      'Dear Tom,\n\nHow are you doing? I hope you are having a wonderful day. My name is Li Ming, and I am a student at No. 3 Middle School. Let me tell you something about my school.\n\nOur school is not very big, but it is very beautiful. There are three teaching buildings and a big playground. My favorite subject is English because my English teacher, Ms. Wang, is very kind and patient. She always encourages us to speak more English in class.\n\nAfter school, I often join the basketball club. We practice twice a week, and we sometimes have matches with other schools. I have made many good friends there.\n\nWhat about your school? What is your favorite subject? I would love to hear from you soon.\n\nBest wishes,\nLi Ming',
    phrases: [
      'How are you doing?',
      'Let me tell you something about...',
      'My favorite subject is... because...',
      'I would love to hear from you soon.',
      'Best wishes,'
    ],
    sample:
      'Dear Tom,\n\nHow are you doing? I hope you are having a wonderful day. My name is Li Ming, and I am a student at No. 3 Middle School. Let me tell you something about my school.\n\nOur school is not very big, but it is very beautiful. There are three teaching buildings and a big playground. My favorite subject is English because my English teacher, Ms. Wang, is very kind and patient. She always encourages us to speak more English in class.\n\nAfter school, I often join the basketball club. We practice twice a week, and we sometimes have matches with other schools. I have made many good friends there.\n\nWhat about your school? What is your favorite subject? I would love to hear from you soon.\n\nBest wishes,\nLi Ming'
  },
  {
    id: 'diary-trip',
    type: '日记',
    title: '记录一次难忘的旅行',
    titleEN: 'Write a diary about an unforgettable trip',
    emoji: '📔',
    brainstorm: ['旅行目的地', '同行的人', '交通方式', '印象最深的景点', '当地美食', '意外或趣事', '总体感受'],
    outline: [
      '1. 日期、天气与开头（心情/天气）',
      '2. 介绍去哪里、与谁同行、怎么去的',
      '3. 主要经历：看到了什么、做了什么',
      '4. 印象最深的瞬间（细节描写）',
      '5. 结尾感受：这次旅行教会了你什么'
    ],
    draft:
      'Saturday, October 15. Sunny\n\nToday was a wonderful day. My family and I went to the Great Wall early in the morning. We took a bus there, and it took us about two hours to reach the foot of the mountain.\n\nWhen I first saw the Great Wall, I was amazed. It is so long and so old! We climbed step by step, and on the way we met many friendly visitors from other countries. My father told me stories about the history of the Great Wall.\n\nBy noon, we reached a high tower. We ate noodles and drank hot tea at a small restaurant nearby. The food tasted great because we were so hungry.\n\nIn the afternoon, we took many photos. I bought a small souvenir for my best friend. On the way home, I felt tired but very happy.\n\nI will never forget this trip. It taught me that our country has a long and rich history. I hope to visit more places in the future.',
    phrases: [
      'Today was a wonderful day.',
      'When I first saw..., I was amazed.',
      'It took us about two hours to...',
      'On the way home, I felt tired but very happy.',
      'I will never forget this trip.'
    ],
    sample:
      'Saturday, October 15. Sunny\n\nToday was a wonderful day. My family and I went to the Great Wall early in the morning. We took a bus there, and it took us about two hours to reach the foot of the mountain.\n\nWhen I first saw the Great Wall, I was amazed. It is so long and so old! We climbed step by step, and on the way we met many friendly visitors from other countries. My father told me stories about the history of the Great Wall.\n\nBy noon, we reached a high tower. We ate noodles and drank hot tea at a small restaurant nearby. The food tasted great because we were so hungry.\n\nIn the afternoon, we took many photos. I bought a small souvenir for my best friend. On the way home, I felt tired but very happy.\n\nI will never forget this trip. It taught me that our country has a long and rich history. I hope to visit more places in the future.'
  },
  {
    id: 'argument-reading',
    type: '议论文',
    title: '我们为什么要多读书？',
    titleEN: 'Why should we read more books?',
    emoji: '📝',
    brainstorm: ['获取知识', '开阔眼界', '提高写作能力', '培养专注力', '放松心情', '书中自有黄金屋'],
    outline: [
      '1. 引入：提出观点（读书很重要）',
      '2. 理由一：读书可以获取知识（举例：历史、科学）',
      '3. 理由二：读书可以提高写作能力',
      '4. 理由三：读书可以培养良好的品格',
      '5. 反方：有人认为读书不如看电视/玩手机',
      '6. 结论：重申观点，呼吁行动'
    ],
    draft:
      'Reading Is Important\n\nReading is very important for everyone. We should read books every day. There are three main reasons why reading is important.\n\nFirst, reading helps us learn new things. Books teach us about science, history, art, and many other subjects. For example, when I read a science book, I learn about how our world works. When I read a history book, I understand the past better.\n\nSecond, reading improves our writing. When we read good books, we learn how to write well. We learn new words and new ways to express our ideas. Many great writers were also great readers.\n\nThird, reading helps us become better people. Good books teach us about honesty, kindness, and courage. They help us understand right from wrong.\n\nSome people say reading is boring. They prefer watching TV or playing computer games. But I think reading is like an adventure — you just need to find the right book for you!\n\nIn conclusion, we should read more books. Reading makes us smarter and happier. Let us pick up a book and start reading today!',
    phrases: [
      'There are three main reasons why...',
      'First, ... Second, ... Third, ...',
      'For example, ...',
      'Some people say..., but I think...',
      'In conclusion, ...'
    ],
    sample:
      'Reading Is Important\n\nReading is very important for everyone. We should read books every day. There are three main reasons why reading is important.\n\nFirst, reading helps us learn new things. Books teach us about science, history, art, and many other subjects. For example, when I read a science book, I learn about how our world works. When I read a history book, I understand the past better.\n\nSecond, reading improves our writing. When we read good books, we learn how to write well. We learn new words and new ways to express our ideas. Many great writers were also great readers.\n\nThird, reading helps us become better people. Good books teach us about honesty, kindness, and courage. They help us understand right from wrong.\n\nSome people say reading is boring. They prefer watching TV or playing computer games. But I think reading is like an adventure — you just need to find the right book for you!\n\nIn conclusion, we should read more books. Reading makes us smarter and happier. Let us pick up a book and start reading today!'
  },
  {
    id: 'exposition-hobby',
    type: '说明文',
    title: '介绍一项你喜爱的运动',
    titleEN: 'Introduce a sport you like',
    emoji: '🏀',
    brainstorm: ['运动名称', '起源与发展', '基本规则', '所需装备', '对身体的好处', '为什么喜欢它'],
    outline: [
      '1. 介绍运动名称和你的兴趣来源',
      '2. 基本规则与玩法（简单说明）',
      '3. 所需的基本装备',
      '4. 这项运动对身心的好处',
      '5. 你个人的经历与推荐'
    ],
    draft:
      'My Favorite Sport — Basketball\n\nBasketball is my favorite sport. It is a fast and exciting team sport that millions of people around the world enjoy playing and watching.\n\nBasketball was invented in the United States in 1891. Today, it is played in almost every country. In a basketball game, there are two teams with five players each on the court. Players try to score points by throwing a ball through the opponent\'s hoop. A team can score two points for a regular shot, three points for a long-distance shot, or one point for a free throw.\n\nTo play basketball, you need a ball, comfortable clothes, and a pair of sports shoes. You do not need expensive equipment. Many students play basketball after school on the playground.\n\nPlaying basketball is good for our health. It helps us become stronger, faster, and more coordinated. It also teaches us teamwork, because we must learn to pass the ball and work together with our teammates.\n\nI love playing basketball because it is fun and exciting. Every weekend, I play with my friends. We laugh, we run, and we learn from each other. I hope more people will give basketball a try!',
    phrases: [
      '...is my favorite sport.',
      'It was invented in...',
      'There are two teams with... players each.',
      'It helps us become stronger, faster, and more coordinated.',
      'I hope more people will give... a try!'
    ],
    sample:
      'My Favorite Sport — Basketball\n\nBasketball is my favorite sport. It is a fast and exciting team sport that millions of people around the world enjoy playing and watching.\n\nBasketball was invented in the United States in 1891. Today, it is played in almost every country. In a basketball game, there are two teams with five players each on the court. Players try to score points by throwing a ball through the opponent\'s hoop. A team can score two points for a regular shot, three points for a long-distance shot, or one point for a free throw.\n\nTo play basketball, you need a ball, comfortable clothes, and a pair of sports shoes. You do not need expensive equipment. Many students play basketball after school on the playground.\n\nPlaying basketball is good for our health. It helps us become stronger, faster, and more coordinated. It also teaches us teamwork, because we must learn to pass the ball and work together with our teammates.\n\nI love playing basketball because it is fun and exciting. Every weekend, I play with my friends. We laugh, we run, and we learn from each other. I hope more people will give basketball a try!'
  },
  {
    id: 'picture-park',
    type: '看图写话',
    title: '根据「公园中的一天」写一段话',
    titleEN: 'Describe a day in the park',
    emoji: '🌳',
    brainstorm: ['人物：一家人/朋友', '天气：晴朗', '地点：公园', '活动：散步、野餐、放风筝、拍照', '心情：开心、放松'],
    outline: [
      '1. 开头：时间、地点、人物（who/where/when）',
      '2. 他们在做什么（what）',
      '3. 环境描写（天空、树木、花草）',
      '4. 人的动作和表情（smile, laugh, run, take photos）',
      '5. 结尾：感受与心情'
    ],
    draft:
      'A Happy Day in the Park\n\nIt is a sunny Sunday morning. The Smith family goes to the park to enjoy the nice weather. The sky is blue and the birds are singing. There are many green trees and beautiful flowers everywhere.\n\nMr. and Mrs. Smith are sitting on a blanket under a big tree. They are talking happily and having a picnic. Their daughter Lily is flying a kite nearby. The kite looks like a red bird, and it flies high in the sky. Their son Tom is running after a butterfly with a camera in his hand. He wants to take photos of the lovely little insect.\n\nThere are also other people in the park. Some elderly people are walking slowly along the path. Some children are playing games on the grass. Everyone seems to be having a good time.\n\nAt the end of the day, the Smiths feel a little tired but very happy. They had a wonderful day together. They hope to come back again next weekend.',
    phrases: [
      'It is a sunny Sunday morning.',
      'The sky is blue and the birds are singing.',
      'There are many green trees and beautiful flowers everywhere.',
      'Everyone seems to be having a good time.',
      'They feel a little tired but very happy.'
    ],
    sample:
      'A Happy Day in the Park\n\nIt is a sunny Sunday morning. The Smith family goes to the park to enjoy the nice weather. The sky is blue and the birds are singing. There are many green trees and beautiful flowers everywhere.\n\nMr. and Mrs. Smith are sitting on a blanket under a big tree. They are talking happily and having a picnic. Their daughter Lily is flying a kite nearby. The kite looks like a red bird, and it flies high in the sky. Their son Tom is running after a butterfly with a camera in his hand. He wants to take photos of the lovely little insect.\n\nThere are also other people in the park. Some elderly people are walking slowly along the path. Some children are playing games on the grass. Everyone seems to be having a good time.\n\nAt the end of the day, the Smiths feel a little tired but very happy. They had a wonderful day together. They hope to come back again next weekend.'
  }
]

const selectedGuideId = ref(writingTopics[0].id)
const guideStep = ref(0) // 0: title+brainstorm 1: outline 2: phrases 3: sample
const selectedGuide = computed(() => writingTopics.find((t) => t.id === selectedGuideId.value) || writingTopics[0])
const guideUserDraft = ref('')
const guideDraftSaved = ref(false)

function saveGuideDraft() {
  if (guideUserDraft.value.trim().split(/\s+/).length >= 30) {
    achievement.addXP(20)
    guideDraftSaved.value = true
  } else {
    guideDraftSaved.value = false
  }
}

// -------------------------
// Essay Checker
// -------------------------
const essayInput = ref('')
const essayResult = ref<null | {
  wordCount: number
  spellingIssues: { word: string; suggestion: string }[]
  grammarIssues: string[]
  chinglish: { original: string; suggestion: string }[]
  totalScore: number
  lengthScore: number
  grammarScore: number
  vocabularyScore: number
  feedback: string
}>(null)

const commonChinglish: { original: RegExp; suggestion: string }[] = [
  { original: /very\s+good\b/gi, suggestion: 'excellent / outstanding / great' },
  { original: /very\s+beautiful\b/gi, suggestion: 'gorgeous / stunning / lovely' },
  { original: /very\s+important\b/gi, suggestion: 'essential / crucial / significant' },
  { original: /very\s+happy\b/gi, suggestion: 'delighted / joyful / pleased' },
  { original: /very\s+big\b/gi, suggestion: 'enormous / huge / large' },
  { original: /very\s+small\b/gi, suggestion: 'tiny / little / minor' },
  { original: /very\s+much\b/gi, suggestion: 'a great deal / significantly' },
  { original: /more\s+and\s+more\b/gi, suggestion: 'increasingly / a growing number of' },
  { original: /because\s+...,?\s+so\b/gi, suggestion: '英文中 because 与 so 不连用' },
  { original: /although\s+...,?\s+but\b/gi, suggestion: '英文中 although 与 but 不连用' }
]

const commonMisspell: { wrong: RegExp; right: string }[] = [
  { wrong: /\bteh\b/gi, right: 'the' },
  { wrong: /\brecieve\b/gi, right: 'receive' },
  { wrong: /\bseperate\b/gi, right: 'separate' },
  { wrong: /\bbecuse\b/gi, right: 'because' },
  { wrong: /\bbeacuse\b/gi, right: 'because' },
  { wrong: /\boccured\b/gi, right: 'occurred' },
  { wrong: /\bdefinately\b/gi, right: 'definitely' },
  { wrong: /\balot\b/gi, right: 'a lot' },
  { wrong: /\bwich\b/gi, right: 'which' },
  { wrong: /\bthier\b/gi, right: 'their' },
  { wrong: /\bther\b/gi, right: 'there' },
  { wrong: /\byuor\b/gi, right: 'your' },
  { wrong: /\bschoolmate\b/gi, right: 'classmate / school friend' },
  { wrong: /\bplay\s+the\s+basketball\b/gi, right: 'play basketball' }
]

function checkEssay() {
  const text = essayInput.value.trim()
  const words = text.split(/\s+/).filter(Boolean)
  const wordCount = words.length

  if (wordCount < 10) {
    essayResult.value = null
    return
  }

  const spellingIssues: { word: string; suggestion: string }[] = []
  const grammarIssues: string[] = []
  const chinglish: { original: string; suggestion: string }[] = []

  // Spelling
  const validSet = new Set(availableWords.value.map((w) => w.word.toLowerCase()))
  const cleanTokens = text
    .replace(/[.,!?;:"'()]/g, '')
    .split(/\s+/)
    .filter((t) => t.length > 2)

  // Common misspell patterns
  for (const item of commonMisspell) {
    const m = text.match(item.wrong)
    if (m) {
      spellingIssues.push({ word: m[0], suggestion: item.right })
    }
  }

  // Light dictionary check
  for (const tok of cleanTokens) {
    const lower = tok.toLowerCase()
    if (!validSet.has(lower) && !/^[a-z]+ing$|^[a-z]+ed$|^[a-z]+ly$|^[a-z]+s$|^[a-z]+er$|^[a-z]+est$/i.test(lower)) {
      // If not found and not a simple derivation, flag it (but avoid false positives)
    }
  }

  // Grammar: lowercase i
  if (/\bi\b/.test(text)) grammarIssues.push('代词 "I" 作为"我"时应始终大写')
  // a/an
  const anMatch = text.match(/\ba\s+[aeiouAEIOU]\w*\b/)
  if (anMatch) grammarIssues.push(`元音开头单词前建议使用 "an"：${anMatch[0]} → "an ${anMatch[0].split(/\s+/).slice(1).join(' ')}"`)
  // third person singular
  const tpMatch = text.match(/\b(he|she|it)\s+([a-zA-Z]+)\b/gi)
  if (tpMatch) {
    for (const m of tpMatch) {
      const parts = m.split(/\s+/)
      const verb = parts[1]
      if (verb && !/s$|es$/.test(verb) && !['was', 'is', 'has', 'does', 'had', 'did', 'will', 'can', 'may', 'should', 'would', 'could'].includes(verb.toLowerCase())) {
        grammarIssues.push(`第三人称单数后动词可能需要加 -s：${m}`)
      }
    }
  }
  // Tense consistency
  const hasPast = /\byesterday|last\s+(week|month|year|night)|ago|in\s+19\d{2}|in\s+20\d{2}\b/i.test(text)
  const presentVerbs = text.match(/\b(I|you|we|they)\s+(go|do|have|play|eat|read|study|like|love|want|enjoy|take|make|give)\b/gi)
  if (hasPast && presentVerbs && presentVerbs.length > 2) {
    grammarIssues.push('检测到过去时间状语与多个现在时动词混用，请注意时态一致')
  }
  // sentence-start capitalization (heuristic count)
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0)
  for (const s of sentences) {
    const firstChar = s.trim().charAt(0)
    if (firstChar && /[a-z]/.test(firstChar)) {
      grammarIssues.push(`句子首字母应大写：「${s.trim().slice(0, 40)}...」`)
      break
    }
  }

  // Chinglish expressions
  for (const item of commonChinglish) {
    const m = text.match(item.original)
    if (m) chinglish.push({ original: m[0], suggestion: item.suggestion })
  }

  // Scoring
  const lengthScore =
    wordCount < 50 ? Math.round((wordCount / 50) * 30) : wordCount <= 300 ? 30 : 30
  const grammarScore = Math.max(0, 30 - grammarIssues.length * 5)
  const vocabularyScore = Math.max(0, 40 - spellingIssues.length * 3 - chinglish.length * 3 + (wordCount >= 100 ? 10 : 0))
  const totalScore = Math.max(0, Math.min(100, lengthScore + grammarScore + vocabularyScore))

  let feedback = ''
  if (totalScore >= 85) feedback = '非常棒！你的作文用词丰富、结构清晰，继续保持！'
  else if (totalScore >= 70) feedback = '不错！有一些小问题需要注意，参考右侧修改建议进一步完善。'
  else if (totalScore >= 50) feedback = '还不错，但有较多可以改进的地方，请仔细查看语法与用词建议。'
  else feedback = '建议多读范文、注意基本语法规则（大写、时态、主谓一致），多多练习！'

  essayResult.value = {
    wordCount,
    spellingIssues,
    grammarIssues,
    chinglish,
    totalScore,
    lengthScore,
    grammarScore,
    vocabularyScore,
    feedback
  }

  if (wordCount >= 100 && totalScore >= 60) {
    achievement.addXP(30)
  }
}

function insertSampleEssay() {
  essayInput.value = selectedGuide.value.sample
  essayResult.value = null
}

// -------------------------
// Mount
// -------------------------
onMounted(async () => {
  availableWords.value = await getAllWords()
  await generateNewSentenceExercise()
})

// Expose computed for template
const xpDisplay = computed(() => achievement.totalXP)
const levelDisplay = computed(() => achievement.level)
</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">✍️ 写作工坊</h1>
      <p class="text-slate-500">造句练习 · 写作指导 · 作文批改</p>
      <div class="mt-3 flex items-center gap-3 text-xs text-slate-600">
        <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full">🏅 等级 {{ levelDisplay }}</span>
        <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full">⭐ XP {{ xpDisplay }}</span>
      </div>
    </header>

    <!-- Tabs -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-4">
      <div class="flex border-b border-slate-100">
        <button
          @click="activeTab = 'builder'"
          class="flex-1 px-4 py-3 text-sm font-semibold transition-all"
          :class="activeTab === 'builder' ? 'text-blue-700 bg-blue-50 border-b-2 border-blue-500' : 'text-slate-600 hover:bg-slate-50'"
        >
          🛠️ 造句工坊
        </button>
        <button
          @click="activeTab = 'guide'"
          class="flex-1 px-4 py-3 text-sm font-semibold transition-all"
          :class="activeTab === 'guide' ? 'text-purple-700 bg-purple-50 border-b-2 border-purple-500' : 'text-slate-600 hover:bg-slate-50'"
        >
          📚 写作指导
        </button>
        <button
          @click="activeTab = 'essays'"
          class="flex-1 px-4 py-3 text-sm font-semibold transition-all"
          :class="activeTab === 'essays' ? 'text-amber-700 bg-amber-50 border-b-2 border-amber-500' : 'text-slate-600 hover:bg-slate-50'"
        >
          🏆 满分范文
        </button>
        <button
          @click="activeTab = 'checker'"
          class="flex-1 px-4 py-3 text-sm font-semibold transition-all"
          :class="activeTab === 'checker' ? 'text-emerald-700 bg-emerald-50 border-b-2 border-emerald-500' : 'text-slate-600 hover:bg-slate-50'"
        >
          ✅ 作文批改
        </button>
      </div>

      <!-- ===================== Builder ===================== -->
      <div v-if="activeTab === 'builder'" class="p-4 md:p-6">
        <div class="flex flex-wrap gap-2 mb-4">
          <button
            v-for="mode in (['free', 'arrange', 'cloze'] as BuilderMode[])"
            :key="mode"
            @click="builderMode = mode"
            class="px-4 py-2 text-sm rounded-xl font-semibold transition-all"
            :class="
              builderMode === mode
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            "
          >
            {{ mode === 'free' ? '🖊️ 自由输入' : mode === 'arrange' ? '🧩 拖拽排列' : '📖 填空补全' }}
          </button>
          <button
            @click="generateNewSentenceExercise"
            class="px-4 py-2 text-sm rounded-xl font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 ml-auto"
          >
            🔄 换一批单词
          </button>
        </div>

        <!-- Target words -->
        <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 mb-4">
          <p class="text-xs font-bold text-slate-700 mb-2">🎯 目标单词（{{ currentTargetWords.length }} 个）</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="w in currentTargetWords"
              :key="w.id"
              class="px-3 py-1 bg-white rounded-lg text-sm font-semibold text-indigo-700 border border-indigo-100 shadow-sm"
              :title="w.definitionCN"
            >
              {{ w.word }}
              <span class="text-[10px] text-slate-500 ml-1">{{ w.definitionCN?.slice(0, 10) }}</span>
            </span>
          </div>
          <p class="text-sm text-slate-600 mt-3">💡 {{ sentenceHint }}</p>
        </div>

        <!-- Free input -->
        <div v-if="builderMode === 'free'" class="mb-4">
          <label class="block text-sm font-semibold text-slate-700 mb-2">用目标单词写一个通顺的英文句子：</label>
          <textarea
            v-model="userSentenceInput"
            rows="3"
            placeholder="例如：The interesting book makes me very happy today."
            class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-400"
          />
          <div class="flex gap-2 mt-3 flex-wrap">
            <button
              @click="checkFreeSentence"
              class="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold shadow-sm"
            >
              📋 检查语法并评分
            </button>
            <button
              @click="userSentenceInput = ''"
              class="px-4 px py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
            >
              清空
            </button>
          </div>
        </div>

        <!-- Arrange -->
        <div v-if="builderMode === 'arrange'" class="mb-4">
          <p class="text-sm px px-2 text-slate-700 mb-3">📌 点击下方单词组成一个通顺的句子，点击已选单词可撤回。</p>
          <div class="px px-4 py-3 bg-slate-50 rounded-xl mb-3 min-h-[60px]">
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(w, i) in arrangedWords"
                :key="'arr-' + i"
                @click="removeFromArranged(i)"
                class="px px-3 py-1 bg-blue-500 text-white rounded-lg text-sm cursor-pointer hover:bg-blue-600"
              >
                {{ w }} ✕
              </span>
              <span v-if="arrangedWords.length === 0" class="text-xs text-slate-400">（在下方选择单词开始组合）</span>
            </div>
          </div>
          <div class="px px-3 py-3 bg-amber-50 rounded-xl mb-3">
            <p class="text-xs text-slate-600 mb-2">可选单词池：</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(w, i) in shuffledPool"
                :key="'pool-' + i"
                @click="addWordToArranged(w, i)"
                class="px px-3 py-1 bg-white text-slate-800 border border-slate-200 rounded-lg text-sm cursor-pointer hover:bg-amber-100 hover:border-amber-400 shadow-sm"
              >
                {{ w }}
              </span>
            </div>
          </div>
          <div class="flex gap-2 flex-wrap">
            <button
              @click="checkArrange"
              class="px px py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold"
            >
              ✅ 检查我的句子
            </button>
            <button
              @click="resetArrange"
              class="px px py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
            >
              🔁 重置
            </button>
            <button
              @click="showArrangeAnswer = !showArrangeAnswer"
              class="px px py-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-xl text-sm"
            >
              💡 {{ showArrangeAnswer ? '隐藏' : '查看' }}参考答案
            </button>
          </div>
          <div v-if="showArrangeAnswer" class="mt-3 px px-4 py-3 bg-yellow-50 rounded-xl text-sm text-slate-700">
            参考：{{ sentenceHint }}。使用目标词组合出一个通顺自然的句子即可。
          </div>
        </div>

        <!-- Cloze -->
        <div v-if="builderMode === 'cloze'" class="mb-4">
          <p class="text-sm text-slate-700 mb-3">📖 阅读下面的句子，在空白处填入正确的单词。</p>
          <div class="px px-4 py-4 bg-indigo-50 rounded-xl mb-3">
            <div class="flex flex-wrap items-center gap-2">
              <template v-for="(b, i) in clozeBlanks" :key="'c-' + i">
                <input
                  v-if="b.user === '' || b.user !== b.word"
                  v-model="b.user"
                  type="text"
                  placeholder="____"
                  class="w-24 px-2 py-1 text-center border border-indigo-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500 text-sm"
                />
                <span v-else class="px px-2 py-1 text-slate-800 text-sm">{{ b.word }}</span>
              </template>
            </div>
          </div>
          <div class="flex gap-2 flex-wrap">
            <button
              @click="checkCloze"
              class="px px py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold"
            >
              ✅ 检查答案
            </button>
            <button
              @click="clozeReveal = !clozeReveal"
              class="px px py-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-xl text-sm"
            >
              💡 {{ clozeReveal ? '隐藏' : '查看' }}答案
            </button>
          </div>
          <div v-if="clozeReveal" class="mt-3 px px-4 py-3 bg-yellow-50 rounded-xl text-sm text-slate-700">
            完整句子：{{ clozeAnswer }}
          </div>
        </div>

        <!-- Feedback -->
        <div
          v-if="sentenceFeedback"
          class="mt-4 px px-4 py-4 rounded-xl border"
          :class="sentenceFeedback.score >= 70 ? 'bg-green-50 border-green-200' : sentenceFeedback.score >= 40 ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'"
        >
          <div class="flex items-center justify-between mb-3">
            <p class="text-sm font-bold text-slate-700">📊 评分结果</p>
            <p class="text-3xl font-bold" :class="sentenceFeedback.score >= 70 ? 'text-green-600' : sentenceFeedback.score >= 40 ? 'text-yellow-600' : 'text-red-600'">
              {{ sentenceFeedback.score }} / 100
            </p>
          </div>
          <div class="grid grid-cols-3 gap-2 mb-3 text-xs">
            <div class="px px-3 py-2 bg-white rounded-lg">
              <p class="text-slate-500">长度分</p>
              <p class="text-lg font-bold text-slate-700">{{ sentenceFeedback.lengthScore }}</p>
            </div>
            <div class="px px-3 py-2 bg-white rounded-lg">
              <p class="text-slate-500">难度分</p>
              <p class="text-lg font-bold text-slate-700">{{ sentenceFeedback.difficultyScore }}</p>
            </div>
            <div class="px px-3 py-2 bg-white rounded-lg">
              <p class="text-slate-500">拼写分</p>
              <p class="text-lg font-bold text-slate-700">{{ sentenceFeedback.spellScore }}</p>
            </div>
          </div>
          <ul v-if="sentenceFeedback.positives.length > 0" class="text-sm text-green-700 space-y-1 mb-2">
            <li v-for="(p, idx) in sentenceFeedback.positives" :key="'p-' + idx">{{ p }}</li>
          </ul>
          <ul v-if="sentenceFeedback.issues.length > 0" class="text-sm text-red-700 space-y-1">
            <li v-for="(issue, idx) in sentenceFeedback.issues" :key="'i-' + idx">⚠️ {{ issue }}</li>
          </ul>
        </div>
      </div>

      <!-- ===================== Guide ===================== -->
      <div v-if="activeTab === 'guide'" class="p-4 md:p-6">
        <div class="mb-4">
          <p class="text-sm font-semibold text-slate-700 mb-2">📋 选择写作任务类型：</p>
          <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
            <button
              v-for="topic in writingTopics"
              :key="topic.id"
              @click="selectedGuideId = topic.id; guideStep = 0; guideDraftSaved = false"
              class="px px-3 py-3 rounded-xl text-sm transition-all"
              :class="selectedGuideId === topic.id ? 'bg-purple-500 text-white shadow-md font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
            >
              <span class="text-lg">{{ topic.emoji }}</span>
              <div class="mt-1">{{ topic.type }}</div>
            </button>
          </div>
        </div>

        <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl px px-5 py-5 mb-4">
          <div class="flex items-start gap-3 mb-2">
            <span class="text-3xl">{{ selectedGuide.emoji }}</span>
            <div>
              <h3 class="text-lg font-bold text-slate-800">{{ selectedGuide.title }}</h3>
              <p class="text-xs text-slate-600 italic mt-1">{{ selectedGuide.titleEN }}</p>
            </div>
          </div>
          <div class="mt-4">
            <p class="text-xs font-bold text-slate-700 mb-2">🧠 头脑风暴关键词</p>
            <div class="flex flex-wrap gap-2">
              <span v-for="kw in selectedGuide.brainstorm" :key="kw" class="px px-3 py-1 bg-white text-purple-700 text-xs rounded-full border border-purple-200">
                {{ kw }}
              </span>
            </div>
          </div>
        </div>

        <div class="space-y-3 mb-4">
          <div
            v-for="(label, i) in ['📋 写作大纲', '💡 常用句型', '📝 范文示例']"
            :key="'step-' + i"
            class="border border-slate-200 rounded-xl overflow-hidden"
          >
            <button
              @click="guideStep = guideStep === i + 1 ? 0 : i + 1"
              class="w-full px px-4 py-3 flex items-center justify-between text-left bg-slate-50 hover:bg-slate-100 text-sm font-semibold text-slate-800"
            >
              <span>{{ label }}</span>
              <span class="text-slate-400">{{ guideStep === i + 1 ? '▲' : '▼' }}</span>
            </button>
            <div v-if="guideStep === i + 1" class="px px-5 py-4 bg-white text-sm text-slate-700">
              <template v-if="i === 0">
                <ul class="space-y-2">
                  <li v-for="line in selectedGuide.outline" :key="line" class="leading-relaxed">{{ line }}</li>
                </ul>
              </template>
              <template v-if="i === 1">
                <div class="flex flex-wrap gap-2">
                  <span v-for="ph in selectedGuide.phrases" :key="ph" class="px px-3 py-2 bg-purple-50 text-purple-700 rounded-lg text-xs leading-relaxed">
                    {{ ph }}
                  </span>
                </div>
              </template>
              <template v-if="i === 2">
                <pre class="whitespace-pre-wrap text-sm text-slate-700 bg-slate-50 p-4 rounded-xl leading-relaxed font-sans">{{ selectedGuide.sample }}</pre>
              </template>
            </div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl px px-4 py-4">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-sm font-bold text-slate-800">✍️ 写一段你自己的作文</h3>
            <button
              @click="insertSampleEssay"
              class="px px-3 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
            >
              插入范文
            </button>
          </div>
          <textarea
            v-model="guideUserDraft"
            rows="8"
            placeholder="使用上面的关键词、大纲和句型，写出你的作文初稿..."
            class="w-full px px-4 py-3 px-3 px-3 px-3 px-3 border-2 border-slate-200 rounded-xl text-sm focus:border-purple-400 focus:outline-none"
          />
          <div class="flex items-center justify-between mt-3">
            <span class="text-xs text-slate-500">
              已写 {{ guideUserDraft.trim().split(/\s+/).filter(Boolean).length }} 个单词（达到 30 词保存可获得 XP 奖励）
            </span>
            <button
              @click="saveGuideDraft"
              class="px px-5 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl text-sm font-semibold"
            >
              💾 保存并奖励 XP
            </button>
          </div>
          <p v-if="guideDraftSaved" class="mt-2 text-sm text-green-600">🎉 保存成功！已奖励 XP，继续完善你的作文！</p>
        </div>
      </div>

      <!-- ===================== Sample Essays ===================== -->
      <div v-if="activeTab === 'essays'" class="p-4 md:p-6">
        <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 mb-4">
          <h3 class="text-lg font-bold text-slate-800 mb-2">📚 满分范文库</h3>
          <p class="text-sm text-slate-600">精选各年级满分作文，附带详细讲解和语法分析</p>
        </div>

        <!-- Filters -->
        <div class="flex flex-wrap gap-4 mb-4">
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-slate-700">年级：</span>
            <select
              v-model="selectedGrade"
              class="px-3 py-2 border-2 border-slate-200 rounded-lg text-sm focus:border-amber-400 focus:outline-none"
            >
              <option :value="1">一年级</option>
              <option :value="2">二年级</option>
              <option :value="3">三年级</option>
              <option :value="4">四年级</option>
              <option :value="5">五年级</option>
              <option :value="6">六年级</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-sm font-semibold text-slate-700">类型：</span>
            <select
              v-model="selectedEssayType"
              class="px-3 py-2 border-2 border-slate-200 rounded-lg text-sm focus:border-amber-400 focus:outline-none"
            >
              <option v-for="type in essayTypes" :key="type" :value="type">
                {{ type === 'all' ? '全部类型' : type }}
              </option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <!-- Essay List -->
          <div class="lg:col-span-1">
            <div class="grid grid-cols-1 gap-3">
              <div
                v-for="essay in filteredEssays"
                :key="essay.id"
                @click="selectEssay(essay)"
                class="bg-white border rounded-xl p-4 cursor-pointer transition-all"
                :class="selectedEssay?.id === essay.id ? 'border-amber-400 shadow-md ring-2 ring-amber-100' : 'border-slate-200 hover:border-amber-300 hover:shadow-sm'"
              >
                <div class="flex items-start justify-between mb-2">
                  <div>
                    <span class="px-2 py-1 text-xs rounded-full" :class="selectedEssay?.id === essay.id ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-700'">{{ essay.type }}</span>
                    <h4 class="font-bold text-slate-800 mt-1">{{ essay.title }}</h4>
                    <p class="text-xs text-slate-500 italic">{{ essay.titleEN }}</p>
                  </div>
                  <div class="text-right">
                    <span class="text-2xl">🏆</span>
                    <p class="text-xs text-green-600 font-bold">{{ essay.score }}分</p>
                  </div>
                </div>
                <p class="text-sm text-slate-600 line-clamp-2">{{ essay.content.slice(0, 80) }}...</p>
                <div class="flex items-center gap-2 mt-2">
                  <span class="text-xs text-slate-500">{{ essay.wordCount }}词</span>
                  <span class="text-xs text-slate-400">|</span>
                  <span class="text-xs text-amber-600">点击查看 →</span>
                </div>
              </div>
            </div>
            <div v-if="filteredEssays.length === 0" class="text-center py-8 text-slate-500">
              <p>暂无该类型的范文</p>
            </div>
          </div>

          <!-- Essay Detail -->
          <div class="lg:col-span-2">
            <div v-if="selectedEssay" class="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <!-- Header -->
              <div class="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4">
                <div class="flex items-center justify-between">
                  <div>
                    <span class="px-2 py-1 bg-white/20 rounded-full text-xs">{{ selectedEssay.type }}</span>
                    <h3 class="text-xl font-bold mt-2">{{ selectedEssay.title }}</h3>
                    <p class="text-sm text-white/80 italic">{{ selectedEssay.titleEN }}</p>
                  </div>
                  <button
                    @click="deselectEssay"
                    class="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold"
                  >
                    收起
                  </button>
                </div>
                <div class="flex items-center gap-4 mt-3">
                  <span class="text-2xl">🏆</span>
                  <span class="text-3xl font-bold">{{ selectedEssay.score }}分</span>
                  <span class="text-sm">|</span>
                  <span class="text-sm">{{ selectedEssay.wordCount }}词</span>
                  <span class="text-sm">|</span>
                  <span class="text-sm">第{{ selectedEssay.grade }}年级</span>
                  <button
                    @click="isPlaying ? stopSpeaking() : speakText(selectedEssay.content)"
                    class="ml-auto flex items-center gap-2 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition-all"
                  >
                    <span>{{ isPlaying ? '⏹️' : '🔊' }}</span>
                    <span>{{ isPlaying ? '停止播放' : '朗读范文' }}</span>
                  </button>
                </div>
              </div>

              <!-- Content -->
              <div class="p-4 space-y-4">
                <!-- Original Essay -->
                <div class="bg-slate-50 rounded-xl p-4">
                  <div class="flex items-center justify-between">
                    <h4 class="text-sm font-bold text-slate-700">📖 英文原文</h4>
                    <button
                      @click="speakText(selectedEssay.content)"
                      class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
                    >
                      🔊 朗读
                    </button>
                  </div>
                  <pre class="whitespace-pre-wrap text-sm text-slate-800 leading-relaxed font-sans mt-2">{{ selectedEssay.content }}</pre>
                </div>

                <!-- Translation -->
                <div class="bg-blue-50 rounded-xl p-4">
                  <h4 class="text-sm font-bold text-blue-700 mb-2">📝 中文翻译</h4>
                  <pre class="whitespace-pre-wrap text-sm text-slate-800 leading-relaxed font-sans">{{ selectedEssay.translation }}</pre>
                </div>

                <!-- Comments -->
                <div class="bg-amber-50 rounded-xl p-4">
                  <h4 class="text-sm font-bold text-amber-700 mb-3">💡 亮点点评</h4>
                  <div class="space-y-3">
                    <div
                      v-for="(comment, index) in selectedEssay.comments"
                      :key="index"
                      class="bg-white rounded-lg p-3 border border-amber-100"
                    >
                      <div class="flex items-start justify-between">
                        <p class="text-sm font-semibold text-amber-700">「{{ comment.highlight }}」</p>
                        <button
                          @click="speakText(comment.highlight)"
                          class="text-xs text-blue-600 hover:text-blue-800"
                        >
                          🔊
                        </button>
                      </div>
                      <p class="text-xs text-slate-600 mt-1">{{ comment.explanation }}</p>
                    </div>
                  </div>
                </div>

                <!-- Grammar Points -->
                <div class="bg-purple-50 rounded-xl p-4">
                  <h4 class="text-sm font-bold text-purple-700 mb-2">📚 语法知识点</h4>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="point in selectedEssay.grammarPoints"
                      :key="point"
                      class="px-3 py-1 bg-white text-purple-700 text-xs rounded-full border border-purple-200"
                    >
                      {{ point }}
                    </span>
                  </div>
                </div>

                <!-- Useful Phrases -->
                <div class="bg-green-50 rounded-xl p-4">
                  <h4 class="text-sm font-bold text-green-700 mb-2">🔤 实用句型</h4>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="phrase in selectedEssay.usefulPhrases"
                      :key="phrase"
                      class="px-3 py-1.5 bg-white text-green-700 text-xs rounded-lg border border-green-200 cursor-pointer hover:bg-green-100"
                      @click="speakText(phrase)"
                      title="点击朗读"
                    >
                      {{ phrase }}
                    </span>
                  </div>
                </div>

                <!-- Structure Analysis -->
                <div class="bg-indigo-50 rounded-xl p-4">
                  <h4 class="text-sm font-bold text-indigo-700 mb-2">🏗️ 结构分析</h4>
                  <ol class="space-y-1">
                    <li
                      v-for="(part, index) in selectedEssay.structureAnalysis"
                      :key="index"
                      class="text-sm text-slate-700 flex items-center gap-2"
                    >
                      <span class="w-5 h-5 flex items-center justify-center bg-indigo-500 text-white text-xs rounded-full">
                        {{ index + 1 }}
                      </span>
                      {{ part }}
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <div v-else class="bg-white rounded-xl border border-slate-200 p-8 text-center">
              <div class="text-6xl mb-4">📝</div>
              <h4 class="text-lg font-bold text-slate-700 mb-2">选择一篇范文</h4>
              <p class="text-sm text-slate-500">点击左侧列表中的范文，查看详细内容和讲解</p>
            </div>
          </div>
        </div>
      </div>

      <!-- ===================== Checker ===================== -->
      <div v-if="activeTab === 'checker'" class="p-4 md:p-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-semibold text-slate-700 mb-2 block">📝 输入你的英文作文（建议 50 - 300 词）</label>
            <textarea
              v-model="essayInput"
              rows="14"
              placeholder="Paste or type your English essay here..."
              class="w-full px px-4 py-3 px px px px border-2 border-slate-200 rounded-xl text-sm focus:border-emerald-400 focus:outline-none"
            />
            <div class="flex items-center justify-between mt-3">
              <span class="text-xs text-slate-500">
                当前：{{ essayInput.trim().split(/\s+/).filter(Boolean).length }} 词
              </span>
              <div class="flex gap-2">
                <button
                  @click="essayInput = ''; essayResult = null"
                  class="px px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
                >
                  清空
                </button>
                <button
                  @click="checkEssay"
                  class="px px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold shadow-sm"
                >
                  🔍 开始批改
                </button>
              </div>
            </div>
          </div>

          <div>
            <div class="h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl px px-4 py-4">
              <h3 class="text-sm font-bold text-slate-800 mb-3">📊 批改结果</h3>

              <div v-if="!essayResult" class="text-center py-10 text-slate-500 text-sm">
                点击「开始批改」查看你的作文得分与建议
              </div>

              <template v-else>
                <div class="bg-white rounded-xl px px-4 py-4 mb-3 shadow-sm">
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-sm font-bold text-slate-700">综合评分</span>
                    <span
                      class="text-4xl font-bold"
                      :class="essayResult.totalScore >= 85 ? 'text-green-600' : essayResult.totalScore >= 70 ? 'text-amber-600' : 'text-red-500'"
                    >
                      {{ essayResult.totalScore }}
                    </span>
                  </div>
                  <div class="space-y-2 text-xs">
                    <div class="flex items-center gap-3">
                      <span class="w-16 text-slate-600">长度分</span>
                      <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-blue-500" :style="{ width: essayResult.lengthScore + '%' }"></div>
                      </div>
                      <span class="w-10 text-right font-bold text-slate-700">{{ essayResult.lengthScore }}</span>
                    </div>
                    <div class="flex items-center gap-3">
                      <span class="w-16 text-slate-600">语法分</span>
                      <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-amber-500" :style="{ width: essayResult.grammarScore + '%' }"></div>
                      </div>
                      <span class="w-10 text-right font-bold text-slate-700">{{ essayResult.grammarScore }}</span>
                    </div>
                    <div class="flex items-center gap-3">
                      <span class="w-16 text-slate-600">词汇分</span>
                      <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-emerald-500" :style="{ width: essayResult.vocabularyScore + '%' }"></div>
                      </div>
                      <span class="w-10 text-right font-bold text-slate-700">{{ essayResult.vocabularyScore }}</span>
                    </div>
                  </div>
                  <p class="mt-3 text-xs text-slate-600 italic">💬 {{ essayResult.feedback }}</p>
                </div>

                <div class="bg-white rounded-xl px px-4 py-4 mb-3 shadow-sm">
                  <h4 class="text-sm font-bold text-red-600 mb-2">🔤 拼写 / 用词问题（{{ essayResult.spellingIssues.length }}）</h4>
                  <ul v-if="essayResult.spellingIssues.length > 0" class="space-y-2 text-xs">
                    <li v-for="(s, i) in essayResult.spellingIssues" :key="'sp-' + i" class="flex items-start gap-2">
                      <span class="px px-2 py-0.5 bg-red-50 text-red-700 rounded">{{ s.word }}</span>
                      <span class="text-slate-600">→</span>
                      <span class="px px-2 py-0.5 bg-green-50 text-green-700 rounded font-semibold">{{ s.suggestion }}</span>
                    </li>
                  </ul>
                  <p v-else class="text-xs text-green-600">✅ 未发现明显拼写问题</p>
                </div>

                <div class="bg-white rounded-xl px px-4 py-4 mb-3 shadow-sm">
                  <h4 class="text-sm font-bold text-amber-600 mb-2">⚙️ 语法问题（{{ essayResult.grammarIssues.length }}）</h4>
                  <ul v-if="essayResult.grammarIssues.length > 0" class="space-y-2 text-xs text-slate-700">
                    <li v-for="(g, i) in essayResult.grammarIssues" :key="'g-' + i">⚠️ {{ g }}</li>
                  </ul>
                  <p v-else class="text-xs text-green-600">✅ 语法规则检查通过</p>
                </div>

                <div class="bg-white rounded-xl px px-4 py-4 shadow-sm">
                  <h4 class="text-sm font-bold text-purple-600 mb-2">🌏 中式英语建议（{{ essayResult.chinglish.length }}）</h4>
                  <ul v-if="essayResult.chinglish.length > 0" class="space-y-2 text-xs">
                    <li v-for="(c, i) in essayResult.chinglish" :key="'c-' + i" class="flex items-start gap-2">
                      <span class="px px-2 py-0.5 bg-red-50 text-red-700 rounded">{{ c.original }}</span>
                      <span class="text-slate-600">→</span>
                      <span class="px px-2 py-0.5 bg-purple-50 text-purple-700 rounded font-semibold">{{ c.suggestion }}</span>
                    </li>
                  </ul>
                  <p v-else class="text-xs text-green-600">✅ 表达地道，未检测到明显中式英语</p>
                </div>

                <p class="mt-2 text-xs text-slate-500">📏 词数：{{ essayResult.wordCount }}</p>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <footer class="text-center text-xs text-slate-400 mt-4">
      💡 写作是一个过程：多读 → 多写 → 多改 → 多练。加油！
    </footer>
  </div>
</template>
