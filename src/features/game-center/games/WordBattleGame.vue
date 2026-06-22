<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()

interface Round {
  id: string
  word: WordEntry
  options: string[]
  answer: string
}

const rounds = ref<Round[]>([])
const index = ref(0)
const playerScore = ref(0)
const aiScore = ref(0)
const combo = ref(0)
const timeLeft = ref(10)
const selected = ref<string | null>(null)
const feedback = ref<'correct' | 'wrong' | 'timeout' | null>(null)
const started = ref(false)
const finished = ref(false)
const aiChoice = ref<string | null>(null)
let timer: number | null = null
let roundTimer: number | null = null

const TOTAL = 8
const ROUND_SECONDS = 10

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

async function buildRounds(): Promise<Round[]> {
  const allWords = await getAllWords()
  const pool = allWords.slice().sort(() => Math.random() - 0.5).slice(0, TOTAL)
  return pool.map((w) => {
    const distractors = allWords
      .filter(x => x.id !== w.id)
      .slice()
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(x => x.word)
    const options = shuffle([w.word, ...distractors])
    return {
      id: 'wb-' + w.id,
      word: w,
      options,
      answer: w.word
    }
  })
}

async function prepare() {
  rounds.value = await buildRounds()
}

function start() {
  prepare()
  index.value = 0
  playerScore.value = 0
  aiScore.value = 0
  combo.value = 0
  selected.value = null
  feedback.value = null
  aiChoice.value = null
  started.value = true
  finished.value = false
  if (timer) window.clearInterval(timer)
  if (roundTimer) window.clearInterval(roundTimer)
  startRound()
}

const currentRound = computed(() => (rounds.value[index.value] ?? null))
const progress = computed(() => Math.min(100, Math.round((index.value / TOTAL) * 100)))

function startRound() {
  selected.value = null
  feedback.value = null
  aiChoice.value = null
  timeLeft.value = ROUND_SECONDS
  setTimeout(() => {
    if (currentRound.value) speak(currentRound.value.answer, 'us', 0.85)
  }, 250)

  // AI picks after a random time between 2s and 7s
  const aiDelay = 2000 + Math.floor(Math.random() * 5000)
  roundTimer = window.setTimeout(() => {
    if (!currentRound.value || feedback.value) return
    const aiCorrect = Math.random() < 0.75
    aiChoice.value = aiCorrect
      ? currentRound.value.answer
      : currentRound.value.options[Math.floor(Math.random() * currentRound.value.options.length)]
  }, aiDelay)

  timer = window.setInterval(() => {
    timeLeft.value -= 1
    if (timeLeft.value <= 0) {
      if (timer) window.clearInterval(timer)
      handleTimeout()
    }
  }, 1000)
}

function handleTimeout() {
  if (feedback.value) return
  feedback.value = 'timeout'
  if (roundTimer) window.clearInterval(roundTimer)
  aiScore.value += 5
  vocabularyStore.reviewWord(currentRound.value.word.id, false)
  setTimeout(nextRound, 1500)
}

function answer(choice: string) {
  if (feedback.value || !currentRound.value) return
  selected.value = choice
  if (timer) window.clearInterval(timer)
  if (roundTimer) window.clearInterval(roundTimer)
  const isCorrect = choice.toLowerCase() === currentRound.value.answer.toLowerCase()
  if (isCorrect) {
    feedback.value = 'correct'
    combo.value += 1
    const base = 10
    const bonus = Math.min(combo.value - 1, 5) * 2
    const timeBonus = Math.min(timeLeft.value, 5)
    playerScore.value += base + bonus + timeBonus
    vocabularyStore.reviewWord(currentRound.value.word.id, true)
  } else {
    feedback.value = 'wrong'
    combo.value = 0
    aiScore.value += 8
    vocabularyStore.reviewWord(currentRound.value.word.id, false)
  }
  setTimeout(nextRound, 1500)
}

function nextRound() {
  index.value += 1
  if (index.value >= rounds.value.length) {
    finish()
  } else {
    startRound()
  }
}

