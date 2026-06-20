<template>
  <AppLayout>
    <div class="vocabulary-page">
      <!-- 顶部标题 + 统计 -->
      <header class="page-header">
        <div class="header-main">
          <h1>📖 词汇中心</h1>
          <p class="page-subtitle">
            共 {{ vocabStore.words.length }} 个单词 · 已掌握
            <span class="accent">{{ vocabStore.masteredCount }}</span>
            · 已学 {{ vocabStore.learnedCount }} · 收藏 {{ vocabStore.favoriteCount }}
          </p>
        </div>
      </header>

      <!-- 词汇量统计卡片 -->
      <section class="stats-card">
        <div class="stats-header">
          <span class="stats-title">📈 词汇量统计</span>
          <span class="stats-sub">
            已掌握 {{ vocabStore.masteredCount }} / 课标 {{ gradeStandardGoal }}
            <span v-if="gradeStandardGoal > 0"> ({{ masteryPercent }}%)</span>
          </span>
        </div>
        <div class="progress-row">
          <div class="progress-bar">
            <div
              class="progress-fill"
              :style="{ width: Math.min(100, masteryPercent) + '%' }"
            ></div>
          </div>
          <button class="mini-btn" @click="showStats = !showStats">
            {{ showStats ? '收起' : '展开' }}
          </button>
        </div>
        <div v-if="showStats" class="grade-breakdown">
          <div
            v-for="g in [3, 4, 5, 6, 7, 8, 9]"
            :key="g"
            class="grade-item"
          >
            <div class="grade-label">{{ g }}年级</div>
            <div class="grade-bar">
              <div
                class="grade-bar-fill"
                :style="{ width: gradePercent(g) + '%' }"
              ></div>
            </div>
            <div class="grade-count">
              {{ vocabStore.masteredByGrade[g] || 0 }} /
              {{ vocabStore.totalByGrade[g] || 0 }}
            </div>
          </div>
        </div>
      </section>

      <!-- 搜索框 -->
      <div class="search-wrapper">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="🔍 搜索单词 / 中文释义 / 词性 / 话题..."
          class="search-input"
          @input="onSearchInput"
        />
        <button v-if="searchQuery" class="search-clear" @click="clearSearch">
          ✕
        </button>
      </div>

      <!-- Tab -->
      <nav class="tab-bar">
        <button
          class="tab-item"
          :class="{ active: activeTab === 'all' }"
          @click="activeTab = 'all'"
        >
          全部词汇
          <span class="tab-count">{{ displayCount('all') }}</span>
        </button>
        <button
          class="tab-item"
          :class="{ active: activeTab === 'daily' }"
          @click="activeTab = 'daily'"
        >
          每日词汇
          <span class="tab-count">{{ displayCount('daily') }}</span>
        </button>
        <button
          class="tab-item"
          :class="{ active: activeTab === 'learned' }"
          @click="activeTab = 'learned'"
        >
          我的词本
          <span class="tab-count">{{ displayCount('learned') }}</span>
        </button>
        <button
          class="tab-item"
          :class="{ active: activeTab === 'favorites' }"
          @click="activeTab = 'favorites'"
        >
          收藏夹
          <span class="tab-count">{{ displayCount('favorites') }}</span>
        </button>
      </nav>

      <!-- 每日词汇 Tab -->
      <section v-if="activeTab === 'daily'" class="daily-panel">
        <div class="daily-header">
          <div>
            <h3 class="panel-title">📅 今日学习计划</h3>
            <p class="panel-sub">
              基于间隔复习算法自动推荐。复习 {{ dailyWords.review.length }}
              个 · 新词 {{ dailyWords.fresh.length }} 个
            </p>
          </div>
          <div class="goal-picker">
            <span class="goal-label">目标</span>
            <button
              class="goal-chip"
              :class="{ active: settingsStore.settings.dailyWordGoal === 5 }"
              @click="setGoal(5)"
            >
              5
            </button>
            <button
              class="goal-chip"
              :class="{ active: settingsStore.settings.dailyWordGoal === 10 }"
              @click="setGoal(10)"
            >
              10
            </button>
            <button
              class="goal-chip"
              :class="{ active: settingsStore.settings.dailyWordGoal === 20 }"
              @click="setGoal(20)"
            >
              20
            </button>
            <button
              class="goal-chip"
              :class="{ active: settingsStore.settings.dailyWordGoal === 30 }"
              @click="setGoal(30)"
            >
              30
            </button>
          </div>
        </div>

        <div v-if="dailyWords.review.length > 0" class="daily-group">
          <h4 class="daily-group-title">🔁 需要复习</h4>
          <div class="word-grid">
            <WordCard
              v-for="w in dailyWords.review"
              :key="w.id"
              :word="w"
              @click="goTo(w.id)"
              @favorite="toggleFav(w.id)"
            />
          </div>
        </div>

        <div v-if="dailyWords.fresh.length > 0" class="daily-group">
          <h4 class="daily-group-title">✨ 推荐新词</h4>
          <div class="word-grid">
            <WordCard
              v-for="w in dailyWords.fresh"
              :key="w.id"
              :word="w"
              @click="goTo(w.id)"
              @favorite="toggleFav(w.id)"
            />
          </div>
        </div>

        <div v-if="dailyWords.review.length === 0 && dailyWords.fresh.length === 0" class="empty-state">
          <p>🎉 今日任务已完成！去"全部词汇"发现更多吧。</p>
        </div>
      </section>

      <!-- 收藏夹 Tab -->
      <section v-else-if="activeTab === 'favorites'" class="favorites-panel">
        <div class="daily-header">
          <div>
            <h3 class="panel-title">⭐ 我的收藏</h3>
            <p class="panel-sub">
              共 {{ vocabStore.favoriteWords.length }} 个收藏 · 可按标签分组
            </p>
          </div>
          <div class="new-tag-row">
            <input
              v-model="newTag"
              placeholder="新建标签"
              class="mini-input"
              @keyup.enter="addNewTag"
            />
            <button class="mini-btn" @click="addNewTag">+ 添加</button>
          </div>
        </div>

        <div class="tag-chips">
          <button
            class="tag-chip"
            :class="{ active: selectedTag === '' }"
            @click="selectedTag = ''"
          >
            全部 ({{ vocabStore.favoriteWords.length }})
          </button>
          <button
            v-for="t in vocabStore.favoriteTags"
            :key="t"
            class="tag-chip"
            :class="{ active: selectedTag === t }"
            @click="selectedTag = t"
          >
            {{ t }} ({{ countByTag(t) }})
            <span v-if="!isPresetTag(t)" class="remove-tag" @click.stop="removeTag(t)">×</span>
          </button>
        </div>

        <div v-if="filteredFavorites.length > 0" class="word-grid">
          <WordCard
            v-for="w in filteredFavorites"
            :key="w.id"
            :word="w"
            :show-tags="true"
            @click="goTo(w.id)"
            @favorite="toggleFav(w.id)"
            @toggle-tag="(tag) => toggleFavTag(w.id, tag)"
          />
        </div>
        <div v-else class="empty-state">
          <p>暂无收藏。在单词卡片上点击 ⭐ 即可加入收藏夹。</p>
        </div>
      </section>

      <!-- 我的词本 Tab -->
      <section v-else-if="activeTab === 'learned'" class="learned-panel">
        <div class="daily-header">
          <div>
            <h3 class="panel-title">📘 我的词本</h3>
            <p class="panel-sub">
              共学过 {{ vocabStore.learnedCount }} 个单词 · 掌握
              {{ vocabStore.masteredCount }} 个
            </p>
          </div>
          <div class="filter-chips">
            <button
              class="filter-chip"
              :class="{ active: learnedFilter === 'all' }"
              @click="learnedFilter = 'all'"
            >
              全部
            </button>
            <button
              class="filter-chip"
              :class="{ active: learnedFilter === 'mastered' }"
              @click="learnedFilter = 'mastered'"
            >
              已掌握
            </button>
            <button
              class="filter-chip"
              :class="{ active: learnedFilter === 'learning' }"
              @click="learnedFilter = 'learning'"
            >
              学习中
            </button>
          </div>
        </div>
        <div v-if="learnedDisplay.length > 0" class="word-grid">
          <WordCard
            v-for="w in learnedDisplay"
            :key="w.id"
            :word="w"
            @click="goTo(w.id)"
            @favorite="toggleFav(w.id)"
          />
        </div>
        <div v-else class="empty-state">
          <p>还没有学习过单词，快去"每日词汇"开始吧！</p>
        </div>
      </section>

      <!-- 全部词汇 Tab -->
      <section v-else class="all-panel">
        <!-- 筛选器 -->
        <div class="filter-section">
          <div class="filter-row">
            <span class="filter-label">年级</span>
            <button
              class="filter-chip"
              :class="{ active: selectedGrade === 0 }"
              @click="selectGrade(0)"
            >
              全部
            </button>
            <button
              v-for="g in [3, 4, 5, 6, 7, 8, 9]"
              :key="g"
              class="filter-chip"
              :class="{ active: selectedGrade === g }"
              @click="selectGrade(g)"
            >
              {{ g }}年级
            </button>
          </div>

          <div class="filter-row">
            <span class="filter-label">难度</span>
            <button
              class="filter-chip"
              :class="{ active: selectedDifficulty === 0 }"
              @click="selectedDifficulty = 0"
            >
              全部
            </button>
            <button
              v-for="d in [1, 2, 3, 4, 5]"
              :key="d"
              class="filter-chip"
              :class="{ active: selectedDifficulty === d }"
              @click="selectedDifficulty = d"
            >
              {{ '★'.repeat(d) }}
            </button>
          </div>

          <div class="filter-row">
            <span class="filter-label">词性</span>
            <button
              class="filter-chip"
              :class="{ active: selectedPos === '' }"
              @click="selectedPos = ''"
            >
              全部
            </button>
            <button
              v-for="p in partsOfSpeech"
              :key="p.key"
              class="filter-chip"
              :class="{ active: selectedPos === p.key }"
              @click="selectedPos = p.key"
            >
              {{ p.label }}
            </button>
          </div>

          <div class="filter-row topics-row">
            <span class="filter-label">话题</span>
            <button
              class="filter-chip"
              :class="{ active: selectedTopic === '' }"
              @click="selectedTopic = ''"
            >
              全部
            </button>
            <button
              v-for="t in availableTopics"
              :key="t"
              class="filter-chip"
              :class="{ active: selectedTopic === t }"
              @click="selectedTopic = t"
            >
              {{ t }}
            </button>
          </div>

          <div class="filter-row">
            <span class="filter-label">考试频次</span>
            <button
              class="filter-chip"
              :class="{ active: selectedFreq === '' }"
              @click="selectedFreq = ''"
            >
              全部
            </button>
            <button
              class="filter-chip"
              :class="{ active: selectedFreq === 'high' }"
              @click="selectedFreq = 'high'"
            >
              高频
            </button>
            <button
              class="filter-chip"
              :class="{ active: selectedFreq === 'medium' }"
              @click="selectedFreq = 'medium'"
            >
              中频
            </button>
            <button
              class="filter-chip"
              :class="{ active: selectedFreq === 'low' }"
              @click="selectedFreq = 'low'"
            >
              低频
            </button>
          </div>
        </div>

        <!-- 搜索结果 -->
        <div v-if="searchQuery && searchResults.length > 0" class="search-results">
          <h4 class="panel-sub">搜索结果（{{ searchResults.length }}）</h4>
          <div class="word-grid">
            <WordCard
              v-for="w in searchResults"
              :key="w.id"
              :word="w"
              @click="goTo(w.id)"
              @favorite="toggleFav(w.id)"
            />
          </div>
        </div>

        <!-- 正常列表 -->
        <div v-else-if="filteredWords.length > 0" class="list-results">
          <div class="list-header">
            <span class="panel-sub">共 {{ filteredWords.length }} 个单词</span>
            <button class="mini-btn" @click="earnStudyXP">
              + 学习打卡 (获得 {{ dailyGoal }} XP)
            </button>
          </div>
          <div class="word-grid">
            <WordCard
              v-for="w in filteredWords"
              :key="w.id"
              :word="w"
              @click="goTo(w.id)"
              @favorite="toggleFav(w.id)"
            />
          </div>
        </div>

        <div v-else class="empty-state">
          <p v-if="searchQuery">没有匹配的单词</p>
          <p v-else>当前筛选条件下没有单词</p>
        </div>
      </section>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'
