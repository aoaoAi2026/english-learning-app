<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'
import { useSettingsStore } from '@/stores/settings'

const vocabStore = useVocabularyStore()
const achievementStore = useAchievementStore()
const settingsStore = useSettingsStore()

const showSettings = ref(false)
const editingProfile = ref(false)
const nicknameInput = ref('')
const avatarInput = ref('')

const AVATAR_OPTIONS = ['🦊', '🐼', '🐯', '🦁', '🐻', '🐨', '🐵', '🐸', '🦉', '🐺', '🐲', '🦄']

const dailyQuote = computed(() => achievementStore.getDailyQuote())
const recent7 = computed(() => achievementStore.recent7DaysMinutes())
const maxMinutes = computed(() => Math.max(1, ...recent7.value.map((v) => v.minutes)))
const weekReport = computed(() => achievementStore.weeklyReport())

const todayMinutes = computed(() => {
  const d = new Date()
  const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return achievementStore.dailyStudyMinutes[key] || 0
})

function startEditProfile() {
  nicknameInput.value = achievementStore.profile.nickname
  avatarInput.value = achievementStore.profile.avatar
  editingProfile.value = true
}

function saveProfile() {
  achievementStore.updateProfile({
    nickname: nicknameInput.value.trim() || '小学员',
    avatar: avatarInput.value || '🦊'
  })
  editingProfile.value = false
}

function cancelEditProfile() {
  editingProfile.value = false
}

function toggleSettingPanel() {
  showSettings.value = !showSettings.value
}

function themeName() {
  if (settingsStore.settings.theme === 'light') return '明亮'
  if (settingsStore.settings.theme === 'dark') return '暗色'
  return '自动'
}

function accentName() {
  return settingsStore.settings.accentType === 'uk' ? '英式 🇬🇧' : '美式 🇺🇸'
}

function milestoneInfo(ms: { id: string; name: string; description: string; icon: string; target: number; unit?: string }) {
  const info = achievementStore.getMilestoneProgress({
    id: ms.id,
    name: ms.name,
    description: ms.description,
    icon: ms.icon,
    category: 'vocabulary',
    target: ms.target,
    unit: ms.unit
  })
  return info
}

function simulateStudy() {
  achievementStore.recordStudy(15)
}

function simulatePronunciation() {
  achievementStore.recordPronunciation(85 + Math.floor(Math.random() * 15))
}

function simulateReading() {
  achievementStore.recordReading(300, 120 + Math.floor(Math.random() * 40))
}

