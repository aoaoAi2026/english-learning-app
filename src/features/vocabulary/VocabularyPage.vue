<template>
  <div class="vocabulary-page">
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
    </div>

    <template v-else>
      <header class="page-header">
        <div class="header-main">
          <h1 class="page-title">词汇中心</h1>
          <p class="page-subtitle">
            共 {{ vocabStore.words.length }} 个单词 · 已掌握 {{ vocabStore.masteredCount }}
          </p>
        </div>
      </header>

      <section class="stats-bar">
        <div class="stats-left">
          <span class="stat-label">学习进度</span>
          <div class="progress-track">
            <div
              class="progress-fill"
              :style="{ width: masteryPercent + '%' }"
            ></div>
          </div>
          <span class="stat-value">{{ masteryPercent }}%</span>
        </div>
        <button v-if="showStats" class="btn-ghost" @click="showStats = !showStats">收起详情</button>
        <button v-else class="btn-ghost" @click="showStats = !showStats">年级详情</button>
      </section>

      <div v-if="showStats" class="grade-breakdown">
        <div v-for="g in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="g" class="grade-row">
          <span class="grade-label">{{ g }}年级</span>
          <div class="grade-track">
            <div class="grade-fill" :style="{ width: gradePercent(g) + '%' }"></div>
          </div>
          <span class="grade-count">{{ vocabStore.masteredByGrade[g] || 0 }}/{{ vocabStore.totalByGrade[g] || 0 }}</span>
        </div>
      </div>

      <div class="search-bar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜索单词、释义、词性..."
          @input="onSearchInput"
        />
        <button v-if="searchQuery" class="btn-clear" @click="clearSearch">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <nav class="tab-nav">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="tab-btn"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
          <span class="tab-count">{{ displayCount(tab.key) }}</span>
        </button>
      </nav>

      <!-- 每日词汇 -->
      <section v-if="activeTab === 'daily'" class="content-section">
        <div class="section-header">
          <div>
            <h2 class="section-title">今日学习</h2>
            <p class="section-desc">
              复习 {{ dailyWords.review.length }} 个 · 新词 {{ dailyWords.fresh.length }} 个
            </p>
          </div>
          <div class="goal-selector">
            <span class="goal-label">目标</span>
            <button
              v-for="n in [5, 10, 20, 30]"
              :key="n"
              class="goal-chip"
              :class="{ active: settingsStore.settings.dailyWordGoal === n }"
              @click="setGoal(n)"
            >
              {{ n }}
            </button>
          </div>
        </div>

        <div v-if="dailyWords.review.length > 0" class="sub-section">
          <h3 class="sub-title">需复习</h3>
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

        <div v-if="dailyWords.fresh.length > 0" class="sub-section">
          <h3 class="sub-title">推荐新词</h3>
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
          今日任务已完成，去发现更多单词吧
        </div>
      </section>

      <!-- 收藏夹 -->
      <section v-else-if="activeTab === 'favorites'" class="content-section">
        <div class="section-header">
          <div>
            <h2 class="section-title">收藏夹</h2>
            <p class="section-desc">共 {{ vocabStore.favoriteWords.length }} 个收藏</p>
          </div>
          <div class="tag-input-row">
            <input
              v-model="newTag"
              placeholder="新建标签"
              class="mini-input"
              @keyup.enter="addNewTag"
            />
            <button class="btn-outline" @click="addNewTag">添加</button>
          </div>
        </div>

        <div class="tag-filter">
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
            <span v-if="!isPresetTag(t)" class="tag-remove" @click.stop="removeTag(t)">×</span>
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
          暂无收藏的单词
        </div>
      </section>

      <!-- 我的词本 -->
      <section v-else-if="activeTab === 'learned'" class="content-section">
        <div class="section-header">
          <div>
            <h2 class="section-title">我的词本</h2>
            <p class="section-desc">共学过 {{ vocabStore.learnedCount }} 个单词</p>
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
          还没有学习过的单词，去每日词汇开始吧
        </div>
      </section>

      <!-- 全部词汇 -->
      <section v-else class="content-section">
        <div class="filter-panel">
          <div class="filter-row">
            <span class="filter-label">年级</span>
            <button class="filter-chip" :class="{ active: selectedGrade === 0 }" @click="selectGrade(0)">全部</button>
            <button v-for="g in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="g" class="filter-chip" :class="{ active: selectedGrade === g }" @click="selectGrade(g)">{{ g }}年级</button>
          </div>

          <div class="filter-row">
            <span class="filter-label">难度</span>
            <button class="filter-chip" :class="{ active: selectedDifficulty === 0 }" @click="selectedDifficulty = 0">全部</button>
            <button v-for="d in [1, 2, 3, 4, 5]" :key="d" class="filter-chip" :class="{ active: selectedDifficulty === d }" @click="selectedDifficulty = d">
              <span v-for="i in 5" :key="i" class="inline-star" :class="{ muted: i > d }">●</span>
            </button>
          </div>

          <div class="filter-row">
            <span class="filter-label">词性</span>
            <button class="filter-chip" :class="{ active: selectedPos === '' }" @click="selectedPos = ''">全部</button>
            <button v-for="p in partsOfSpeech" :key="p.key" class="filter-chip" :class="{ active: selectedPos === p.key }" @click="selectedPos = p.key">{{ p.label }}</button>
          </div>

          <div class="filter-row">
            <span class="filter-label">话题</span>
            <button class="filter-chip" :class="{ active: selectedTopic === '' }" @click="selectedTopic = ''">全部</button>
            <button v-for="t in availableTopics" :key="t" class="filter-chip" :class="{ active: selectedTopic === t }" @click="selectedTopic = t">{{ t }}</button>
          </div>

          <div class="filter-row">
            <span class="filter-label">频次</span>
            <button class="filter-chip" :class="{ active: selectedFreq === '' }" @click="selectedFreq = ''">全部</button>
            <button class="filter-chip" :class="{ active: selectedFreq === 'high' }" @click="selectedFreq = 'high'">高频</button>
            <button class="filter-chip" :class="{ active: selectedFreq === 'medium' }" @click="selectedFreq = 'medium'">中频</button>
            <button class="filter-chip" :class="{ active: selectedFreq === 'low' }" @click="selectedFreq = 'low'">低频</button>
          </div>
        </div>

        <!-- 搜索结果 -->
        <template v-if="searchQuery && searchResults.length > 0">
          <div class="result-header">
            <span>搜索结果（{{ searchResults.length }}）</span>
            <button class="btn-ghost" @click="earnStudyXP">打卡 (获{{ dailyGoal }}XP)</button>
          </div>
          <div class="word-grid">
            <WordCard
              v-for="w in paginatedSearchResults"
              :key="w.id"
              :word="w"
              @click="goTo(w.id)"
              @favorite="toggleFav(w.id)"
            />
          </div>
          <div v-if="searchResults.length > PAGE_SIZE" class="pagination">
            <button class="btn-outline" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
            <span class="page-info">第 {{ currentPage }} / {{ totalPages(searchResults.length) }} 页</span>
            <button class="btn-outline" :disabled="currentPage >= totalPages(searchResults.length)" @click="currentPage++">下一页</button>
          </div>
        </template>

        <!-- 正常列表 -->
        <template v-else-if="filteredWords.length > 0">
          <div class="result-header">
            <span>共 {{ filteredWords.length }} 个单词</span>
            <button class="btn-ghost" @click="earnStudyXP">打卡 (获{{ dailyGoal }}XP)</button>
          </div>
          <div class="word-grid">
            <WordCard
              v-for="w in paginatedFilteredWords"
              :key="w.id"
              :word="w"
              @click="goTo(w.id)"
              @favorite="toggleFav(w.id)"
            />
          </div>
          <div v-if="filteredWords.length > PAGE_SIZE" class="pagination">
            <button class="btn-outline" :disabled="currentPage === 1" @click="currentPage--">上一页</button>
            <span class="page-info">第 {{ currentPage }} / {{ totalPages(filteredWords.length) }} 页</span>
            <button class="btn-outline" :disabled="currentPage >= totalPages(filteredWords.length)" @click="currentPage++">下一页</button>
          </div>
        </template>

        <div v-else class="empty-state">
          {{ searchQuery ? '没有匹配的单词' : '当前筛选条件下没有单词' }}
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import WordCard from './WordCard.vue'
import { useVocabularyStore, useAchievementStore, useSettingsStore } from '@/stores'
import { searchWords as serviceSearchWords, getAllWordsSync } from '@/services'
import type { WordEntry } from '@/types'