import WordCard from './WordCard.vue'
import { useVocabularyStore, useAchievementStore, useSettingsStore } from '@/stores'
import { searchWords as serviceSearchWords, getAllWords } from '@/services'
import type { WordEntry } from '@/types'

const router = useRouter()
const vocabStore = useVocabularyStore()
const achievementStore = useAchievementStore()
const settingsStore = useSettingsStore()

// 基础状态
const grades = [3, 4, 5, 6, 7, 8, 9] as const
const selectedGrade = ref<number>(0)
const selectedTopic = ref('')
const selectedDifficulty = ref<number>(0)
const selectedPos = ref('')
const selectedFreq = ref('')
const searchQuery = ref('')
const activeTab = ref<'all' | 'daily' | 'learned' | 'favorites'>('all')
const showStats = ref(false)
const dailyGoal = ref(settingsStore.settings.dailyWordGoal || 10)

// 收藏夹状态
const selectedTag = ref('')
const newTag = ref('')

// 我的词本筛选
const learnedFilter = ref<'all' | 'mastered' | 'learning'>('all')

// 词性映射
const partsOfSpeech = [
  { key: 'noun', label: 'n.' },
  { key: 'verb', label: 'v.' },
  { key: 'adjective', label: 'adj.' },
  { key: 'adverb', label: 'adv.' },
  { key: 'pronoun', label: 'pron.' },
  { key: 'preposition', label: 'prep.' },
  { key: 'conjunction', label: 'conj.' },
  { key: 'article', label: 'art.' },
  { key: 'numeral', label: 'num.' },
  { key: 'interjection', label: 'int.' }
]

