<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const achievementStore = useAchievementStore()

interface Question {
  id: string
  scenario: string
  dialogA: string
  dialogA_cn: string
  options: string[]
  answer: string
  hint: string
}

const SCENARIOS: { en: string; cn: string; pattern: (w: WordEntry) => { dialogA: string; dialogA_cn: string; answer: string; options: string[] } }[] = [
  {
    en: 'Restaurant',
    cn: '餐厅点餐',
    pattern: (w) => ({
      dialogA: 'Hello! Welcome to our restaurant. What would you like to ' + w.partOfSpeech.includes('noun') ? 'order with your ' + w.word : 'eat?',
      dialogA_cn: '你好！欢迎光临我们的餐厅。你想点什么？',
      answer: 'I would like to try ' + w.word + ', please.',
      options: [
        'I would like to try ' + w.word + ', please.',
        'I want to watch a movie.',
        'No, I do not like it.',
        'The weather is nice today.'
      ]
    })
  },
  {
    en: 'Asking Directions',
    cn: '问路',
    pattern: (w) => ({
      dialogA: "Excuse me! Could you tell me how to get to the " + w.word + "?",
      dialogA_cn: "你好！请问怎么去" + w.definitionCN + "？",
      answer: 'Sure, go straight and turn left at the corner.',
      options: [
        'Sure, go straight and turn left at the corner.',
        'I am fine, thank you.',
        'Yes, I love ' + w.word + '.',
        'My name is Tom.'
      ]
    })
  },
  {
    en: 'Shopping',
    cn: '购物',
    pattern: (w) => ({
      dialogA: "Good morning! How much is this " + w.word + "?",
      dialogA_cn: "早上好！这个" + w.definitionCN + "多少钱？",
      answer: "It's 15 dollars, but we have a discount today.",
      options: [
        "It's 15 dollars, but we have a discount today.",
        'Yes, I am a teacher.',
        'He lives in Beijing.',
        'Please open the window.'
      ]
    })
  },
  {
    en: 'Seeing a Doctor',
    cn: '看病',
    pattern: (w) => ({
      dialogA: "Doctor, I feel " + (w.partOfSpeech.includes('adj') ? w.word : 'tired') + " and my head hurts.",
      dialogA_cn: "医生，我觉得很不舒服而且头痛。",
      answer: 'Let me check your temperature first.',
      options: [
        'Let me check your temperature first.',
        'I am a student.',
        'The bus is coming.',
        'Nice to meet you.'
      ]
    })
  },
  {
    en: 'Making a Phone Call',
    cn: '打电话',
    pattern: (w) => ({
      dialogA: "Hi! Is Tom there? I would like to talk about the " + w.word + ".",
      dialogA_cn: "你好！汤姆在吗？我想聊聊关于" + w.definitionCN + "的事。",
      answer: 'Sorry, he is out. Can I take a message?',
      options: [
        'Sorry, he is out. Can I take a message?',
        'Yes, I like apples.',
        'It is on the desk.',
        'I am 12 years old.'
      ]
    })
  }
]

const questions = ref<Question[]>([])
const index = ref(0)
const score = ref(0)
const correctCount = ref(0)
const selected = ref<string | null>(null)
const feedback = ref<'correct' | 'wrong' | null>(null)
const started = ref(false)
const finished = ref(false)
const elapsed = ref(0)
let timer: number | null = null
let startTime = 0

const TOTAL = 8

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

async function buildQuestions(): Promise<Question[]> {
  const words: WordEntry[] = await getAllWords()
  const shuffled = words.slice().sort(() => Math.random() - 0.5).slice(0, TOTAL)
  return shuffled.map((w, i) => {
    const scenario = SCENARIOS[i % SCENARIOS.length]
    const result = scenario.pattern(w)
    // Fallback: make sure answer is first
    const answer = result.answer
    const opts = shuffle([answer, ...result.options.filter(o => o !== answer)].slice(0, 4))
    return {
      id: 'dk' + i + '-' + w.id,
      scenario: scenario.cn,
      dialogA: result.dialogA,
      dialogA_cn: result.dialogA_cn,
      options: opts,
      answer,
      hint: w.definitionCN
    }
  })
}

async function prepare() {
  questions.value = await buildQuestions()
}