function finish() {
  finished.value = true
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  if (roundTimer) {
    window.clearInterval(roundTimer)
    roundTimer = null
  }
  const xp = Math.max(5, playerScore.value)
  achievementStore.addXP(xp)
}

function playWord() {
  if (currentRound.value) speak(currentRound.value.answer, 'us', 0.85)
}

onMounted(() => prepare())
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
  if (roundTimer) window.clearInterval(roundTimer)
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">⚔️ 单词大作战</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        听单词发音，快速选择正确的单词。<br/>
        连续答对可加速加分，挑战 AI 对手！
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始对战
      </button>
    </div>

    <div v-else-if="!finished && currentRound" class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-orange-600 font-semibold">🧑 你: {{ playerScore }}</span>
        <span>题目: {{ index + 1 }}/{{ TOTAL }}</span>
        <span class="text-red-600 font-semibold">🤖 AI: {{ aiScore }}</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-orange-400 to-red-500 transition-all"
          :style="{ width: progress + '%' }"
        ></div>
      </div>

      <div class="flex items-center justify-between text-sm">
        <span>⏱ 剩余:
          <span :class="timeLeft <= 3 ? 'text-red-600 font-bold' : 'text-slate-700'">{{ timeLeft }}s</span>
        </span>
        <span v-if="combo >= 2" class="text-orange-600 font-bold">🔥 连击 x{{ combo }}</span>
      </div>

      <div class="rounded-2xl p-6 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 text-center">
        <button
          @click="playWord"
          class="px-6 py-3 rounded-xl bg-white border border-orange-300 text-orange-700 font-semibold hover:bg-orange-100 shadow"
        >
          🔊 再听一遍
        </button>
        <div class="text-sm text-slate-500 mt-3">释义: {{ currentRound.word.definitionCN }}</div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="opt in currentRound.options"
          :key="opt"
          @click="answer(opt)"
          class="p-4 rounded-xl border-2 transition-all text-left"
          :class="{
            'bg-emerald-100 border-emerald-300 text-emerald-800':
              (feedback === 'correct' || feedback === 'wrong' || feedback === 'timeout') && opt.toLowerCase() === currentRound.answer.toLowerCase(),
            'bg-rose-100 border-rose-300 text-rose-800':
              feedback === 'wrong' && selected === opt,
            'bg-white border-slate-200 hover:border-orange-400': feedback === null
          }"
        >
          <span class="font-semibold">{{ opt }}</span>
          <span v-if="aiChoice && aiChoice === opt" class="block text-xs text-red-600 mt-1">🤖 AI 选</span>
        </button>
      </div>

      <div v-if="feedback === 'correct'" class="text-center text-emerald-600 text-sm font-bold">
        ✓ 答对了！正确答案: {{ currentRound.answer }}
      </div>
      <div v-else-if="feedback === 'wrong'" class="text-center text-rose-600 text-sm">
        ✗ 答错了！正确答案: {{ currentRound.answer }}
      </div>
      <div v-else-if="feedback === 'timeout'" class="text-center text-rose-600 text-sm">
        ⏰ 超时！正确答案: {{ currentRound.answer }}
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-5xl mb-3">{{ playerScore > aiScore ? '🏆' : playerScore === aiScore ? '🤝' : '😭' }}</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">
        {{ playerScore > aiScore ? '你赢了！' : playerScore === aiScore ? '平局！' : 'AI 获胜' }}
      </h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-orange-50 rounded-xl">
          <div class="text-2xl font-bold text-orange-600">{{ playerScore }}</div>
          <div class="text-xs text-slate-500">你的分数</div>
        </div>
        <div class="p-4 bg-red-50 rounded-xl">
          <div class="text-2xl font-bold text-red-600">{{ aiScore }}</div>
          <div class="text-xs text-slate-500">AI 分数</div>
        </div>
        <div class="p-4 bg-yellow-50 rounded-xl">
          <div class="text-2xl font-bold text-yellow-600">{{ Math.max(0, playerScore - aiScore) }}</div>
          <div class="text-xs text-slate-500">差距</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 to-red-500 text-white font-semibold shadow"
      >
        再来一局
      </button>
    </div>
  </div>
</template>
