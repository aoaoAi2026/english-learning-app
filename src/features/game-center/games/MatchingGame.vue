<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords } from '@/services/wordService'
import { useVocabularyStore } from '@/stores/vocabulary'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const vocabularyStore = useVocabularyStore()
const achievementStore = useAchievementStore()

interface Card {
  id: number
  pairId: string
  kind: 'word' | 'cn'
  text: string
  wordId: string
  flipped: boolean
  matched: boolean
}

const cards = ref<Card[]>([])
const firstSelected = ref<number | null>(null)
const secondSelected = ref<number | null>(null)
const busy = ref(false)
const score = ref(0)
const mistakes = ref(0)
const timeLeft = ref(90)
const started = ref(false)
const finished = ref(false)
let timer: number | null = null

const PAIRS = 6

async function prepare() {
  const all = await getAllWords()
  const shuffled = all.slice().sort(() => Math.random() - 0.5).slice(0, PAIRS)
  const arr: Card[] = []
  shuffled.forEach((w: WordEntry, idx: number) => {
    arr.push({ id: idx * 2, pairId: w.id, kind: 'word', text: w.word, wordId: w.id, flipped: false, matched: false })
    arr.push({ id: idx * 2 + 1, pairId: w.id, kind: 'cn', text: w.definitionCN, wordId: w.id, flipped: false, matched: false })
  })
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  cards.value = arr
}

async function start() {
  await prepare()
  firstSelected.value = null
  secondSelected.value = null
  busy.value = false
  score.value = 0
  mistakes.value = 0
  timeLeft.value = 90
  started.value = true
  finished.value = false
  if (timer) window.clearInterval(timer)
  timer = window.setInterval(() => {
    timeLeft.value -= 1
    if (timeLeft.value <= 0) finish(false)
  }, 1000)
}

const progress = computed(() => {
  if (!cards.value.length) return 0
  const matched = cards.value.filter(c => c.matched).length
  return Math.round((matched / cards.value.length) * 100)
})

const remaining = computed(() => cards.value.filter(c => !c.matched).length)

function pick(card: Card) {
  if (busy.value || finished.value || card.matched || card.flipped) return
  card.flipped = true
  if (firstSelected.value === null) {
    firstSelected.value = card.id
    return
  }
  secondSelected.value = card.id
  busy.value = true
  const a = cards.value.find(c => c.id === firstSelected.value)
  const b = cards.value.find(c => c.id === secondSelected.value)
  if (a && b && a.pairId === b.pairId && a.kind !== b.kind) {
    setTimeout(() => {
      a.matched = true
      b.matched = true
      score.value += 10
      vocabularyStore.reviewWord(a.wordId, true)
      firstSelected.value = null
      secondSelected.value = null
      busy.value = false
      if (remaining.value === 0) finish(true)
    }, 500)
  } else {
    mistakes.value += 1
    if (a) vocabularyStore.reviewWord(a.wordId, false)
    setTimeout(() => {
      if (a) a.flipped = false
      if (b) b.flipped = false
      firstSelected.value = null
      secondSelected.value = null
      busy.value = false
    }, 900)
  }
}

function finish(completed: boolean) {
  finished.value = true
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  const xp = Math.max(5, score.value + (completed ? Math.min(timeLeft.value, 60) : 0))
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
      <h2 class="text-xl font-bold text-slate-800">🔗 单词连连看</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        点击卡片，匹配英文单词与中文释义。<br/>
        限时 90 秒，全部匹配即可通关！
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始游戏
      </button>
    </div>

    <div v-else-if="!finished" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>🏆 {{ score }}</span>
        <span>错误: {{ mistakes }}</span>
        <span>⏱ {{ timeLeft }}s</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-pink-400 to-rose-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div class="grid grid-cols-3 sm:grid-cols-4 gap-3">
        <button
          v-for="card in cards"
          :key="card.id"
          @click="pick(card)"
          class="min-h-[80px] rounded-xl border-2 p-3 text-center transition-all font-semibold"
          :class="{
            'bg-emerald-100 border-emerald-300 text-emerald-700 scale-95': card.matched,
            'bg-amber-50 border-amber-300 text-amber-800': card.flipped && !card.matched,
            'bg-gradient-to-br from-pink-100 to-rose-100 border-pink-200 text-pink-700 hover:shadow-md': !card.flipped && !card.matched
          }"
          :disabled="card.matched"
        >
          <span v-if="card.flipped || card.matched" class="text-sm">{{ card.text }}</span>
          <span v-else class="text-2xl">❓</span>
        </button>
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-4xl mb-3">🎊</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">{{ remaining === 0 ? '全部匹配！' : '时间到！' }}</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-pink-50 rounded-xl">
          <div class="text-2xl font-bold text-pink-600">{{ score }}</div>
          <div class="text-xs text-slate-500">分数</div>
        </div>
        <div class="p-4 bg-rose-50 rounded-xl">
          <div class="text-2xl font-bold text-rose-600">{{ mistakes }}</div>
          <div class="text-xs text-slate-500">错误次数</div>
        </div>
        <div class="p-4 bg-amber-50 rounded-xl">
          <div class="text-2xl font-bold text-amber-600">{{ 90 - timeLeft }}s</div>
          <div class="text-xs text-slate-500">用时</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-rose-500 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
