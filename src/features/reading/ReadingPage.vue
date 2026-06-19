<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText } from '@/composables/useAudio'

interface ReadingArticle {
  id: number
  title: string
  content: string[]
  lexile: number
  newWordRate: string
  grade: string
  words: string
  questions: { question: string; options: string[]; answer: string }[]
  readingTime: number
}

interface WordDefinition {
  word: string
  definition: string
}

const articles = ref<ReadingArticle[]>([
  {
    id: 1,
    title: 'My Family',
    content: [
      'My family has four people. My father is a doctor. My mother is a teacher. I have one brother. We love each other very much. Every Sunday, we go to the park together.',
      'My father works in a big hospital. He helps sick people. My mother teaches English at school. My brother and I are students. We are happy every day.'
    ],
    lexile: 300,
    newWordRate: '8%',
    grade: 'G3',
    words: '约 120 词',
    questions: [
      { question: 'How many people are in the family?', options: ['three', 'four', 'five', 'six'], answer: 'four' },
      { question: 'What is the father?', options: ['a teacher', 'a doctor', 'a worker', 'a driver'], answer: 'a doctor' },
      { question: 'When do they go to the park?', options: ['every Monday', 'every Friday', 'every Sunday', 'every day'], answer: 'every Sunday' }
    ],
    readingTime: 120
  },
  {
    id: 2,
    title: 'A Sunny Day',
    content: [
      'It is a sunny day today. The sky is blue and the sun is bright. Many children are playing in the park. Some are running, some are playing football. Others are sitting on the grass.',
      'Lily and her friends are flying a kite. The kite is red and yellow. It flies high in the sky. They are very happy. The birds are singing in the trees. What a beautiful day!'
    ],
    lexile: 400,
    newWordRate: '10%',
    grade: 'G4',
    words: '约 130 词',
    questions: [
      { question: 'How is the weather?', options: ['rainy', 'cloudy', 'sunny', 'windy'], answer: 'sunny' },
      { question: 'What color is the kite?', options: ['red and yellow', 'blue and green', 'black and white', 'pink'], answer: 'red and yellow' },
      { question: 'Where are the birds?', options: ['in the sky', 'in the trees', 'on the grass', 'in the house'], answer: 'in the trees' }
    ],
    readingTime: 130
  },
  {
    id: 3,
    title: 'My Favorite Animal',
    content: [
      'My favorite animal is the panda. Pandas live in China. They are black and white. They look very cute and friendly. Pandas like to eat bamboo. They eat a lot of bamboo every day.',
      'I often watch pandas at the zoo. There are two pandas there. Their names are Tuantuan and Yuanyuan. They like to climb trees. Sometimes they sleep on the branches. I love pandas very much.'
    ],
    lexile: 450,
    newWordRate: '12%',
    grade: 'G4-G5',
    words: '约 140 词',
    questions: [
      { question: 'Where do pandas live?', options: ['Japan', 'America', 'China', 'Australia'], answer: 'China' },
      { question: 'What do pandas eat?', options: ['meat', 'bamboo', 'fish', 'fruit'], answer: 'bamboo' },
      { question: 'What are the names of the two pandas?', options: ['Tuantuan and Yuanyuan', 'Bao and Bei', 'Ming and Hua', 'Li and Wang'], answer: 'Tuantuan and Yuanyuan' }
    ],
    readingTime: 140
  }
])

const currentArticleIndex = ref(0)
const showReader = ref(false)
const answerState = ref<Record<number, { selected: string; checked: boolean }>>({})
const clickedWord = ref<WordDefinition | null>(null)
const readingStartTime = ref<number | null>(null)
const recordedWPM = ref<{ id: number; wpm: number; score: number } | null>(null)

const commonWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'our', 'their', 'in', 'on', 'at', 'to', 'of', 'for', 'and', 'or', 'but', 'do', 'does', 'did', 'has', 'have', 'had', 'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might', 'must', 'very', 'big', 'small', 'good', 'bad', 'many', 'much', 'some', 'any', 'this', 'that', 'these', 'those', 'not', 'no', 'yes', 'so', 'as', 'if', 'then', 'than', 'with', 'from', 'by', 'be', 'been', 'being', 'go', 'goes', 'went', 'come', 'comes', 'came', 'see', 'saw', 'look', 'looks', 'like', 'likes', 'love', 'loves', 'want', 'wants', 'have', 'has', 'play', 'plays', 'eat', 'eats', 'say', 'says', 'tell', 'tells', 'make', 'makes', 'take', 'takes', 'give', 'gives', 'get', 'gets', 'let', 'lets', 'put', 'puts', 'keep', 'keeps', 'let', 'what', 'when', 'where', 'who', 'how', 'why', 'which'])

