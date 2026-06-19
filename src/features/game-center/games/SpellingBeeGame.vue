<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getAllWords } from '@/services/wordService'
import { playText, stopAudio } from '@/composables/useAudio'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface WrongRecord {
  word: string
  definition: string
  typed: string
}

const allWords = getAllWords()
const grade = ref<number | 'all'>('all')
const sessionStarted = ref(false)
const sessionOver = ref(false)
const cardIndex = ref(0)
const cards = ref<WordEntry[]>([])
const input = ref('')
const lives = ref(3)
const combo = ref(0)
const score = ref(0)
const feedback = ref<'none' | 'correct' | 'wrong'>('none')
const wrongs = ref<WrongRecord[]>([])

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

const current = computed(() => cards.value[cardIndex.value])

function startSession() {
  cards.value = shuffle(pool.value).slice(0, 15)
  cardIndex.value = 0
  input.value = ''
  lives.value = 3
  combo.value = 0
  score.value = 0
  feedback.value = 'none'
  wrongs.value = []
  sessionStarted.value = true
  sessionOver.value = false
}

function playCurrentWord() {
  if (current.value) playText(current.value.word, 0.85, 'us')
}

function check() {
  if (!current.value || feedback.value !== 'none') return
  const typed = input.value.trim().toLowerCase()
  const target = current.value.word.toLowerCase()
  if (typed === target) {
    feedback.value = 'correct'
    combo.value++
    score.value += 10 + combo.value * 2
    setTimeout(() => {
      next()
    }, 700)
  } else {
    feedback.value = 'wrong'
    lives.value--
    combo.value = 0
    wrongs.value.push({
      word: current.value.word,
      definition: current.value.definitionCN,
      typed: typed || '(未输入)'
    })
    setTimeout(() => {
      if (lives.value <= 0) {
        sessionOver.value = true
      } else {
        next()
      }
    }, 1200)
  }
}

function next() {
  input.value = ''
  feedback.value = 'none'
  if (cardIndex.value + 1 >= cards.value.length) {
    sessionOver.value = true
    return
  }
  cardIndex.value++
}

onBeforeUnmount(() => stopAudio())
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🐝 拼写蜜蜂</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-orange-600 mb-1">🏁 挑战结束</p>
        <p class="text-slate-600">得分: <b>{{ score }}</b> · 连击最高: <b>{{ combo }}</b></p>
        <div v-if="wrongs.length" class="mt-3 text-left">
          <p class="text-sm font-semibold text-slate-700 mb-2">📖 错词复习（{{ wrongs.length }}）</p>
          <div class="max-h-48 overflow-y-auto space-y-1 bg-white rounded-lg p-3">
            <div v-for="(w, i) in wrongs" :key="i" class="text-sm flex justify-between gap-2 border-b border-slate-100 py-1">
              <span class="font-mono text-red-600">{{ w.word }}</span>
              <span class="text-slate-600 text-xs">{{ w.definition }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">选择年级：</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="g in ['all', 3, 4, 5, 6, 7, 8, 9]"
            :key="String(g)"
            @click="grade = g as number | 'all'"
            class="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
            :class="grade === g ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ g === 'all' ? '全部' : `G${g}` }}
          </button>
        </div>
      </div>

      <button
        @click="startSession"
        class="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再来一轮' : '▶ 开始挑战' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">{{ cardIndex + 1 }} / {{ cards.length }}</span>
        <div class="flex gap-3 items-center">
          <span class="text-red-500">❤ {{ lives }}</span>
          <span v-if="combo > 1" class="text-orange-600 font-bold">🔥 x{{ combo }}</span>
          <span class="text-indigo-600 font-bold">⭐ {{ score }}</span>
        </div>
      </div>

      <div class="bg-gradient-to-br from-yellow-50 to-amber-100 rounded-xl p-6 text-center">
        <p class="text-slate-600 text-sm mb-2">请拼写以下单词：</p>
        <p class="text-xl font-bold text-slate-800 mb-4">{{ current?.definitionCN }}</p>
        <button
          @click="playCurrentWord"
          class="px-6 py-3 bg-white hover:bg-yellow-50 rounded-xl text-lg font-bold text-yellow-700 shadow"
        >
          🔊 播放发音
        </button>
        <p v-if="current?.exampleSentences?.[0]" class="text-xs text-slate-500 mt-3 italic">
          Tip: "{{ current.exampleSentences[0].en }}"
        </p>
      </div>

      <input
        v-model="input"
        @keyup.enter="check"
        :disabled="feedback !== 'none'"
        type="text"
        placeholder="输入单词拼写..."
        autocomplete="off"
        class="w-full px-4 py-3 border-2 rounded-xl focus:outline-none text-center text-lg transition-colors"
        :class="{
          'border-slate-200 focus:border-orange-400': feedback === 'none',
          'border-green-400 bg-green-50': feedback === 'correct',
          'border-red-400 bg-red-50': feedback === 'wrong'
        }"
      />

      <div v-if="feedback === 'correct'" class="text-center py-2 text-green-600 font-semibold">
        ✅ 正确！+{{ 10 + combo * 2 }} 分
      </div>
      <div v-if="feedback === 'wrong'" class="text-center py-2 text-red-600 font-semibold">
        ❌ 错误！正确答案: <b>{{ current?.word }}</b>
      </div>

      <button
        v-if="feedback === 'none'"
        @click="check"
        class="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold"
      >
        检查答案
      </button>
    </div>
  </div>
</template>
