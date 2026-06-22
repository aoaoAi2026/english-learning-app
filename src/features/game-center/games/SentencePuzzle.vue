<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getAllWords, speak } from '@/services/wordService'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const achievementStore = useAchievementStore()

interface Puzzle {
  id: string
  sentence: string
  translation: string
  words: string[]
  shuffled: string[]
}

const puzzles = ref<Puzzle[]>([])
const index = ref(0)
const selectedOrder = ref<string[]>([])
const showHint = ref(false)
const feedback = ref<'correct' | 'wrong' | null>(null)
const score = ref(0)
const correctCount = ref(0)
const started = ref(false)
const finished = ref(false)
const elapsed = ref(0)
let timer: number | null = null
let startTime = 0

const TOTAL = 6

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

async function buildPuzzles(): Promise<Puzzle[]> {
  const pool: WordEntry[] = await getAllWords().then(w => w
    .filter(w => w.exampleSentences && w.exampleSentences.length > 0)
    .slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, TOTAL))

  return pool.map((w, i) => {
    const sentence = w.exampleSentences[0].en
    const translation = w.exampleSentences[0].zh
    const words = sentence.replace(/[^a-zA-Z0-9\s']/g, '').split(/\s+/).filter(Boolean)
    let shuffled = shuffle(words)
    // Ensure shuffled is different
    let guard = 0
    while (shuffled.join(' ') === words.join(' ') && guard < 5) {
      shuffled = shuffle(words)
      guard++
    }
    return {
      id: 'sp' + i + '-' + w.id,
      sentence,
      translation,
      words,
      shuffled
    }
  })
}

async function prepare() {
  puzzles.value = await buildPuzzles()
}

async function start() {
  await prepare()
  index.value = 0
  selectedOrder.value = []
  showHint.value = false
  feedback.value = null
  score.value = 0
  correctCount.value = 0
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

const currentPuzzle = computed(() => (puzzles.value[index.value] ?? null))
const progress = computed(() => Math.min(100, Math.round((index.value / TOTAL) * 100)))
const remainingWords = computed(() => {
  if (!currentPuzzle.value) return []
  const used = new Set<string>()
  selectedOrder.value.forEach(w => used.add(w))
  // count duplicates properly
  const counts: Record<string, number> = {}
  currentPuzzle.value.shuffled.forEach(w => { counts[w] = (counts[w] || 0) + 1 })
  selectedOrder.value.forEach(w => { counts[w] = (counts[w] || 0) - 1 })
  const result: string[] = []
  Object.keys(counts).forEach(k => {
    for (let i = 0; i < counts[k]; i++) result.push(k)
  })
  return result
})

function playSentence() {
  if (currentPuzzle.value) speak(currentPuzzle.value.sentence, 'us', 0.9)
}

function pickWord(word: string) {
  if (feedback.value) return
  selectedOrder.value.push(word)
  if (selectedOrder.value.length === currentPuzzle.value.words.length) {
    check()
  }
}

function removeLast() {
  if (feedback.value) return
  selectedOrder.value.pop()
}

function clearAll() {
  if (feedback.value) return
  selectedOrder.value = []
}

function toggleHint() {
  showHint.value = !showHint.value
}

function check() {
  const correct = currentPuzzle.value.words.join(' ').toLowerCase()
  const got = selectedOrder.value.join(' ').toLowerCase()
  if (correct === got) {
    feedback.value = 'correct'
    correctCount.value += 1
    score.value += 15
    setTimeout(next, 1200)
  } else {
    feedback.value = 'wrong'
    setTimeout(() => {
      feedback.value = null
      selectedOrder.value = []
    }, 1500)
  }
}

function next() {
  feedback.value = null
  selectedOrder.value = []
  showHint.value = false
  index.value += 1
  if (index.value >= puzzles.value.length) {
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
      <h2 class="text-xl font-bold text-slate-800">🧩 句子拼图</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        听发音，按顺序点击单词组成正确的句子。<br/>
        支持查看提示和回退上一个单词！
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始挑战
      </button>
    </div>

    <div v-else-if="!finished && currentPuzzle" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>题目: {{ index + 1 }}/{{ TOTAL }}</span>
        <span>🏆 {{ score }} | ⏱ {{ elapsed }}s</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div class="rounded-2xl p-6 bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200 text-center">
        <button @click="playSentence" class="px-5 py-2 rounded-xl bg-white border border-cyan-300 text-cyan-700 font-semibold hover:bg-cyan-100 shadow">
          🔊 播放句子
        </button>
        <div class="text-sm text-slate-600 mt-3">中文: {{ currentPuzzle.translation }}</div>
        <button @click="toggleHint" class="text-xs text-cyan-600 mt-2 underline">{{ showHint ? '隐藏提示' : '显示提示' }}</button>
        <div v-if="showHint" class="mt-2 text-xs text-slate-500 italic font-mono">(提示: {{ currentPuzzle.words[0] }} ...)</div>
      </div>

      <div
        class="min-h-[80px] rounded-2xl border-2 border-dashed p-4 flex flex-wrap gap-2 items-center"
        :class="{
          'bg-emerald-50 border-emerald-300': feedback === 'correct',
          'bg-rose-50 border-rose-300': feedback === 'wrong',
          'bg-slate-50 border-slate-300': feedback === null
        }"
      >
        <div v-if="selectedOrder.length === 0" class="text-sm text-slate-400">点击下方单词组成句子...</div>
        <button
          v-for="(w, i) in selectedOrder"
          :key="i + '-' + w"
          @click="() => { selectedOrder = selectedOrder.slice(0, i) }"
          class="px-3 py-2 rounded-xl bg-white border-2 border-cyan-400 text-cyan-700 font-semibold shadow-sm hover:bg-cyan-50"
        >
          {{ w }}
        </button>
      </div>

      <div class="flex flex-wrap gap-2 justify-center">
        <button
          v-for="(w, i) in remainingWords"
          :key="'r' + i + '-' + w"
          @click="pickWord(w)"
          class="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-100 to-blue-100 border-2 border-cyan-300 text-slate-800 font-semibold hover:shadow"
        >
          {{ w }}
        </button>
      </div>

      <div class="flex justify-center gap-2">
        <button @click="removeLast" class="px-4 py-2 text-sm rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">⟵ 回退</button>
        <button @click="clearAll" class="px-4 py-2 text-sm rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">清空</button>
      </div>

      <div v-if="feedback === 'correct'" class="text-center text-emerald-600 text-sm font-bold">
        ✓ 正确！句子: "{{ currentPuzzle.sentence }}"
      </div>
      <div v-else-if="feedback === 'wrong'" class="text-center text-rose-600 text-sm">
        ✗ 顺序不对，请再试一次！
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-4xl mb-3">🏆</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">完成！</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-cyan-50 rounded-xl">
          <div class="text-2xl font-bold text-cyan-600">{{ score }}</div>
          <div class="text-xs text-slate-500">总分</div>
        </div>
        <div class="p-4 bg-blue-50 rounded-xl">
          <div class="text-2xl font-bold text-blue-600">{{ correctCount }}/{{ TOTAL }}</div>
          <div class="text-xs text-slate-500">正确数</div>
        </div>
        <div class="p-4 bg-teal-50 rounded-xl">
          <div class="text-2xl font-bold text-teal-600">{{ elapsed }}s</div>
          <div class="text-xs text-slate-500">用时</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
