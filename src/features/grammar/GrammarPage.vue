<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  buildGrammarTree,
  buildChallengeLevels,
  getProgress,
  updateProgress,
  getOverallStats,
  getConfusablePairs,
  checkAnswer,
  type GrammarTreeNode
} from '@/services/grammarService'
import type { GrammarPoint, GrammarChallengeLevel, GrammarConfusablePair, GrammarProgress } from '@/types'
import { useAchievementStore } from '@/stores/achievement'
import { playText } from '@/composables/useAudio'

const achievement = useAchievementStore()

// ============ 主视图 / 顶部 Tab ============
type MainTab = 'tree' | 'challenge' | 'confusable'
const activeTab = ref<MainTab>('tree')

const overallStats = ref(getOverallStats())
function refreshStats() {
  overallStats.value = getOverallStats()
}

// ============ 语法知识树 ============
const tree = ref<GrammarTreeNode[]>([])
const categoryFilter = ref<'all' | 'morphology' | 'syntax'>('all')
const searchKeyword = ref('')
const selectedPointId = ref<string | null>(null)

const filteredTree = computed(() => {
  let nodes = tree.value
  if (categoryFilter.value !== 'all') {
    nodes = nodes.filter(n => n.categoryKey === categoryFilter.value)
  }
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.trim().toLowerCase()
    nodes = nodes
      .map(n => ({
        ...n,
        points: n.points.filter(
          p =>
            p.title.toLowerCase().includes(kw) ||
            p.rule.toLowerCase().includes(kw) ||
            p.subcategory.toLowerCase().includes(kw)
        )
      }))
      .filter(n => n.points.length > 0)
  }
  return nodes
})

function openPoint(id: string) {
  selectedPointId.value = id
  viewMode.value = 'detail'
  activeChallengeLevel.value = undefined
  challengeRuntime.value = null
}

function goBack() {
  viewMode.value = 'overview'
  selectedPointId.value = null
  challengeRuntime.value = null
}

// ============ 详情视图 - 规则/例句/闯关 ============
const viewMode = ref<'overview' | 'detail'>('overview')
const activeChallengeLevel = ref<GrammarChallengeLevel | undefined>(undefined)

const selectedPoint = computed<GrammarPoint | null>(() => {
  if (!selectedPointId.value) return null
  const found = tree.value
    .flatMap(n => n.points)
    .find(p => p.id === selectedPointId.value)
  return found || null
})

const selectedProgress = ref<GrammarProgress | null>(null)

watch(
  () => selectedPointId.value,
  id => {
    selectedProgress.value = id ? getProgress(id) : null
  }
)

function masteryLabel(progress: GrammarProgress | null) {
  if (!progress) return { text: '未开始', icon: '⚪', color: 'text-slate-500' }
  if (progress.mastery === 'mastered') return { text: '已掌握', icon: '🏆', color: 'text-amber-600' }
  if (progress.mastery === 'learning') return { text: '学习中', icon: '📖', color: 'text-blue-600' }
  return { text: '未开始', icon: '⚪', color: 'text-slate-500' }
}

function speak(text: string) {
  playText(text, 0.9, 'uk')
}

// ============ 闯关运行时 ============
interface ChallengeRuntime {
  level: GrammarChallengeLevel
  currentIndex: number
  selected: Record<string, string>
  submitted: Record<string, boolean>
  correctSet: Record<string, boolean>
  showResult: boolean
  correctCount: number
  passed: boolean
}
const challengeRuntime = ref<ChallengeRuntime | null>(null)

const challengeLevelsForPoint = computed(() => {
  if (!selectedPoint.value) return []
  return buildChallengeLevels(selectedPoint.value)
})

function startChallenge(level: GrammarChallengeLevel) {
  activeChallengeLevel.value = level
  challengeRuntime.value = {
    level,
    currentIndex: 0,
    selected: {},
    submitted: {},
    correctSet: {},
    showResult: false,
    correctCount: 0,
    passed: false
  }
}

function submitCurrent() {
  const rt = challengeRuntime.value
  if (!rt) return
  const ex = rt.level.exercises[rt.currentIndex]
  const choice = rt.selected[ex.id]
  if (choice === undefined || choice.trim() === '') return
  rt.submitted[ex.id] = true
  const correct = checkAnswer(ex, choice)
  rt.correctSet[ex.id] = correct
}

