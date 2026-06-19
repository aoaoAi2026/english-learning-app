<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getAllWords } from '@/services/wordService'
import { playText, stopAudio } from '@/composables/useAudio'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface CardStats {
  known: number
  unknown: number
}

const allWords = getAllWords()
const grade = ref<number | 'all'>('all')
const timedMode = ref(false)
const timeLeft = ref(120)
const sessionStarted = ref(false)
const sessionOver = ref(false)
const cardIndex = ref(0)
const isFlipped = ref(false)
const cards = ref<WordEntry[]>([])
const stats = ref<CardStats>({ known: 0, unknown: 0 })
const mastery = ref<Record<string, number>>({})

let timer: ReturnType<typeof setInterval> | null = null

const pool = computed(() => {
  if (grade.value === 'all') return allWords
  return allWords.filter((w) => w.gradeLevel === grade.value)
})

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function pickByMastery(source: WordEntry[]): WordEntry[] {
  const scored = source.map((w) => {
    const m = mastery.value[w.id] ?? 0
    const base = 1 + (3 - m)
    return { w, weight: base + Math.random() }
  })
  scored.sort((a, b) => b.weight - a.weight)
  return scored.slice(0, Math.min(20, scored.length)).map((x) => x.w)
}

function startSession() {
  stats.value = { known: 0, unknown: 0 }
  cards.value = shuffle(pickByMastery(pool.value))
  cardIndex.value = 0
  isFlipped.value = false
  sessionStarted.value = true
  sessionOver.value = false
  if (timedMode.value) {
    timeLeft.value = 120
    timer = setInterval(() => {
      timeLeft.value--
      if (timeLeft.value <= 0) {
        endSession()
      }
    }, 1000)
  }
}

function endSession() {
  sessionOver.value = true
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function flipCard() {
  isFlipped.value = !isFlipped.value
}

function mark(known: boolean) {
  const card = cards.value[cardIndex.value]
  if (!card) return
  const prev = mastery.value[card.id] ?? 2
  if (known) {
    stats.value.known++
    mastery.value[card.id] = Math.min(5, prev + 1)
  } else {
    stats.value.unknown++
    mastery.value[card.id] = Math.max(0, prev - 1)
  }
  next()
}

function next() {
  isFlipped.value = false
  if (cardIndex.value + 1 >= cards.value.length) {
    if (timedMode.value && timeLeft.value > 0) {
      cards.value = shuffle(pickByMastery(pool.value))
      cardIndex.value = 0
      return
    }
    endSession()
    return
  }
  cardIndex.value++
}

function playWord(word: string) {
  playText(word, 0.9, 'us')
}

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

const currentCard = computed(() => cards.value[cardIndex.value])
const example = computed(() => currentCard.value?.exampleSentences?.[0])
const totalScore = computed(() => stats.value.known * 10 - stats.value.unknown * 2)

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  stopAudio()
})
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🎴 单词闪卡</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-indigo-600 mb-1">🏆 本轮完成</p>
        <p class="text-slate-600">认识 <b>{{ stats.known }}</b> 张 · 不认识 <b>{{ stats.unknown }}</b> 张</p>
        <p class="text-slate-500 text-sm mt-1">得分: {{ totalScore }}</p>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">选择年级：</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="g in ['all', 3, 4, 5, 6, 7, 8, 9]"
            :key="String(g)"
            @click="grade = g as number | 'all'"
            class="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
            :class="grade === g ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ g === 'all' ? '全部' : `G${g}` }}
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <input id="flash-timed" v-model="timedMode" type="checkbox" class="w-4 h-4" />
        <label for="flash-timed" class="text-sm text-slate-700">计时挑战模式（2 分钟）</label>
      </div>

      <button
        @click="startSession"
        class="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再来一轮' : '▶ 开始学习' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">
          进度: {{ cardIndex + 1 }} / {{ cards.length }}
        </span>
        <div class="flex gap-3">
          <span class="text-green-600 font-semibold">✓ {{ stats.known }}</span>
          <span class="text-red-500 font-semibold">✗ {{ stats.unknown }}</span>
          <span v-if="timedMode" class="text-indigo-600 font-mono font-bold">⏱ {{ formatTime(timeLeft) }}</span>
        </div>
      </div>

      <div
        v-if="currentCard"
        @click="flipCard"
        class="relative mx-auto cursor-pointer rounded-xl min-h-64 flex flex-col items-center justify-center select-none transition-transform hover:scale-[1.02]"
        :class="isFlipped ? 'bg-gradient-to-br from-green-50 to-emerald-100' : 'bg-gradient-to-br from-blue-50 to-indigo-100'"
      >
        <div :class="['transition-all duration-500 w-full text-center p-4', isFlipped ? 'rotate-y-180' : '']">
          <template v-if="!isFlipped">
            <p class="text-4xl font-bold text-slate-800 mb-2">{{ currentCard.word }}</p>
            <p class="text-sm text-slate-500 mb-3">{{ currentCard.phoneticUS }}</p>
            <button
              @click.stop="playWord(currentCard.word)"
              class="px-4 py-1.5 bg-white rounded-full text-sm text-blue-600 shadow hover:shadow-md"
            >
              🔊 播放发音
            </button>
            <p class="mt-4 text-xs text-slate-400">点击卡片查看中文</p>
          </template>
          <template v-else>
            <p class="text-3xl font-bold text-emerald-600 mb-2">{{ currentCard.definitionCN }}</p>
            <p class="text-sm text-slate-500 mb-3">{{ currentCard.word }} · {{ currentCard.partOfSpeech }}</p>
            <div v-if="example" class="px-3 py-2 bg-white/70 rounded-lg text-sm text-slate-600 max-w-md">
              <p class="italic">"{{ example.en }}"</p>
              <p class="text-xs text-slate-400 mt-1">{{ example.zh }}</p>
            </div>
            <p class="mt-3 text-xs text-slate-400">点击卡片翻回</p>
          </template>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button
          @click="mark(false)"
          class="py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-semibold"
        >
          😕 不认识
        </button>
        <button
          @click="mark(true)"
          class="py-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl font-semibold"
        >
          😊 认识
        </button>
      </div>
    </div>
  </div>
</template>
