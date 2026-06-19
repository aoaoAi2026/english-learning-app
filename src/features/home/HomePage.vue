<template>
  <AppLayout>
    <div class="home-page">
      <section class="hero">
        <div class="hero-greeting">
          <h1 class="hero-title">👋 {{ greeting }}，同学！</h1>
          <p class="hero-subtitle">今日目标：学习 {{ dailyGoal }} 个单词 · 专注 {{ studyTime }} 分钟</p>
        </div>
        <div class="hero-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: goalProgress + '%' }"></div>
          </div>
          <span class="progress-label">今日进度 {{ goalProgress }}%</span>
        </div>
      </section>

      <section class="daily-section">
        <h2 class="section-title">📚 每日词汇</h2>
        <div class="daily-grid">
          <router-link to="/vocabulary" class="daily-card review">
            <div class="daily-icon">🔄</div>
            <div class="daily-info">
              <span class="daily-number">{{ reviewCount }}</span>
              <span class="daily-label">待复习</span>
            </div>
          </router-link>
          <router-link to="/vocabulary" class="daily-card new">
            <div class="daily-icon">✨</div>
            <div class="daily-info">
              <span class="daily-number">{{ newCount }}</span>
              <span class="daily-label">新词</span>
            </div>
          </router-link>
          <div class="daily-card mastered">
            <div class="daily-icon">🏆</div>
            <div class="daily-info">
              <span class="daily-number">{{ masteredCount }}</span>
              <span class="daily-label">已掌握</span>
            </div>
          </div>
        </div>
      </section>

      <section class="quick-section">
        <h2 class="section-title">🚀 快速开始</h2>
        <div class="quick-grid">
          <router-link to="/vocabulary" class="quick-card">
            <div class="quick-icon">📖</div>
            <h3>词汇中心</h3>
            <p>分级词库 · 科学复习</p>
          </router-link>
          <router-link to="/speaking" class="quick-card">
            <div class="quick-icon">🎤</div>
            <h3>跟读评测</h3>
            <p>AI评分 · 发音纠错</p>
          </router-link>
          <router-link to="/grammar" class="quick-card">
            <div class="quick-icon">📝</div>
            <h3>语法闯关</h3>
            <p>知识树 · 进阶练习</p>
          </router-link>
          <router-link to="/games" class="quick-card">
            <div class="quick-icon">🎮</div>
            <h3>单词闪卡</h3>
            <p>趣味游戏 · 轻松记忆</p>
          </router-link>
        </div>
      </section>

      <section class="milestone-section">
        <h2 class="section-title">🎯 词汇里程碑</h2>
        <div class="milestone-card">
          <div class="milestone-stats">
            <div class="milestone-stat">
              <span class="milestone-value">{{ unlockedMilestones }}</span>
              <span class="milestone-label">已解锁</span>
            </div>
            <div class="milestone-stat">
              <span class="milestone-value">{{ totalMilestones }}</span>
              <span class="milestone-label">总进度</span>
            </div>
          </div>
          <div class="milestone-progress">
            <div class="progress-bar large">
              <div class="progress-fill" :style="{ width: milestoneProgress + '%' }"></div>
            </div>
            <p class="milestone-tip">下一个目标：{{ nextMilestone }} 个单词</p>
          </div>
        </div>
      </section>

      <section class="parent-section">
        <router-link to="/parent-academy" class="parent-card">
          <div class="parent-icon">👨‍👩‍👧</div>
          <div class="parent-info">
            <h3>家长学院</h3>
            <p>亲子英语指南 · 各年级重点辅导</p>
          </div>
          <span class="parent-arrow">→</span>
        </router-link>
      </section>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import { useVocabularyStore } from '@/stores'
import { useAchievementStore } from '@/stores'
import { useSettingsStore } from '@/stores'

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()
const settingsStore = useSettingsStore()

const reviewCount = computed(() => vocabularyStore.dailyReviewWords.length)
const newCount = computed(() => vocabularyStore.newWords.length)
const masteredCount = computed(() => vocabularyStore.masteredCount)

const dailyGoal = computed(() => settingsStore.settings.dailyWordGoal)
const studyTime = computed(() => settingsStore.settings.dailyStudyTime)
const goalProgress = computed(() => {
  const total = dailyGoal.value
  if (total === 0) return 0
  const completed = Math.min(masteredCount.value, total)
  return Math.round((completed / total) * 100)
})

const unlockedMilestones = computed(() => achievementStore.unlockedCount)
const totalMilestones = computed(() => achievementStore.achievements.length)
const milestoneProgress = computed(() => {
  if (totalMilestones.value === 0) return 0
  return Math.round((unlockedMilestones.value / totalMilestones.value) * 100)
})

const nextMilestone = computed(() => {
  const next = achievementStore.achievements.find(a => !achievementStore.unlockedIds.has(a.id))
  return next?.target ?? '—'
})

const hour = new Date().getHours()
const greeting = hour < 6 ? '夜深了' : hour < 12 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好'
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
}

.hero {
  background: linear-gradient(135deg, var(--accent), #8b5cf6);
  border-radius: 16px;
  padding: 24px;
  color: white;
  margin-bottom: 24px;
}

.hero-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

.hero-subtitle {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 16px;
}

.hero-progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar.large {
  height: 12px;
  background: var(--bg-secondary);
}

.progress-fill {
  height: 100%;
  background: white;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.progress-bar.large .progress-fill {
  background: linear-gradient(90deg, var(--accent), #8b5cf6);
}

.progress-label {
  font-size: 12px;
  white-space: nowrap;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

.daily-section, .quick-section, .milestone-section, .parent-section {
  margin-bottom: 24px;
}

.daily-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.daily-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.2s;
}

.daily-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.daily-card.review { border-left: 4px solid #f59e0b; }
.daily-card.new { border-left: 4px solid #10b981; }
.daily-card.mastered { border-left: 4px solid #8b5cf6; }

.daily-icon {
  font-size: 28px;
}

.daily-info {
  display: flex;
  flex-direction: column;
}

.daily-number {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
}

.daily-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.quick-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  transition: all 0.2s;
}

.quick-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.12);
}

.quick-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.quick-card h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 4px;
}

.quick-card p {
  font-size: 12px;
  color: var(--text-secondary);
}

.milestone-card {
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 20px;
}

.milestone-stats {
  display: flex;
  gap: 32px;
  margin-bottom: 16px;
}

.milestone-stat {
  display: flex;
  flex-direction: column;
}

.milestone-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--accent);
}

.milestone-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.milestone-tip {
  margin-top: 8px;
  font-size: 13px;
  color: var(--text-secondary);
}

.parent-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  transition: all 0.2s;
}

.parent-card:hover {
  border-color: var(--accent);
}

.parent-icon {
  font-size: 32px;
}

.parent-info {
  flex: 1;
}

.parent-info h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.parent-info p {
  font-size: 13px;
  color: var(--text-secondary);
}

.parent-arrow {
  font-size: 20px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .quick-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .daily-grid {
    grid-template-columns: 1fr;
  }
  .hero-title {
    font-size: 20px;
  }
}
</style>