onMounted(() => {
  achievementStore.checkMilestones()
})
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">👤 个人中心</h1>
      <p class="text-slate-500">查看学习数据，调整个性化设置</p>
    </header>

    <section class="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-6 text-white mb-6 shadow-lg">
      <div class="flex items-center gap-4 mb-4">
        <button
          @click="startEditProfile"
          class="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-5xl hover:bg-white/30 transition-colors"
          title="点击编辑资料"
        >
          {{ achievementStore.profile.avatar }}
        </button>
        <div class="flex-1">
          <button
            v-if="!editingProfile"
            @click="startEditProfile"
            class="text-left hover:opacity-80 transition-opacity"
          >
            <h2 class="text-2xl font-bold">{{ achievementStore.profile.nickname }}</h2>
            <p class="text-white/80 text-sm">
              Lv.{{ achievementStore.level }} · {{ achievementStore.totalXP }} XP
            </p>
          </button>
          <div v-else class="space-y-2">
            <input
              v-model="nicknameInput"
              type="text"
              maxlength="12"
              placeholder="昵称"
              class="px-3 py-1.5 rounded-lg text-slate-800 bg-white/90 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div class="flex items-center gap-1">
              <button
                v-for="a in AVATAR_OPTIONS"
                :key="a"
                @click="avatarInput = a"
                class="w-8 h-8 rounded-lg flex items-center justify-center text-xl transition-all"
                :class="avatarInput === a ? 'bg-white/40 ring-2 ring-white' : 'bg-white/10 hover:bg-white/20'"
              >
                {{ a }}
              </button>
            </div>
            <div class="flex gap-2">
              <button
                @click="saveProfile"
                class="px-3 py-1 bg-white/30 hover:bg-white/40 rounded-lg text-sm font-semibold"
              >
                保存
              </button>
              <button
                @click="cancelEditProfile"
                class="px-3 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-sm"
              >
                取消
              </button>
            </div>
          </div>
        </div>
        <button
          @click="toggleSettingPanel"
          class="p-3 bg-white/20 hover:bg-white/30 rounded-xl text-xl transition-colors"
          title="设置"
        >
          ⚙️
        </button>
      </div>

      <div class="bg-white/15 backdrop-blur rounded-2xl p-3 mb-4">
        <div class="flex items-center justify-between mb-1.5">
          <span class="text-sm font-semibold">Lv.{{ achievementStore.level }}</span>
          <span class="text-xs text-white/80">{{ achievementStore.totalXP }} / {{ achievementStore.nextLevelAt }} XP</span>
        </div>
        <div class="w-full h-3 bg-white/20 rounded-full overflow-hidden">
          <div
            class="h-full bg-gradient-to-r from-yellow-300 to-amber-500 rounded-full transition-all"
            :style="{ width: `${Math.round(achievementStore.levelProgress * 100)}%` }"
          />
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3">
        <div class="bg-white/15 backdrop-blur rounded-2xl p-3 text-center">
          <p class="text-3xl font-bold">{{ vocabStore.masteredCount }}</p>
          <p class="text-xs text-white/80 mt-1">已掌握词</p>
        </div>
        <div class="bg-white/15 backdrop-blur rounded-2xl p-3 text-center">
          <p class="text-3xl font-bold">{{ achievementStore.streakDays }}</p>
          <p class="text-xs text-white/80 mt-1">连续打卡</p>
        </div>
        <div class="bg-white/15 backdrop-blur rounded-2xl p-3 text-center">
          <p class="text-3xl font-bold">{{ todayMinutes }}</p>
          <p class="text-xs text-white/80 mt-1">今日分钟</p>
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
            <p class="text-xs text-slate-500">当前：{{ accentName() }}</p>
          </div>
          <span class="text-slate-400">切换 →</span>
        </button>
      </div>
    </div>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <div class="flex items-start justify-between mb-4">
        <div>
          <h3 class="text-lg font-bold text-slate-800">💬 每日一句</h3>
          <p class="text-xs text-slate-500 mt-1">{{ dailyQuote.author }}</p>
        </div>
        <span class="text-3xl opacity-70">✨</span>
      </div>
      <p class="text-lg font-semibold text-indigo-700 italic leading-relaxed">{{ dailyQuote.text }}</p>
      <p class="text-sm text-slate-600 mt-2 leading-relaxed">{{ dailyQuote.translation }}</p>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold text-slate-800">📅 近 7 天学习时间</h3>
        <div class="flex gap-2 text-xs">
          <button
            @click="simulateStudy"
            class="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg"
          >
            +学习
          </button>
          <button
            @click="simulatePronunciation"
            class="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 rounded-lg"
          >
            +跟读
          </button>
          <button
            @click="simulateReading"
            class="px-2 py-1 bg-violet-50 hover:bg-violet-100 text-violet-700 rounded-lg"
          >
            +阅读
          </button>
        </div>
      </div>
      <div class="flex items-end gap-2 h-40 mb-2">
        <div
          v-for="(d, idx) in recent7"
          :key="d.day"
          class="flex-1 rounded-t-lg relative group transition-all hover:opacity-90"
          :class="idx === recent7.length - 1 ? 'bg-gradient-to-t from-emerald-500 to-green-300' : 'bg-gradient-to-t from-slate-400 to-slate-200'"
          :style="{ height: `${Math.max(4, (d.minutes / maxMinutes) * 100)}%`, minHeight: '8px' }"
        >
          <div class="absolute -top-7 left-1/2 -translate-x-1/2 text-xs bg-slate-800 text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {{ d.minutes }} 分钟
          </div>
        </div>
      </div>
      <div class="flex justify-between text-xs text-slate-400">
        <span v-for="d in recent7" :key="d.day">{{ d.label }}</span>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">📊 学习报告</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="bg-indigo-50 rounded-2xl p-4">
          <p class="text-xs text-indigo-700 font-semibold mb-2">本周学习</p>
          <p class="text-3xl font-bold text-indigo-900">{{ weekReport.thisWeekMinutes }} <span class="text-sm font-normal text-indigo-600">分钟</span></p>
          <p class="text-xs text-indigo-600 mt-1">
            对比上周：
            <span v-if="weekReport.thisWeekMinutes >= weekReport.lastWeekMinutes" class="font-semibold">
              +{{ weekReport.thisWeekMinutes - weekReport.lastWeekMinutes }} 分钟 ↑
            </span>
            <span v-else class="font-semibold">
              {{ weekReport.thisWeekMinutes - weekReport.lastWeekMinutes }} 分钟 ↓
            </span>
          </p>
        </div>
        <div class="bg-emerald-50 rounded-2xl p-4">
          <p class="text-xs text-emerald-700 font-semibold mb-2">本周阅读 / 词汇</p>
          <p class="text-3xl font-bold text-emerald-900">{{ weekReport.thisWeekWords }} <span class="text-sm font-normal text-emerald-600">词</span></p>
          <p class="text-xs text-emerald-600 mt-1">
            累计阅读：{{ achievementStore.readingTotalWords }} 词
            <span v-if="achievementStore.maxWpm > 0"> · 最高 {{ achievementStore.maxWpm }} WPM</span>
          </p>
        </div>
        <div class="bg-sky-50 rounded-2xl p-4 md:col-span-2">
          <p class="text-xs text-sky-700 font-semibold mb-2">发音记录</p>
          <p class="text-lg font-bold text-sky-900">
            累计跟读 {{ achievementStore.pronunciationTotalCount }} 次
            <span v-if="achievementStore.pronunciationScoreHistory.length > 0" class="text-sm font-normal text-sky-600">
              · 最高分 {{ Math.max(...achievementStore.pronunciationScoreHistory.map((s) => s.score)) }}
            </span>
          </p>
        </div>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">🏆 里程碑 · 词汇</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="ms in achievementStore.milestones.filter((m) => m.category === 'vocabulary')"
          :key="ms.id"
          class="rounded-2xl p-4 text-center transition-all"
          :class="milestoneInfo(ms).unlocked ? 'bg-gradient-to-br from-yellow-100 to-amber-100 border border-yellow-200' : 'bg-slate-50 border border-slate-200 opacity-70'"
        >
          <div class="text-3xl mb-2">{{ milestoneInfo(ms).unlocked ? ms.icon : '🔒' }}</div>
          <p class="text-sm font-bold text-slate-800">{{ ms.name }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ ms.description }}</p>
          <div class="mt-2">
            <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                class="h-full transition-all"
                :class="milestoneInfo(ms).unlocked ? 'bg-yellow-500' : 'bg-slate-400'"
                :style="{ width: `${Math.min(100, (milestoneInfo(ms).current / ms.target) * 100)}%` }"
              />
            </div>
            <p class="text-xs text-slate-400 mt-1">{{ Math.min(milestoneInfo(ms).current, ms.target) }} / {{ ms.target }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">🎤 里程碑 · 发音 & 阅读</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="ms in achievementStore.milestones.filter((m) => m.category !== 'vocabulary')"
          :key="ms.id"
          class="rounded-2xl p-4 text-center transition-all"
          :class="milestoneInfo(ms).unlocked ? 'bg-gradient-to-br from-sky-100 to-violet-100 border border-sky-200' : 'bg-slate-50 border border-slate-200 opacity-70'"
        >
          <div class="text-3xl mb-2">{{ milestoneInfo(ms).unlocked ? ms.icon : '🔒' }}</div>
          <p class="text-sm font-bold text-slate-800">{{ ms.name }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ ms.description }}</p>
          <div class="mt-2">
            <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                class="h-full transition-all"
                :class="milestoneInfo(ms).unlocked ? 'bg-sky-500' : 'bg-slate-400'"
                :style="{ width: `${Math.min(100, (milestoneInfo(ms).current / ms.target) * 100)}%` }"
              />
            </div>
            <p class="text-xs text-slate-400 mt-1">{{ Math.min(milestoneInfo(ms).current, ms.target) }} / {{ ms.target }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h3 class="text-lg font-bold text-slate-800 mb-4">🎖️ 连续打卡徽章</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div
          v-for="badge in achievementStore.allBadges"
          :key="badge.id"
          class="rounded-2xl p-4 text-center transition-all"
          :class="achievementStore.badges.includes(badge.id) ? 'bg-gradient-to-br from-orange-100 to-red-100 border border-orange-200' : 'bg-slate-50 border border-slate-200 opacity-70'"
        >
          <div class="text-3xl mb-2">{{ achievementStore.badges.includes(badge.id) ? badge.icon : '🔒' }}</div>
          <p class="text-sm font-bold text-slate-800">{{ badge.name }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ badge.description }}</p>
          <p class="text-xs text-slate-400 mt-2">当前 {{ achievementStore.streakDays }} 天</p>
        </div>
      </div>
    </section>
  </div>
</template>
