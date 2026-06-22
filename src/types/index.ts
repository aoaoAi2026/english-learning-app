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
  emoji?: string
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
  type: 'choice' | 'fill' | 'transform' | 'error-correction' | 'translate'
  question: string
  options?: string[]
  answer: string
  explanation?: string
  acceptedAnswers?: string[]
}

export interface GrammarChallengeLevel {
  level: 'basic' | 'advanced' | 'challenge'
  title: string
  xpReward: number
  passScore: number
  exercises: GrammarExercise[]
}

export interface GrammarConfusableItem {
  grammarId: string
  title: string
  rule: string
  examples: ExampleSentence[]
}

export interface GrammarConfusablePair {
  id: string
  title: string
  left: GrammarConfusableItem
  right: GrammarConfusableItem
  keyDifference: string[]
  exercises: GrammarExercise[]
}

export interface GrammarProgress {
  grammarId: string
  mastery: 'not-started' | 'learning' | 'mastered'
  basicPassed: boolean
  advancedPassed: boolean
  challengePassed: boolean
  correctCount: number
  wrongCount: number
  lastStudiedAt?: number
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
  theme: 'light' | 'dark' | 'sunset' | 'night' | 'rainbow' | 'auto'
  fontSize: 'small' | 'medium' | 'large'
  accentType: 'uk' | 'us'
  speechRate: number
  dailyWordGoal: number
  dailyStudyTime: number
  dailyMinutesLimit?: number
  gameMinutesLimit?: number
  breakReminderMinutes?: number
  studyMinutesToday?: number
  avgPronunciationScore?: number
  streakDays?: number
  wordsGoal?: number
}

// Achievement - 成就
export interface Achievement {
  id: string
  type: 'milestone' | 'badge' | 'title'
  name: string
  description: string
  icon?: string
  category?: 'vocabulary' | 'pronunciation' | 'reading' | 'streak'
  unlockedAt?: number
  progress?: number
  target?: number
}

export interface Milestone {
  id: string
  name: string
  description: string
  icon: string
  category: 'vocabulary' | 'pronunciation' | 'reading'
  target: number
  unit?: string
}

export interface AchievementBadge {
  id: string
  name: string
  description: string
  icon: string
  category: 'vocabulary' | 'pronunciation' | 'reading' | 'streak'
  condition:
    | { type: 'streak'; days: number }
    | { type: 'pronunciation-score'; min: number; consecutive?: number }
    | { type: 'pronunciation-improve'; delta: number }
    | { type: 'pronunciation-count'; count: number }
    | { type: 'reading-words'; words: number }
    | { type: 'reading-wpm'; wpm: number }
}

export interface StudyRecord {
  date: string
  minutes: number
  newWords: number
  pronunciationScore?: number
  readingWords?: number
  maxWpm?: number
}

export interface DailyQuote {
  text: string
  translation: string
  author?: string
}

export interface UserProfile {
  nickname: string
  avatar: string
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

// Phonics - 自然拼读
export interface PhonicsExample {
  word: string
  zh: string
}

export interface PhonicsRule {
  id: string
  rule: string
  sound: string
  description?: string
  examples: PhonicsExample[]
}

export interface PhonicsLevel {
  level: number
  title: string
  subtitle: string
  color: string
  rules: PhonicsRule[]
}

// Phonetics - 国际音标
export interface PhoneticsExample {
  word: string
  phonetic: string
  zh: string
}

export interface PhoneticsSymbol {
  id: string
  symbol: string
  name: string
  description: string
  mouth: string
  examples: PhoneticsExample[]
}

export type PhoneticsCategory =
  | 'monophthong-front'
  | 'monophthong-mid'
  | 'monophthong-back'
  | 'diphthong'
  | 'voiceless-consonant'
  | 'voiced-consonant'
  | 'nasal-semivowel-lateral'

export interface PhoneticsGroup {
  id: PhoneticsCategory
  title: string
  subtitle: string
  symbols: PhoneticsSymbol[]
}

export interface PhoneticsComparison {
  id: string
  title: string
  sounds: PhoneticsSymbol[]
  tip: string
}

// Roots & Affixes - 词根词缀
export type RootAffixKind = 'prefix' | 'suffix' | 'root'

export interface RootAffixExample {
  word: string
  meaning: string
}

export interface RootAffixEntry {
  id: string
  kind: RootAffixKind
  symbol: string
  meaning: string
  origin: string
  examples: RootAffixExample[]
  relatedWords: string[]
}

// Word Analysis - 单词分析结果（词根词缀分解）
export interface WordAnalysis {
  word: string
  prefix?: RootAffixEntry
  root?: RootAffixEntry
  suffix?: RootAffixEntry
  breakdown: string
  meaning: string
  relatedWords: string[]
}
