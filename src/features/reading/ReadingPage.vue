<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText } from '@/composables/useAudio'
import { calculateWPM, gradeReadingSpeed } from '@/utils/wpm'
import { useAdaptiveEngine } from '@/composables/useAdaptiveEngine'

interface ReadingArticle {
  id: number
  title: string
  content: string[]
  lexile: number
  grade: string
  words: string
  difficulty: 'easy' | 'medium' | 'hard'
  questions: { question: string; options: string[]; answer: string }[]
  newWords: { word: string; definition: string }[]
  estimatedMinutes: number
}

const adaptive = useAdaptiveEngine()

const articles = ref<ReadingArticle[]>([
  {
    id: 1,
    title: 'My Family',
    content: [
      'My family has four people. My father is a doctor. My mother is a teacher. I have one brother. We love each other very much. Every Sunday, we go to the park together.',
      'My father works in a big hospital. He helps sick people. My mother teaches English at school. My brother and I are students. We are happy every day.'
    ],
    lexile: 300,
    grade: 'G3',
    words: '约 120 词',
    difficulty: 'easy',
    questions: [
      { question: 'How many people are in the family?', options: ['three', 'four', 'five', 'six'], answer: 'four' },
      { question: 'What is the father?', options: ['a teacher', 'a doctor', 'a worker', 'a driver'], answer: 'a doctor' },
      { question: 'When do they go to the park?', options: ['every Monday', 'every Friday', 'every Sunday', 'every day'], answer: 'every Sunday' }
    ],
    newWords: [
      { word: 'family', definition: 'n. 家庭' },
      { word: 'father', definition: 'n. 父亲' },
      { word: 'mother', definition: 'n. 母亲' },
      { word: 'brother', definition: 'n. 兄弟' },
      { word: 'doctor', definition: 'n. 医生' },
      { word: 'teacher', definition: 'n. 老师' },
      { word: 'hospital', definition: 'n. 医院' },
      { word: 'park', definition: 'n. 公园' }
    ],
    estimatedMinutes: 2
  },
  {
    id: 2,
    title: 'A Sunny Day',
    content: [
      'It is a sunny day today. The sky is blue and the sun is bright. Many children are playing in the park. Some are running, some are playing football. Others are sitting on the grass.',
      'Lily and her friends are flying a kite. The kite is red and yellow. It flies high in the sky. They are very happy. The birds are singing in the trees. What a beautiful day!'
    ],
    lexile: 400,
    grade: 'G4',
    words: '约 130 词',
    difficulty: 'easy',
    questions: [
      { question: 'How is the weather?', options: ['rainy', 'cloudy', 'sunny', 'windy'], answer: 'sunny' },
      { question: 'What color is the kite?', options: ['red and yellow', 'blue and green', 'black and white', 'pink'], answer: 'red and yellow' },
      { question: 'Where are the birds?', options: ['in the sky', 'in the trees', 'on the grass', 'in the house'], answer: 'in the trees' }
    ],
    newWords: [
      { word: 'sunny', definition: 'adj. 晴朗的' },
      { word: 'sky', definition: 'n. 天空' },
      { word: 'bright', definition: 'adj. 明亮的' },
      { word: 'children', definition: 'n. 孩子们' },
      { word: 'playing', definition: 'v. 玩耍' },
      { word: 'running', definition: 'v. 跑步' },
      { word: 'football', definition: 'n. 足球' },
      { word: 'beautiful', definition: 'adj. 美丽的' }
    ],
    estimatedMinutes: 2
  },
  {
    id: 3,
    title: 'My Favorite Animal',
    content: [
      'My favorite animal is the panda. Pandas live in China. They are black and white. They look very cute and friendly. Pandas like to eat bamboo. They eat a lot of bamboo every day.',
      'I often watch pandas at the zoo. There are two pandas there. Their names are Tuantuan and Yuanyuan. They like to climb trees. Sometimes they sleep on the branches. I love pandas very much.'
    ],
    lexile: 450,
    grade: 'G4-G5',
    words: '约 140 词',
    difficulty: 'easy',
    questions: [
      { question: 'Where do pandas live?', options: ['Japan', 'America', 'China', 'Australia'], answer: 'China' },
      { question: 'What do pandas eat?', options: ['meat', 'bamboo', 'fish', 'fruit'], answer: 'bamboo' },
      { question: 'What are the names of the two pandas?', options: ['Tuantuan and Yuanyuan', 'Bao and Bei', 'Ming and Hua', 'Li and Wang'], answer: 'Tuantuan and Yuanyuan' }
    ],
    newWords: [
      { word: 'favorite', definition: 'adj. 最喜欢的' },
      { word: 'animal', definition: 'n. 动物' },
      { word: 'panda', definition: 'n. 熊猫' },
      { word: 'bamboo', definition: 'n. 竹子' },
      { word: 'zoo', definition: 'n. 动物园' },
      { word: 'cute', definition: 'adj. 可爱的' },
      { word: 'friendly', definition: 'adj. 友好的' },
      { word: 'climb', definition: 'v. 攀爬' }
    ],
    estimatedMinutes: 3
  },
  {
    id: 4,
    title: 'The Story of Thomas Edison',
    content: [
      'Thomas Edison was a famous American inventor. He was born in 1847. When he was a young boy, he was very curious about everything. He always asked questions and wanted to find answers.',
      'Edison went to school for only three months. His mother taught him at home. He read many books and learned a lot by himself. He loved doing experiments.',
      'Edison invented more than 1,000 things in his life. His most famous inventions include the electric light bulb, the phonograph, and the motion picture camera. He worked very hard. He often said, "Genius is one percent inspiration and ninety-nine percent perspiration." He died in 1931, at the age of 84.'
    ],
    lexile: 850,
    grade: 'G7-G9',
    words: '约 200 词',
    difficulty: 'medium',
    questions: [
      { question: 'When was Thomas Edison born?', options: ['1847', '1857', '1874', '1931'], answer: '1847' },
      { question: 'How long did Edison go to school?', options: ['one year', 'three months', 'three years', 'never went to school'], answer: 'three months' },
      { question: 'What is his most famous invention?', options: ['telephone', 'television', 'electric light bulb', 'computer'], answer: 'electric light bulb' }
    ],
    newWords: [
      { word: 'inventor', definition: 'n. 发明家' },
      { word: 'curious', definition: 'adj. 好奇的' },
      { word: 'experiment', definition: 'n. 实验' },
      { word: 'invention', definition: 'n. 发明' },
      { word: 'electric', definition: 'adj. 电的' },
      { word: 'bulb', definition: 'n. 灯泡' },
      { word: 'genius', definition: 'n. 天才' },
      { word: 'inspiration', definition: 'n. 灵感' },
      { word: 'perspiration', definition: 'n. 汗水' }
    ],
    estimatedMinutes: 5
  },
  {
    id: 5,
    title: 'Protecting Our Environment',
    content: [
      'Our environment is very important to us. We need clean air to breathe, clean water to drink, and healthy land to grow food. However, in recent years, pollution has become a serious problem in many parts of the world.',
      'There are many things we can do to protect the environment. First, we can reduce waste. We should try to use things for as long as possible and not throw things away after just one use. Second, we can reuse things like plastic bags, bottles, and containers. Third, we can recycle paper, plastic, glass, and metal. Recycling helps save resources and energy.',
      'In our daily lives, we can also help by saving water and electricity. Turn off lights when we leave a room. Take shorter showers. Walk or ride bicycles instead of taking cars. Every small action makes a difference. If everyone works together, we can make our planet cleaner and better for the future.'
    ],
    lexile: 950,
    grade: 'G8-G9',
    words: '约 250 词',
    difficulty: 'hard',
    questions: [
      { question: 'What has become a serious problem?', options: ['education', 'pollution', 'transportation', 'food'], answer: 'pollution' },
      { question: 'What is the first thing we can do?', options: ['recycle', 'reduce waste', 'reuse', 'replant'], answer: 'reduce waste' },
      { question: 'What does recycling help save?', options: ['money only', 'resources and energy', 'time', 'space'], answer: 'resources and energy' }
    ],
    newWords: [
      { word: 'environment', definition: 'n. 环境' },
      { word: 'pollution', definition: 'n. 污染' },
      { word: 'reduce', definition: 'v. 减少' },
      { word: 'reuse', definition: 'v. 重复使用' },
      { word: 'recycle', definition: 'v. 回收' },
      { word: 'resource', definition: 'n. 资源' },
      { word: 'electricity', definition: 'n. 电' },
      { word: 'planet', definition: 'n. 星球' }
    ],
    estimatedMinutes: 7
  }
])