const router = useRouter()
const vocabStore = useVocabularyStore()
const achievementStore = useAchievementStore()
const settingsStore = useSettingsStore()

const PAGE_SIZE = 24
const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const
const selectedGrade = ref<number>(0)
const selectedTopic = ref('')
const selectedDifficulty = ref<number>(0)
const selectedPos = ref('')
const selectedFreq = ref('')
const searchQuery = ref('')
const activeTab = ref<'all' | 'daily' | 'learned' | 'favorites'>('all')
const showStats = ref(false)
const dailyGoal = ref(settingsStore.settings.dailyWordGoal || 10)
const loading = ref(false)
const currentPage = ref(1)
const selectedTag = ref('')
const newTag = ref('')
const learnedFilter = ref<'all' | 'mastered' | 'learning'>('all')
const searchResults = ref<WordEntry[]>([])
let searchTimer: number | null = null

const tabs = [
  { key: 'all' as const, label: '全部词汇' },
  { key: 'daily' as const, label: '每日' },
  { key: 'learned' as const, label: '我的词本' },
  { key: 'favorites' as const, label: '收藏夹' }
]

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

const PRESET_TAGS = ['易错词', '作文高级词', '听力常考词']
function isPresetTag(t: string): boolean {
  return PRESET_TAGS.includes(t)
}