const wordDefinitions: Record<string, string> = {
  family: 'n. 家庭',
  father: 'n. 父亲',
  mother: 'n. 母亲',
  brother: 'n. 兄弟',
  sister: 'n. 姐妹',
  doctor: 'n. 医生',
  teacher: 'n. 老师',
  hospital: 'n. 医院',
  sick: 'adj. 生病的',
  student: 'n. 学生',
  happy: 'adj. 快乐的',
  park: 'n. 公园',
  together: 'adv. 一起',
  sunny: 'adj. 晴朗的',
  sky: 'n. 天空',
  blue: 'adj. 蓝色的',
  bright: 'adj. 明亮的',
  children: 'n. 孩子们',
  playing: 'v. 玩耍',
  running: 'v. 跑步',
  football: 'n. 足球',
  sitting: 'v. 坐',
  grass: 'n. 草地',
  friends: 'n. 朋友们',
  flying: 'v. 飞',
  kite: 'n. 风筝',
  red: 'adj. 红色的',
  yellow: 'adj. 黄色的',
  high: 'adj. 高的',
  birds: 'n. 鸟',
  singing: 'v. 唱歌',
  trees: 'n. 树',
  beautiful: 'adj. 美丽的',
  favorite: 'adj. 最喜欢的',
  animal: 'n. 动物',
  panda: 'n. 熊猫',
  live: 'v. 居住',
  china: 'n. 中国',
  black: 'adj. 黑色的',
  white: 'adj. 白色的',
  cute: 'adj. 可爱的',
  friendly: 'adj. 友好的',
  bamboo: 'n. 竹子',
  zoo: 'n. 动物园',
  names: 'n. 名字',
  climb: 'v. 攀爬',
  branches: 'n. 树枝',
  sleep: 'v. 睡觉',
  sometimes: 'adv. 有时',
  love: 'v. 爱'
}

const currentArticle = computed(() => articles.value[currentArticleIndex.value])

function openReader(idx: number) {
  currentArticleIndex.value = idx
  answerState.value = {}
  clickedWord.value = null
  recordedWPM.value = null
  readingStartTime.value = Date.now()
  showReader.value = true
}

function closeReader() {
  showReader.value = false
}

function handleWordClick(word: string) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '')
  if (clean.length < 2) return
  if (commonWords.has(clean)) {
    clickedWord.value = { word: clean, definition: '常用词，建议已掌握' }
    return
  }
  const def = wordDefinitions[clean]
  if (def) {
    clickedWord.value = { word: clean, definition: def }
  } else {
    clickedWord.value = { word: clean, definition: `（生词：${clean}）` }
  }
  playText(clean, 0.9, 'uk')
}

function selectAnswer(qIdx: number, opt: string) {
  answerState.value[qIdx] = { selected: opt, checked: false }
}

function checkAnswers() {
  let correct = 0
  const total = currentArticle.value.questions.length
  Object.keys(answerState.value).forEach((key) => {
    answerState.value[Number(key)].checked = true
  })
  currentArticle.value.questions.forEach((q, idx) => {
    if (answerState.value[idx]?.selected === q.answer) {
      correct++
    }
  })
  const elapsed = readingStartTime.value ? (Date.now() - readingStartTime.value) / 1000 : currentArticle.value.readingTime
  const wordCount = 130
  const wpm = Math.round((wordCount / elapsed) * 60)
  recordedWPM.value = { id: currentArticle.value.id, wpm, score: Math.round((correct / total) * 100) }
}