// 预设标签（不可删除）
const PRESET_TAGS = ['易错词', '作文高级词', '听力常考词']
function isPresetTag(t: string): boolean {
  return PRESET_TAGS.includes(t)
}

// 可用话题
const availableTopics = computed(() => {
  const s = new Set<string>()
  const source = vocabStore.words.length > 0 ? vocabStore.words : getAllWords()
  source.forEach((w) => w.topicCategory && s.add(w.topicCategory))
  return Array.from(s).slice(0, 20)
})

// 搜索结果
const searchResults = ref<WordEntry[]>([])
let searchTimer: number | null = null

function onSearchInput() {
  if (searchTimer) window.clearTimeout(searchTimer)
  searchTimer = window.setTimeout(() => {
    const q = searchQuery.value.trim()
    if (!q) {
      searchResults.value = []
      return
    }
    searchResults.value = serviceSearchWords(q, 80)
  }, 200)
}

function clearSearch() {
  searchQuery.value = ''
  searchResults.value = []
}

// 年级/课标目标
const gradeStandardGoal = computed(() => {
  const totalByGrade = vocabStore.totalByGrade
  let total = 0
  for (const g of grades) total += totalByGrade[g] || 0
  return total
})

const masteryPercent = computed(() => {
  if (gradeStandardGoal.value <= 0) return 0
  return Math.round((vocabStore.masteredCount / gradeStandardGoal.value) * 100)
})