// 话题规范化映射：统一中英文不同写法 → 标准中文话题名
const TOPIC_NORMALIZE: Record<string, string> = {
  // 颜色词统一归类
  '红色': '颜色', '蓝色': '颜色', '黄色': '颜色', '绿色': '颜色',
  '橙色': '颜色', '粉色': '颜色', '紫色': '颜色', '白色': '颜色',
  '黑色': '颜色', '棕色': '颜色',
  'color': '颜色', 'colors': '颜色', 'colour': '颜色',
  // 数字
  '数字': '数字', 'number': '数字', 'numbers': '数字',
  // 家庭
  '家人': '家庭', 'family': '家庭', 'home': '家庭',
  // 动物
  '动物': '动物', 'animal': '动物', 'animals': '动物',
  // 时间
  '时间': '时间', 'time': '时间',
  // 动作
  '动作': '动作', 'action': '动作', 'actions': '动作',
  // 食物
  '食物': '食物', 'food': '食物', 'foods': '食物',
  // 饮料
  '饮料': '饮料', 'drink': '饮料', 'drinks': '饮料',
  // 学校
  '学校': '学校', 'school': '学校', 'schools': '学校',
  // 身体
  '身体': '身体', 'body': '身体',
  // 衣物
  '衣物': '衣物', 'clothing': '衣物', 'clothes': '衣物', 'cloth': '衣物',
  // 其他常见英文topic
  'place': '场所', 'emotion': '情感', 'emotions': '情感',
  'weather': '天气', 'nature': '自然', 'health': '健康', 'science': '科学',
  'travel': '旅行', 'sport': '运动', 'sports': '运动', 'job': '职业', 'jobs': '职业',
  'transport': '交通', 'transportation': '交通',
  'daily': '日常', 'daily_life': '日常',
  'abstract': '抽象', 'abstract_noun': '抽象',
  'economy': '经济', 'economy_related': '经济',
  'history': '历史', 'tech': '科技', 'technology': '科技',
  'academic': '学习', 'study': '学习',
  'advanced_vocab': '高级词汇',
  'festival': '节日', 'festivals': '节日'
}

