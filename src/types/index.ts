// Word Entry - 单词数据模型
export interface WordEntry {
  id: string
  word: string
  phoneticUK: string
  phoneticUS: string
  audioUrlUK: string
  audioUrlUS: string
  partOfSpeech: string
  definitionCN: string
  definitionEN?: string
  exampleSentences: ExampleSentence[]
  imageUrl?: string
  gradeLevel: number
  topicCategory: string
  difficulty: 1 | 2 | 3 | 4 | 5
  examFrequency?: 'high' | 'medium' | 'low'
  learningStage: 'recognition' | 'understanding' | 'application' | 'extension'
  phonicsBreakdown?: string
  rootAffix?: RootAffix
  collocations?: string[]
  synonyms?: string[]
  antonyms?: string[]
  wordFamily?: string[]
  memoryTip?: string
  phoneticDifficulty?: string[]
  examTags?: string[]
  culturalNote?: string
}

export interface ExampleSentence {
  en: string
  zh: string
  audioUrl?: string
}

export interface RootAffix {
  prefix?: string
  root?: string
  suffix?: string
  meaning?: string
}

// Grammar Point - 语法点数据模型
export interface GrammarPoint {
  id: string
  title: string
  category: 'morphology' | 'syntax'
  subcategory: string
  gradeLevel: number
  difficulty: 1 | 2 | 3 | 4 | 5
  prerequisiteIds: string[]
  rule: string
  formula?: string
  examples: ExampleSentence[]
  commonMistakes: CommonMistake[]
  contrastWith?: GrammarContrast[]
  exercises: GrammarExercise[]
}

export interface CommonMistake {
  wrong: string
  correct: string
  reason: string
  errorLayer: 'L1' | 'L2' | 'L3' | 'L4'
}

export interface GrammarContrast {
  grammarId: string
  difference: string
}

export interface GrammarExercise {
  id: string
  type: 'choice' | 'fill' | 'transform' | 'error-correction'
  question: string
  options?: string[]
  answer: string
  explanation?: string
}

// Speech Score - 语音评测结果
export interface SpeechScore {
  overall: number
  completeness: number
  accuracy: number
  fluency: number
  stress?: number
  intonation?: number
  mispronouncedWords: MispronouncedWord[]
  waveformData?: number[]
  spectrogramData?: number[][]
}

export interface MispronouncedWord {
  word: string
  expected: string
  actual: string
  errorType: 'pronunciation' | 'omission' | 'insertion' | 'stress'
}

// Learning Progress - 学习进度
export interface WordMastery {
  wordId: string
  level: 0 | 1 | 2 | 3 | 4 | 5
  correctCount: number
  wrongCount: number
  lastReviewDate: number
  nextReviewDate: number
  easeFactor: number
  interval: number
  pronunciationScoreHistory: ScoreHistory[]
  spellingAccuracy: number
  errorTypes: ErrorType[]
}

export interface ScoreHistory {
  date: number
  score: number
}

export type ErrorType = 'spelling' | 'pronunciation' | 'meaning' | 'usage'

// Reading Record - 阅读记录
export interface ReadingRecord {
  passageId: string
  title: string
  wordCount: number
  lexileLevel: number
  timeSpent: number
  wpm: number
  comprehensionScore: number
  newWordsClicked: string[]
  date: number
}

// User Settings - 用户设置
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  fontSize: 'small' | 'medium' | 'large'
  accentType: 'uk' | 'us'
  speechRate: number
  dailyWordGoal: number
  dailyStudyTime: number
}

// Achievement - 成就
export interface Achievement {
  id: string
  type: 'milestone' | 'badge' | 'title'
  name: string
  description: string
  unlockedAt?: number
  progress?: number
  target?: number
}

// Grade Level - 年级
export type GradeLevel = 3 | 4 | 5 | 6 | 7 | 8 | 9

// Topic Category - 话题分类
export type TopicCategory =
  | 'personal-info' | 'family' | 'appearance' | 'emotions'
  | 'daily-routine' | 'food' | 'clothing' | 'housework'
  | 'school' | 'subjects' | '校园设施' | '师生关系' | '学习用品'
  | 'hobbies' | 'sports' | 'music' | 'reading' | 'games'
  | 'animals' | 'weather' | 'geography' | 'environment'
  | 'social' | 'greetings' | 'invitations' | 'advice' | 'thanks'
  | 'health' | 'body' | 'illness' | 'safety'
  | 'transport' | 'directions' | 'travel' | 'accommodation'
  | 'technology' | 'internet' | 'media'
  | 'culture' | 'festivals' | 'traditions' | 'history'
  | 'careers' | 'workplace' | 'money'
  | 'global' | 'cooperation' | 'sustainability'

// Part of Speech - 词性
export type PartOfSpeech =
  | 'noun' | 'verb' | 'adjective' | 'adverb'
  | 'pronoun' | 'preposition' | 'conjunction' | 'article'
  | 'numeral' | 'interjection'
