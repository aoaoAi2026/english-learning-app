<script setup lang="ts">
import { ref, computed, onBeforeUnmount, watch } from 'vue'
import { getAllWords } from '@/services/wordService'
import { stopAudio } from '@/composables/useAudio'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface PuzzleWord {
  id: number
  text: string
  order: number
  placed: boolean
}

const allWords = getAllWords()
const level = ref<'easy' | 'hard'>('easy')
const sessionStarted = ref(false)
const sessionOver = ref(false)
const timeLeft = ref(180)
const qIndex = ref(0)
const sentenceEn = ref('')
const sentenceZh = ref('')
const correctWords = ref<PuzzleWord[]>([])
const shuffledWords = ref<PuzzleWord[]>([])
const placedOrder = ref<number[]>([])
const correctCount = ref(0)
const totalCount = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const EASY_SENTENCES: Array<[string, string]> = [
  ['I like apples.', '我喜欢苹果。'],
  ['She is my sister.', '她是我的姐姐。'],
  ['The cat is black.', '这只猫是黑色的。'],
  ['We go to school.', '我们去上学。'],
  ['He plays football.', '他踢足球。'],
  ['I love my family.', '我爱我的家人。'],
  ['They eat breakfast.', '他们吃早餐。'],
  ['Today is Monday.', '今天是星期一。']
]

function hardSentenceFrom(word: WordEntry): [string, string] | null {
  const ex = word.exampleSentences?.[0]
  if (!ex) return null
  const tokens = ex.en.split(' ').filter((t) => t.trim().length > 0)
  if (tokens.length < 5) return null
  return [ex.en, ex.zh]
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildPuzzle(sentence: string, zh: string) {
  const tokens = sentence.replace(/[,.!?]/g, '').split(' ').filter((t) => t.trim().length > 0)
  correctWords.value = tokens.map((t, i) => ({ id: i, text: t, order: i, placed: false }))
  shuffledWords.value = shuffle(correctWords.value).map((w) => ({ ...w, placed: false }))
  placedOrder.value = []
  sentenceEn.value = sentence
  sentenceZh.value = zh
}

function nextQuestion() {
  if (level.value === 'easy') {
    const picks = shuffle(EASY_SENTENCES).slice(0, 5)
    totalCount.value = picks.length
    if (qIndex.value < picks.length) {
      const [en, zh] = picks[qIndex.value]
      buildPuzzle(en, zh)
    }
  } else {
    const candidate = allWords.find((w) => w.exampleSentences?.[0]?.en.split(' ').length >= 5)
    if (candidate) {
      const pool = shuffle(allWords.filter((w) => hardSentenceFrom(w)))
      const picks = pool.slice(0, 5).map((w) => hardSentenceFrom(w)!)
      totalCount.value = picks.length
      if (qIndex.value < picks.length) {
        const [en, zh] = picks[qIndex.value]
        buildPuzzle(en, zh)
      }
    } else {
      const picks = shuffle(EASY_SENTENCES).slice(0, 5)
      totalCount.value = picks.length
      if (qIndex.value < picks.length) {
        const [en, zh] = picks[qIndex.value]
        buildPuzzle(en, zh)
      }
    }
  }
}

function startGame() {
  qIndex.value = 0
  correctCount.value = 0
  timeLeft.value = 180
  sessionStarted.value = true
  sessionOver.value = false
  nextQuestion()
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) endGame()
  }, 1000)
}

