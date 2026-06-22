<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()

interface SpeechResult {
  word: string
  text: string
  score: number
  distance: number
}

const recognition = ref<unknown>(null)
const isSupported = ref(false)
const isListening = ref(false)
const heardText = ref('')

const words = ref<WordEntry[]>([])
const index = ref(0)
const playerProgress = ref(0)
const aiProgress = ref(0)
const total = 100
const lastResult = ref<SpeechResult | null>(null)
const combo = ref(0)
const bestScore = ref(0)
const started = ref(false)
const finished = ref(false)
const roundsTotal = 10

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length
  const dp: number[] = new Array(b.length + 1)
  for (let j = 0; j <= b.length; j++) dp[j] = j
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j]
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev
      } else {
        dp[j] = Math.min(prev, dp[j - 1], dp[j]) + 1
      }
      prev = temp
    }
  }
  return dp[b.length]
}

function normalize(v: string): string {
  return v.toLowerCase().replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim()
}

function evaluate(word: string, heard: string): SpeechResult {
  const expected = normalize(word)
  const actual = normalize(heard)
  const distance = levenshtein(expected, actual)
  const maxLen = Math.max(expected.length, actual.length)
  const similarity = maxLen === 0 ? 1 : 1 - distance / maxLen
  const score = Math.max(0, Math.min(100, Math.round(similarity * 100)))
  return { word, text: heard, score, distance }
}

async function prepare() {
  words.value = shuffle(await getAllWords()).slice(0, roundsTotal)
}

async function start() {
  await prepare()
  index.value = 0
  playerProgress.value = 0
  aiProgress.value = 0
  lastResult.value = null
  combo.value = 0
  bestScore.value = 0
  started.value = true
  finished.value = false
  setTimeout(() => speak(words.value[0].word, 'us', 0.85), 300)
}

const currentWord = computed(() => (words.value[index.value] ?? null))

function initRecognition() {
  const w = window as unknown as {
    SpeechRecognition?: new () => {
      lang: string
      interimResults: boolean
      onresult: ((ev: unknown) => void) | null
      onerror: ((ev: unknown) => void) | null
      onend: (() => void) | null
      start: () => void
      stop: () => void
    }
    webkitSpeechRecognition?: new () => {
      lang: string
      interimResults: boolean
      onresult: ((ev: unknown) => void) | null
      onerror: ((ev: unknown) => void) | null
      onend: (() => void) | null
      start: () => void
      stop: () => void
    }
  }
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition
  if (!Ctor) {
    isSupported.value = false
    return
  }
  isSupported.value = true
  const r = new Ctor()
  r.lang = 'en-US'
  r.interimResults = true
  r.onresult = (ev: unknown) => {
    const e = ev as { resultIndex: number; results: Array<{ isFinal: boolean; 0: { transcript: string } }> }
    let last = ''
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal || i === e.results.length - 1) last = e.results[i][0].transcript
    }
    heardText.value = last
  }
  r.onerror = () => {
    isListening.value = false
  }
  r.onend = () => {
    isListening.value = false
  }
  recognition.value = r
}

function startListening() {
  if (!recognition.value) return
  heardText.value = ''
  lastResult.value = null
  const r = recognition.value as { start: () => void }
  try {
    r.start()
    isListening.value = true
  } catch {
    // ignore
  }
}

function stopListening() {
  if (!recognition.value) return
  const r = recognition.value as { stop: () => void }
  try {
    r.stop()
  } catch {
    // ignore
  }
  isListening.value = false
  // evaluate
  if (currentWord.value) {
    const result = evaluate(currentWord.value.word, heardText.value || '')
    lastResult.value = result
    bestScore.value = Math.max(bestScore.value, result.score)
    if (result.score >= 60) {
      combo.value += 1
    } else {
      combo.value = 0
    }
    const gain = Math.round(result.score / 10) + (combo.value >= 2 ? Math.min(combo.value, 5) : 0)
    playerProgress.value = Math.min(total, playerProgress.value + gain)
    // AI advance (random between 2 and 7)
    const aiGain = 2 + Math.floor(Math.random() * 6)
    aiProgress.value = Math.min(total, aiProgress.value + aiGain)

    vocabularyStore.reviewWord(currentWord.value.id, result.score >= 70)
    achievementStore.recordPronunciation(result.score)

    setTimeout(nextRound, 1800)
  }
}

function nextRound() {
  index.value += 1
  heardText.value = ''
  lastResult.value = null
  if (index.value >= words.value.length || playerProgress.value >= total || aiProgress.value >= total) {
    finish()
  } else {
    setTimeout(() => speak(words.value[index.value].word, 'us', 0.85), 300)
  }
}

function finish() {
  finished.value = true
  const xp = Math.max(5, playerProgress.value)
  achievementStore.addXP(xp)
}

