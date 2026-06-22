<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { playText } from '@/composables/useAudio'
import { calculateWPM, gradeReadingSpeed } from '@/utils/wpm'
import { useAchievementStore } from '@/stores/achievement'
import { getAllWords } from '@/services/wordService'
import { READING_ARTICLES, type ReadingArticle, type ReadingQuestion } from './articlesData'
import type { WordEntry } from '@/types'

const achievement = useAchievementStore()
const allWords = ref<WordEntry[]>([])

onMounted(async () => {
  try {
    allWords.value = await getAllWords() || []
  } catch {
    allWords.value = []
  }
  loadReadingWords()
})

// ====== 阅读生词本（本地持久化）======
const READING_WORDS_KEY = 'english-learning-app:reading-words'
const readingWordSet = ref<Set<string>>(new Set())

function loadReadingWords() {
  try {
    const raw = localStorage.getItem(READING_WORDS_KEY)
    if (raw) {
      const arr = JSON.parse(raw) as string[]
      readingWordSet.value = new Set(arr)
    }
  } catch {
    readingWordSet.value = new Set()
  }
}

function saveReadingWords() {
  try {
    localStorage.setItem(READING_WORDS_KEY, JSON.stringify(Array.from(readingWordSet.value)))
  } catch {
    // ignore
  }
}

function addToReadingWords(word: string) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '')
  if (clean.length < 2) return
  if (!readingWordSet.value.has(clean)) {
    readingWordSet.value = new Set(readingWordSet.value).add(clean)
    saveReadingWords()
  }
}

function clearReadingWords() {
  readingWordSet.value = new Set()
  saveReadingWords()
}

// ====== 视图切换：列表 / 阅读中 ======
type View = 'list' | 'reader'
const view = ref<View>('list')
const currentArticle = ref<ReadingArticle | null>(null)
const readingStartTime = ref<number | null>(null)
const readingSeconds = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

function openArticle(article: ReadingArticle) {
  currentArticle.value = article
  readingStartTime.value = Date.now()
  readingSeconds.value = 0
  selectedAnswers.value = {}
  quizSubmitted.value = false
  showTranslation.value = false
  selectedWordEntry.value = null
  wpmRecord.value = null
  clickedCounts.value = 0
  view.value = 'reader'
  window.scrollTo({ top: 0, behavior: 'smooth' })
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    if (readingStartTime.value != null && !quizSubmitted.value) {
      readingSeconds.value = Math.floor((Date.now() - readingStartTime.value) / 1000)
    }
  }, 1000)
}

