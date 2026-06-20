import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { Milestone, AchievementBadge, StudyRecord, DailyQuote, UserProfile } from '@/types'
import { useVocabularyStore } from './vocabulary'

const STORAGE_KEY = 'achievements-v2'

const MILESTONES: Milestone[] = [
  { id: 'vocab-100', name: '初露锋芒', description: '掌握 100 个单词', icon: '🌱', category: 'vocabulary', target: 100, unit: '词' },
  { id: 'vocab-300', name: '小有所成', description: '掌握 300 个单词', icon: '🌿', category: 'vocabulary', target: 300, unit: '词' },
  { id: 'vocab-500', name: '词汇达人', description: '掌握 500 个单词', icon: '🌳', category: 'vocabulary', target: 500, unit: '词' },
  { id: 'vocab-1000', name: '词汇大师', description: '掌握 1000 个单词', icon: '⭐', category: 'vocabulary', target: 1000, unit: '词' },
  { id: 'vocab-1500', name: '词汇精英', description: '掌握 1500 个单词', icon: '💎', category: 'vocabulary', target: 1500, unit: '词' },
  { id: 'vocab-2000', name: '词汇王者', description: '掌握 2000 个单词', icon: '👑', category: 'vocabulary', target: 2000, unit: '词' },
  { id: 'vocab-3000', name: '词汇之神', description: '掌握 3000 个单词', icon: '🏆', category: 'vocabulary', target: 3000, unit: '词' },
  { id: 'vocab-4700', name: '英语宇宙', description: '掌握 4700 个单词', icon: '🚀', category: 'vocabulary', target: 4700, unit: '词' },
  { id: 'pronunciation-90', name: '发音新星', description: '单次跟读评分 ≥ 90', icon: '🎤', category: 'pronunciation', target: 90, unit: '分' },
  { id: 'pronunciation-consistent', name: '稳定发音', description: '连续 10 次评分 ≥ 85', icon: '🎼', category: 'pronunciation', target: 10, unit: '次' },
  { id: 'pronunciation-improve', name: '进步神速', description: '周均评分提升 10 分', icon: '📈', category: 'pronunciation', target: 10, unit: '分' },
  { id: 'pronunciation-100', name: '口语达人', description: '累计 100 次跟读', icon: '🗣️', category: 'pronunciation', target: 100, unit: '次' },
  { id: 'reading-1000', name: '阅读起步', description: '累计阅读 1000 词', icon: '📖', category: 'reading', target: 1000, unit: '词' },
  { id: 'reading-10000', name: '阅读能手', description: '累计阅读 10000 词', icon: '📚', category: 'reading', target: 10000, unit: '词' },
  { id: 'reading-50000', name: '博览群书', description: '累计阅读 50000 词', icon: '🏛️', category: 'reading', target: 50000, unit: '词' },
  { id: 'reading-wpm-150', name: '速读高手', description: '阅读速度突破 150 WPM', icon: '⚡', category: 'reading', target: 150, unit: 'WPM' }
]

const BADGES: AchievementBadge[] = [
  {
    id: 'streak-7',
    name: '一周坚持',
    description: '连续打卡 7 天',
    icon: '🔥',
    category: 'streak',
    condition: { type: 'streak', days: 7 }
  },
  {
    id: 'streak-21',
    name: '习惯养成',
    description: '连续打卡 21 天',
    icon: '🌞',
    category: 'streak',
    condition: { type: 'streak', days: 21 }
  },
  {
    id: 'streak-50',
    name: '坚持之星',
    description: '连续打卡 50 天',
    icon: '🌟',
    category: 'streak',
    condition: { type: 'streak', days: 50 }
  },
  {
    id: 'streak-100',
    name: '百日战士',
    description: '连续打卡 100 天',
    icon: '💯',
    category: 'streak',
    condition: { type: 'streak', days: 100 }
  }
]