const currentArticleIndex = ref(0)
const showReader = ref(false)
const answerState = ref<Record<number, { selected: string; checked: boolean }>>({})
const clickedWord = ref<{ word: string; definition: string } | null>(null)
const readingStartTime = ref<number | null>(null)
const recordedWPM = ref<{ id: number; wpm: number; score: number; grade: string } | null>(null)

const wordDefinitions = computed(() => {
  const map: Record<string, string> = {}
  articles.value.forEach(a => a.newWords.forEach(nw => { map[nw.word.toLowerCase()] = nw.definition }))
  return map
})

const commonWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'our', 'their', 'in', 'on', 'at', 'to', 'of', 'for', 'and', 'or', 'but', 'do', 'does', 'did', 'has', 'have', 'had', 'will', 'would', 'can', 'could', 'shall', 'should', 'may', 'might', 'must', 'very', 'big', 'small', 'good', 'bad', 'many', 'much', 'some', 'any', 'this', 'that', 'these', 'those', 'not', 'no', 'yes', 'so', 'as', 'if', 'then', 'than', 'with', 'from', 'by', 'be', 'been', 'being', 'go', 'goes', 'went', 'come', 'comes', 'came', 'see', 'saw', 'look', 'looks', 'like', 'likes', 'love', 'loves', 'want', 'wants', 'have', 'has', 'play', 'plays', 'eat', 'eats', 'say', 'says', 'tell', 'tells', 'make', 'makes', 'take', 'takes', 'give', 'gives', 'get', 'gets', 'let', 'lets', 'put', 'puts', 'keep', 'keeps', 'let', 'what', 'when', 'where', 'who', 'how', 'why', 'which'])

