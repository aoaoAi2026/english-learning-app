<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getAllWords } from '@/services/wordService'
import { stopAudio } from '@/composables/useAudio'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface Tile {
  id: string
  wordId: string
  label: string
  kind: 'en' | 'zh'
  matched: boolean
}

const allWords = getAllWords()
const grade = ref<number | 'all'>('all')
const pairCount = ref(8)
const timeLimit = ref(90)
const tiles = ref<Tile[]>([])
const selected = ref<string[]>([])
const matchedPairs = ref(0)
const totalPairs = ref(0)
const mistakes = ref(0)
const timeLeft = ref(90)
const gameOn = ref(false)
const gameOver = ref(false)
const justMatched = ref(false)

let timer: ReturnType<typeof setInterval> | null = null

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const pool = computed(() => {
  if (grade.value === 'all') return allWords
  return allWords.filter((w) => w.gradeLevel === grade.value)
})

function buildTiles(words: WordEntry[]): Tile[] {
  const t: Tile[] = []
  words.forEach((w, idx) => {
    t.push({ id: `en-${idx}-${w.id}`, wordId: w.id, label: w.word, kind: 'en', matched: false })
    t.push({ id: `zh-${idx}-${w.id}`, wordId: w.id, label: w.definitionCN, kind: 'zh', matched: false })
  })
  return shuffle(t)
}

function startGame() {
  const picks = shuffle(pool.value).slice(0, pairCount.value)
  tiles.value = buildTiles(picks)
  selected.value = []
  matchedPairs.value = 0
  totalPairs.value = picks.length
  mistakes.value = 0
  timeLeft.value = timeLimit.value
  gameOn.value = true
  gameOver.value = false
  if (timer) clearInterval(timer)
  timer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) endGame()
  }, 1000)
}

function endGame() {
  gameOn.value = false
  gameOver.value = true
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function clickTile(tile: Tile) {
  if (!gameOn.value || tile.matched) return
  if (selected.value.includes(tile.id)) return
  if (selected.value.length >= 2) return
  selected.value.push(tile.id)
  if (selected.value.length === 2) {
    const [a, b] = selected.value.map((id) => tiles.value.find((t) => t.id === id)!)
    if (a.wordId === b.wordId && a.kind !== b.kind) {
      justMatched.value = true
      setTimeout(() => {
        a.matched = true
        b.matched = true
        matchedPairs.value++
        selected.value = []
        justMatched.value = false
        if (matchedPairs.value >= totalPairs.value) endGame()
      }, 350)
    } else {
      mistakes.value++
      setTimeout(() => {
        selected.value = []
      }, 700)
    }
  }
}

function isSelected(id: string) {
  return selected.value.includes(id)
}

const score = computed(() => {
  const base = matchedPairs.value * 50
  const penalty = mistakes.value * 5
  const timeBonus = Math.max(0, timeLeft.value * 2)
  return Math.max(0, base - penalty + timeBonus)
})

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  stopAudio()
})
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🔗 连连看</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!gameOn && !gameOver" class="space-y-4">
      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">选择年级：</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="g in ['all', 3, 4, 5, 6, 7, 8, 9]"
            :key="String(g)"
            @click="grade = g as number | 'all'"
            class="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
            :class="grade === g ? 'bg-pink-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ g === 'all' ? '全部' : `G${g}` }}
          </button>
        </div>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">难度（对数）：{{ pairCount }}</label>
        <input v-model.number="pairCount" type="range" min="4" max="12" step="2" class="w-full" />
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">时间限制（秒）：{{ timeLimit }}</label>
        <input v-model.number="timeLimit" type="range" min="30" max="180" step="15" class="w-full" />
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-xl font-semibold"
      >
        ▶ 开始游戏
      </button>
    </div>

    <div v-else-if="gameOver" class="space-y-4 text-center">
      <div class="p-4 bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl">
        <p class="text-2xl font-bold text-rose-600 mb-1">🎉 游戏结束</p>
        <p class="text-slate-600">
          匹配 <b>{{ matchedPairs }} / {{ totalPairs }}</b> · 错误 <b>{{ mistakes }}</b> 次
        </p>
        <p class="text-slate-500 text-sm mt-1">得分 ⭐ {{ score }}</p>
      </div>
      <button
        @click="gameOver = false"
        class="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-xl font-semibold"
      >
        🔄 再来一局
      </button>
    </div>

    <div v-else class="space-y-3">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">已匹配: {{ matchedPairs }} / {{ totalPairs }}</span>
        <div class="flex gap-3">
          <span class="text-rose-500">✗ {{ mistakes }}</span>
          <span class="text-indigo-600 font-mono font-bold">⏱ {{ formatTime(timeLeft) }}</span>
        </div>
      </div>

      <div class="grid grid-cols-4 gap-2">
        <button
          v-for="tile in tiles"
          :key="tile.id"
          @click="clickTile(tile)"
          :disabled="tile.matched"
          class="min-h-[70px] p-2 rounded-xl text-sm font-semibold transition-all duration-200 select-none"
          :class="[
            tile.matched
              ? 'bg-green-100 text-green-700 opacity-50 cursor-default'
              : isSelected(tile.id)
                ? tile.kind === 'en'
                  ? 'bg-pink-500 text-white ring-2 ring-pink-300 scale-105'
                  : 'bg-rose-500 text-white ring-2 ring-rose-300 scale-105'
                : tile.kind === 'en'
                  ? 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                  : 'bg-rose-100 text-rose-700 hover:bg-rose-200',
            justMatched && isSelected(tile.id) ? 'animate-pulse' : ''
          ]"
        >
          {{ tile.label }}
        </button>
      </div>
    </div>
  </div>
</template>