const DAILY_QUOTES: DailyQuote[] = [
  { text: 'The journey of a thousand miles begins with a single step.', translation: '千里之行，始于足下。', author: '老子' },
  { text: 'Practice makes perfect.', translation: '熟能生巧。', author: '谚语' },
  { text: 'Where there is a will, there is a way.', translation: '有志者，事竟成。', author: '谚语' },
  { text: 'Time and tide wait for no man.', translation: '时不我待。', author: '谚语' },
  { text: 'No pain, no gain.', translation: '一分耕耘，一分收获。', author: '谚语' },
  { text: 'Every day is a new beginning.', translation: '每一天都是新的开始。', author: '谚语' },
  { text: 'Knowledge is power.', translation: '知识就是力量。', author: '培根' },
  { text: 'Learning never exhausts the mind.', translation: '学无止境。', author: '达芬奇' },
  { text: 'The best preparation for tomorrow is doing your best today.', translation: '对明天最好的准备就是今天做到最好。', author: '谚语' },
  { text: 'Success is the sum of small efforts repeated day in and day out.', translation: '成功是日复一日小努力的累积。', author: '罗伯特·科利尔' }
]

function xpToLevel(xp: number): { level: number; progress: number; nextAt: number } {
  const level = Math.floor(Math.sqrt(xp / 50)) + 1
  const currentStart = 50 * (level - 1) * (level - 1)
  const nextAt = 50 * level * level
  const progress = Math.min(1, Math.max(0, (xp - currentStart) / (nextAt - currentStart)))
  return { level, progress, nextAt }
}

function todayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getDayKey(date: number): string {
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

interface StorageData {
  totalXP: number
  badges: string[]
  streakDays: number
  lastStudyDate: string | null
  dailyStudyMinutes: Record<string, number>
  studyHistory: StudyRecord[]
  pronunciationScoreHistory: { date: number; score: number }[]
  pronunciationTotalCount: number
  pronunciationConsecutiveAbove85: number
  pronunciationWeeklyAvg: number | null
  readingTotalWords: number
  maxWpm: number
  profile: UserProfile
  dailyQuoteDate: string | null
  dailyQuoteIndex: number
}

const DEFAULT_DATA: StorageData = {
  totalXP: 0,
  badges: [],
  streakDays: 0,
  lastStudyDate: null,
  dailyStudyMinutes: {},
  studyHistory: [],
  pronunciationScoreHistory: [],
  pronunciationTotalCount: 0,
  pronunciationConsecutiveAbove85: 0,
  pronunciationWeeklyAvg: null,
  readingTotalWords: 0,
  maxWpm: 0,
  profile: { nickname: '小学员', avatar: '🦊' },
  dailyQuoteDate: null,
  dailyQuoteIndex: 0
}

function loadFromStorage(): StorageData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_DATA }
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_DATA, ...parsed }
  } catch {
    return { ...DEFAULT_DATA }
  }
}

function saveToStorage(data: StorageData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore
  }
}

function computeStreak(lastDateStr: string | null, today: string, current: number): number {
  if (!lastDateStr) return current
  if (lastDateStr === today) return current
  const last = new Date(lastDateStr)
  const tod = new Date(today)
  const diff = Math.round((tod.getTime() - last.getTime()) / (24 * 60 * 60 * 1000))
  if (diff === 1) return current
  return 0
}

