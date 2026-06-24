<template>
    <div class="home-page">
      <section class="hero">
        <div class="hero-decoration-left">🎈</div>
        <div class="hero-decoration-right">🎀</div>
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
            <h3>游戏中心</h3>
            <p>趣味游戏 · 轻松记忆</p>
          </router-link>
          <router-link to="/reading" class="quick-card">
            <div class="quick-icon">📚</div>
            <h3>阅读中心</h3>
            <p>分级阅读 · 理解训练</p>
          </router-link>
          <router-link to="/magic-house" class="quick-card">
            <div class="quick-icon">🏠</div>
            <h3>魔法成长屋</h3>
            <p>阶梯学习 · 每日计划</p>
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
</template>

<script setup lang="ts">
import { computed } from 'vue'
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
  position: relative;
  min-height: 100vh;
}

/* 英雄区域 - 可爱风格 */
.hero {
  background: linear-gradient(135deg, #FF6B9D 0%, #7C3AED 50%, #3B82F6 100%);
  border-radius: 24px;
  padding: 32px;
  color: white;
  margin-bottom: 28px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(255, 107, 157, 0.3);
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.hero-decoration-left {
  position: absolute;
  top: 16px;
  left: 20px;
  font-size: 32px;
  animation: bounce 2s ease-in-out infinite;
}

.hero-decoration-right {
  position: absolute;
  top: 16px;
  right: 20px;
  font-size: 28px;
  animation: bounce 2s ease-in-out infinite;
  animation-delay: 0.5s;
}

.hero-title {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 12px;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.15);
}

.hero-subtitle {
  font-size: 15px;
  opacity: 0.95;
  margin-bottom: 20px;
}

.hero-progress {
  display: flex;
  align-items: center;
  gap: 16px;
}

.progress-bar {
  flex: 1;
  height: 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  overflow: hidden;
}

.progress-bar.large {
  height: 14px;
  background: rgba(255, 255, 255, 0.15);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #FCD34D 0%, #F59E0B 100%);
  border-radius: 20px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  animation: shimmer 2s infinite;
}

.progress-bar.large .progress-fill {
  background: linear-gradient(90deg, #FF6B9D 0%, #7C3AED 100%);
}

.progress-label {
  font-size: 13px;
  white-space: nowrap;
  font-weight: 600;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title::before {
  content: '';
  width: 4px;
  height: 20px;
  background: linear-gradient(180deg, var(--primary) 0%, var(--accent-blue) 100%);
  border-radius: 2px;
}

.daily-section, .quick-section, .milestone-section, .parent-section {
  margin-bottom: 28px;
}

/* 每日词汇卡片 */
.daily-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.daily-card {
  background: var(--bg-secondary);
  border-radius: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  border: 2px solid transparent;
  overflow: hidden;
}

.daily-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 6px;
  border-radius: 20px 20px 0 0;
}

.daily-card.review::before {
  background: linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%);
}

.daily-card.new::before {
  background: linear-gradient(90deg, #10B981 0%, #34D399 100%);
}

.daily-card.mastered::before {
  background: linear-gradient(90deg, #8B5CF6 0%, #A78BFA 100%);
}

.daily-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.daily-icon {
  font-size: 36px;
  transition: transform 0.3s;
}

.daily-card:hover .daily-icon {
  transform: scale(1.15);
}

.daily-info {
  display: flex;
  flex-direction: column;
}

.daily-number {
  font-size: 36px;
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.daily-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 快速开始卡片 */
.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.quick-card {
  background: var(--bg-secondary);
  border-radius: 20px;
  padding: 24px 16px;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  border: 2px solid transparent;
}

.quick-card::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(135deg, var(--primary-light), var(--accent-blue), var(--accent-green));
  border-radius: 20px;
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s;
}

.quick-card:hover::before {
  opacity: 1;
}

.quick-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 35px rgba(255, 107, 157, 0.2);
}

.quick-icon {
  font-size: 40px;
  margin-bottom: 12px;
  transition: transform 0.3s;
}

.quick-card:hover .quick-icon {
  transform: scale(1.2) rotate(5deg);
}

.quick-card h3 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 6px;
  color: var(--text);
}

.quick-card p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* 里程碑卡片 */
.milestone-card {
  background: linear-gradient(135deg, #FEF3C7 0%, #FCE7F3 100%);
  border-radius: 20px;
  padding: 24px;
  border: 2px solid rgba(255, 107, 157, 0.2);
}

.milestone-stats {
  display: flex;
  gap: 40px;
  margin-bottom: 20px;
}

.milestone-stat {
  display: flex;
  flex-direction: column;
}

.milestone-value {
  font-size: 40px;
  font-weight: 800;
  background: linear-gradient(135deg, #F59E0B 0%, #FF6B9D 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.milestone-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.milestone-progress {
  margin-top: 16px;
}

.milestone-tip {
  margin-top: 12px;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
  text-align: center;
}

/* 家长学院卡片 */
.parent-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  border-radius: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid rgba(124, 58, 237, 0.2);
}

.parent-card:hover {
  transform: translateY(-2px);
  border-color: var(--secondary);
  box-shadow: 0 8px 25px rgba(124, 58, 237, 0.15);
}

.parent-icon {
  font-size: 40px;
  transition: transform 0.3s;
}

.parent-card:hover .parent-icon {
  transform: scale(1.1);
}

.parent-info {
  flex: 1;
}

.parent-info h3 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 6px;
  color: var(--text);
}

.parent-info p {
  font-size: 14px;
  color: var(--text-secondary);
}

.parent-arrow {
  font-size: 24px;
  color: var(--secondary);
  font-weight: bold;
  transition: transform 0.3s;
}

.parent-card:hover .parent-arrow {
  transform: translateX(8px);
}

/* 动画 */
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* 响应式 */
@media (max-width: 768px) {
  .home-page {
    padding: 12px;
  }

  .hero {
    padding: 24px 16px;
    border-radius: 20px;
  }

  .hero-title {
    font-size: 22px;
  }

  .hero-subtitle {
    font-size: 13px;
  }

  .quick-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .daily-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .daily-number {
    font-size: 32px;
  }

  .quick-icon {
    font-size: 32px;
  }

  .milestone-stats {
    gap: 24px;
  }

  .milestone-value {
    font-size: 32px;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 18px;
  }

  .quick-card {
    padding: 20px 12px;
  }

  .quick-card h3 {
    font-size: 14px;
  }

  .quick-card p {
    font-size: 12px;
  }
}
</style>