function gradePercent(grade: number): number {
  const total = vocabStore.totalByGrade[grade] || 0
  if (total <= 0) return 0
  const master = vocabStore.masteredByGrade[grade] || 0
  return Math.min(100, Math.round((master / total) * 100))
}

// 年级选择（0 表示全部）
function selectGrade(g: number) {
  selectedGrade.value = g
  if (g === 0) {
    vocabStore.words = getAllWords()
  } else {
    vocabStore.loadWords(g)
  }
}

// 全部词汇筛选结果
const filteredWords = computed<WordEntry[]>(() => {
  const words = vocabStore.words.length > 0 ? vocabStore.words : getAllWords()
  return words.filter((w) => {
    if (selectedGrade.value !== 0 && w.gradeLevel !== selectedGrade.value) return false
    if (selectedTopic.value && w.topicCategory !== selectedTopic.value) return false
    if (selectedDifficulty.value !== 0 && w.difficulty !== selectedDifficulty.value) return false
    if (selectedPos.value && w.partOfSpeech !== selectedPos.value) return false
    if (selectedFreq.value && w.examFrequency !== selectedFreq.value) return false
    return true
  })
})

// 每日词汇
const dailyWords = computed(() => {
  // 考虑用户设置目标
  const goal = dailyGoal.value
  // 从全部词计算，确保每天都有新鲜推荐
  const all = vocabStore.words.length > 0 ? vocabStore.words : getAllWords()
  const now = Date.now()
  const review = all.filter((w) => {
    const m = vocabStore.mastery[w.id]
    return m && m.nextReviewDate > 0 && m.nextReviewDate <= now
  })
  const freshPool = all.filter((w) => !vocabStore.mastery[w.id])
  const fresh = freshPool.slice(0, Math.max(0, goal - review.length))
  // 如果没有复习和新词（已经学完新词且没到期），仍推荐一些新词
  if (review.length === 0 && fresh.length === 0) {
    const allFresh = all.slice(0, goal)
    return { review: [], fresh: allFresh }
  }
  return { review, fresh }
})

