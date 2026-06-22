<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()

interface Question {
  id: string
  prompt: string
  sentence: string
  options: string[]
  answer: string
  category: string
}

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

async function buildQuestions(): Promise<Question[]> {
  const allWords = await getAllWords()
  const pool: WordEntry[] = allWords
    .filter(w => w.exampleSentences && w.exampleSentences.length > 0)
    .slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, TOTAL)

  const categories = ['时间', '地点', '人物', '数字', '细节']
  return pool.map((w, i) => {
    const ex = w.exampleSentences[0]
    const sentence = ex.en
    const cn = ex.zh
    const wordsInSentence = sentence.replace(/[^a-zA-Z0-9 ]/g, '').split(' ').filter(x => x.length > 2)
    const answer = wordsInSentence[Math.floor(Math.random() * wordsInSentence.length)] || w.word
    const distractors: string[] = []
    const otherWords = allWords.filter(x => x.id !== w.id).slice().sort(() => Math.random() - 0.5)
    for (const ow of otherWords) {
      if (distractors.length >= 3) break
      if (ow.word.toLowerCase() !== answer.toLowerCase()) distractors.push(ow.word)
    }
    while (distractors.length < 3) distractors.push('other_' + distractors.length)
    const options = shuffle([answer, ...distractors.slice(0, 3)])
    return {
      id: 'lc' + i + '-' + w.id,
      prompt: '根据句子内容，选择关键信息：' + cn,
      sentence,
      options,
      answer,
      category: categories[i % categories.length]
    }
  })
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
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
  setTimeout(() => playSentence(), 300)
}

const currentQ = computed(() => (questions.value[index.value] ?? null))
const progress = computed(() => Math.min(100, Math.round((index.value / TOTAL) * 100)))

function playSentence() {
  if (currentQ.value) speak(currentQ.value.sentence, 'us', 0.9)
}

function answer(choice: string) {
  if (feedback.value || finished.value || !currentQ.value) return
  selected.value = choice
  const isCorrect = choice.toLowerCase() === currentQ.value.answer.toLowerCase()
  if (isCorrect) {
    feedback.value = 'correct'
    correctCount.value += 1
    score.value += 10
    vocabularyStore.reviewWord(currentQ.value.id.split('-').slice(1).join('-'), true)
    setTimeout(next, 900)
  } else {
    feedback.value = 'wrong'
    vocabularyStore.reviewWord(currentQ.value.id.split('-').slice(1).join('-'), false)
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
    setTimeout(playSentence, 400)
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
      <h2 class="text-xl font-bold text-slate-800">🎧 听力捕手</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        听一段英文句子，根据所听内容，选择包含的关键信息。<br/>
        可多次重复播放！
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-400 to-purple-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始练习
      </button>
    </div>

    <div v-else-if="!finished && currentQ" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>题目: {{ index + 1 }}/{{ TOTAL }}</span>
        <span>类别: {{ currentQ.category }}</span>
        <span>🏆 {{ score }} | ✓ {{ correctCount }} | ⏱ {{ elapsed }}s</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-indigo-400 to-purple-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div class="rounded-2xl p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 text-center">
        <button
          @click="playSentence"
          class="px-6 py-3 rounded-xl bg-white border border-indigo-300 text-indigo-700 font-semibold hover:bg-indigo-100 shadow"
        >
          🔊 播放 / 再听一次
        </button>
        <div class="text-sm text-slate-500 mt-4">提示：{{ currentQ.prompt }}</div>
        <div v-if="feedback" class="mt-4 text-sm text-slate-700 font-mono italic">"{{ currentQ.sentence }}"</div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          v-for="opt in currentQ.options"
          :key="opt"
          @click="answer(opt)"
          class="p-4 rounded-xl border-2 transition-all text-left"
          :class="{
            'bg-emerald-100 border-emerald-300 text-emerald-800':
              feedback === 'correct' && selected === opt,
            'bg-rose-100 border-rose-300 text-rose-800':
              feedback === 'wrong' && selected === opt,
            'bg-emerald-50 border-emerald-300 text-emerald-700':
              feedback === 'wrong' && opt.toLowerCase() === currentQ.answer.toLowerCase(),
            'bg-white border-slate-200 hover:border-indigo-400': feedback === null
          }"
        >
          <span class="font-semibold">{{ opt }}</span>
        </button>
      </div>

      <div v-if="feedback === 'correct'" class="text-center text-emerald-600 text-sm font-bold">
        ✓ 正确！
      </div>
      <div v-else-if="feedback === 'wrong'" class="text-center text-rose-600 text-sm">
        ✗ 正确答案: <span class="font-bold">{{ currentQ.answer }}</span>
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-4xl mb-3">🏆</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">完成！</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-indigo-50 rounded-xl">
          <div class="text-2xl font-bold text-indigo-600">{{ score }}</div>
          <div class="text-xs text-slate-500">总分</div>
        </div>
        <div class="p-4 bg-purple-50 rounded-xl">
          <div class="text-2xl font-bold text-purple-600">{{ correctCount }}/{{ TOTAL }}</div>
          <div class="text-xs text-slate-500">正确率</div>
        </div>
        <div class="p-4 bg-pink-50 rounded-xl">
          <div class="text-2xl font-bold text-pink-600">{{ elapsed }}s</div>
          <div class="text-xs text-slate-500">用时</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-400 to-purple-500 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