function normalizeTopic(raw: string | null | undefined): string {
  if (!raw) return ''
  const key = raw.trim().toLowerCase()
  if (TOPIC_NORMALIZE[raw] || TOPIC_NORMALIZE[key]) {
    return TOPIC_NORMALIZE[raw] || TOPIC_NORMALIZE[key]
  }
  return raw
}

const TOPIC_ORDER = [
  '家庭', '动物', '食物', '饮料', '学校', '时间', '动作', '身体',
  '衣物', '颜色', '数字', '场所', '运动', '日常', '学习', '抽象',
  '天气', '自然', '健康', '科学', '科技', '经济', '历史', '节日',
  '高级词汇', '情感', '旅行', '职业', '交通'
]

const availableTopics = computed(() => {
  const s = new Set<string>()
  const source = vocabStore.words.length > 0 ? vocabStore.words : getAllWordsSync()
  source.forEach((w) => {
    const t = normalizeTopic(w.topicCategory)
    if (t) s.add(t)
  })
  return Array.from(s).sort((a, b) => {
    const ia = TOPIC_ORDER.indexOf(a)
    const ib = TOPIC_ORDER.indexOf(b)
    if (ia === -1 && ib === -1) return a.localeCompare(b)
    if (ia === -1) return 1
    if (ib === -1) return -1
    return ia - ib
  })
})

function onSearchInput() {
  if (searchTimer) window.clearTimeout(searchTimer)
  searchTimer = window.setTimeout(async () => {
    const q = searchQuery.value.trim()
    if (!q) {
      searchResults.value = []
      return
    }
    searchResults.value = await serviceSearchWords(q, 200)
    currentPage.value = 1
  }, 300)
}

function clearSearch() {
  searchQuery.value = ''
  searchResults.value = []
  currentPage.value = 1
}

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

async function selectGrade(g: number) {
  selectedGrade.value = g
  currentPage.value = 1

  if (g === 0) {
    loading.value = true
    try {
      await vocabStore.loadAllWords()
    } finally {
      loading.value = false
    }
  } else {
    loading.value = true
    try {
      await vocabStore.loadWords(g)
    } finally {
      loading.value = false
    }
  }
}

const filteredWords = computed<WordEntry[]>(() => {
  const words = vocabStore.words
  if (words.length === 0) {
    const syncWords = getAllWordsSync()
    if (syncWords.length > 0) {
      return syncWords.filter((w) => {
        if (selectedGrade.value !== 0 && w.gradeLevel !== selectedGrade.value) return false
        if (selectedTopic.value && normalizeTopic(w.topicCategory) !== selectedTopic.value) return false
        if (selectedDifficulty.value !== 0 && w.difficulty !== selectedDifficulty.value) return false
        if (selectedPos.value && w.partOfSpeech !== selectedPos.value) return false
        if (selectedFreq.value && w.examFrequency !== selectedFreq.value) return false
        return true
      })
    }
    return []
  }
  return words.filter((w) => {
    if (selectedGrade.value !== 0 && w.gradeLevel !== selectedGrade.value) return false
    if (selectedTopic.value && normalizeTopic(w.topicCategory) !== selectedTopic.value) return false
    if (selectedDifficulty.value !== 0 && w.difficulty !== selectedDifficulty.value) return false
    if (selectedPos.value && w.partOfSpeech !== selectedPos.value) return false
    if (selectedFreq.value && w.examFrequency !== selectedFreq.value) return false
    return true
  })
})

const paginatedFilteredWords = computed(() => {
  const start = (currentPage.value - 1) * PAGE_SIZE
  const end = start + PAGE_SIZE
  return filteredWords.value.slice(start, end)
})

const paginatedSearchResults = computed(() => {
  const start = (currentPage.value - 1) * PAGE_SIZE
  const end = start + PAGE_SIZE
  return searchResults.value.slice(start, end)
})

function totalPages(total: number): number {
  return Math.ceil(total / PAGE_SIZE)
}

