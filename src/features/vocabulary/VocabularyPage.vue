<template>
  <AppLayout>
    <div class="vocabulary-page">
      <header class="page-header">
        <h1>📖 词汇中心</h1>
        <p class="page-subtitle">共 {{ vocabularyStore.words.length }} 个单词 · 已掌握 {{ vocabularyStore.masteredCount }} 个</p>
      </header>

      <div class="search-wrapper">
        <input v-model="searchQuery" type="text" placeholder="🔍 搜索单词或释义..." class="search-input" />
      </div>

      <div class="grade-tabs">
        <button v-for="g in grades" :key="g" class="grade-tab" :class="{ active: selectedGrade === g }" @click="selectGrade(g)">
          {{ g }}年级
        </button>
      </div>

      <div class="topic-filter">
        <button class="topic-chip" :class="{ active: selectedTopic === '' }" @click="selectedTopic = ''">全部</button>
        <button v-for="t in topics" :key="t" class="topic-chip" :class="{ active: selectedTopic === t }" @click="selectedTopic = t">
          {{ t }}
        </button>
      </div>

      <div class="difficulty-filter">
        <span class="filter-label">难度：</span>
        <button v-for="d in [0, 1, 2, 3, 4, 5]" :key="d" class="diff-chip" :class="{ active: selectedDifficulty === d }" @click="selectedDifficulty = d">
          {{ d === 0 ? '全部' : '★'.repeat(d) }}
        </button>
      </div>

      <div class="tab-bar">
        <button class="tab-item" :class="{ active: activeTab === 'daily' }" @click="activeTab = 'daily'">
          📅 每日词汇 ({{ dailyWords.length }})
        </button>
        <button class="tab-item" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">
          📚 全部词汇 ({{ filteredWords.length }})
        </button>
        <button class="tab-item" :class="{ active: activeTab === 'mastered' }" @click="activeTab = 'mastered'">
          ⭐ 我的词本 ({{ learnedWords.length }})
        </button>
      </div>

      <div class="word-grid">
        <router-link v-for="word in displayedWords" :key="word.id" :to="`/vocabulary/${word.id}`" class="word-card">
          <div class="word-top">
            <span class="word-text">{{ word.word }}</span>
            <span class="word-diff">{{ '★'.repeat(word.difficulty) }}</span>
          </div>
          <div class="word-phonetic">{{ word.phoneticUK }}</div>
          <div class="word-definition">{{ word.definitionCN }}</div>
          <div class="word-footer">
            <span class="word-pos">{{ getPosName(word.partOfSpeech) }}</span>
            <span v-if="isMastered(word.id)" class="mastered-tag">已掌握</span>
            <span v-else-if="masteryLevel(word.id) > 0" class="learning-tag">学习中 L{{ masteryLevel(word.id) }}</span>
          </div>
        </router-link>
      </div>

      <div v-if="displayedWords.length === 0" class="empty-state">
        <p>暂无匹配的单词</p>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'
import { useVocabularyStore } from '@/stores'

const vocabularyStore = useVocabularyStore()

const grades = [3, 4, 5, 6, 7, 8, 9]
const selectedGrade = ref<number>(3)
const selectedTopic = ref('')
const selectedDifficulty = ref<number>(0)
const searchQuery = ref('')
const activeTab = ref<'daily' | 'all' | 'mastered'>('all')

const topics = computed(() => {
  const set = new Set<string>()
  vocabularyStore.words.forEach(w => set.add(w.topicCategory))
  return Array.from(set).slice(0, 12)
})

const filteredWords = computed(() => {
  let list = vocabularyStore.words.filter(w => w.gradeLevel === selectedGrade.value)
  if (selectedTopic.value) list = list.filter(w => w.topicCategory === selectedTopic.value)
  if (selectedDifficulty.value > 0) list = list.filter(w => w.difficulty === selectedDifficulty.value)
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(w => w.word.toLowerCase().includes(q) || w.definitionCN.includes(searchQuery.value))
  }
  return list
})

const dailyWords = computed(() => {
  return [...vocabularyStore.dailyReviewWords, ...vocabularyStore.newWords]
})

const learnedWords = computed(() => {
  return vocabularyStore.words.filter(w => vocabularyStore.mastery[w.id])
})

const displayedWords = computed(() => {
  if (activeTab.value === 'daily') return dailyWords.value
  if (activeTab.value === 'mastered') return learnedWords.value
  return filteredWords.value
})

function selectGrade(g: number) {
  selectedGrade.value = g
  vocabularyStore.loadWords(g)
}

function isMastered(id: string): boolean {
  const m = vocabularyStore.mastery[id]
  return m ? m.level >= 4 : false
}

function masteryLevel(id: string): number {
  return vocabularyStore.mastery[id]?.level ?? 0
}

function getPosName(pos: string): string {
  const map: Record<string, string> = {
    noun: 'n.', verb: 'v.', adjective: 'adj.', adverb: 'adv.',
    pronoun: 'pron.', preposition: 'prep.', conjunction: 'conj.',
    article: 'art.', numeral: 'num.'
  }
  return map[pos] || pos
}

onMounted(() => {
  if (vocabularyStore.words.length === 0) {
    vocabularyStore.loadWords(selectedGrade.value)
  }
})
</script>

<style scoped>
.vocabulary-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px;
}

.page-header {
  text-align: center;
  padding: 16px 0 24px;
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

.search-wrapper {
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

.grade-tabs, .topic-filter, .difficulty-filter {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.grade-tab, .topic-chip, .diff-chip {
  padding: 8px 14px;
  border-radius: 20px;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 13px;
  transition: all 0.2s;
}

.grade-tab.active, .topic-chip.active, .diff-chip.active {
  background: var(--accent);
  color: white;
}

.filter-label {
  font-size: 13px;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
}

.tab-bar {
  display: flex;
  gap: 8px;
  margin: 20px 0 16px;
  background: var(--bg-secondary);
  border-radius: 12px;
  padding: 4px;
}

.tab-item {
  flex: 1;
  padding: 10px 8px;
  border-radius: 10px;
  font-size: 13px;
  color: var(--text-secondary);
  transition: all 0.2s;
}

.tab-item.active {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-weight: 600;
}

.word-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.word-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s;
}

.word-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.1);
}

.word-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 4px;
}

.word-text {
  font-size: 20px;
  font-weight: 600;
  color: var(--accent);
}

.word-diff {
  font-size: 12px;
  color: #fbbf24;
}

.word-phonetic {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.word-definition {
  font-size: 14px;
  color: var(--text-primary);
  margin-bottom: 12px;
  min-height: 40px;
}

.word-footer {
  display: flex;
  align-items: center;
  gap: 8px;
}

.word-pos {
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg-secondary);
  padding: 3px 8px;
  border-radius: 6px;
}

.mastered-tag {
  font-size: 12px;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  padding: 3px 8px;
  border-radius: 6px;
}

.learning-tag {
  font-size: 12px;
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.1);
  padding: 3px 8px;
  border-radius: 6px;
}

.empty-state {
  text-align: center;
  padding: 48px 0;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .word-grid {
    grid-template-columns: 1fr;
  }
  .tab-item {
    font-size: 12px;
  }
}
</style>