function nextExercise() {
  const rt = challengeRuntime.value
  if (!rt) return
  if (rt.currentIndex < rt.level.exercises.length - 1) {
    rt.currentIndex += 1
  } else {
    // 显示结果
    const correctCount = Object.values(rt.correctSet).filter(Boolean).length
    rt.correctCount = correctCount
    rt.passed = correctCount >= rt.level.passScore
    rt.showResult = true

    // 更新进度 + XP
    if (selectedPointId.value) {
      const patch: Partial<GrammarProgress> = {
        correctCount: (selectedProgress.value?.correctCount || 0) + rt.correctCount,
        wrongCount: (selectedProgress.value?.wrongCount || 0) + (rt.level.exercises.length - rt.correctCount)
      }
      if (rt.passed) {
        if (rt.level.level === 'basic') patch.basicPassed = true
        if (rt.level.level === 'advanced') patch.advancedPassed = true
        if (rt.level.level === 'challenge') patch.challengePassed = true
      }
      selectedProgress.value = updateProgress(selectedPointId.value, patch)
    }
    if (rt.passed) {
      achievement.addXP(rt.level.xpReward)
    }
    refreshStats()
  }
}

function resetChallenge() {
  const rt = challengeRuntime.value
  if (!rt) return
  rt.currentIndex = 0
  rt.selected = {}
  rt.submitted = {}
  rt.correctSet = {}
  rt.showResult = false
  rt.correctCount = 0
  rt.passed = false
}

function closeChallenge() {
  challengeRuntime.value = null
  activeChallengeLevel.value = undefined
}

// ============ 易混语法对比视图 ============
const confusablePairs = ref<GrammarConfusablePair[]>([])
const selectedPairId = ref<string | null>(null)
const pairRuntime = ref<{
  pair: GrammarConfusablePair
  currentIndex: number
  selected: Record<string, string>
  submitted: Record<string, boolean>
  correctSet: Record<string, boolean>
  showResult: boolean
  correctCount: number
} | null>(null)

const selectedPair = computed(() => {
  if (!selectedPairId.value) return null
  return confusablePairs.value.find(p => p.id === selectedPairId.value) || null
})

function openPair(id: string) {
  selectedPairId.value = id
  pairRuntime.value = null
}

function closePair() {
  selectedPairId.value = null
  pairRuntime.value = null
}

function startPairQuiz(pair: GrammarConfusablePair) {
  pairRuntime.value = {
    pair,
    currentIndex: 0,
    selected: {},
    submitted: {},
    correctSet: {},
    showResult: false,
    correctCount: 0
  }
}

function submitPairCurrent() {
  const rt = pairRuntime.value
  if (!rt) return
  const ex = rt.pair.exercises[rt.currentIndex]
  const choice = rt.selected[ex.id]
  if (choice === undefined || choice.trim() === '') return
  rt.submitted[ex.id] = true
  rt.correctSet[ex.id] = checkAnswer(ex, choice)
}

function nextPairExercise() {
  const rt = pairRuntime.value
  if (!rt) return
  if (rt.currentIndex < rt.pair.exercises.length - 1) {
    rt.currentIndex += 1
  } else {
    const correctCount = Object.values(rt.correctSet).filter(Boolean).length
    rt.correctCount = correctCount
    rt.showResult = true
    achievement.addXP(Math.max(0, correctCount * 5))
    refreshStats()
  }
}

// ============ 初始化 ============
onMounted(() => {
  tree.value = buildGrammarTree()
  confusablePairs.value = getConfusablePairs()
})

// ============ 工具：挑战状态 ============
function challengeLevelPassed(level: string) {
  if (!selectedProgress.value) return false
  if (level === 'basic') return selectedProgress.value.basicPassed
  if (level === 'advanced') return selectedProgress.value.advancedPassed
  if (level === 'challenge') return selectedProgress.value.challengePassed
  return false
}