const dailyWords = computed(() => {
  const goal = dailyGoal.value
  const all = vocabStore.words.length > 0 ? vocabStore.words : getAllWordsSync()
  const now = Date.now()
  const review = all.filter((w) => {
    const m = vocabStore.mastery[w.id]
    return m && m.nextReviewDate > 0 && m.nextReviewDate <= now
  })
  const freshPool = all.filter((w) => !vocabStore.mastery[w.id])
  const fresh = freshPool.slice(0, Math.max(0, goal - review.length))
  if (review.length === 0 && fresh.length === 0) {
    const allFresh = all.slice(0, goal)
    return { review: [], fresh: allFresh }
  }
  return { review, fresh }
})

const filteredFavorites = computed(() => {
  const favs = vocabStore.favoriteWords
  if (!selectedTag.value) return favs
  return favs.filter((w) => (vocabStore.favorites[w.id] || []).includes(selectedTag.value))
})

function countByTag(tag: string): number {
  const favs = vocabStore.favorites
  return Object.values(favs).filter((tags) => tags.includes(tag)).length
}

const learnedWords = computed(() => {
  const all = vocabStore.words.length > 0 ? vocabStore.words : getAllWordsSync()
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

watch([selectedGrade, selectedTopic, selectedDifficulty, selectedPos, selectedFreq], () => {
  currentPage.value = 1
})

void reloadData
async function reloadData() {
  loading.value = true
  try {
    await vocabStore.loadAllWords()
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  loading.value = true
  try {
    await vocabStore.init()
    if (vocabStore.words.length === 0) {
      await vocabStore.loadAllWords()
    }
  } catch (error) {
    console.error('Error loading vocabulary:', error)
  } finally {
    loading.value = false
  }
})

watch(
  () => settingsStore.settings.dailyWordGoal,
  (val) => {
    dailyGoal.value = val || 10
  }
)

watch(activeTab, async (tab) => {
  if (tab === 'all' && vocabStore.words.length === 0) {
    loading.value = true
    try {
      await vocabStore.loadAllWords()
    } finally {
      loading.value = false
    }
  }
})
</script>

<style scoped>
.vocabulary-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px 60px;
  color: var(--text);
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 80px 20px;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--bg-tertiary);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 页面标题 */
.page-header {
  margin-bottom: 16px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 4px;
  letter-spacing: -0.01em;
  color: var(--text);
}

.page-subtitle {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}

/* 统计栏 */
.stats-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  margin-bottom: 12px;
}

.stats-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.progress-track {
  flex: 1;
  max-width: 280px;
  height: 6px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--primary);
  border-radius: var(--radius-full);
  transition: width 0.3s ease;
}

.stat-value {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  min-width: 40px;
}

/* 按钮 */
.btn-ghost {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 6px 12px;
  border-radius: var(--radius);
  transition: all var(--anim-fast) ease;
  font-weight: 500;
}

.btn-ghost:hover {
  background: var(--bg-secondary);
  color: var(--text);
}

.btn-outline {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 6px 14px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  transition: all var(--anim-fast) ease;
  font-weight: 500;
  background: var(--bg-primary);
}

.btn-outline:hover:not(:disabled) {
  border-color: var(--border-strong);
  background: var(--bg-secondary);
  color: var(--text);
}

.btn-outline:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 年级详情 */
.grade-breakdown {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 8px;
  margin-bottom: 16px;
  padding: 12px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.grade-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.grade-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  min-width: 42px;
}

.grade-track {
  flex: 1;
  height: 4px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.grade-fill {
  height: 100%;
  background: var(--secondary-light);
  border-radius: var(--radius-full);
  transition: width 0.3s ease;
}

.grade-count {
  font-size: 11px;
  color: var(--text-muted);
  min-width: 50px;
  text-align: right;
}

/* 搜索栏 */
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  margin-bottom: 12px;
  transition: border-color var(--anim-fast) ease, box-shadow var(--anim-fast) ease;
}

.search-bar:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.search-bar svg {
  color: var(--text-muted);
  flex-shrink: 0;
}

.search-bar input {
  flex: 1;
  font-size: 14px;
  color: var(--text);
  background: transparent;
  outline: none;
  border: none;
}