// 收藏夹筛选
const filteredFavorites = computed(() => {
  const favs = vocabStore.favoriteWords
  if (!selectedTag.value) return favs
  return favs.filter((w) => (vocabStore.favorites[w.id] || []).includes(selectedTag.value))
})

function countByTag(tag: string): number {
  const favs = vocabStore.favorites
  return Object.values(favs).filter((tags) => tags.includes(tag)).length
}

// 我的词本
const learnedWords = computed(() => {
  const all = vocabStore.words.length > 0 ? vocabStore.words : getAllWords()
  const ids = Object.keys(vocabStore.mastery)
  const set = new Set(ids)
  return all.filter((w) => set.has(w.id))
})

const learnedDisplay = computed(() => {
  if (learnedFilter.value === 'mastered') {
    return learnedWords.value.filter((w) => vocabStore.isMasteredWord(w.id))
  }
  if (learnedFilter.value === 'learning') {
    return learnedWords.value.filter((w) => !vocabStore.isMasteredWord(w.id))
  }
  return learnedWords.value
})

function displayCount(tab: 'all' | 'daily' | 'learned' | 'favorites'): number {
  if (tab === 'all') return filteredWords.value.length
  if (tab === 'daily') return dailyWords.value.review.length + dailyWords.value.fresh.length
  if (tab === 'learned') return learnedWords.value.length
  return vocabStore.favoriteWords.length
}

function setGoal(n: number) {
  dailyGoal.value = n
  settingsStore.updateSettings({ dailyWordGoal: n })
}

function earnStudyXP() {
  achievementStore.addXP(dailyGoal.value)
  achievementStore.recordStudy(Math.min(30, dailyGoal.value * 2))
}

function toggleFav(id: string) {
  const tag = selectedTag.value || '收藏'
  vocabStore.toggleFavorite(id, tag)
}

function toggleFavTag(id: string, tag: string) {
  const current = vocabStore.favorites[id] || []
  const hasTag = current.includes(tag)
  if (hasTag) {
    const filtered = current.filter((t) => t !== tag)
    vocabStore.setFavoriteTags(id, filtered)
  } else {
    vocabStore.setFavoriteTags(id, [...current, tag])
  }
}

function addNewTag() {
  const t = newTag.value.trim()
  if (!t) return
  vocabStore.addFavoriteTag(t)
  newTag.value = ''
}

function removeTag(tag: string) {
  vocabStore.removeFavoriteTag(tag)
  if (selectedTag.value === tag) selectedTag.value = ''
}

function goTo(id: string) {
  router.push(`/vocabulary/${id}`)
}

onMounted(() => {
  if (vocabStore.words.length === 0) {
    vocabStore.words = getAllWords()
  }
})

// 监听学习目标变化
watch(
  () => settingsStore.settings.dailyWordGoal,
  (val) => {
    dailyGoal.value = val || 10
  }
)
</script>

<style scoped>
.vocabulary-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
  color: var(--text-primary);
}

.page-header {
  text-align: center;
  padding: 16px 0 20px;
}

.page-header h1 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 6px;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 14px;
}

.accent {
  color: var(--accent);
  font-weight: 600;
}

/* 统计卡片 */
.stats-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 16px;
}

.stats-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
  flex-wrap: wrap;
  gap: 8px;
}

.stats-title {
  font-size: 15px;
  font-weight: 600;
}

.stats-sub {
  font-size: 13px;
  color: var(--text-secondary);
}

