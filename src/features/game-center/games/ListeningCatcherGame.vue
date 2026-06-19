<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getAllWords } from '@/services/wordService'
import { playText, stopAudio } from '@/composables/useAudio'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface Question {
  word: WordEntry
  useSentence: boolean
  options: string[]
  answer: string
}

const allWords = getAllWords()
const grade = ref<number | 'all'>('all')
const difficulty = ref<'easy' | 'hard'>('easy')
const sessionStarted = ref(false)
const sessionOver = ref(false)
const qIndex = ref(0)
const questions = ref<Question[]>([])
const picked = ref<string | null>(null)
const revealed = ref(false)
const correctCount = ref(0)
const wrongCount = ref(0)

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

function buildQuestions(): Question[] {
  const picks = shuffle(pool.value).slice(0, 10)
  return picks.map((w) => {
    const useSentence = difficulty.value === 'hard' && w.exampleSentences?.[0]?.en
    const distractPool = shuffle(allWords.filter((x) => x.id !== w.id)).slice(0, 6)
    const distractors = useSentence
      ? distractPool.map((d) => d.exampleSentences?.[0]?.en || d.definitionCN).filter(Boolean)
      : distractPool.map((d) => d.definitionCN)
    const correctAnswer = useSentence ? (w.exampleSentences?.[0]?.en ?? w.definitionCN) : w.definitionCN
    const optionCount = difficulty.value === 'hard' ? 4 : 3
    const options = shuffle([correctAnswer, ...distractors.slice(0, optionCount - 1)])
    return { word: w, useSentence: !!useSentence, options, answer: correctAnswer }
  })
}

function startGame() {
  questions.value = buildQuestions()
  qIndex.value = 0
  picked.value = null
  revealed.value = false
  correctCount.value = 0
  wrongCount.value = 0
  sessionStarted.value = true
  sessionOver.value = false
  setTimeout(() => playCurrent(), 200)
}

const current = computed(() => questions.value[qIndex.value])

function playCurrent() {
  if (!current.value) return
  if (current.value.useSentence && current.value.word.exampleSentences?.[0]) {
    playText(current.value.word.exampleSentences[0].en, 0.85, 'us')
  } else {
    playText(current.value.word.word, 0.85, 'us')
  }
}

function pick(opt: string) {
  if (revealed.value) return
  picked.value = opt
  revealed.value = true
  if (opt === current.value.answer) {
    correctCount.value++
  } else {
    wrongCount.value++
  }
}

function next() {
  if (qIndex.value + 1 >= questions.value.length) {
    sessionOver.value = true
    return
  }
  qIndex.value++
  picked.value = null
  revealed.value = false
  setTimeout(() => playCurrent(), 200)
}

const score = computed(() => correctCount.value * 15 - wrongCount.value * 3)

onBeforeUnmount(() => stopAudio())
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🎧 听力捕手</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-indigo-600 mb-1">🎯 挑战结束</p>
        <p class="text-slate-600">
          正确 <b>{{ correctCount }}</b> · 错误 <b>{{ wrongCount }}</b> · 得分 <b>{{ score }}</b>
        </p>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">选择年级：</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="g in ['all', 3, 4, 5, 6, 7, 8, 9]"
            :key="String(g)"
            @click="grade = g as number | 'all'"
            class="px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
            :class="grade === g ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ g === 'all' ? '全部' : `G${g}` }}
          </button>
        </div>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">难度：</label>
        <div class="flex gap-2">
          <button
            @click="difficulty = 'easy'"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="difficulty === 'easy' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'"
          >
            简单（3 选项 · 单词）
          </button>
          <button
            @click="difficulty = 'hard'"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="difficulty === 'hard' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600'"
          >
            进阶（4 选项 · 句子）
          </button>
        </div>
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再来一局' : '▶ 开始挑战' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">{{ qIndex + 1 }} / {{ questions.length }}</span>
        <div class="flex gap-3">
          <span class="text-green-600 font-semibold">✓ {{ correctCount }}</span>
          <span class="text-red-500 font-semibold">✗ {{ wrongCount }}</span>
        </div>
      </div>

      <div class="bg-gradient-to-br from-indigo-50 to-purple-100 rounded-xl p-6 text-center">
        <p class="text-slate-600 text-sm mb-3">
          请听{{ current?.useSentence ? '句子' : '单词' }}，选择正确的含义：
        </p>
        <button
          @click="playCurrent"
          class="px-8 py-4 bg-white hover:bg-indigo-50 rounded-xl text-2xl font-bold text-indigo-600 shadow"
        >
          🔊 播放
        </button>
        <p class="text-xs text-slate-400 mt-3">
          提示词: <span class="font-mono text-slate-600">{{ current?.word.word }}</span>
        </p>
      </div>

      <div class="space-y-2">
        <button
          v-for="(opt, i) in current.options"
          :key="i"
          @click="pick(opt)"
          :disabled="revealed"
          class="w-full text-left px-4 py-3 rounded-xl border-2 font-medium transition-all text-sm"
          :class="{
            'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50': !revealed,
            'border-indigo-500 bg-indigo-50 text-indigo-700': revealed && opt === current.answer,
            'border-red-500 bg-red-50 text-red-700': revealed && picked === opt && opt !== current.answer,
            'bg-slate-50 text-slate-400': revealed && opt !== current.answer && picked !== opt
          }"
        >
          <span class="inline-block w-6 text-slate-400">{{ String.fromCharCode(65 + i) }}.</span>
          {{ opt }}
        </button>
      </div>

      <button
        v-if="revealed"
        @click="next"
        class="w-full py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold"
      >
        {{ qIndex + 1 >= questions.length ? '查看结果' : '下一题 →' }}
      </button>
    </div>
  </div>
</template>