function playArticle() {
  const fullText = currentArticle.value.content.join(' ')
  playText(fullText, 0.9, 'uk')
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">📖 阅读训练</h1>
      <p class="text-slate-500">分级阅读 · 点击单词查词 · 阅读理解题 · 阅读速度（WPM）记录</p>
    </header>

    <div v-if="!showReader" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="(article, idx) in articles"
        :key="article.id"
        class="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-slate-100 overflow-hidden transition-shadow cursor-pointer"
        @click="openReader(idx)"
      >
        <div class="bg-gradient-to-br from-emerald-100 to-teal-200 p-6">
          <h3 class="text-xl font-bold text-slate-800 mb-2">{{ article.title }}</h3>
          <p class="text-xs text-slate-600 line-clamp-2">{{ article.content[0].slice(0, 80) }}...</p>
        </div>
        <div class="p-5">
          <div class="grid grid-cols-3 gap-2 mb-3 text-center">
            <div class="p-2 bg-slate-50 rounded-lg">
              <p class="text-lg font-bold text-blue-600">{{ article.lexile }}</p>
              <p class="text-xs text-slate-500">蓝思值</p>
            </div>
            <div class="p-2 bg-slate-50 rounded-lg">
              <p class="text-lg font-bold text-orange-500">{{ article.newWordRate }}</p>
              <p class="text-xs text-slate-500">生词率</p>
            </div>
            <div class="p-2 bg-slate-50 rounded-lg">
              <p class="text-lg font-bold text-green-600">{{ article.grade }}</p>
              <p class="text-xs text-slate-500">推荐年级</p>
            </div>
          </div>
          <p class="text-xs text-slate-400 text-center">{{ article.words }} · {{ article.questions.length }} 道题</p>
          <button class="w-full mt-3 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-semibold">
            📖 开始阅读
          </button>
        </div>
      </div>
    </div>

    <div v-if="showReader" class="space-y-4">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-2xl font-bold text-slate-800">{{ currentArticle.title }}</h2>
          <div class="flex items-center gap-2">
            <button
              @click="playArticle"
              class="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-sm"
            >
              🔊 朗读全文
            </button>
            <button
              @click="closeReader"
              class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-sm"
            >
              ✕ 关闭
            </button>
          </div>
        </div>

        <div class="flex items-center gap-3 mb-4 text-xs text-slate-500 flex-wrap">
          <span class="px-2 py-1 bg-blue-50 rounded-full">蓝思 {{ currentArticle.lexile }}L</span>
          <span class="px-2 py-1 bg-orange-50 rounded-full">生词率 {{ currentArticle.newWordRate }}</span>
          <span class="px-2 py-1 bg-green-50 rounded-full">{{ currentArticle.grade }}</span>
        </div>

        <div class="prose prose-sm max-w-none mb-6">
          <p
            v-for="(para, pIdx) in currentArticle.content"
            :key="pIdx"
            class="text-base text-slate-700 leading-relaxed mb-3"
          >
            <span
              v-for="(word, wIdx) in para.split(' ')"
              :key="wIdx"
              @click="handleWordClick(word)"
              class="cursor-pointer hover:text-blue-600 hover:bg-blue-50 rounded transition-colors inline-block px-0.5"
            >{{ word }} </span>
          </p>
        </div>

        <div
          v-if="clickedWord"
          class="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xl font-bold text-blue-700">{{ clickedWord.word }}</p>
              <p class="text-sm text-slate-600 mt-1">{{ clickedWord.definition }}</p>
            </div>
            <button
              @click="clickedWord = null"
              class="text-slate-400 hover:text-slate-600"
            >✕</button>
          </div>
        </div>

        <div class="border-t border-slate-100 pt-5">
          <h3 class="text-base font-bold text-slate-700 mb-4">✍️ 阅读理解题</h3>
          <div class="space-y-4">
            <div
              v-for="(q, qIdx) in currentArticle.questions"
              :key="qIdx"
              class="p-4 bg-slate-50 rounded-xl"
            >
              <p class="text-sm font-semibold text-slate-800 mb-3">{{ qIdx + 1 }}. {{ q.question }}</p>
              <div class="grid grid-cols-2 gap-2">
                <button
                  v-for="opt in q.options"
                  :key="opt"
                  @click="selectAnswer(qIdx, opt)"
                  class="p-2 text-sm rounded-lg border-2 transition-colors text-left"
                  :class="{
                    'border-green-400 bg-green-100 text-green-700 font-semibold': answerState[qIdx]?.checked && opt === q.answer,
                    'border-red-400 bg-red-100 text-red-700': answerState[qIdx]?.checked && answerState[qIdx]?.selected === opt && opt !== q.answer,
                    'border-blue-400 bg-blue-50 text-blue-700': !answerState[qIdx]?.checked && answerState[qIdx]?.selected === opt,
                    'border-slate-200 hover:border-slate-300 text-slate-600': (!answerState[qIdx]?.checked && answerState[qIdx]?.selected !== opt) || !answerState[qIdx]
                  }"
                >
                  {{ opt }}
                </button>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 mt-5">
            <button
              @click="checkAnswers"
              class="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-semibold"
            >
              📊 提交并查看结果
            </button>
          </div>

          <div v-if="recordedWPM" class="mt-5 p-5 bg-gradient-to-br from-emerald-50 to-teal-100 rounded-xl">
            <div class="grid grid-cols-2 gap-4 text-center">
              <div>
                <p class="text-3xl font-bold text-emerald-600">{{ recordedWPM.wpm }}</p>
                <p class="text-xs text-slate-500">WPM (词/分钟)</p>
              </div>
              <div>
                <p class="text-3xl font-bold text-teal-600">{{ recordedWPM.score }}%</p>
                <p class="text-xs text-slate-500">理解正确率</p>
              </div>
            </div>
            <p class="text-center text-xs text-slate-500 mt-3">继续加油！多读多练，阅读速度会越来越快 🌟</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
