<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()

const words = ref<WordEntry[]>([])
const index = ref(0)
const input = ref('')
const lives = ref(3)
const score = ref(0)
const combo = ref(0)
const feedback = ref<'correct' | 'wrong' | null>(null)
const started = ref(false)
const finished = ref(false)
const elapsed = ref(0)
let timer: number | null = null
let startTime = 0

const TOTAL = 10

const currentWord = computed(() => (words.value[index.value] ?? null))
const progress = computed(() => Math.min(100, Math.round((index.value / TOTAL) * 100)))

async function prepare() {
  const all = (await getAllWords()).filter(w => w.word.length >= 3 && w.word.length <= 10)
  words.value = shuffle(all).slice(0, TOTAL)
}

async function start() {
  await prepare()
  index.value = 0
  input.value = ''
  lives.value = 3
  score.value = 0
  combo.value = 0
  feedback.value = null
  started.value = true
  finished.value = false
  elapsed.value = 0
  startTime = Date.now()
  if (timer) window.clearInterval(timer)
  timer = window.setInterval(() => {
    elapsed.value = Math.round((Date.now() - startTime) / 1000)
  }, 1000)
  setTimeout(() => playWord(), 300)
}

function playWord() {
  if (currentWord.value) speak(currentWord.value.word, 'us', 0.85)
}

function submit() {
  if (!currentWord.value || finished.value || !started.value) return
  const correct = input.value.trim().toLowerCase() === currentWord.value.word.toLowerCase()
  if (correct) {
    feedback.value = 'correct'
    combo.value += 1
    const base = 10
    const bonus = Math.min(combo.value - 1, 5) * 2
    score.value += base + bonus
    vocabularyStore.reviewWord(currentWord.value.id, true)
    setTimeout(next, 600)
  } else {
    feedback.value = 'wrong'
    lives.value -= 1
    combo.value = 0
    vocabularyStore.reviewWord(currentWord.value.id, false)
    if (lives.value <= 0) {
      setTimeout(finish, 800)
    } else {
      setTimeout(() => {
        feedback.value = null
        input.value = ''
      }, 800)
    }
  }
}

function next() {
  feedback.value = null
  input.value = ''
  index.value += 1
  if (index.value >= words.value.length) {
    finish()
  } else {
    setTimeout(playWord, 200)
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

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') submit()
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

onMounted(() => prepare())
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-2xl">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🐝 拼写蜜蜂</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        听单词发音，输入正确拼写。<br/>
        3 次错误机会，连续答对有加分！
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始拼写
      </button>
    </div>

    <div v-else-if="!finished && currentWord" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>题目: {{ index + 1 }}/{{ TOTAL }}</span>
        <span>❤️ {{ '❤'.repeat(lives) }}{{ '·'.repeat(3 - lives) }}</span>
        <span>⏱ {{ formatTime(elapsed) }} | 🏆 {{ score }}</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div
        class="rounded-2xl p-8 min-h-[180px] flex flex-col items-center justify-center border-2 transition-all"
        :class="{
          'bg-emerald-50 border-emerald-300': feedback === 'correct',
          'bg-rose-50 border-rose-300 animate-pulse': feedback === 'wrong',
          'bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200': feedback === null
        }"
      >
        <div class="text-sm text-slate-500 mb-2">{{ currentWord.partOfSpeech }}</div>
        <div class="text-lg text-slate-700 mb-4 text-center">{{ currentWord.definitionCN }}</div>
        <button
          @click="playWord"
          class="px-6 py-3 rounded-xl bg-white border border-orange-300 text-orange-600 font-semibold hover:bg-orange-50 shadow"
        >
          🔊 再听一遍
        </button>
        <div v-if="combo >= 2" class="mt-3 text-sm font-bold text-orange-600">🔥 连击 x{{ combo }}</div>
      </div>

      <div class="flex gap-2">
        <input
          v-model="input"
          @keydown="onKeydown"
          type="text"
          placeholder="输入拼写..."
          class="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-orange-400 outline-none text-lg text-center font-mono"
          autofocus
        />
        <button
          @click="submit"
          class="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold shadow"
        >
          提交
        </button>
      </div>

      <div v-if="feedback === 'wrong'" class="text-center text-rose-600 text-sm">
        ✗ 正确答案: <span class="font-bold">{{ currentWord.word }}</span>
      </div>
      <div v-else-if="feedback === 'correct'" class="text-center text-emerald-600 text-sm font-bold">
        ✓ 答对了！
      </div>
    </div>

    <div v-else-if="finished" class="text-center py-6">
      <div class="text-4xl mb-3">🏆</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">完成！</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-yellow-50 rounded-xl">
          <div class="text-2xl font-bold text-yellow-600">{{ score }}</div>
          <div class="text-xs text-slate-500">总分</div>
        </div>
        <div class="p-4 bg-rose-50 rounded-xl">
          <div class="text-2xl font-bold text-rose-600">{{ lives }}/3</div>
          <div class="text-xs text-slate-500">剩余生命</div>
        </div>
        <div class="p-4 bg-orange-50 rounded-xl">
          <div class="text-2xl font-bold text-orange-600">{{ formatTime(elapsed) }}</div>
          <div class="text-xs text-slate-500">用时</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