function playWord() {
  if (currentWord.value) speak(currentWord.value.word, 'us', 0.85)
}

onMounted(() => {
  prepare()
  initRecognition()
})

onUnmounted(() => {
  // no-op
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🎙️ 发音大冒险</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-2">
        听单词发音后，点击麦克风跟读单词。<br/>
        基于 Levenshtein 距离计算发音评分，连续高分将快速冲刺！
      </p>
      <p v-if="!isSupported" class="text-sm text-amber-600 mt-3 mb-4">⚠️ 当前浏览器不支持语音识别，将使用文本输入回退模式。</p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-lime-400 to-green-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始冒险
      </button>
    </div>

    <div v-else-if="!finished && currentWord" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>回合: {{ index + 1 }}/{{ roundsTotal }}</span>
        <span>最佳: {{ bestScore }} | 🔥 {{ combo }}</span>
      </div>

      <div class="space-y-2">
        <div class="flex items-center gap-2">
          <span class="w-12 text-sm text-lime-600 font-semibold">🧑 你</span>
          <div class="flex-1 h-4 rounded-full bg-slate-100 overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-lime-400 to-green-500 transition-all"
              :style="{ width: playerProgress + '%' }"
            ></div>
          </div>
          <span class="text-sm text-slate-700 font-mono w-10 text-right">{{ playerProgress }}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-12 text-sm text-red-600 font-semibold">🤖 AI</span>
          <div class="flex-1 h-4 rounded-full bg-slate-100 overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-red-400 to-rose-500 transition-all"
              :style="{ width: aiProgress + '%' }"
            ></div>
          </div>
          <span class="text-sm text-slate-700 font-mono w-10 text-right">{{ aiProgress }}</span>
        </div>
      </div>

      <div class="rounded-2xl p-6 bg-gradient-to-br from-lime-50 to-green-50 border-2 border-lime-200 text-center">
        <div class="text-2xl font-bold text-slate-800 mb-2">{{ currentWord.word }}</div>
        <div class="text-sm text-slate-500 mb-3">{{ currentWord.phoneticUS }} · {{ currentWord.definitionCN }}</div>
        <button
          @click="playWord"
          class="px-5 py-2 rounded-xl bg-white border border-lime-300 text-lime-700 font-semibold hover:bg-lime-100 shadow"
        >
          🔊 播放标准发音
        </button>
      </div>

      <div class="text-center space-y-3">
        <button
          v-if="!isListening"
          @click="startListening"
          class="px-6 py-4 rounded-2xl bg-gradient-to-r from-lime-500 to-green-600 text-white font-bold shadow-lg text-xl"
        >
          🎤 点我跟读
        </button>
        <button
          v-else
          @click="stopListening"
          class="px-6 py-4 rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold shadow-lg animate-pulse text-xl"
        >
          ⏹ 停止并评分
        </button>
        <div class="text-sm text-slate-500">
          听到: <span class="font-mono text-slate-700">{{ heardText || '(未识别)' }}</span>
        </div>
      </div>

      <div v-if="lastResult" class="rounded-2xl p-4 text-center" :class="lastResult.score >= 70 ? 'bg-emerald-50 border-2 border-emerald-200' : 'bg-amber-50 border-2 border-amber-200'">
        <div class="text-3xl font-bold mb-1" :class="lastResult.score >= 70 ? 'text-emerald-600' : 'text-amber-600'">{{ lastResult.score }}</div>
        <div class="text-xs text-slate-500 mb-2">发音评分 (基于 Levenshtein 距离)</div>
        <div class="text-sm text-slate-700">期望: <span class="font-semibold">{{ lastResult.word }}</span> / 你说: <span class="font-semibold">{{ lastResult.text || '(空)' }}</span></div>
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-5xl mb-3">{{ playerProgress > aiProgress ? '🏆' : playerProgress === aiProgress ? '🤝' : '😭' }}</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">
        {{ playerProgress > aiProgress ? '你赢得冒险！' : playerProgress === aiProgress ? '势均力敌！' : 'AI 暂时领先' }}
      </h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-lime-50 rounded-xl">
          <div class="text-2xl font-bold text-lime-600">{{ playerProgress }}</div>
          <div class="text-xs text-slate-500">你的进度</div>
        </div>
        <div class="p-4 bg-green-50 rounded-xl">
          <div class="text-2xl font-bold text-green-600">{{ bestScore }}</div>
          <div class="text-xs text-slate-500">最佳评分</div>
        </div>
        <div class="p-4 bg-amber-50 rounded-xl">
          <div class="text-2xl font-bold text-amber-600">{{ roundsTotal }}</div>
          <div class="text-xs text-slate-500">总回合</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-lime-400 to-green-500 text-white font-semibold shadow"
      >
        再来一局
      </button>
    </div>
  </div>
</template>
