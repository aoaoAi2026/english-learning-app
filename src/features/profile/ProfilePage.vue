<script setup lang="ts">
import { ref, computed } from 'vue'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useSettingsStore } from '@/stores/settings'

const vocabStore = useVocabularyStore()
const settingsStore = useSettingsStore()

const showSettings = ref(false)
const streakDays = ref(14)
const minutesToday = ref(32)

const totalWords = computed(() => vocabStore.words.length || 500)
const masteredWords = computed(() => vocabStore.masteredCount || 180)
const learningDays = ref(42)

const vocabularyHistory = ref([
  { day: 1, count: 80 },
  { day: 5, count: 120 },
  { day: 10, count: 170 },
  { day: 15, count: 220 },
  { day: 20, count: 260 },
  { day: 25, count: 310 },
  { day: 30, count: 350 },
  { day: 35, count: 400 },
  { day: 40, count: 440 },
  { day: 42, count: 500 }
])

const maxCount = computed(() => Math.max(...vocabularyHistory.value.map(v => v.count)))

const achievements = ref([
  { id: 'a1', name: '初露锋芒', description: '掌握 100 个单词', icon: '🌟', unlocked: true, progress: 100, target: 100 },
  { id: 'a2', name: '坚持一周', description: '连续学习 7 天', icon: '🔥', unlocked: true, progress: 7, target: 7 },
  { id: 'a3', name: '发音小能手', description: '完成 10 次口语练习', icon: '🎤', unlocked: true, progress: 10, target: 10 },
  { id: 'a4', name: '阅读先锋', description: '阅读 10 篇短文', icon: '📖', unlocked: true, progress: 10, target: 10 },
  { id: 'a5', name: '小有所成', description: '掌握 300 个单词', icon: '🏆', unlocked: true, progress: 300, target: 300 },
  { id: 'a6', name: '语法达人', description: '完成所有语法练习', icon: '📘', unlocked: false, progress: 60, target: 100 },
  { id: 'a7', name: '词汇大师', description: '掌握 1000 个单词', icon: '👑', unlocked: false, progress: 500, target: 1000 },
  { id: 'a8', name: '百日坚持', description: '连续学习 100 天', icon: '💯', unlocked: false, progress: 42, target: 100 }
])

const weeklyStats = ref([
  { day: '周一', minutes: 35 },
  { day: '周二', minutes: 28 },
  { day: '周三', minutes: 45 },
  { day: '周四', minutes: 22 },
  { day: '周五', minutes: 38 },
  { day: '周六', minutes: 55 },
  { day: '周日', minutes: 32 }
])

const maxMinutes = computed(() => Math.max(...weeklyStats.value.map(v => v.minutes)))

function themeName() {
  if (settingsStore.settings.theme === 'light') return '明亮'
  if (settingsStore.settings.theme === 'dark') return '暗色'
  return '自动'
}

function accentName() {
  return settingsStore.settings.accentType === 'uk' ? '英式 🇬🇧' : '美式 🇺🇸'
}