const currentArticle = computed(() => articles.value[currentArticleIndex.value])

const levelColor = computed(() => {
  if (currentArticle.value.lexile < 400) return 'from-green-100 to-emerald-200'
  if (currentArticle.value.lexile < 700) return 'from-emerald-100 to-teal-200'
  if (currentArticle.value.lexile < 900) return 'from-teal-100 to-blue-200'
  return 'from-blue-100 to-indigo-200'
})

function getDifficultyLabel(diff: 'easy' | 'medium' | 'hard') {
  switch (diff) {
    case 'easy': return { label: '简单', color: 'bg-green-100 text-green-700' }
    case 'medium': return { label: '中等', color: 'bg-orange-100 text-orange-700' }
    case 'hard': return { label: '困难', color: 'bg-red-100 text-red-700' }
  }
}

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
  } else {
    const def = wordDefinitions.value[clean]
    if (def) {
      clickedWord.value = { word: clean, definition: def }
    } else {
      clickedWord.value = { word: clean, definition: '（点击查看发音）' }
    }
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
  const elapsedMs = readingStartTime.value ? Date.now() - readingStartTime.value : currentArticle.value.estimatedMinutes * 60 * 1000
  const wordCount = currentArticle.value.content.join(' ').split(' ').length
  const wpm = calculateWPM(wordCount, elapsedMs / 1000)
  const score = Math.round((correct / total) * 100)
  const speedGrade = gradeReadingSpeed(wpm)
  recordedWPM.value = { id: currentArticle.value.id, wpm, score, grade: speedGrade }

  adaptive.adjustReadingDifficulty(score / 100, currentArticle.value.lexile)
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

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-4">
      <h3 class="text-sm font-bold text-slate-700 mb-3">📚 文章列表（点击开始阅读）</h3>
      <div v-if="!showReader" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="(article, idx) in articles"
          :key="article.id"
          class="bg-white rounded-2xl shadow-sm hover:shadow-lg border border-slate-100 overflow-hidden transition-shadow cursor-pointer"
          @click="openReader(idx)"
        >
          <div :class="['p-6 rounded-t-xl bg-gradient-to-br', idx % 4 === 0 ? 'from-emerald-100 to-teal-200' : idx % 4 === 1 ? 'from-blue-100 to-indigo-200' : idx % 4 === 2 ? 'from-purple-100 to-pink-200' : 'from-orange-100 to-amber-200']">
            <h3 class="text-xl font-bold text-slate-800 mb-2">{{ article.title }}</h3>
            <p class="text-xs text-slate-600 line-clamp-2">{{ article.content[0].slice(0, 80) }}...</p>
          </div>
          <div class="p-5">
            <div class="grid grid-cols-3 gap-2 mb-3 text-center">
              <div class="p-2 bg-slate-50 rounded-lg">
                <p class="text-lg font-bold text-blue-600">{{ article.lexile }}L</p>
                <p class="text-xs text-slate-500">蓝思值</p>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg">
                <span :class="['px-2 py-1 rounded text-xs font-bold', getDifficultyLabel(article.difficulty).color]">
                  {{ getDifficultyLabel(article.difficulty).label }}
                </span>
                <p class="text-xs text-slate-500 mt-1">难度</p>
              </div>
              <div class="p-2 bg-slate-50 rounded-lg">
                <p class="text-lg font-bold text-green-600">{{ article.grade }}</p>
                <p class="text-xs text-slate-500">推荐年级</p>
              </div>
            </div>
            <p class="text-xs text-slate-400 text-center mb-2">{{ article.words }} · {{ article.questions.length }} 道题 · 约 {{ article.estimatedMinutes }} 分钟</p>
            <button class="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-semibold">
              📖 开始阅读
            </button>
          </div>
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
          <span class="px-2 py-1 bg-green-50 rounded-full">{{ currentArticle.grade }}</span>
          <span :class="['px-2 py-1 rounded-full', getDifficultyLabel(currentArticle.difficulty).color]">{{ getDifficultyLabel(currentArticle.difficulty).label }}</span>
          <span class="px-2 py-1 bg-slate-50 rounded-full">{{ currentArticle.words }}</span>
        </div>

        <div :class="['prose prose-sm max-w-none mb-6 p-5 rounded-xl bg-gradient-to-br', levelColor]">
          <p
            v-for="(para, pIdx) in currentArticle.content"
            :key="pIdx"
            class="text-base text-slate-800 leading-relaxed mb-3"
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
          <h3 class="text-base font-bold text-slate-700 mb-2">📝 生词表</h3>
          <div class="flex flex-wrap gap-2 mb-4">
            <div v-for="nw in currentArticle.newWords" :key="nw.word"
              @click="handleWordClick(nw.word)"
              class="px-3 py-1 bg-white border border-slate-200 rounded-lg cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors">
              <span class="text-sm font-bold text-slate-800">{{ nw.word }}</span>
              <span class="text-xs text-slate-500 ml-1">{{ nw.definition }}</span>
            </div>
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
                <p class="text-xs text-emerald-600 mt-1 font-semibold">
                  {{ recordedWPM.grade === 'excellent' ? '⭐ 速度极快' : recordedWPM.grade === 'good' ? '✓ 速度良好' : recordedWPM.grade === 'average' ? '○ 速度中等' : '… 继续练习' }}
                </p>
              </div>
              <div>
                <p class="text-3xl font-bold text-teal-600">{{ recordedWPM.score }}%</p>
                <p class="text-xs text-slate-500">理解正确率</p>
                <p class="text-xs text-teal-600 mt-1 font-semibold">
                  {{ recordedWPM.score >= 90 ? '完美理解！' : recordedWPM.score >= 70 ? '理解不错' : recordedWPM.score >= 50 ? '需要加强' : '再读一遍' }}
                </p>
              </div>
            </div>
            <p class="text-center text-xs text-slate-500 mt-3">继续加油！多读多练，阅读速度会越来越快 🌟</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <h3 class="text-sm font-bold text-slate-700 mb-3">💡 阅读小贴士</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600">
        <div class="p-3 bg-blue-50 rounded-lg">
          <p class="font-bold text-blue-700 mb-1">① 朗读出声</p>
          <p>朗读能帮助记忆单词，提升口语流利度</p>
        </div>
        <div class="p-3 bg-emerald-50 rounded-lg">
          <p class="font-bold text-emerald-700 mb-1">② 查生词</p>
          <p>点击文章中的单词可以即时查阅释义</p>
        </div>
        <div class="p-3 bg-orange-50 rounded-lg">
          <p class="font-bold text-orange-700 mb-1">③ 做题检验</p>
          <p>读完文章后做题目，检查理解程度</p>
        </div>
      </div>
    </div>
  </div>
</template>
