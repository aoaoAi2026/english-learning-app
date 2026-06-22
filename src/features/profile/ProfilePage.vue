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
  <div class="profile-page">
    <header class="page-header">
      <div class="header-decoration-left">👤</div>
      <div class="header-main">
        <h1>👤 个人中心</h1>
        <p class="page-subtitle">查看学习数据，调整个性化设置 🎨</p>
      </div>
      <div class="header-decoration-right">🌟</div>
    </header>

    <section class="profile-header-card">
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

<style scoped>
.profile-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 16px;
  position: relative;
  min-height: 100vh;
}

.page-header {
  text-align: center;
  margin-bottom: 28px;
  position: relative;
}

.header-decoration-left,
.header-decoration-right {
  position: absolute;
  font-size: 32px;
  animation: bounce 2s ease-in-out infinite;
}

.header-decoration-left {
  left: 0;
  top: 50%;
  transform: translateY(-50%);
}

.header-decoration-right {
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  animation-delay: 0.5s;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 8px;
  text-shadow: 2px 2px 8px rgba(255, 107, 157, 0.2);
}

.page-subtitle {
  font-size: 15px;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 个人资料头部卡片 */
.profile-header-card {
  background: linear-gradient(135deg, #FF6B9D 0%, #7C3AED 50%, #3B82F6 100%);
  border-radius: 28px;
  padding: 28px;
  color: white;
  margin-bottom: 24px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(255, 107, 157, 0.3);
}

.profile-header-card::before {
  content: '';
  position: absolute;
  top: -30%;
  right: -10%;
  width: 180px;
  height: 180px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 8s ease-in-out infinite;
}

/* 头像按钮 */
.profile-header-card button:first-of-type {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44px;
  transition: all 0.3s;
  border: 3px solid rgba(255, 255, 255, 0.3);
}

.profile-header-card button:first-of-type:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

/* 用户名 */
.profile-header-card h2 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 4px;
}

/* 等级进度条 */
.profile-header-card .bg-white\/15 {
  background: rgba(255, 255, 255, 0.15) !important;
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 12px;
}

.profile-header-card .bg-white\/20 {
  background: rgba(255, 255, 255, 0.2) !important;
  border-radius: 12px;
}

.profile-header-card .bg-gradient-to-r {
  background: linear-gradient(90deg, #FCD34D 0%, #F59E0B 100%) !important;
  border-radius: 12px;
}

/* 统计卡片 */
.profile-header-card .grid-cols-3 > div {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 16px;
  text-align: center;
  transition: all 0.3s;
}

.profile-header-card .grid-cols-3 > div:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-2px);
}

.profile-header-card .grid-cols-3 p:first-child {
  font-size: 28px;
  font-weight: 800;
}

/* 设置按钮 */
.profile-header-card button:last-of-type {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.2);
  transition: all 0.3s;
}

.profile-header-card button:last-of-type:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(15deg);
}

/* 设置面板 */
.bg-white.rounded-2xl {
  border-radius: 24px !important;
  padding: 24px !important;
  margin-bottom: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 2px solid rgba(255, 107, 157, 0.1);
}

.bg-white.rounded-2xl h3 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 20px;
}

.bg-slate-50 {
  background: rgba(255, 107, 157, 0.05) !important;
  border-radius: 16px;
  padding: 16px !important;
  transition: all 0.3s;
}

.bg-slate-50:hover {
  background: rgba(255, 107, 157, 0.1) !important;
  transform: translateX(4px);
}

/* 每日一句卡片 */
section.bg-white.rounded-2xl:nth-of-type(n+3) {
  border-radius: 24px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 2px solid rgba(255, 107, 157, 0.1);
}

section.bg-white.rounded-2xl h3 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
}

/* 学习时间图表 */
.h-40 {
  height: 160px;
}

.bg-gradient-to-t {
  border-radius: 12px 12px 0 0;
}

/* 学习报告卡片 */
.bg-indigo-50,
.bg-emerald-50,
.bg-sky-50 {
  border-radius: 16px;
  padding: 20px;
  transition: all 0.3s;
}

.bg-indigo-50:hover,
.bg-emerald-50:hover,
.bg-sky-50:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

/* 里程碑卡片 */
.rounded-2xl.p-4 {
  border-radius: 16px;
  padding: 16px;
  transition: all 0.3s;
}

.rounded-2xl.p-4:hover {
  transform: translateY(-2px);
}

.bg-gradient-to-br {
  border-radius: 16px;
}

/* 徽章卡片 */
.bg-gradient-to-br.from-orange-100 {
  background: linear-gradient(135deg, #FEF3C7 0%, #FEE2E2 100%);
  border: 2px solid rgba(251, 146, 60, 0.3);
}

/* 头像选择 */
.avatarInput-options button {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  font-size: 20px;
  transition: all 0.2s;
}

.avatarInput-options button:hover {
  transform: scale(1.1);
}

/* 动画 */
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* 响应式 */
@media (max-width: 768px) {
  .profile-page {
    padding: 12px;
  }

  .profile-header-card {
    padding: 20px;
  }

  .profile-header-card button:first-of-type {
    width: 72px;
    height: 72px;
    font-size: 36px;
  }

  .profile-header-card h2 {
    font-size: 20px;
  }

  .grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