function toggleSettingPanel() {
  showSettings.value = !showSettings.value
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">👤 个人中心</h1>
      <p class="text-slate-500">查看学习数据，调整个性化设置</p>
    </header>

    <section class="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-6 text-white mb-6 shadow-lg">
      <div class="flex items-center gap-4 mb-4">
        <div class="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-4xl">
          🦊
        </div>
        <div class="flex-1">
          <h2 class="text-2xl font-bold">小学员</h2>
          <p class="text-white/80 text-sm">英语学习 LV.{{ Math.floor(masteredWords / 50) + 1 }}</p>
        </div>
        <button
          @click="toggleSettingPanel"
          class="p-3 bg-white/20 hover:bg-white/30 rounded-xl text-xl transition-colors"
          title="设置"
        >
          ⚙️
        </button>
      </div>
      <div class="grid grid-cols-3 gap-3 mt-6">
        <div class="bg-white/15 backdrop-blur rounded-2xl p-3 text-center">
          <p class="text-3xl font-bold">{{ totalWords }}</p>
          <p class="text-xs text-white/80 mt-1">已学单词</p>
        </div>
        <div class="bg-white/15 backdrop-blur rounded-2xl p-3 text-center">
          <p class="text-3xl font-bold">{{ masteredWords }}</p>
          <p class="text-xs text-white/80 mt-1">已掌握</p>
        </div>
        <div class="bg-white/15 backdrop-blur rounded-2xl p-3 text-center">
          <p class="text-3xl font-bold">{{ learningDays }}</p>
          <p class="text-xs text-white/80 mt-1">学习天数</p>
        </div>
      </div>
    </section>

    <div v-if="showSettings" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">⚙️ 个性化设置</h3>
      <div class="space-y-3">
        <button
          @click="settingsStore.toggleTheme()"
          class="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <div class="text-left">
            <p class="font-semibold text-slate-800">主题</p>
            <p class="text-xs text-slate-500">当前：{{ themeName() }}</p>
          </div>
          <span class="text-slate-400">切换 →</span>
        </button>

        <button
          @click="settingsStore.settings.speechRate = settingsStore.settings.speechRate === 1.0 ? 0.8 : settingsStore.settings.speechRate === 0.8 ? 1.2 : 1.0"
          class="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <div class="text-left">
            <p class="font-semibold text-slate-800">语速</p>
            <p class="text-xs text-slate-500">当前：{{ settingsStore.settings.speechRate.toFixed(2) }}x</p>
          </div>
          <span class="text-slate-400">调整 →</span>
        </button>

        <button
          @click="settingsStore.setAccentType(settingsStore.settings.accentType === 'uk' ? 'us' : 'uk')"
          class="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <div class="text-left">
            <p class="font-semibold text-slate-800">口音</p>
            <p class="text-xs text-slate-500">当前：{{ accentName }}</p>
          </div>
          <span class="text-slate-400">切换 →</span>
        </button>
      </div>
    </div>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">📈 词汇量增长曲线</h3>
      <div class="flex items-end gap-2 h-40 mb-2">
        <div
          v-for="point in vocabularyHistory"
          :key="point.day"
          class="flex-1 bg-gradient-to-t from-blue-500 to-indigo-400 rounded-t-lg transition-all hover:from-blue-600 hover:to-indigo-500 relative group"
          :style="{ height: `${(point.count / maxCount) * 100}%`, minHeight: '4px' }"
        >
          <div class="absolute -top-6 left-1/2 -translate-x-1/2 text-xs bg-slate-800 text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {{ point.count }}
          </div>
        </div>
      </div>
      <div class="flex justify-between text-xs text-slate-400">
        <span>第1天</span>
        <span>第{{ vocabularyHistory[Math.floor(vocabularyHistory.length / 2)].day }}天</span>
        <span>第{{ vocabularyHistory[vocabularyHistory.length - 1].day }}天</span>
      </div>
      <p class="text-xs text-slate-500 mt-3 text-center">
        📊 平均每天新增约 {{ Math.round(totalWords / learningDays) }} 个单词，继续加油！
      </p>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">📅 本周学习时间</h3>
      <div class="flex items-end gap-2 h-32 mb-2">
        <div
          v-for="day in weeklyStats"
          :key="day.day"
          class="flex-1 flex flex-col items-center"
        >
          <div
            class="w-full bg-gradient-to-t from-emerald-500 to-green-300 rounded-t-lg transition-all hover:from-emerald-600 hover:to-green-400"
            :style="{ height: `${(day.minutes / maxMinutes) * 100}%`, minHeight: '6px' }"
          />
        </div>
      </div>
      <div class="flex justify-between text-xs text-slate-400 mb-1">
        <span v-for="day in weeklyStats" :key="day.day">{{ day.day }}</span>
      </div>
      <div class="mt-4 flex items-center justify-around bg-emerald-50 rounded-xl p-3">
        <div class="text-center">
          <p class="text-2xl font-bold text-emerald-700">{{ streakDays }}</p>
          <p class="text-xs text-slate-500">连续打卡（天）</p>
        </div>
        <div class="w-px h-10 bg-emerald-200" />
        <div class="text-center">
          <p class="text-2xl font-bold text-emerald-700">{{ minutesToday }}</p>
          <p class="text-xs text-slate-500">今日学习（分钟）</p>
        </div>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">🏅 徽章收藏</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="ach in achievements"
          :key="ach.id"
          class="rounded-2xl p-4 text-center transition-all"
          :class="ach.unlocked ? 'bg-gradient-to-br from-yellow-100 to-amber-100 border border-yellow-200' : 'bg-slate-50 border border-slate-200 opacity-60'"
        >
          <div class="text-3xl mb-2">{{ ach.unlocked ? ach.icon : '🔒' }}</div>
          <p class="text-sm font-bold text-slate-800">{{ ach.name }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ ach.description }}</p>
          <div class="mt-2">
            <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                class="h-full transition-all"
                :class="ach.unlocked ? 'bg-yellow-500' : 'bg-slate-400'"
                :style="{ width: `${Math.min(100, (ach.progress / ach.target) * 100)}%` }"
              />
            </div>
            <p class="text-xs text-slate-400 mt-1">{{ ach.progress }} / {{ ach.target }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
