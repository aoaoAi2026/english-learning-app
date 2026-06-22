<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()

const pool = ref<WordEntry[]>([])
const queue = ref<WordEntry[]>([])
const unknownRepeats = ref<Set<string>>(new Set())
const isFlipped = ref(false)
const started = ref(false)
const finished = ref(false)
const state = ref({ known: 0, unknown: 0, seen: 0 })
const elapsed = ref(0)
let timer: number | null = null
let startTime = 0

const totalPerRound = 10

async function prepare() {
  const all = await getAllWords()
  pool.value = shuffle(all).slice(0, Math.min(totalPerRound, all.length))
  queue.value = [...pool.value]
}

async function start() {
  await prepare()
  started.value = true
  finished.value = false
  isFlipped.value = false
  state.value = { known: 0, unknown: 0, seen: 0 }
  elapsed.value = 0
  startTime = Date.now()
  unknownRepeats.value = new Set()
  if (timer) window.clearInterval(timer)
  timer = window.setInterval(() => {
    elapsed.value = Math.round((Date.now() - startTime) / 1000)
  }, 1000)
}

const currentWord = computed(() => (queue.value.length > 0 ? queue.value[0] : null))
const total = computed(() => pool.value.length)
const progress = computed(() => Math.min(100, Math.round((state.value.seen / Math.max(1, total.value)) * 100)))
const accuracy = computed(() => (state.value.seen === 0 ? 0 : Math.round((state.value.known / state.value.seen) * 100)))

function markKnown() {
  if (!currentWord.value || finished.value) return
  const w = currentWord.value
  vocabularyStore.reviewWord(w.id, true)
  state.value.known++
  state.value.seen++
  nextCard()
}

function markUnknown() {
  if (!currentWord.value || finished.value) return
  const w = currentWord.value
  vocabularyStore.reviewWord(w.id, false)
  state.value.unknown++
  state.value.seen++
  if (!unknownRepeats.value.has(w.id)) {
    unknownRepeats.value.add(w.id)
    queue.value.push(w)
  }
  nextCard()
}

function nextCard() {
  isFlipped.value = false
  queue.value.shift()
  if (queue.value.length === 0) {
    finish()
  }
}

function finish() {
  finished.value = true
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  const xp = Math.max(5, state.value.known * 8 + Math.round(elapsed.value / 10))
  achievementStore.addXP(xp)
}

function playWord() {
  if (currentWord.value) speak(currentWord.value.word, 'us', 0.9)
}

onMounted(() => prepare())
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})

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
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-2xl">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🎴 单词闪卡</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        快速翻转卡片，点击「认识」或「不认识」。<br/>
        不认识的单词会自动重复复习直到掌握。
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow hover:shadow-lg"
      >
        开始学习 ({{ total }} 词)
      </button>
    </div>

    <div v-else-if="!finished && currentWord" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>进度: {{ state.seen }}/{{ total }}</span>
        <span>✓ {{ state.known }} &nbsp; ✗ {{ state.unknown }}</span>
        <span>⏱ {{ formatTime(elapsed) }}</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-blue-400 to-indigo-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div
        class="relative rounded-2xl p-8 min-h-[200px] flex flex-col items-center justify-center cursor-pointer select-none border-2 transition-all"
        :class="isFlipped ? 'bg-amber-50 border-amber-200' : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'"
        @click="isFlipped = !isFlipped"
      >
        <div class="text-center">
          <div class="text-3xl font-bold text-slate-800 mb-2">{{ currentWord.word }}</div>
          <div class="text-sm text-slate-500 mb-3">{{ currentWord.phoneticUS }}</div>
          <button @click.stop="playWord" class="text-blue-500 hover:text-blue-700 text-sm">🔊 播放发音</button>
        </div>
        <div v-if="isFlipped" class="mt-4 text-center pt-4 border-t border-amber-200 w-full">
          <div class="text-lg font-semibold text-slate-700">{{ currentWord.partOfSpeech }}</div>
          <div class="text-xl text-amber-700 font-bold my-2">{{ currentWord.definitionCN }}</div>
          <div v-if="currentWord.exampleSentences && currentWord.exampleSentences[0]" class="text-sm text-slate-500 italic">
            "{{ currentWord.exampleSentences[0].en }}"
          </div>
        </div>
        <div v-else class="mt-4 text-xs text-slate-400">点击卡片查看释义</div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button
          @click="markUnknown"
          class="py-3 rounded-xl bg-rose-100 text-rose-700 font-semibold hover:bg-rose-200 transition"
        >
          ✗ 不认识
        </button>
        <button
          @click="markKnown"
          class="py-3 rounded-xl bg-emerald-100 text-emerald-700 font-semibold hover:bg-emerald-200 transition"
        >
          ✓ 认识
        </button>
      </div>
    </div>

    <div v-else-if="finished" class="text-center py-6">
      <div class="text-4xl mb-3">🎉</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">完成！</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-emerald-50 rounded-xl">
          <div class="text-2xl font-bold text-emerald-600">{{ state.known }}</div>
          <div class="text-xs text-slate-500">认识</div>
        </div>
        <div class="p-4 bg-rose-50 rounded-xl">
          <div class="text-2xl font-bold text-rose-600">{{ state.unknown }}</div>
          <div class="text-xs text-slate-500">不认识</div>
        </div>
        <div class="p-4 bg-blue-50 rounded-xl">
          <div class="text-2xl font-bold text-blue-600">{{ accuracy }}%</div>
          <div class="text-xs text-slate-500">正确率</div>
        </div>
      </div>
      <div class="text-slate-600 mb-6">用时 {{ formatTime(elapsed) }}，获得经验值！</div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
