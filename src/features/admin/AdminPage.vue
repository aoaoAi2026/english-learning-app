<template>
  <div class="admin-page">
    <header class="page-header">
      <h1>家长控制中心</h1>
      <p class="subtitle">守护孩子的学习节奏，查看学情报告，设置时间上限</p>
    </header>

    <section class="card">
      <h2>🕒 每日学习时间限制</h2>
      <div class="row">
        <label>学习时长上限（分钟）</label>
        <input type="number" v-model.number="dailyLimit" min="15" max="480" step="5" />
      </div>
      <div class="row">
        <label>游戏时长上限（分钟）</label>
        <input type="number" v-model.number="gameLimit" min="5" max="120" step="5" />
      </div>
      <div class="row">
        <label>连续使用提醒（分钟）</label>
        <input type="number" v-model.number="breakReminder" min="10" max="90" step="5" />
      </div>
      <button class="btn-primary" @click="saveLimits">保存设置</button>
      <p v-if="savedTip" class="tip">✅ 已保存到本地</p>
    </section>

    <section class="card">
      <h2>📊 今日数据</h2>
      <div class="stat-grid">
        <div class="stat">
          <div class="stat-num">{{ todayMinutes }}分钟</div>
          <div class="stat-label">今日学习时长</div>
        </div>
        <div class="stat">
          <div class="stat-num">{{ todayWords }}词</div>
          <div class="stat-label">掌握新词汇</div>
        </div>
        <div class="stat">
          <div class="stat-num">{{ todayPronunciation }}分</div>
          <div class="stat-label">平均发音评分</div>
        </div>
        <div class="stat">
          <div class="stat-num">{{ streakDays }}天</div>
          <div class="stat-label">连续打卡</div>
        </div>
      </div>
    </section>

    <section class="card">
      <h2>📈 词汇量增长</h2>
      <p class="muted">目标：{{ goalWords }} 词 / 当前已掌握：{{ masteredWords }} 词</p>
      <div class="progress-bar">
        <div
          class="progress-inner"
          :style="{ width: Math.min(100, (masteredWords / goalWords) * 100) + '%' }"
        ></div>
      </div>
      <p class="hint-text" v-if="masteredWords < goalWords">
        距离目标还差 {{ goalWords - masteredWords }} 词，坚持每天学习！
      </p>
    </section>

    <section class="card">
      <h2>🔔 薄弱环节预警</h2>
      <ul class="warning-list">
        <li v-for="w in warnings" :key="w.title">
          <strong>{{ w.title }}：</strong>{{ w.desc }}
        </li>
        <li v-if="warnings.length === 0" class="muted">暂无预警，孩子学习状态良好 🌟</li>
      </ul>
    </section>

    <section class="card">
      <h2>🧹 数据管理</h2>
      <button class="btn-secondary" @click="exportData">导出学习记录 (JSON)</button>
      <button class="btn-danger" @click="clearAll">清空所有本地数据</button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useVocabularyStore } from '@/stores/vocabulary'

const settingsStore = useSettingsStore()
const vocabularyStore = useVocabularyStore()

const dailyLimit = ref(60)
const gameLimit = ref(20)
const breakReminder = ref(30)
const savedTip = ref(false)
const todayMinutes = ref(0)
const todayWords = ref(0)
const todayPronunciation = ref(0)
const streakDays = ref(1)
const goalWords = ref(4700)

onMounted(() => {
  const saved = settingsStore.settings
  dailyLimit.value = saved.dailyMinutesLimit || 60
  gameLimit.value = saved.gameMinutesLimit || 20
  breakReminder.value = saved.breakReminderMinutes || 30
  todayMinutes.value = saved.studyMinutesToday || 0
  streakDays.value = saved.streakDays || 1
  const mastered = vocabularyStore.masteredCount || 0
  todayWords.value = mastered
  todayPronunciation.value = saved.avgPronunciationScore || 0
  goalWords.value = saved.wordsGoal || 4700
})

const masteredWords = ref(vocabularyStore.masteredCount || 0)

const warnings = ref([
  {
    title: '发音练习',
    desc: '近3天跟读次数不足，建议每日完成10次单词跟读以保持熟练度。'
  },
  {
    title: '语法闯关',
    desc: '当前语法进度较慢于平均水平，可在语法中心多做3-5道练习题。'
  }
])

function saveLimits() {
  settingsStore.updateSettings({
    dailyMinutesLimit: dailyLimit.value,
    gameMinutesLimit: gameLimit.value,
    breakReminderMinutes: breakReminder.value
  })
  savedTip.value = true
  setTimeout(() => (savedTip.value = false), 2000)
}

function exportData() {
  const payload = {
    exportDate: new Date().toISOString(),
    settings: settingsStore.settings,
    vocabulary: {
      words: vocabularyStore.words,
      mastery: vocabularyStore.mastery
    }
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `english-learning-export-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

async function clearAll() {
  if (!confirm('确定要清空所有学习数据吗？此操作不可恢复！')) return
  try {
    localStorage.clear()
    const dbs = (indexedDB as any).databases ? await (indexedDB as any).databases() : []
    if (dbs && dbs.length) {
      for (const db of dbs) {
        if (db.name) indexedDB.deleteDatabase(db.name)
      }
    }
  } catch (_e) {
    // ignore
  }
  location.reload()
}
</script>

<style scoped>
.admin-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 16px 80px;
}
.page-header h1 {
  font-size: 28px;
  margin: 0 0 8px;
}
.subtitle {
  color: #64748b;
  margin: 0 0 24px;
}
.card {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}
.card h2 {
  font-size: 18px;
  margin: 0 0 16px;
  color: #1e293b;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px dashed #e2e8f0;
}
.row label {
  color: #475569;
  font-size: 14px;
}
.row input {
  width: 100px;
  padding: 6px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;
}
.btn-primary {
  margin-top: 16px;
  background: #3b82f6;
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 10px;
  font-size: 15px;
  cursor: pointer;
}
.btn-secondary {
  background: #e2e8f0;
  color: #334155;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  cursor: pointer;
  margin-right: 12px;
}
.btn-danger {
  background: #fee2e2;
  color: #dc2626;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 14px;
  cursor: pointer;
}
.tip {
  color: #16a34a;
  font-size: 13px;
  margin-top: 8px;
}
.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}
.stat {
  background: linear-gradient(135deg, #eff6ff, #f0f9ff);
  padding: 16px;
  border-radius: 12px;
  text-align: center;
}
.stat-num {
  font-size: 22px;
  font-weight: 700;
  color: #1e40af;
  margin-bottom: 4px;
}
.stat-label {
  font-size: 12px;
  color: #64748b;
}
.muted {
  color: #64748b;
  font-size: 13px;
}
.progress-bar {
  width: 100%;
  height: 14px;
  background: #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 12px;
}
.progress-inner {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #22c55e);
  transition: width 0.6s ease;
}
.hint-text {
  font-size: 13px;
  color: #94a3b8;
  margin-top: 8px;
}
.warning-list {
  padding-left: 18px;
  color: #475569;
  font-size: 14px;
  line-height: 1.8;
}
.warning-list li::marker {
  color: #f97316;
}
</style>