function endGame() {
  sessionOver.value = true
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function placeWord(word: PuzzleWord) {
  if (word.placed) return
  word.placed = true
  placedOrder.value.push(word.id)
}

function undoPlace() {
  if (placedOrder.value.length === 0) return
  const lastId = placedOrder.value.pop()!
  const w = shuffledWords.value.find((x) => x.id === lastId)
  if (w) w.placed = false
}

const placedText = computed(() => placedOrder.value.map((id) => correctWords.value.find((w) => w.id === id)?.text).join(' '))
const isComplete = computed(() => placedOrder.value.length === correctWords.value.length && correctWords.value.length > 0)
const isCorrect = computed(() => {
  if (!isComplete.value) return false
  return placedOrder.value.every((id, idx) => id === idx)
})

function check() {
  if (!isComplete.value) return
  if (isCorrect.value) {
    correctCount.value++
  }
  setTimeout(() => {
    if (qIndex.value + 1 >= totalCount.value) {
      endGame()
    } else {
      qIndex.value++
      nextQuestion()
    }
  }, 1200)
}

watch(isComplete, (v) => {
  if (v && !sessionOver.value) {
    // auto-check after short delay
    setTimeout(() => check(), 200)
  }
})

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

const score = computed(() => correctCount.value * 30 + Math.max(0, timeLeft.value))

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  stopAudio()
})
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🧩 句子拼图</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-cyan-600 mb-1">🎯 挑战完成</p>
        <p class="text-slate-600">
          正确完成 <b>{{ correctCount }}</b> / {{ totalCount }} 句 · 剩余时间 <b>{{ timeLeft }}s</b>
        </p>
        <p class="text-slate-500 text-sm mt-1">得分 ⭐ {{ score }}</p>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">难度：</label>
        <div class="flex gap-2">
          <button
            @click="level = 'easy'"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="level === 'easy' ? 'bg-cyan-500 text-white' : 'bg-slate-100 text-slate-600'"
          >
            小学 · 简单句
          </button>
          <button
            @click="level = 'hard'"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="level === 'hard' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600'"
          >
            初中 · 复合句
          </button>
        </div>
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再来一局' : '▶ 开始挑战' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">{{ qIndex + 1 }} / {{ totalCount }}</span>
        <div class="flex gap-3">
          <span class="text-cyan-600 font-semibold">✓ {{ correctCount }}</span>
          <span class="text-indigo-600 font-mono font-bold">⏱ {{ formatTime(timeLeft) }}</span>
        </div>
      </div>

      <div class="bg-gradient-to-br from-cyan-50 to-blue-100 rounded-xl p-4 text-center">
        <p class="text-sm text-slate-500 mb-1">中文提示：</p>
        <p class="text-base font-semibold text-slate-800">{{ sentenceZh }}</p>
      </div>

      <div class="min-h-[60px] p-3 bg-slate-50 rounded-xl flex flex-wrap gap-2 items-center">
        <template v-if="placedOrder.length > 0">
          <span
            v-for="id in placedOrder"
            :key="'placed-' + id"
            class="px-3 py-2 rounded-lg text-sm font-semibold bg-cyan-100 text-cyan-700"
          >
            {{ correctWords.find((w) => w.id === id)?.text }}
          </span>
        </template>
        <span v-else class="text-slate-400 text-sm">↑ 点击下方单词，按正确顺序排列</span>
      </div>

      <div class="flex flex-wrap gap-2 justify-center">
        <button
          v-for="w in shuffledWords"
          :key="w.id"
          @click="placeWord(w)"
          :disabled="w.placed"
          class="px-4 py-2 rounded-xl font-semibold text-sm transition-all"
          :class="
            w.placed
              ? 'bg-slate-200 text-slate-400 opacity-40 cursor-default'
              : 'bg-white border-2 border-cyan-300 text-slate-700 hover:bg-cyan-50 shadow-sm'
          "
        >
          {{ w.text }}
        </button>
      </div>

      <div class="flex gap-2">
        <button
          @click="undoPlace"
          class="flex-1 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-sm font-semibold"
        >
          ⟲ 撤回
        </button>
        <button
          v-if="isComplete && !isCorrect"
          @click="
            () => {
              shuffledWords.forEach((w) => (w.placed = false))
              placedOrder = []
            }
          "
          class="flex-1 py-2 bg-orange-200 hover:bg-orange-300 text-orange-800 rounded-xl text-sm font-semibold"
        >
          🔄 重置
        </button>
      </div>

      <div
        v-if="isComplete"
        class="text-center py-3 rounded-xl font-semibold"
        :class="isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
      >
        {{ isCorrect ? '✅ 正确！"' + placedText + '"' : '❌ 再试一次："' + placedText + '"' }}
      </div>
    </div>
  </div>
</template>