async function start() {
  await prepare()
  index.value = 0
  score.value = 0
  correctCount.value = 0
  selected.value = null
  feedback.value = null
  elapsed.value = 0
  started.value = true
  finished.value = false
  startTime = Date.now()
  if (timer) window.clearInterval(timer)
  timer = window.setInterval(() => {
    elapsed.value = Math.round((Date.now() - startTime) / 1000)
  }, 1000)
  setTimeout(() => playDialog(), 300)
}

const currentQ = computed(() => (questions.value[index.value] ?? null))
const progress = computed(() => Math.min(100, Math.round((index.value / TOTAL) * 100)))

function playDialog() {
  if (currentQ.value) speak(currentQ.value.dialogA, 'us', 0.9)
}

function answer(choice: string) {
  if (feedback.value || finished.value || !currentQ.value) return
  selected.value = choice
  const isCorrect = choice === currentQ.value.answer
  if (isCorrect) {
    feedback.value = 'correct'
    correctCount.value += 1
    score.value += 10
    setTimeout(next, 900)
  } else {
    feedback.value = 'wrong'
    setTimeout(next, 1500)
  }
}

function next() {
  feedback.value = null
  selected.value = null
  index.value += 1
  if (index.value >= questions.value.length) {
    finish()
  } else {
    setTimeout(playDialog, 400)
  }
}

function finish() {
  finished.value = true
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  const xp = Math.max(5, score.value + Math.round(elapsed.value / 15))
  achievementStore.addXP(xp)
}

onMounted(() => prepare())
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">👑 情景对话王</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        阅读场景和对话，选择最合适的应答。<br/>
        涵盖餐厅/问路/购物/看病/电话等常见情景！
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-rose-400 to-pink-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始挑战
      </button>
    </div>

    <div v-else-if="!finished && currentQ" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>题目: {{ index + 1 }}/{{ TOTAL }}</span>
        <span>场景: {{ currentQ.scenario }}</span>
        <span>🏆 {{ score }} | ⏱ {{ elapsed }}s</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-rose-400 to-pink-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div class="rounded-2xl p-6 bg-gradient-to-br from-rose-50 to-pink-50 border-2 border-rose-200">
        <div class="flex items-center justify-between mb-3">
          <div class="text-xs text-rose-700">👤 A 说：</div>
          <button @click="playDialog" class="text-sm text-rose-600">🔊 播放</button>
        </div>
        <div class="text-lg text-slate-800 font-semibold mb-2">"{{ currentQ.dialogA }}"</div>
        <div class="text-sm text-slate-500 italic">(中文: {{ currentQ.dialogA_cn }})</div>
        <div class="text-xs text-slate-500 mt-3">💡 提示词: {{ currentQ.hint }}</div>
      </div>

      <div class="space-y-2">
        <button
          v-for="opt in currentQ.options"
          :key="opt"
          @click="answer(opt)"
          class="w-full p-4 rounded-xl border-2 transition-all text-left"
          :class="{
            'bg-emerald-100 border-emerald-300 text-emerald-800':
              feedback === 'correct' && selected === opt,
            'bg-rose-100 border-rose-300 text-rose-800':
              feedback === 'wrong' && selected === opt,
            'bg-emerald-50 border-emerald-300 text-emerald-700':
              feedback === 'wrong' && opt === currentQ.answer,
            'bg-white border-slate-200 hover:border-rose-400': feedback === null
          }"
        >
          <span>{{ opt }}</span>
        </button>
      </div>

      <div v-if="feedback === 'correct'" class="text-center text-emerald-600 text-sm font-bold">
        ✓ 回答得体！
      </div>
      <div v-else-if="feedback === 'wrong'" class="text-center text-rose-600 text-sm">
        ✗ 更合适的回答已高亮显示
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-4xl mb-3">🏆</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">完成！</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-rose-50 rounded-xl">
          <div class="text-2xl font-bold text-rose-600">{{ score }}</div>
          <div class="text-xs text-slate-500">总分</div>
        </div>
        <div class="p-4 bg-pink-50 rounded-xl">
          <div class="text-2xl font-bold text-pink-600">{{ correctCount }}/{{ TOTAL }}</div>
          <div class="text-xs text-slate-500">正确率</div>
        </div>
        <div class="p-4 bg-amber-50 rounded-xl">
          <div class="text-2xl font-bold text-amber-600">{{ elapsed }}s</div>
          <div class="text-xs text-slate-500">用时</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-400 to-pink-500 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
