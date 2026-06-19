import { ref } from 'vue'
import { estimateRetention } from '@/utils/sm2'
import { estimateLexile } from '@/utils/lexile'

export interface AdaptiveState {
  listeningLevel: number
  readingLexile: number
  masteredTopics: string[]
  weakTopics: string[]
  recentScores: { correctRate: number; date: number }[]
  recommendedTopics: string[]
  topicDifficulty: Record<string, number>
}

const LEVEL_NAMES = ['入门', '初级', '中级', '中高级', '高级', '专家级']
const TOPIC_POOL = [
  '日常对话', '家庭生活', '校园英语', '食物与餐饮',
  '旅行交通', '兴趣爱好', '天气气候', '动物世界',
  '购物消费', '健康生活', '科技数码', '文化节日',
  '职业发展', '环境保护', '情感表达', '时事热点'
]

function createInitialState(): AdaptiveState {
  const topicDifficulty: Record<string, number> = {}
  TOPIC_POOL.forEach((t, i) => {
    topicDifficulty[t] = (i % 5) + 1
  })
  return {
    listeningLevel: 2,
    readingLexile: 500,
    masteredTopics: [],
    weakTopics: [],
    recentScores: [],
    recommendedTopics: ['日常对话', '家庭生活', '校园英语'],
    topicDifficulty
  }
}

const state = ref<AdaptiveState>(createInitialState())

export function useAdaptiveEngine() {
  function adjustListeningDifficulty(correctRate: number, currentLevel: number = state.value.listeningLevel): number {
    state.value.recentScores.push({ correctRate, date: Date.now() })
    if (state.value.recentScores.length > 10) {
      state.value.recentScores.shift()
    }

    let newLevel = currentLevel

    if (correctRate >= 0.85) {
      newLevel = Math.min(6, currentLevel + 1)
    } else if (correctRate >= 0.7) {
      newLevel = currentLevel
    } else if (correctRate >= 0.5) {
      newLevel = Math.max(1, currentLevel - 1)
    } else {
      newLevel = Math.max(1, currentLevel - 2)
    }

    state.value.listeningLevel = newLevel
    return newLevel
  }

  function adjustReadingDifficulty(comprehensionScore: number, currentLexile: number = state.value.readingLexile): number {
    let newLexile = currentLexile

    if (comprehensionScore >= 0.9) {
      newLexile = currentLexile + 100
    } else if (comprehensionScore >= 0.75) {
      newLexile = currentLexile + 50
    } else if (comprehensionScore >= 0.6) {
      newLexile = currentLexile
    } else if (comprehensionScore >= 0.4) {
      newLexile = Math.max(100, currentLexile - 50)
    } else {
      newLexile = Math.max(100, currentLexile - 150)
    }

    state.value.readingLexile = newLexile
    return newLexile
  }

  function suggestNextWordTopic(masteredTopics: string[], weakPoints: string[]): string[] {
    const recommendations: string[] = []

    if (weakPoints.length > 0) {
      weakPoints.slice(0, 2).forEach(t => {
        if (!recommendations.includes(t)) {
          recommendations.push(t)
        }
      })
    }

    const currentLevel = state.value.listeningLevel
    const matchingTopics = TOPIC_POOL.filter(t => {
      const diff = state.value.topicDifficulty[t] || 2
      return Math.abs(diff - currentLevel) <= 1 && !masteredTopics.includes(t) && !recommendations.includes(t)
    })

    while (recommendations.length < 3 && matchingTopics.length > 0) {
      const idx = Math.floor(Math.random() * matchingTopics.length)
      recommendations.push(matchingTopics.splice(idx, 1)[0])
    }

    state.value.recommendedTopics = recommendations
    state.value.masteredTopics = [...new Set([...state.value.masteredTopics, ...masteredTopics])]
    state.value.weakTopics = [...new Set([...state.value.weakTopics, ...weakPoints])]

    return recommendations
  }

  function predictForgettingProbability(lastReviewDate: number, easeFactor: number): number {
    const retention = estimateRetention(lastReviewDate, easeFactor)
    const forgettingProbability = 1 - retention
    return Math.round(forgettingProbability * 100) / 100
  }

  function evaluateTextDifficulty(text: string): { lexile: number; level: number; name: string } {
    const estimate = estimateLexile(text)
    let level = 1
    if (estimate.lexile < 200) level = 1
    else if (estimate.lexile < 450) level = 2
    else if (estimate.lexile < 650) level = 3
    else if (estimate.lexile < 850) level = 4
    else if (estimate.lexile < 1100) level = 5
    else level = 6

    return {
      lexile: estimate.lexile,
      level,
      name: LEVEL_NAMES[level - 1]
    }
  }

  function getRecommendedExercises(): { type: string; difficulty: number; reason: string }[] {
    const recent = state.value.recentScores.slice(-5)
    const avg = recent.length > 0 ? recent.reduce((sum, s) => sum + s.correctRate, 0) / recent.length : 0.6

    const exercises: { type: string; difficulty: number; reason: string }[] = []

    if (avg >= 0.8) {
      exercises.push({ type: '精听', difficulty: state.value.listeningLevel, reason: '正确率高，建议提高难度进行精听练习' })
      exercises.push({ type: '情景对话', difficulty: state.value.listeningLevel, reason: '听力水平提升，建议练习口语表达' })
    } else if (avg >= 0.6) {
      exercises.push({ type: '听音选词', difficulty: Math.max(1, state.value.listeningLevel - 1), reason: '建议巩固基础知识，提高单词辨识能力' })
      exercises.push({ type: '盲听', difficulty: state.value.listeningLevel, reason: '多做盲听练习，提高整体听力理解' })
    } else {
      exercises.push({ type: '慢速精听', difficulty: Math.max(1, state.value.listeningLevel - 1), reason: '建议降低语速，从基础开始巩固' })
      exercises.push({ type: '跟读模仿', difficulty: 1, reason: '基础薄弱，建议跟读模仿打好基础' })
    }

    return exercises
  }

  function getLevelName(level: number): string {
    const idx = Math.max(0, Math.min(LEVEL_NAMES.length - 1, level - 1))
    return LEVEL_NAMES[idx]
  }

  function resetAdaptiveState() {
    state.value = createInitialState()
  }

  return {
    state,
    adjustListeningDifficulty,
    adjustReadingDifficulty,
    suggestNextWordTopic,
    predictForgettingProbability,
    evaluateTextDifficulty,
    getRecommendedExercises,
    getLevelName,
    resetAdaptiveState,
    LEVEL_NAMES
  }
}