function backToList() {
  view.value = 'list'
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onUnmounted(() => {
  if (timer) clearInterval(timer)
})

function difficultyLabel(diff: 'easy' | 'medium' | 'hard') {
  return diff === 'easy' ? '简单' : diff === 'medium' ? '中等' : '困难'
}

function difficultyColor(diff: 'easy' | 'medium' | 'hard') {
  return diff === 'easy'
    ? 'bg-green-100 text-green-700 border-green-200'
    : diff === 'medium'
      ? 'bg-amber-100 text-amber-700 border-amber-200'
      : 'bg-rose-100 text-rose-700 border-rose-200'
}

function difficultyBadgeGradient(diff: 'easy' | 'medium' | 'hard') {
  return diff === 'easy'
    ? 'from-emerald-100 to-teal-200'
    : diff === 'medium'
      ? 'from-sky-100 to-indigo-200'
      : 'from-violet-100 to-fuchsia-200'
}

// ====== 点击查词 ======
const selectedWordEntry = ref<WordEntry | null>(null)
const selectedWordRaw = ref('')
const clickedCounts = ref(0)

function handleWordClick(word: string) {
  const clean = word.replace(/[^a-zA-Z]/g, '').toLowerCase()
  if (clean.length < 2) return
  clickedCounts.value += 1
  selectedWordRaw.value = word

  // 先尝试精确匹配
  const exact = allWords.value.find((w) => w.word.toLowerCase() === clean)
  if (exact) {
    selectedWordEntry.value = exact
  } else {
    // 尝试前缀匹配（例如复数、动词变化）
    const prefix = allWords.value.find(
      (w) => clean.startsWith(w.word.toLowerCase()) || w.word.toLowerCase().startsWith(clean)
    )
    if (prefix) {
      selectedWordEntry.value = prefix
    } else {
      selectedWordEntry.value = {
        id: 'tmp',
        word: clean,
        phoneticUK: '',
        phoneticUS: '',
        audioUrlUK: '',
        audioUrlUS: '',
        partOfSpeech: '',
        definitionCN: '（词汇库暂未收录，可联系老师查询）',
        exampleSentences: [],
        gradeLevel: 3,
        topicCategory: '',
        difficulty: 1,
        learningStage: 'recognition'
      }
    }
  }
  addToReadingWords(clean)
  playText(clean, 0.95, 'uk')
}

function closeWordPopup() {
  selectedWordEntry.value = null
}

function speakWord() {
  if (selectedWordEntry.value) {
    playText(selectedWordEntry.value.word, 0.9, 'uk')
  }
}

function speakArticle() {
  if (!currentArticle.value) return
  const text = currentArticle.value.paragraphs.join(' ')
  playText(text, 0.95, 'uk')
}

// ====== 中文翻译显示 ======
const showTranslation = ref(false)

// ====== 阅读理解题 ======
const selectedAnswers = ref<Record<number, number>>({})
const quizSubmitted = ref(false)
const currentQuestionIdx = ref(0)

function selectOption(qIdx: number, optionIdx: number) {
  if (quizSubmitted.value) return
  selectedAnswers.value = { ...selectedAnswers.value, [qIdx]: optionIdx }
}

function prevQuestion() {
  if (currentQuestionIdx.value > 0) currentQuestionIdx.value -= 1
}

function nextQuestion() {
  if (!currentArticle.value) return
  if (currentQuestionIdx.value < currentArticle.value.questions.length - 1) {
    currentQuestionIdx.value += 1
  } else {
    submitQuiz()
  }
}

const answeredCount = computed(() => Object.keys(selectedAnswers.value).length)

function submitQuiz() {
  if (!currentArticle.value) return
  quizSubmitted.value = true
  // 停止计时并记录
  const wordCount = currentArticle.value.wordCount
  const seconds = readingSeconds.value
  const wpm = calculateWPM(wordCount, seconds)
  const correct = countCorrect.value
  const total = currentArticle.value.questions.length
  const grade = gradeReadingSpeed(wpm, gradeFromArticle(currentArticle.value))
  wpmRecord.value = {
    wpm,
    seconds,
    words: wordCount,
    correct,
    total,
    grade,
    accuracy: Math.round((correct / total) * 100)
  }
  // 记录到 achievement store
  try {
    achievement.recordReading(wordCount, wpm)
  } catch {
    // ignore
  }
}

function gradeFromArticle(article: ReadingArticle): number {
  const g = article.recommendedGrade.replace(/[^0-9]/g, '')
  const n = parseInt(g, 10)
  return isNaN(n) ? 5 : n
}

const countCorrect = computed(() => {
  if (!currentArticle.value) return 0
  let c = 0
  currentArticle.value.questions.forEach((q, i) => {
    if (selectedAnswers.value[i] === q.correctIndex) c++
  })
  return c
})

const quizProgress = computed(() => {
  if (!currentArticle.value) return 0
  return Math.round(((currentQuestionIdx.value + 1) / currentArticle.value.questions.length) * 100)
})

interface WpmRecord {
  wpm: number
  seconds: number
  words: number
  correct: number
  total: number
  grade: 'excellent' | 'good' | 'average' | 'slow'
  accuracy: number
}
const wpmRecord = ref<WpmRecord | null>(null)

function gradeLabel(g: 'excellent' | 'good' | 'average' | 'slow') {
  return g === 'excellent' ? '极快' : g === 'good' ? '良好' : g === 'average' ? '中等' : '偏慢'
}

function gradeColor(g: 'excellent' | 'good' | 'average' | 'slow') {
  return g === 'excellent'
    ? 'text-emerald-600'
    : g === 'good'
      ? 'text-sky-600'
      : g === 'average'
        ? 'text-amber-600'
        : 'text-rose-600'
}

function formatSeconds(s: number) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}分${sec.toString().padStart(2, '0')}秒`
}

function questionTypeLabel(t: ReadingQuestion['type']) {
  return t === 'main-idea'
    ? '主旨大意'
    : t === 'detail'
      ? '细节理解'
      : t === 'inference'
        ? '推理判断'
        : '词义猜测'
}

function posLabel(pos: string) {
  if (!pos) return ''
  const map: Record<string, string> = {
    noun: 'n. 名词',
    verb: 'v. 动词',
    adjective: 'adj. 形容词',
    adverb: 'adv. 副词',
    pronoun: 'pron. 代词',
    preposition: 'prep. 介词',
    conjunction: 'conj. 连词',
    article: 'art. 冠词',
    interjection: 'int. 感叹词'
  }
  return map[pos] || pos
}

// ====== 文章列表视图用工具 ======
const difficultyFilter = ref<'all' | 'easy' | 'medium' | 'hard'>('all')
const filteredArticles = computed(() => {
  if (difficultyFilter.value === 'all') return READING_ARTICLES
  return READING_ARTICLES.filter((a) => a.difficulty === difficultyFilter.value)
})
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-slate-50 to-white">
    <!-- 顶部标题 -->
    <header class="px-4 md:px-8 pt-8 pb-4 max-w-6xl mx-auto">
      <div class="flex items-start justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 class="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            📖 分级阅读中心
          </h1>
          <p class="text-slate-500 mt-2 text-sm md:text-base">
            精选文章 · 点击单词查词 · 阅读理解练习 · 阅读速度追踪
          </p>
        </div>
        <div class="flex items-center gap-2 text-xs md:text-sm">
          <div class="px-3 py-2 bg-white rounded-xl border border-slate-200 shadow-sm">
            <span class="text-slate-500">生词本</span>
            <span class="ml-2 font-bold text-sky-600">{{ readingWordSet.size }}</span>
          </div>
          <button
            v-if="readingWordSet.size > 0"
            @click="clearReadingWords"
            class="px-3 py-2 bg-white hover:bg-rose-50 text-rose-600 rounded-xl border border-rose-200 shadow-sm transition-colors"
          >
            清空
          </button>
        </div>
      </div>
    </header>

    <!-- ======== 文章列表视图 ======== -->
    <section v-if="view === 'list'" class="px-4 md:px-8 pb-16 max-w-6xl mx-auto">
      <div class="flex flex-wrap items-center gap-2 mb-5">
        <span class="text-sm text-slate-600 mr-1">难度筛选：</span>
        <button
          v-for="opt in [
            { v: 'all', label: '全部' },
            { v: 'easy', label: '简单 G3-G5' },
            { v: 'medium', label: '中等 G5-G7' },
            { v: 'hard', label: '困难 G7-G9' }
          ]"
          :key="opt.v"
          @click="difficultyFilter = opt.v as any"
          :class="[
            'px-3 py-1.5 rounded-full text-sm font-medium transition-colors border',
            difficultyFilter === opt.v
              ? 'bg-slate-800 text-white border-slate-800'
              : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
          ]"
        >
          {{ opt.label }}
        </button>
        <span class="ml-auto text-xs text-slate-400">共 {{ filteredArticles.length }} 篇</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <article
          v-for="article in filteredArticles"
          :key="article.id"
          @click="openArticle(article)"
          class="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all cursor-pointer hover:-translate-y-1"
        >
          <div :class="['p-5 bg-gradient-to-br', difficultyBadgeGradient(article.difficulty)]">
            <div class="flex items-start justify-between mb-3">
              <span :class="['inline-block text-xs font-bold px-2 py-1 rounded-full border', difficultyColor(article.difficulty)]">
                {{ difficultyLabel(article.difficulty) }}
              </span>
              <span class="text-xs text-slate-500">{{ article.category }}</span>
            </div>
            <h3 class="text-lg md:text-xl font-bold text-slate-800 leading-snug group-hover:text-sky-700 transition-colors">
              {{ article.title }}
            </h3>
          </div>
          <div class="p-5">
            <p class="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
              {{ article.paragraphs[0].slice(0, 80) }}...
            </p>
            <div class="grid grid-cols-3 gap-2 text-center mb-4">
              <div class="p-2 bg-slate-50 rounded-lg">
                <p class="text-sm font-bold text-sky-600">{{ article.lexile }}L</p>
                <p class="text-xs text-slate-400 mt-0.5">蓝思值</p>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg">
                <p class="text-sm font-bold text-emerald-600">{{ article.recommendedGrade }}</p>
                <p class="text-xs text-slate-400 mt-0.5">推荐</p>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg">
                <p class="text-sm font-bold text-amber-600">{{ article.wordCount }}</p>
                <p class="text-xs text-slate-400 mt-0.5">词数</p>
              </div>
            </div>
            <div class="flex items-center justify-between text-xs text-slate-500">
              <span>📝 {{ article.questions.length }} 道题</span>
              <span>📚 生词率 {{ (article.newWordRate * 100).toFixed(0) }}%</span>
            </div>
            <div class="mt-4 flex items-center justify-between">
              <div class="flex gap-1 flex-wrap">
                <span
                  v-for="w in article.keyNewWords.slice(0, 4)"
                  :key="w"
                  class="text-[10px] px-1.5 py-0.5 bg-sky-50 text-sky-700 rounded-md border border-sky-100"
                >
                  {{ w }}
                </span>
              </div>
              <span class="text-sm font-semibold text-sky-600 group-hover:text-sky-700">
                开始阅读 →
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- ======== 阅读 / 答题视图 ======== -->
    <section v-else-if="view === 'reader' && currentArticle" class="px-4 md:px-8 pb-16 max-w-6xl mx-auto">
      <!-- 顶部工具条 -->
      <div class="flex items-center justify-between mb-5 flex-wrap gap-3">
        <button
          @click="backToList"
          class="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-xl border border-slate-200 shadow-sm text-sm font-medium transition-colors"
        >
          ← 返回列表
        </button>
        <div class="flex items-center gap-2 text-xs">
          <span class="px-3 py-2 bg-white border border-slate-200 rounded-xl shadow-sm">
            <span class="text-slate-500">用时</span>
            <span class="ml-1.5 font-bold text-slate-700">{{ formatSeconds(readingSeconds) }}</span>
          </span>
          <span class="px-3 py-2 bg-white border border-slate-200 rounded-xl shadow-sm">
            <span class="text-slate-500">查词</span>
            <span class="ml-1.5 font-bold text-sky-600">{{ clickedCounts }}</span>
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <!-- 左侧：文章 -->
        <div class="lg:col-span-3 space-y-4">
          <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div :class="['p-6 bg-gradient-to-br', difficultyBadgeGradient(currentArticle.difficulty)]">
              <div class="flex items-center gap-2 mb-3 flex-wrap">
                <span :class="['text-xs font-bold px-2 py-1 rounded-full border', difficultyColor(currentArticle.difficulty)]">
                  {{ difficultyLabel(currentArticle.difficulty) }}
                </span>
                <span class="text-xs px-2 py-1 bg-white/70 rounded-full text-slate-700">蓝思 {{ currentArticle.lexile }}L</span>
                <span class="text-xs px-2 py-1 bg-white/70 rounded-full text-slate-700">{{ currentArticle.recommendedGrade }}</span>
                <span class="text-xs px-2 py-1 bg-white/70 rounded-full text-slate-700">{{ currentArticle.wordCount }} 词</span>
              </div>
              <h2 class="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight">
                {{ currentArticle.title }}
              </h2>
              <p class="text-sm text-slate-600 mt-2">{{ currentArticle.category }}</p>
            </div>

            <div class="p-6 border-b border-slate-100">
              <div class="flex items-center gap-2 mb-5 flex-wrap text-xs">
                <button
                  @click="speakArticle"
                  class="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-700 rounded-lg border border-sky-200 font-medium transition-colors"
                >
                  🔊 朗读全文
                </button>
                <button
                  @click="showTranslation = !showTranslation"
                  :class="[
                    'px-3 py-1.5 rounded-lg border font-medium transition-colors',
                    showTranslation
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  ]"
                >
                  {{ showTranslation ? '✓ 显示中文' : '显示中文' }}
                </button>
                <span class="ml-auto text-slate-400">💡 点击英文单词可查词</span>
              </div>

              <div class="space-y-4">
                <div v-for="(para, pIdx) in currentArticle.paragraphs" :key="pIdx" class="text-base md:text-lg text-slate-800 leading-[1.9]">
                  <span
                    v-for="(word, wIdx) in para.split(' ')"
                    :key="wIdx"
                    @click="handleWordClick(word)"
                    class="inline-block cursor-pointer hover:bg-sky-100 hover:text-sky-800 rounded px-0.5 transition-colors decoration-sky-300"
                    :title="word.replace(/[^a-zA-Z]/g, '').length >= 2 ? '点击查词' : ''"
                  >{{ word }}</span>
                </div>

                <div
                  v-if="showTranslation"
                  class="mt-6 p-4 bg-emerald-50/60 border border-emerald-100 rounded-xl text-sm text-emerald-900 leading-relaxed"
                >
                  <p class="font-bold text-emerald-700 mb-2 text-xs">📘 中文翻译</p>
                  <p v-for="(t, i) in currentArticle.translation" :key="i" class="mb-2 last:mb-0">{{ t }}</p>
                </div>
              </div>

              <!-- 词汇浮窗 -->
              <div
                v-if="selectedWordEntry"
                class="mt-6 p-5 bg-gradient-to-br from-sky-50 to-indigo-50 border-2 border-sky-200 rounded-2xl shadow-sm"
              >
                <div class="flex items-start justify-between mb-3">
                  <div class="flex items-start gap-3">
                    <div class="text-2xl md:text-3xl font-extrabold text-sky-800">{{ selectedWordEntry.word }}</div>
                    <button
                      @click="speakWord"
                      class="px-2.5 py-1 bg-white hover:bg-sky-50 border border-sky-200 rounded-lg text-sm text-sky-700 font-medium transition-colors"
                    >
                      🔊 发音
                    </button>
                  </div>
                  <button @click="closeWordPopup" class="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
                </div>
                <div class="text-xs md:text-sm text-slate-600 space-y-2">
                  <div v-if="selectedWordEntry.phoneticUK" class="flex gap-3 text-slate-500">
                    <span>英 /{{ selectedWordEntry.phoneticUK }}/</span>
                    <span v-if="selectedWordEntry.phoneticUS">美 /{{ selectedWordEntry.phoneticUS }}/</span>
                  </div>
                  <div v-if="selectedWordEntry.partOfSpeech" class="text-slate-500">
                    {{ posLabel(selectedWordEntry.partOfSpeech) }}
                  </div>
                  <div class="text-slate-800 font-medium">
                    {{ selectedWordEntry.definitionCN }}
                  </div>
                  <div
                    v-if="selectedWordEntry.exampleSentences && selectedWordEntry.exampleSentences.length > 0"
                    class="pt-2 mt-2 border-t border-sky-200/60"
                  >
                    <div class="italic text-slate-700">"{{ selectedWordEntry.exampleSentences[0].en }}"</div>
                    <div class="text-slate-500 mt-1">{{ selectedWordEntry.exampleSentences[0].zh }}</div>
                  </div>
                </div>
                <div class="mt-3 text-[11px] text-sky-600">已加入阅读生词本 ✓</div>
              </div>
            </div>

            <div class="p-5 bg-slate-50/50">
              <p class="text-sm font-bold text-slate-700 mb-3">📌 文章重点词汇</p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="w in currentArticle.keyNewWords"
                  :key="w"
                  @click="handleWordClick(w)"
                  class="text-xs md:text-sm px-3 py-1.5 bg-white border border-slate-200 hover:border-sky-300 hover:bg-sky-50 rounded-lg cursor-pointer transition-colors text-slate-700 hover:text-sky-700"
                >
                  {{ w }}
                </span>
              </div>
            </div>
          </div>

          <!-- 阅读速度记录 -->
          <div v-if="wpmRecord" class="bg-gradient-to-br from-emerald-50 via-teal-50 to-sky-50 border border-emerald-200 rounded-2xl shadow-sm p-6">
            <h3 class="text-lg font-bold text-emerald-800 mb-4">🏆 阅读报告</h3>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div class="p-3 bg-white rounded-xl border border-slate-100">
                <p class="text-3xl font-extrabold text-emerald-600">{{ wpmRecord.wpm }}</p>
                <p class="text-xs text-slate-500 mt-1">WPM 词/分</p>
              </div>
              <div class="p-3 bg-white rounded-xl border border-slate-100">
                <p class="text-3xl font-extrabold text-sky-600">{{ wpmRecord.accuracy }}%</p>
                <p class="text-xs text-slate-500 mt-1">正确率</p>
              </div>
              <div class="p-3 bg-white rounded-xl border border-slate-100">
                <p class="text-3xl font-extrabold text-amber-600">{{ wpmRecord.words }}</p>
                <p class="text-xs text-slate-500 mt-1">总词数</p>
              </div>
              <div class="p-3 bg-white rounded-xl border border-slate-100">
                <p :class="['text-2xl font-extrabold', gradeColor(wpmRecord.grade)]">{{ gradeLabel(wpmRecord.grade) }}</p>
                <p class="text-xs text-slate-500 mt-1">速度等级</p>
              </div>
            </div>
            <p class="text-xs text-slate-500 mt-4 text-center">
              已记录到学习数据（累计阅读词数 +{{ wpmRecord.words }}，最高 WPM 已更新）
            </p>
          </div>
        </div>

        <!-- 右侧：阅读理解题 -->
        <div class="lg:col-span-2 space-y-4">
          <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div class="px-6 py-5 border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-violet-50">
              <h3 class="text-lg font-bold text-slate-800">📝 阅读理解</h3>
              <p class="text-xs text-slate-500 mt-1">
                共 {{ currentArticle.questions.length }} 题 · 已答 {{ answeredCount }} 题
              </p>
              <div class="mt-3 w-full bg-white rounded-full h-2 overflow-hidden border border-slate-200">
                <div
                  class="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-300"
                  :style="{ width: quizProgress + '%' }"
                />
              </div>
            </div>

            <div class="p-6">
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs text-slate-500">
                  第 {{ currentQuestionIdx + 1 }} / {{ currentArticle.questions.length }} 题
                </span>
                <span class="text-[11px] px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 font-medium">
                  {{ questionTypeLabel(currentArticle.questions[currentQuestionIdx].type) }}
                </span>
              </div>

              <div class="mb-5">
                <p class="text-base md:text-lg font-semibold text-slate-800 leading-relaxed">
                  {{ currentArticle.questions[currentQuestionIdx].question }}
                </p>
              </div>

              <div class="space-y-2.5">
                <button
                  v-for="(opt, oIdx) in currentArticle.questions[currentQuestionIdx].options"
                  :key="oIdx"
                  @click="selectOption(currentQuestionIdx, oIdx)"
                  :disabled="quizSubmitted"
                  :class="[
                    'w-full text-left p-3.5 rounded-xl border-2 text-sm transition-all',
                    quizSubmitted
                      ? oIdx === currentArticle.questions[currentQuestionIdx].correctIndex
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-semibold'
                        : selectedAnswers[currentQuestionIdx] === oIdx
                          ? 'bg-rose-50 border-rose-400 text-rose-800'
                          : 'bg-white border-slate-100 text-slate-500'
                      : selectedAnswers[currentQuestionIdx] === oIdx
                        ? 'bg-indigo-50 border-indigo-400 text-indigo-800 font-semibold'
                        : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700'
                  ]"
                >
                  <span class="inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-100 text-slate-600 text-xs font-bold mr-2 shrink-0">
                    {{ ['A', 'B', 'C', 'D', 'E'][oIdx] }}
                  </span>
                  {{ opt }}
                </button>
              </div>

              <div
                v-if="quizSubmitted && currentArticle.questions[currentQuestionIdx].explanation"
                class="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm"
              >
                <p class="font-bold text-amber-800 text-xs mb-1.5">💡 解析</p>
                <p class="text-amber-900 leading-relaxed">{{ currentArticle.questions[currentQuestionIdx].explanation }}</p>
              </div>

              <div class="flex items-center gap-2 mt-6">
                <button
                  @click="prevQuestion"
                  :disabled="currentQuestionIdx === 0"
                  class="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 rounded-xl text-sm font-medium transition-colors"
                >
                  ← 上一题
                </button>
                <button
                  v-if="!quizSubmitted"
                  @click="nextQuestion"
                  class="flex-1 px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white rounded-xl text-sm font-semibold transition-all shadow-sm"
                >
                  {{ currentQuestionIdx < currentArticle.questions.length - 1 ? '下一题 →' : '提交答案 ✓' }}
                </button>
                <button
                  v-else
                  @click="openArticle(currentArticle)"
                  class="flex-1 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  🔄 重新作答
                </button>
              </div>

              <!-- 题目导航小圆点 -->
              <div class="flex items-center justify-center gap-1.5 mt-5 flex-wrap">
                <button
                  v-for="(q, i) in currentArticle.questions"
                  :key="i"
                  @click="currentQuestionIdx = i"
                  :class="[
                    'w-7 h-7 rounded-full text-xs font-bold transition-all',
                    currentQuestionIdx === i
                      ? 'bg-indigo-500 text-white shadow'
                      : quizSubmitted
                        ? selectedAnswers[i] === q.correctIndex
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                        : selectedAnswers[i] !== undefined
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  ]"
                >{{ i + 1 }}</button>
              </div>
            </div>
          </div>

          <!-- 阅读小贴士 -->
          <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
            <h3 class="text-sm font-bold text-slate-700 mb-3">💡 阅读小贴士</h3>
            <ul class="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li>① 先通读全文，不要一遇到生词就停下来查。</li>
              <li>② 遇到生词时，先根据上下文猜测意思。</li>
              <li>③ 点击文章中的单词，可以即时查看释义。</li>
              <li>④ 完成题目后，查看 WPM 以追踪你的阅读速度。</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <footer class="text-center text-xs text-slate-400 pb-8">
      <p>分级阅读中心 · 持续更新文章库 · 合理使用电子设备，保护视力</p>
    </footer>
  </div>
</template>