export const useAchievementStore = defineStore('achievement', () => {
  const data = ref<StorageData>(loadFromStorage())
  const unlockedMilestones = ref<Set<string>>(new Set())

  const totalXP = computed(() => data.value.totalXP)
  const levelInfo = computed(() => xpToLevel(data.value.totalXP))
  const level = computed(() => levelInfo.value.level)
  const levelProgress = computed(() => levelInfo.value.progress)
  const nextLevelAt = computed(() => levelInfo.value.nextAt)
  const badges = computed(() => data.value.badges)
  const streakDays = computed(() => data.value.streakDays)
  const dailyStudyMinutes = computed(() => data.value.dailyStudyMinutes)
  const studyHistory = computed(() => data.value.studyHistory)
  const pronunciationScoreHistory = computed(() => data.value.pronunciationScoreHistory)
  const pronunciationTotalCount = computed(() => data.value.pronunciationTotalCount)
  const readingTotalWords = computed(() => data.value.readingTotalWords)
  const maxWpm = computed(() => data.value.maxWpm)
  const profile = computed(() => data.value.profile)
  const milestones = computed(() => MILESTONES)
  const allBadges = computed(() => BADGES)
  const unlockedCount = computed(() => MILESTONES.filter((m) => getMilestoneProgress(m).unlocked).length)
  const achievements = computed(() =>
    MILESTONES.map((m) => ({
      ...m,
      type: 'milestone' as const,
      progress: getMilestoneProgress(m).current,
      unlocked: getMilestoneProgress(m).unlocked
    }))
  )
  const unlockedIds = computed(() => {
    const s = new Set<string>()
    for (const m of MILESTONES) {
      if (getMilestoneProgress(m).unlocked) s.add(m.id)
    }
    return s
  })

  function persist() {
    saveToStorage(data.value)
  }

  function addXP(amount: number) {
    const prev = data.value.totalXP
    data.value.totalXP = Math.max(0, prev + amount)
    persist()
  }

  function addBadge(id: string) {
    if (data.value.badges.includes(id)) return
    data.value.badges = [...data.value.badges, id]
    addXP(50)
  }

  function recordStudy(minutes: number) {
    if (minutes <= 0) return
    const key = todayKey()
    const prevToday = data.value.dailyStudyMinutes[key] || 0
    data.value.dailyStudyMinutes = { ...data.value.dailyStudyMinutes, [key]: prevToday + minutes }

    const today = key
    const last = data.value.lastStudyDate
    if (last !== today) {
      if (!last) {
        data.value.streakDays = 1
      } else {
        const ld = new Date(last)
        const td = new Date(today)
        const diff = Math.round((td.getTime() - ld.getTime()) / (24 * 60 * 60 * 1000))
        if (diff === 1) {
          data.value.streakDays += 1
        } else if (diff > 1) {
          data.value.streakDays = 1
        }
      }
      data.value.lastStudyDate = today
    }

    const history = data.value.studyHistory.slice()
    const idx = history.findIndex((h) => h.date === key)
    if (idx >= 0) {
      history[idx] = { ...history[idx], minutes: history[idx].minutes + minutes }
    } else {
      history.push({ date: key, minutes, newWords: 0 })
    }
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    const filtered = history.filter((h) => new Date(h.date).getTime() >= sevenDaysAgo)
    data.value.studyHistory = filtered

    addXP(Math.round(minutes))
    checkMilestones()
    checkBadges()
    persist()
  }

  function recordPronunciation(score: number) {
    if (score < 0) score = 0
    if (score > 100) score = 100
    const entry = { date: Date.now(), score }
    data.value.pronunciationScoreHistory = [...data.value.pronunciationScoreHistory, entry]
    data.value.pronunciationTotalCount += 1
    if (score >= 85) {
      data.value.pronunciationConsecutiveAbove85 += 1
    } else {
      data.value.pronunciationConsecutiveAbove85 = 0
    }

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    const recent = data.value.pronunciationScoreHistory.filter((s) => s.date >= sevenDaysAgo)
    if (recent.length > 0) {
      const avg = recent.reduce((sum, s) => sum + s.score, 0) / recent.length
      if (data.value.pronunciationWeeklyAvg !== null) {
        // improvement check happens in checkMilestones
      }
      data.value.pronunciationWeeklyAvg = avg
    }

    addXP(Math.round(score / 2))
    recordStudy(1)
    checkMilestones()
    checkBadges()
    persist()
  }

  function recordReading(words: number, wpm?: number) {
    data.value.readingTotalWords += words
    if (wpm !== undefined && wpm > data.value.maxWpm) {
      data.value.maxWpm = wpm
    }
    const key = todayKey()
    const history = data.value.studyHistory.slice()
    const idx = history.findIndex((h) => h.date === key)
    if (idx >= 0) {
      history[idx] = {
        ...history[idx],
        readingWords: (history[idx].readingWords || 0) + words,
        maxWpm: Math.max(history[idx].maxWpm || 0, wpm || 0)
      }
    } else {
      history.push({ date: key, minutes: 0, newWords: 0, readingWords: words, maxWpm: wpm })
    }
    data.value.studyHistory = history
    addXP(Math.round(words / 10))
    checkMilestones()
    checkBadges()
    persist()
  }

  function getMilestoneProgress(ms: Milestone): { current: number; unlocked: boolean } {
    let current = 0
    const vocab = useVocabularyStore()
    switch (ms.category) {
      case 'vocabulary':
        current = vocab.masteredCount
        break
      case 'pronunciation':
        if (ms.id === 'pronunciation-90') {
          current = data.value.pronunciationScoreHistory.length > 0
            ? Math.max(...data.value.pronunciationScoreHistory.map((s) => s.score))
            : 0
        } else if (ms.id === 'pronunciation-consistent') {
          current = data.value.pronunciationConsecutiveAbove85
        } else if (ms.id === 'pronunciation-improve') {
          current = 0
        } else if (ms.id === 'pronunciation-100') {
          current = data.value.pronunciationTotalCount
        }
        break
      case 'reading':
        if (ms.id === 'reading-wpm-150') {
          current = data.value.maxWpm
        } else {
          current = data.value.readingTotalWords
        }
        break
    }
    const unlocked = current >= ms.target
    return { current, unlocked }
  }

  function checkMilestones() {
    for (const ms of MILESTONES) {
      const { unlocked } = getMilestoneProgress(ms)
      if (unlocked && !unlockedMilestones.value.has(ms.id)) {
        unlockedMilestones.value = new Set(unlockedMilestones.value).add(ms.id)
        addXP(100)
      }
    }
  }

  function checkBadges() {
    for (const badge of BADGES) {
      if (data.value.badges.includes(badge.id)) continue
      const cond = badge.condition
      if (cond.type === 'streak' && data.value.streakDays >= cond.days) {
        addBadge(badge.id)
      }
    }
  }

  function getDailyQuote(): DailyQuote {
    const key = todayKey()
    if (data.value.dailyQuoteDate !== key) {
      const idx = Math.floor(Math.random() * DAILY_QUOTES.length)
      data.value.dailyQuoteDate = key
      data.value.dailyQuoteIndex = idx
      persist()
    }
    return DAILY_QUOTES[data.value.dailyQuoteIndex]
  }

  function updateProfile(partial: Partial<UserProfile>) {
    data.value.profile = { ...data.value.profile, ...partial }
    persist()
  }

  function weeklyReport(): { thisWeek: StudyRecord[]; lastWeek: StudyRecord[]; thisWeekMinutes: number; lastWeekMinutes: number; thisWeekWords: number; lastWeekWords: number } {
    const now = Date.now()
    const thisWeekStart = now - 7 * 24 * 60 * 60 * 1000
    const lastWeekStart = now - 14 * 24 * 60 * 60 * 1000
    const lastWeekEnd = now - 7 * 24 * 60 * 60 * 1000
    const thisWeek = data.value.studyHistory.filter((h) => new Date(h.date).getTime() >= thisWeekStart)
    const lastWeek = data.value.studyHistory.filter(
      (h) => new Date(h.date).getTime() >= lastWeekStart && new Date(h.date).getTime() < lastWeekEnd
    )
    const sum = (arr: StudyRecord[]) => arr.reduce((acc, r) => acc + r.minutes, 0)
    const sumWords = (arr: StudyRecord[]) => arr.reduce((acc, r) => acc + (r.newWords || 0) + (r.readingWords || 0), 0)
    return {
      thisWeek,
      lastWeek,
      thisWeekMinutes: sum(thisWeek),
      lastWeekMinutes: sum(lastWeek),
      thisWeekWords: sumWords(thisWeek),
      lastWeekWords: sumWords(lastWeek)
    }
  }

  function recent7DaysMinutes(): { day: string; minutes: number; label: string }[] {
    const result: { day: string; minutes: number; label: string }[] = []
    const weekdayLabels = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = getDayKey(d.getTime())
      result.push({
        day: key,
        minutes: data.value.dailyStudyMinutes[key] || 0,
        label: weekdayLabels[d.getDay()]
      })
    }
    return result
  }

  // ensure streak consistency on load
  data.value.streakDays = computeStreak(data.value.lastStudyDate, todayKey(), data.value.streakDays)

  loadInitialWatchers()

  function loadInitialWatchers() {
    const vocab = useVocabularyStore()
    watch(
      () => vocab.masteredCount,
      () => {
        checkMilestones()
        persist()
      }
    )
  }

  return {
    totalXP,
    level,
    levelProgress,
    nextLevelAt,
    badges,
    streakDays,
    dailyStudyMinutes,
    studyHistory,
    pronunciationScoreHistory,
    pronunciationTotalCount,
    readingTotalWords,
    maxWpm,
    profile,
    milestones,
    allBadges,
    unlockedCount,
    achievements,
    unlockedIds,
    addXP,
    checkMilestones,
    addBadge,
    recordStudy,
    recordPronunciation,
    recordReading,
    getDailyQuote,
    getMilestoneProgress,
    updateProfile,
    weeklyReport,
    recent7DaysMinutes
  }
})