.search-bar input::placeholder {
  color: var(--text-muted);
}

.btn-clear {
  padding: 4px;
  border-radius: var(--radius);
  color: var(--text-muted);
  transition: all var(--anim-fast) ease;
  display: inline-flex;
}

.btn-clear:hover {
  background: var(--bg-secondary);
  color: var(--text-secondary);
}

/* Tab导航 */
.tab-nav {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
  padding: 4px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
}

.tab-btn {
  flex: 1;
  padding: 8px 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius);
  transition: all var(--anim-fast) ease;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 90px;
}

.tab-btn:hover {
  color: var(--text);
  background: var(--bg-secondary);
}

.tab-btn.active {
  background: var(--primary);
  color: #fff;
}

.tab-count {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 400;
}

.tab-btn.active .tab-count {
  color: rgba(255, 255, 255, 0.8);
}

/* 内容区域 */
.content-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.section-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  color: var(--text);
}

.section-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 4px 0 0;
}

/* 目标选择器 */
.goal-selector {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.goal-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.goal-chip {
  padding: 4px 10px;
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg-primary);
  border-radius: var(--radius);
  font-weight: 500;
  transition: all var(--anim-fast) ease;
  border: 1px solid var(--border);
}

.goal-chip:hover {
  background: var(--bg-secondary);
  border-color: var(--border-strong);
}

.goal-chip.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

/* 分区 */
.sub-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sub-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin: 0;
  padding-left: 8px;
  border-left: 2px solid var(--border-strong);
}

/* 过滤面板 */
.filter-panel {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.filter-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  min-width: 40px;
  flex-shrink: 0;
}

.filter-chip {
  padding: 4px 10px;
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg-secondary);
  border-radius: var(--radius);
  font-weight: 500;
  transition: all var(--anim-fast) ease;
  border: 1px solid transparent;
}

.filter-chip:hover {
  background: var(--bg-tertiary);
  color: var(--text);
}

.filter-chip.active {
  background: var(--text);
  color: var(--bg-primary);
}

.inline-star {
  color: var(--warning);
  font-size: 10px;
  display: inline-flex;
  align-items: center;
}

.inline-star.muted {
  color: var(--bg-tertiary);
}

.filter-chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

/* 迷你输入 */
.tag-input-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.mini-input {
  padding: 6px 10px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-primary);
  color: var(--text);
  font-size: 13px;
  width: 120px;
  outline: none;
  transition: border-color var(--anim-fast) ease, box-shadow var(--anim-fast) ease;
}

.mini-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

/* 标签过滤 */
.tag-filter {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  padding-bottom: 2px;
}

.tag-chip {
  padding: 4px 10px;
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg-primary);
  border-radius: var(--radius);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all var(--anim-fast) ease;
  border: 1px solid var(--border);
}

.tag-chip:hover {
  background: var(--bg-secondary);
  border-color: var(--border-strong);
}

.tag-chip.active {
  background: var(--text);
  color: var(--bg-primary);
  border-color: var(--text);
}

.tag-remove {
  font-size: 14px;
  line-height: 1;
  opacity: 0.6;
}

.tag-remove:hover {
  opacity: 1;
}

/* 单词网格 */
.word-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

/* 结果头 */
.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
  padding: 0 2px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 48px 20px;
  color: var(--text-muted);
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  font-size: 13px;
}

/* 分页 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 16px 0 0;
}

.page-info {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 响应式 */
@media (max-width: 768px) {
  .vocabulary-page {
    padding: 16px 12px 40px;
  }

  .word-grid {
    grid-template-columns: 1fr;
  }

  .page-title {
    font-size: 20px;
  }

  .stats-bar {
    flex-wrap: wrap;
  }

  .progress-track {
    max-width: none;
  }

  .tab-btn {
    font-size: 12px;
    padding: 6px 10px;
    min-width: 70px;
  }

  .section-header {
    flex-direction: column;
  }

  .grade-breakdown {
    grid-template-columns: 1fr;
  }
}
</style>