function difficultyStars(difficulty: number) {
  return '★'.repeat(difficulty) + '☆'.repeat(Math.max(0, 5 - difficulty))
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
    <div class="max-w-6xl mx-auto px-4 py-6 md:py-10">
      <!-- 标题 -->
      <header class="mb-6 text-center md:text-left">
        <h1 class="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
          🌳 语法学习中心
        </h1>
        <p class="text-slate-500 text-sm md:text-base">
          构建你的语法知识树 · 闯关卡掌握要点 · 攻克易混淆语法
        </p>
      </header>

      <!-- 学习总览统计 -->
      <section class="mb-6 grid grid-cols-2 md:grid-cols-5 gap-3">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-center">
          <div class="text-2xl font-bold text-slate-800">{{ overallStats.totalPoints }}</div>
          <div class="text-xs text-slate-500 mt-1">语法点总数</div>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-center">
          <div class="text-2xl font-bold text-slate-600">{{ overallStats.learningCount }}</div>
          <div class="text-xs text-slate-500 mt-1">学习中</div>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-center">
          <div class="text-2xl font-bold text-amber-600">{{ overallStats.masteredCount }}</div>
          <div class="text-xs text-slate-500 mt-1">已掌握</div>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-center">
          <div class="text-2xl font-bold text-green-600">{{ overallStats.totalCorrect }}</div>
          <div class="text-xs text-slate-500 mt-1">累计答对</div>
        </div>
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 text-center col-span-2 md:col-span-1">
          <div class="text-2xl font-bold text-blue-600">{{ achievement.totalXP }}</div>
          <div class="text-xs text-slate-500 mt-1">当前 XP</div>
        </div>
      </section>

      <!-- ============ 顶部 Tab 切换 ============ -->
      <section class="mb-6">
        <div class="flex flex-wrap gap-2 md:gap-3 bg-white rounded-2xl shadow-sm border border-slate-100 p-2">
          <button
            @click="activeTab = 'tree'"
            class="flex-1 md:flex-none min-w-[120px] px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
            :class="activeTab === 'tree'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'"
          >
            🌳 语法知识树
          </button>
          <button
            @click="activeTab = 'challenge'"
            class="flex-1 md:flex-none min-w-[120px] px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
            :class="activeTab === 'challenge'
              ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'"
          >
            🎯 闯关练习
          </button>
          <button
            @click="activeTab = 'confusable'"
            class="flex-1 md:flex-none min-w-[120px] px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
            :class="activeTab === 'confusable'
              ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
              : 'text-slate-600 hover:bg-slate-100'"
          >
            🔍 易混对比
          </button>
        </div>
      </section>

      <!-- ============ Tab 1: 语法知识树（默认视图） ============ -->
      <section v-if="activeTab === 'tree' && viewMode === 'overview'" class="space-y-4">
        <!-- 筛选条 -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 md:p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <div class="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <span>🔖 分类</span>
          </div>
          <div class="flex gap-2 flex-wrap">
            <button
              @click="categoryFilter = 'all'"
              class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              :class="categoryFilter === 'all'
                ? 'bg-slate-800 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
            >
              全部
            </button>
            <button
              @click="categoryFilter = 'morphology'"
              class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              :class="categoryFilter === 'morphology'
                ? 'bg-emerald-500 text-white'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'"
            >
              📝 词法
            </button>
            <button
              @click="categoryFilter = 'syntax'"
              class="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
              :class="categoryFilter === 'syntax'
                ? 'bg-indigo-500 text-white'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'"
            >
              📐 句法
            </button>
          </div>
          <div class="flex-1"></div>
          <div class="relative">
            <input
              v-model="searchKeyword"
              type="text"
              placeholder="🔍 搜索语法点..."
              class="w-full md:w-64 px-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <!-- 树节点 -->
        <div class="space-y-3">
          <div
            v-for="node in filteredTree"
            :key="`${node.categoryKey}-${node.subcategoryKey}`"
            class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
          >
            <div class="p-4 border-b border-slate-100 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span class="text-2xl">{{ node.categoryIcon }}</span>
                <div>
                  <div class="text-lg font-bold text-slate-800">
                    {{ node.subcategoryTitle }}
                  </div>
                  <div class="text-xs text-slate-500">
                    {{ node.categoryTitle }} · {{ node.points.length }} 个语法点
                  </div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
              <button
                v-for="point in node.points"
                :key="point.id"
                @click="openPoint(point.id)"
                class="text-left p-4 rounded-xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50 transition-all group"
              >
                <div class="flex items-start justify-between mb-2">
                  <div
                    class="flex items-center gap-1 text-xs"
                    :class="masteryLabel(getProgress(point.id)).color"
                  >
                    <span>{{ masteryLabel(getProgress(point.id)).icon }}</span>
                    <span class="font-semibold">{{ masteryLabel(getProgress(point.id)).text }}</span>
                  </div>
                  <div class="text-xs text-amber-500 font-semibold">
                    {{ difficultyStars(point.difficulty) }}
                  </div>
                </div>
                <div class="text-sm font-bold text-slate-800 mb-1 group-hover:text-blue-700 line-clamp-2">
                  {{ point.title }}
                </div>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-xs text-slate-400">G{{ point.gradeLevel }}</span>
                  <span class="text-xs text-blue-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    进入 →
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div v-if="filteredTree.length === 0" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center text-slate-400">
            <div class="text-4xl mb-2">🔎</div>
            <div class="text-sm">没有匹配的语法点，换个关键词试试？</div>
          </div>
        </div>
      </section>

      <!-- ============ 语法点详情视图（从知识树 / 闯关进入） ============ -->
      <section v-if="viewMode === 'detail' && selectedPoint" class="space-y-4">
        <!-- 返回 & 顶部信息 -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
          <div class="flex flex-wrap items-center gap-3 mb-3">
            <button
              @click="goBack"
              class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
            >
              ← 返回
            </button>
            <span
              class="px-2 py-0.5 text-xs rounded-full font-semibold"
              :class="selectedPoint.category === 'morphology' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'"
            >
              {{ selectedPoint.category === 'morphology' ? '📝 词法' : '📐 句法' }}
            </span>
            <span class="px-2 py-0.5 text-xs bg-slate-100 text-slate-600 rounded-full font-semibold">
              G{{ selectedPoint.gradeLevel }}
            </span>
            <span class="px-2 py-0.5 text-xs bg-amber-100 text-amber-700 rounded-full font-semibold">
              难度 {{ difficultyStars(selectedPoint.difficulty) }}
            </span>
            <span
              class="px-2 py-0.5 text-xs rounded-full font-semibold"
              :class="masteryLabel(selectedProgress).color === 'text-amber-600' ? 'bg-amber-100 text-amber-700'
                      : masteryLabel(selectedProgress).color === 'text-blue-600' ? 'bg-blue-100 text-blue-700'
                      : 'bg-slate-100 text-slate-500'"
            >
              {{ masteryLabel(selectedProgress).icon }} {{ masteryLabel(selectedProgress).text }}
            </span>
          </div>
          <h2 class="text-xl md:text-2xl font-bold text-slate-800">{{ selectedPoint.title }}</h2>
        </div>

        <!-- 规则卡片 + 公式 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h3 class="text-base font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>📋</span> 规则说明
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{{ selectedPoint.rule }}</p>
          </div>
          <div v-if="selectedPoint.formula" class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-sm border border-blue-100 p-5">
            <h3 class="text-base font-bold text-blue-800 mb-2 flex items-center gap-2">
              <span>🧮</span> 公式表达
            </h3>
            <div class="p-3 bg-white rounded-xl border border-blue-100 font-mono text-sm text-blue-900">
              {{ selectedPoint.formula }}
            </div>
          </div>
          <div v-else class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h3 class="text-base font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>⚠️</span> 常见错误
            </h3>
            <div class="space-y-2">
              <div
                v-for="(mistake, idx) in selectedPoint.commonMistakes.slice(0, 3)"
                :key="idx"
                class="p-2.5 bg-slate-50 rounded-lg text-sm"
              >
                <div class="text-red-500 line-through mb-1">❌ {{ mistake.wrong }}</div>
                <div class="text-green-700 mb-1">✅ {{ mistake.correct }}</div>
                <div class="text-xs text-slate-500">{{ mistake.reason }}</div>
              </div>
              <div v-if="selectedPoint.commonMistakes.length === 0" class="text-sm text-slate-400">
                暂无常见错误记录
              </div>
            </div>
          </div>
        </div>

        <!-- 丰富例句（中英对照 + 可发音） -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h3 class="text-base font-bold text-slate-700 mb-3 flex items-center gap-2">
            <span>💬</span> 中英对照例句
            <span class="text-xs text-slate-400 ml-auto">共 {{ selectedPoint.examples.length }} 句，点击 🔊 朗读</span>
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div
              v-for="(ex, idx) in selectedPoint.examples"
              :key="idx"
              class="p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-blue-50 transition-colors group"
            >
              <div class="flex items-start justify-between gap-2">
                <div class="flex-1">
                  <div class="text-sm font-bold text-slate-800 mb-1">{{ ex.en }}</div>
                  <div class="text-xs text-slate-500">{{ ex.zh }}</div>
                </div>
                <button
                  @click="speak(ex.en)"
                  class="text-slate-400 hover:text-blue-500 text-lg"
                  title="朗读英文"
                >
                  🔊
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 闯关关卡 -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h3 class="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
            <span>🎯</span> 闯关练习
            <span class="text-xs text-slate-400 ml-auto">每关 5 题 · 答对 3 题通关</span>
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              v-for="level in challengeLevelsForPoint"
              :key="level.level"
              @click="startChallenge(level)"
              class="p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md"
              :class="{
                'border-emerald-300 bg-emerald-50 hover:bg-emerald-100': level.level === 'basic',
                'border-blue-300 bg-blue-50 hover:bg-blue-100': level.level === 'advanced',
                'border-amber-300 bg-amber-50 hover:bg-amber-100': level.level === 'challenge'
              }"
            >
              <div class="flex items-center justify-between mb-2">
                <span
                  class="text-2xl"
                >
                  {{ level.level === 'basic' ? '🌱' : level.level === 'advanced' ? '🌿' : '🏆' }}
                </span>
                <span
                  v-if="challengeLevelPassed(level.level)"
                  class="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full"
                >
                  ✅ 已通关
                </span>
              </div>
              <div class="font-bold text-slate-800">{{ level.title }}</div>
              <div class="text-xs text-slate-500 mt-1">5 题 · 答对 ≥ 3 道过关</div>
              <div class="text-xs text-blue-600 font-semibold mt-2">奖励 +{{ level.xpReward }} XP</div>
            </button>
          </div>
        </div>

        <!-- 闯关进行中 -->
        <div v-if="challengeRuntime" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-base font-bold text-slate-800">
              {{ challengeRuntime.level.title }}
              <span v-if="!challengeRuntime.showResult" class="text-xs text-slate-400 font-normal ml-2">
                题目 {{ challengeRuntime.currentIndex + 1 }} / {{ challengeRuntime.level.exercises.length }}
              </span>
            </h3>
            <button @click="closeChallenge" class="text-slate-500 hover:text-red-500 text-sm font-semibold">
              关闭 ✕
            </button>
          </div>

          <!-- 进度条 -->
          <div v-if="!challengeRuntime.showResult" class="mb-4">
            <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-blue-400 to-indigo-500 transition-all"
                :style="{ width: `${((challengeRuntime.currentIndex + (challengeRuntime.submitted[challengeRuntime.level.exercises[challengeRuntime.currentIndex].id] ? 1 : 0)) / challengeRuntime.level.exercises.length) * 100}%` }"
              ></div>
            </div>
          </div>

          <!-- 结果页 -->
          <div v-if="challengeRuntime.showResult" class="text-center py-6">
            <div class="text-5xl mb-3">
              {{ challengeRuntime.passed ? '🎉' : '💪' }}
            </div>
            <div class="text-xl font-bold mb-2" :class="challengeRuntime.passed ? 'text-emerald-600' : 'text-orange-600'">
              {{ challengeRuntime.passed ? '恭喜通关！' : '再试一次吧' }}
            </div>
            <div class="text-sm text-slate-500 mb-4">
              答对 {{ challengeRuntime.correctCount }} / {{ challengeRuntime.level.exercises.length }} 题
              <span v-if="challengeRuntime.passed" class="text-blue-600 font-semibold">
                · 获得 +{{ challengeRuntime.level.xpReward }} XP
              </span>
            </div>
            <div class="flex gap-2 justify-center">
              <button
                @click="resetChallenge"
                class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-xl font-semibold"
              >
                🔁 再来一次
              </button>
              <button
                @click="closeChallenge"
                class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-xl font-semibold"
              >
                返回关卡
              </button>
            </div>
          </div>

          <!-- 单题视图 -->
          <template v-else>
            <div v-for="(ex, idx) in challengeRuntime.level.exercises" :key="ex.id">
              <template v-if="idx === challengeRuntime.currentIndex">
                <div class="p-4 bg-slate-50 rounded-xl mb-4">
                  <div class="text-xs text-slate-500 mb-1">
                    题型：{{ ex.type === 'choice' ? '选择题' : ex.type === 'fill' ? '填空' : ex.type === 'transform' ? '句型转换' : ex.type === 'error-correction' ? '改错题' : '翻译' }}
                  </div>
                  <div class="text-base font-semibold text-slate-800 leading-relaxed mb-4">
                    {{ ex.question }}
                  </div>

                  <!-- 选择题 -->
                  <div v-if="ex.type === 'choice' && ex.options" class="space-y-2">
                    <button
                      v-for="opt in ex.options"
                      :key="opt"
                      @click="!challengeRuntime!.submitted[ex.id] && (challengeRuntime!.selected[ex.id] = opt)"
                      class="w-full text-left p-3 rounded-xl border-2 transition-colors text-sm"
                      :class="{
                        'border-blue-400 bg-blue-50 text-blue-800 font-semibold':
                          !challengeRuntime!.submitted[ex.id] && challengeRuntime!.selected[ex.id] === opt,
                        'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold':
                          challengeRuntime!.submitted[ex.id] && challengeRuntime!.correctSet[ex.id] && challengeRuntime!.selected[ex.id] === opt,
                        'border-red-300 bg-red-50 text-red-700':
                          challengeRuntime!.submitted[ex.id] && !challengeRuntime!.correctSet[ex.id] && challengeRuntime!.selected[ex.id] === opt,
                        'border-emerald-200 bg-emerald-50/50 text-emerald-700':
                          challengeRuntime!.submitted[ex.id] && opt === ex.answer && challengeRuntime!.selected[ex.id] !== opt,
                        'border-slate-200 hover:border-slate-300 text-slate-700':
                          !challengeRuntime!.submitted[ex.id] && challengeRuntime!.selected[ex.id] !== opt
                      }"
                      :disabled="!!challengeRuntime!.submitted[ex.id]"
                    >
                      <span class="mr-2 font-bold">
                        {{ String.fromCharCode(65 + (ex.options?.indexOf(opt) || 0)) }}.
                      </span>
                      {{ opt }}
                    </button>
                  </div>

                  <!-- 填空题 / 其他 -->
                  <div v-else>
                    <input
                      v-model="challengeRuntime!.selected[ex.id]"
                      type="text"
                      placeholder="请输入你的答案..."
                      class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                      :disabled="!!challengeRuntime!.submitted[ex.id]"
                      @keyup.enter="submitCurrent"
                    />
                  </div>

                  <!-- 已提交 → 显示解析 -->
                  <div v-if="challengeRuntime.submitted[ex.id]" class="mt-4 p-3 rounded-xl" :class="challengeRuntime.correctSet[ex.id] ? 'bg-emerald-50 border border-emerald-100' : 'bg-orange-50 border border-orange-100'">
                    <div class="font-semibold mb-1" :class="challengeRuntime.correctSet[ex.id] ? 'text-emerald-700' : 'text-orange-700'">
                      {{ challengeRuntime.correctSet[ex.id] ? '✅ 答对了！' : '❌ 再想想' }}
                    </div>
                    <div class="text-sm text-slate-600 mb-1">
                      参考答案：<span class="font-semibold text-slate-800">{{ ex.answer }}</span>
                    </div>
                    <div v-if="ex.explanation" class="text-xs text-slate-500 leading-relaxed">
                      💡 {{ ex.explanation }}
                    </div>
                  </div>
                </div>

                <!-- 操作按钮 -->
                <div class="flex justify-end gap-2">
                  <button
                    v-if="!challengeRuntime.submitted[ex.id]"
                    @click="submitCurrent"
                    :disabled="!challengeRuntime.selected[ex.id] || challengeRuntime.selected[ex.id].trim() === ''"
                    class="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm rounded-xl font-semibold shadow-sm hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    提交答案
                  </button>
                  <button
                    v-else
                    @click="nextExercise"
                    class="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm rounded-xl font-semibold shadow-sm hover:shadow-md"
                  >
                    {{ challengeRuntime.currentIndex < challengeRuntime.level.exercises.length - 1 ? '下一题 →' : '查看结果 🎉' }}
                  </button>
                </div>
              </template>
            </div>
          </template>
        </div>
      </section>

      <!-- ============ Tab 2: 闯关练习（直接浏览所有关卡） ============ -->
      <section v-if="activeTab === 'challenge' && viewMode === 'overview'" class="space-y-4">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-2xl">🎯</span>
            <div>
              <h2 class="text-xl font-bold text-slate-800">语法点闯关中心</h2>
              <p class="text-sm text-slate-500">
                点击任意语法点，进入"基础关 → 进阶关 → 挑战关"三层闯关模式
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <!-- 展平的语法点卡片列表 -->
          <template v-for="node in tree" :key="`wrap-${node.categoryKey}-${node.subcategoryKey}`">
            <button
              v-for="point in node.points"
              :key="point.id"
              @click="openPoint(point.id)"
              class="text-left bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-blue-300 hover:shadow-md transition-all p-4 group"
            >
              <div class="flex items-start justify-between mb-2">
                <div
                  class="flex items-center gap-1 text-xs font-semibold"
                  :class="masteryLabel(getProgress(point.id)).color"
                >
                  <span>{{ masteryLabel(getProgress(point.id)).icon }}</span>
                  <span>{{ masteryLabel(getProgress(point.id)).text }}</span>
                </div>
                <span class="text-xs text-amber-500 font-semibold">{{ difficultyStars(point.difficulty) }}</span>
              </div>
              <div class="text-base font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-blue-700">
                {{ point.title }}
              </div>
              <div class="flex items-center justify-between text-xs text-slate-500">
                <span>{{ node.categoryTitle }} · {{ node.subcategoryTitle }}</span>
                <span class="text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  进入 →
                </span>
              </div>
              <!-- 通关进度 -->
              <div class="mt-3 flex gap-1">
                <div
                  class="h-1.5 flex-1 rounded-full"
                  :class="getProgress(point.id).basicPassed ? 'bg-emerald-400' : 'bg-slate-100'"
                ></div>
                <div
                  class="h-1.5 flex-1 rounded-full"
                  :class="getProgress(point.id).advancedPassed ? 'bg-blue-400' : 'bg-slate-100'"
                ></div>
                <div
                  class="h-1.5 flex-1 rounded-full"
                  :class="getProgress(point.id).challengePassed ? 'bg-amber-400' : 'bg-slate-100'"
                ></div>
              </div>
            </button>
          </template>
        </div>
      </section>

      <!-- ============ Tab 3: 易混语法对比 ============ -->
      <section v-if="activeTab === 'confusable' && !selectedPair" class="space-y-4">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
          <div class="flex items-center gap-3 mb-1">
            <span class="text-2xl">🔍</span>
            <div>
              <h2 class="text-xl font-bold text-slate-800">易混语法对比</h2>
              <p class="text-sm text-slate-500">
                并排展示 {{ confusablePairs.length }} 组易混淆语法点 · 每组附规则差异 + 5 道辨析题
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            v-for="pair in confusablePairs"
            :key="pair.id"
            @click="openPair(pair.id)"
            class="text-left bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-pink-300 hover:shadow-md transition-all p-4 group"
          >
            <div class="text-sm font-bold text-slate-800 mb-2 group-hover:text-pink-700">
              {{ pair.title }}
            </div>
            <div class="text-xs text-slate-500 mb-3">
              <div class="mb-1">
                <span class="inline-block bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full mr-1">①</span>
                {{ pair.left.title }}
              </div>
              <div>
                <span class="inline-block bg-pink-50 text-pink-700 px-2 py-0.5 rounded-full mr-1">②</span>
                {{ pair.right.title }}
              </div>
            </div>
            <div class="flex items-center justify-between text-xs">
              <span class="text-slate-400">📝 {{ pair.exercises.length }} 道测试题</span>
              <span class="text-pink-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                查看对比 →
              </span>
            </div>
          </button>
        </div>
      </section>

      <!-- 易混对比详情 -->
      <section v-if="activeTab === 'confusable' && selectedPair" class="space-y-4">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
          <div class="flex flex-wrap items-center gap-3 mb-3">
            <button
              @click="closePair"
              class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
            >
              ← 返回列表
            </button>
            <span class="text-xs text-pink-700 bg-pink-100 px-2 py-0.5 rounded-full font-semibold">易混对比</span>
          </div>
          <h2 class="text-xl md:text-2xl font-bold text-slate-800">{{ selectedPair.title }}</h2>
        </div>

        <!-- 并排对比 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <div class="bg-gradient-to-br from-blue-50 to-sky-50 rounded-2xl border border-blue-100 p-4 md:p-5 shadow-sm">
            <div class="text-xs font-bold text-blue-700 mb-1">① {{ selectedPair.left.title }}</div>
            <div class="text-sm text-slate-700 leading-relaxed mb-4 whitespace-pre-wrap">
              {{ selectedPair.left.rule }}
            </div>
            <div class="space-y-2">
              <div
                v-for="(ex, idx) in selectedPair.left.examples"
                :key="idx"
                class="p-2.5 bg-white rounded-xl border border-blue-100 flex items-start gap-2"
              >
                <div class="flex-1">
                  <div class="text-sm font-bold text-slate-800 mb-1">{{ ex.en }}</div>
                  <div class="text-xs text-slate-500">{{ ex.zh }}</div>
                </div>
                <button @click="speak(ex.en)" class="text-slate-400 hover:text-blue-500 text-lg" title="朗读">
                  🔊
                </button>
              </div>
            </div>
          </div>

          <div class="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-100 p-4 md:p-5 shadow-sm">
            <div class="text-xs font-bold text-pink-700 mb-1">② {{ selectedPair.right.title }}</div>
            <div class="text-sm text-slate-700 leading-relaxed mb-4 whitespace-pre-wrap">
              {{ selectedPair.right.rule }}
            </div>
            <div class="space-y-2">
              <div
                v-for="(ex, idx) in selectedPair.right.examples"
                :key="idx"
                class="p-2.5 bg-white rounded-xl border border-pink-100 flex items-start gap-2"
              >
                <div class="flex-1">
                  <div class="text-sm font-bold text-slate-800 mb-1">{{ ex.en }}</div>
                  <div class="text-xs text-slate-500">{{ ex.zh }}</div>
                </div>
                <button @click="speak(ex.en)" class="text-slate-400 hover:text-pink-500 text-lg" title="朗读">
                  🔊
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 关键差异要点 -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
          <h3 class="text-base font-bold text-slate-700 mb-3 flex items-center gap-2">
            <span>🔑</span> 关键差异
          </h3>
          <ul class="space-y-2 text-sm text-slate-700">
            <li v-for="(diff, idx) in selectedPair.keyDifference" :key="idx" class="flex gap-2">
              <span class="text-pink-500 font-bold">·</span>
              <span class="flex-1">{{ diff }}</span>
            </li>
          </ul>
        </div>

        <!-- 启动测试 -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
          <div class="flex items-center justify-between mb-3 flex-wrap gap-2">
            <h3 class="text-base font-bold text-slate-700 flex items-center gap-2">
              <span>📝</span> 对比测试（{{ selectedPair.exercises.length }} 题）
            </h3>
            <div class="flex gap-2">
              <button
                v-if="!pairRuntime"
                @click="startPairQuiz(selectedPair)"
                class="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm rounded-xl font-semibold shadow-sm hover:shadow-md"
              >
                🚀 开始测试
              </button>
              <button
                v-if="pairRuntime"
                @click="pairRuntime = null"
                class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-xl font-semibold"
              >
                重置
              </button>
            </div>
          </div>

          <div v-if="pairRuntime" class="p-4 bg-slate-50 rounded-xl">
            <!-- 结果页 -->
            <div v-if="pairRuntime.showResult" class="text-center py-6">
              <div class="text-5xl mb-3">
                {{ pairRuntime.correctCount >= 3 ? '🎯' : '💪' }}
              </div>
              <div class="text-xl font-bold mb-2" :class="pairRuntime.correctCount >= 3 ? 'text-emerald-600' : 'text-orange-600'">
                {{ pairRuntime.correctCount >= 3 ? '不错的辨析能力！' : '继续加油！' }}
              </div>
              <div class="text-sm text-slate-500 mb-4">
                答对 {{ pairRuntime.correctCount }} / {{ pairRuntime.pair.exercises.length }} 题
                <span class="text-blue-600 font-semibold"> · 获得 +{{ pairRuntime.correctCount * 5 }} XP</span>
              </div>
            </div>

            <template v-else>
              <div v-for="(ex, idx) in pairRuntime.pair.exercises" :key="ex.id">
                <template v-if="idx === pairRuntime.currentIndex">
                  <div class="text-xs text-slate-500 mb-1">
                    题目 {{ pairRuntime.currentIndex + 1 }} / {{ pairRuntime.pair.exercises.length }} ·
                    {{ ex.type === 'choice' ? '选择题' : '填空' }}
                  </div>
                  <div class="text-base font-semibold text-slate-800 leading-relaxed mb-4">
                    {{ ex.question }}
                  </div>

                  <div v-if="ex.type === 'choice' && ex.options" class="space-y-2">
                    <button
                      v-for="opt in ex.options"
                      :key="opt"
                      @click="!pairRuntime!.submitted[ex.id] && (pairRuntime!.selected[ex.id] = opt)"
                      class="w-full text-left p-3 rounded-xl border-2 transition-colors text-sm"
                      :class="{
                        'border-pink-400 bg-pink-50 text-pink-800 font-semibold':
                          !pairRuntime!.submitted[ex.id] && pairRuntime!.selected[ex.id] === opt,
                        'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold':
                          pairRuntime!.submitted[ex.id] && pairRuntime!.correctSet[ex.id] && pairRuntime!.selected[ex.id] === opt,
                        'border-red-300 bg-red-50 text-red-700':
                          pairRuntime!.submitted[ex.id] && !pairRuntime!.correctSet[ex.id] && pairRuntime!.selected[ex.id] === opt,
                        'border-emerald-200 bg-emerald-50/50 text-emerald-700':
                          pairRuntime!.submitted[ex.id] && opt === ex.answer && pairRuntime!.selected[ex.id] !== opt,
                        'border-slate-200 hover:border-slate-300 text-slate-700':
                          !pairRuntime!.submitted[ex.id] && pairRuntime!.selected[ex.id] !== opt
                      }"
                      :disabled="!!pairRuntime!.submitted[ex.id]"
                    >
                      <span class="mr-2 font-bold">
                        {{ String.fromCharCode(65 + (ex.options?.indexOf(opt) || 0)) }}.
                      </span>
                      {{ opt }}
                    </button>
                  </div>
                  <div v-else>
                    <input
                      v-model="pairRuntime!.selected[ex.id]"
                      type="text"
                      placeholder="请输入答案..."
                      class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 text-sm focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-100"
                      :disabled="!!pairRuntime!.submitted[ex.id]"
                      @keyup.enter="submitPairCurrent"
                    />
                  </div>

                  <div v-if="pairRuntime.submitted[ex.id]" class="mt-4 p-3 rounded-xl" :class="pairRuntime.correctSet[ex.id] ? 'bg-emerald-50 border border-emerald-100' : 'bg-orange-50 border border-orange-100'">
                    <div class="font-semibold mb-1" :class="pairRuntime.correctSet[ex.id] ? 'text-emerald-700' : 'text-orange-700'">
                      {{ pairRuntime.correctSet[ex.id] ? '✅ 答对了！' : '❌ 再想想' }}
                    </div>
                    <div class="text-sm text-slate-600 mb-1">
                      参考答案：<span class="font-semibold text-slate-800">{{ ex.answer }}</span>
                    </div>
                    <div v-if="ex.explanation" class="text-xs text-slate-500 leading-relaxed">
                      💡 {{ ex.explanation }}
                    </div>
                  </div>

                  <div class="flex justify-end gap-2 mt-4">
                    <button
                      v-if="!pairRuntime.submitted[ex.id]"
                      @click="submitPairCurrent"
                      :disabled="!pairRuntime.selected[ex.id] || pairRuntime.selected[ex.id].trim() === ''"
                      class="px-5 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm rounded-xl font-semibold shadow-sm hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      提交答案
                    </button>
                    <button
                      v-else
                      @click="nextPairExercise"
                      class="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm rounded-xl font-semibold shadow-sm hover:shadow-md"
                    >
                      {{ pairRuntime.currentIndex < pairRuntime.pair.exercises.length - 1 ? '下一题 →' : '查看结果 🎯' }}
                    </button>
                  </div>
                </template>
              </div>
            </template>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