.progress-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-bar {
  flex: 1;
  height: 10px;
  background: var(--bg-secondary);
  border-radius: 6px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #6366f1);
  transition: width 0.3s ease;
}

.grade-breakdown {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 10px;
  margin-top: 14px;
}

.grade-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: var(--bg-secondary);
  border-radius: 10px;
}

.grade-label {
  font-size: 12px;
  width: 46px;
  flex-shrink: 0;
  color: var(--text-secondary);
}

.grade-bar {
  flex: 1;
  height: 8px;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.grade-bar-fill {
  height: 100%;
  background: var(--accent);
  transition: width 0.3s ease;
}

.grade-count {
  font-size: 12px;
  color: var(--text-secondary);
  flex-shrink: 0;
  width: 56px;
  text-align: right;
}

/* 搜索 */
.search-wrapper {
  position: relative;
  margin-bottom: 16px;
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 14px;
}

.search-input:focus {
  border-color: var(--accent);
  outline: none;
}

.search-clear {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
}

/* Tab 栏 */
.tab-bar {
  display: flex;
  gap: 8px;
  margin: 12px 0 16px;
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 4px;
  overflow-x: auto;
}

.tab-item {
  flex: 1;
  padding: 10px 8px;
  border-radius: 10px;
  font-size: 13px;
  color: var(--text-secondary);
  transition: all 0.2s;
  white-space: nowrap;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.tab-item.active {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-weight: 600;
}

.tab-count {
  background: var(--accent);
  color: white;
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 11px;
}

/* 通用面板 header */
.daily-panel,
.all-panel,
.favorites-panel,
.learned-panel {
  margin-top: 8px;
}

.daily-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
  padding: 12px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 14px;
}

.panel-title {
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 4px;
}

.panel-sub {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}

.goal-picker {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.goal-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-right: 4px;
}

.goal-chip {
  padding: 6px 12px;
  background: var(--bg-secondary);
  border-radius: 8px;
  font-size: 13px;
  color: var(--text-secondary);
  transition: all 0.2s;
}

.goal-chip.active {
  background: var(--accent);
  color: white;
}

.daily-group {
  margin-bottom: 18px;
}

.daily-group-title {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 10px;
  color: var(--text-primary);
}

/* 筛选器 */
.filter-section {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px;
  margin-bottom: 16px;
}

.filter-row {
  display: flex;
  gap: 6px;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.filter-row:last-child {
  margin-bottom: 0;
}

.filter-label {
  font-size: 12px;
  color: var(--text-secondary);
  width: 54px;
  flex-shrink: 0;
}

.filter-chip {
  padding: 6px 12px;
  background: var(--bg-secondary);
  border-radius: 18px;
  font-size: 12px;
  color: var(--text-secondary);
  transition: all 0.2s;
}

.filter-chip.active {
  background: var(--accent);
  color: white;
}

.filter-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.topics-row {
  overflow-x: auto;
}

/* 列表 */
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 0 2px;
}

.mini-btn {
  background: var(--accent);
  color: white;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  transition: all 0.2s;
}

.mini-btn:hover {
  opacity: 0.9;
}

.mini-input {
  padding: 6px 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 12px;
  width: 100px;
}

.new-tag-row {
  display: flex;
  gap: 6px;
  align-items: center;
}

.tag-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.tag-chip {
  padding: 6px 12px;
  background: var(--bg-secondary);
  border-radius: 18px;
  font-size: 12px;
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.tag-chip.active {
  background: var(--accent);
  color: white;
}

.remove-tag {
  background: rgba(0, 0, 0, 0.15);
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  line-height: 1;
}

/* 卡片网格 */
.word-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.search-results {
  margin-bottom: 14px;
}

.list-results {
  margin-bottom: 14px;
}

.empty-state {
  text-align: center;
  padding: 40px 16px;
  color: var(--text-secondary);
  background: var(--bg-primary);
  border: 1px dashed var(--border);
  border-radius: 14px;
}

@media (max-width: 768px) {
  .word-grid {
    grid-template-columns: 1fr;
  }
  .tab-item {
    font-size: 12px;
    padding: 8px 6px;
  }
  .stats-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .grade-breakdown {
    grid-template-columns: 1fr 1fr;
  }
  .daily-header {
    flex-direction: column;
  }
}
</style>
