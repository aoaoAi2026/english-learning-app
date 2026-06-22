<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { WordEntry } from '@/types'
import { getGrammarPoints } from '@/services/grammarService'
import { getAllWords, speak } from '@/services/wordService'
import { useAchievementStore } from '@/stores/achievement'

const emit = defineEmits<{ close: [] }>()

const achievementStore = useAchievementStore()

interface Question {
  id: string
  sentence: string
  errorHighlight: string
  correctSentence: string
  explanation: string
  rule: string
}

const questions = ref<Question[]>([])
const index = ref(0)
const score = ref(0)
const gems = ref(0)
const lives = ref(3)
const selected = ref<string | null>(null)
const feedback = ref<'correct' | 'wrong' | null>(null)
const elapsed = ref(0)
const started = ref(false)
const finished = ref(false)
let timer: number | null = null
let startTime = 0

const TOTAL = 8

const currentQ = computed(() => (questions.value[index.value] ?? null))
const progress = computed(() => Math.min(100, Math.round((index.value / TOTAL) * 100)))

async function buildQuestionsFromWordService(): Promise<Question[]> {
  const words: WordEntry[] = await getAllWords()
    .then(words => words.filter(w => w.exampleSentences && w.exampleSentences.length > 0)
    .slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, TOTAL))

  return words.map((w, i) => {
    const en = w.exampleSentences[0].en
    const parts = en.split(' ')
    const correctSentence = en
    const targetIdx = Math.min(Math.max(1, Math.floor(parts.length / 2)), parts.length - 1)
    const wrongParts = parts.slice()
    const wrongMap: Record<string, string> = {
      is: 'are',
      are: 'is',
      was: 'were',
      were: 'was',
      have: 'has',
      has: 'have',
      do: 'does',
      does: 'do',
      go: 'goes',
      the: 'a',
      a: 'the',
      to: 'of',
      of: 'to'
    }
    const original = parts[targetIdx]
    wrongParts[targetIdx] = wrongMap[original.toLowerCase()] || original + 's'
    return {
      id: 'g' + i + '-' + w.id,
      sentence: correctSentence,
      errorHighlight: wrongParts.join(' '),
      correctSentence,
      explanation: '正确句子使用的是符合语法的 "' + original + '"。',
      rule: w.partOfSpeech + ' 用法'
    }
  })
}

async function buildQuestions(): Promise<Question[]> {
  const gps = getGrammarPoints().filter(g => g.exercises && g.exercises.length > 0).slice()
  if (gps.length === 0) return await buildQuestionsFromWordService()
  for (let i = gps.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[gps[i], gps[j]] = [gps[j], gps[i]]
  }
  const picked = gps.slice(0, TOTAL)
  return picked.map((gp, i) => {
    const ex = gp.exercises[0]
    const correctChoice = ex.answer
    const wrongChoice = (ex.options && ex.options.find(o => o !== ex.answer)) || 'wrong choice'
    return {
      id: 'gp' + i + '-' + gp.id,
      sentence: ex.question,
      errorHighlight: wrongChoice,
      correctSentence: correctChoice,
      explanation: ex.explanation || gp.rule,
      rule: gp.title
    }
  })
}

async function prepare() {
  questions.value = await buildQuestions()
}

async function start() {
  await prepare()
  index.value = 0
  score.value = 0
  gems.value = 0
  lives.value = 3
  selected.value = null
  feedback.value = null
  elapsed.value = 0
  started.value = true
  finished.value = false
  startTime = Date.now()
  if (timer) window.clearInterval(timer)
  timer = window.setInterval(() => {
    elapsed.value = Math.round((Date.now() - startTime) / 1000)
  }, 1000)
}

function answer(choice: string) {
  if (feedback.value || finished.value || !currentQ.value) return
  selected.value = choice
  const isCorrect = choice === currentQ.value.correctSentence
  if (isCorrect) {
    feedback.value = 'correct'
    gems.value += 1
    score.value += 10 + gems.value
    setTimeout(next, 1000)
  } else {
    feedback.value = 'wrong'
    lives.value -= 1
    if (lives.value <= 0) {
      setTimeout(finish, 1200)
    } else {
      setTimeout(() => {
        feedback.value = null
        selected.value = null
      }, 1500)
    }
  }
}

function next() {
  feedback.value = null
  selected.value = null
  index.value += 1
  if (index.value >= questions.value.length) finish()
}

function finish() {
  finished.value = true
  if (timer) {
    window.clearInterval(timer)
    timer = null
  }
  const xp = Math.max(5, score.value + Math.round(elapsed.value / 20))
  achievementStore.addXP(xp)
}

function playSentence() {
  if (currentQ.value) speak(currentQ.value.sentence, 'us', 0.9)
}

onMounted(() => prepare())
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-3xl">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">⛏️ 语法矿工</h2>
      <button @click="emit('close')" class="text-slate-500 hover:text-slate-800 text-sm">✕ 关闭</button>
    </div>

    <div v-if="!started" class="text-center py-8">
      <p class="text-slate-600 mb-6">
        判断句子的语法是否正确，正确可挖到宝石💎！<br/>
        3 次错误机会，挖越深分数越高。
      </p>
      <button
        @click="start"
        class="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold shadow hover:shadow-lg"
      >
        开始挖矿
      </button>
    </div>

    <div v-else-if="!finished && currentQ" class="space-y-4">
      <div class="flex items-center justify-between text-sm text-slate-600">
        <span>题目: {{ index + 1 }}/{{ TOTAL }}</span>
        <span>💎 {{ gems }} | ❤️ {{ lives }}/3</span>
        <span>🏆 {{ score }} | ⏱ {{ elapsed }}s</span>
      </div>
      <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div class="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all" :style="{ width: progress + '%' }"></div>
      </div>

      <div class="rounded-2xl p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200">
        <div class="text-xs text-emerald-700 mb-2">📘 考点: {{ currentQ.rule }}</div>
        <div class="text-lg text-slate-800 mb-4 font-semibold">"{{ currentQ.sentence }}"</div>
        <button @click="playSentence" class="text-sm text-teal-600">🔊 朗读句子</button>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button
          @click="answer(currentQ.correctSentence)"
          class="p-4 rounded-xl border-2 transition-all text-left"
          :class="{
            'bg-emerald-100 border-emerald-300 text-emerald-800': feedback === 'correct' && selected === currentQ.correctSentence,
            'bg-rose-100 border-rose-300 text-rose-800': feedback === 'wrong' && selected === currentQ.correctSentence,
            'bg-white border-slate-200 hover:border-teal-400': feedback === null
          }"
        >
          <div class="text-sm font-semibold mb-1">✓ 正确</div>
          <div class="text-sm text-slate-600">这句话语法正确</div>
        </button>
        <button
          @click="answer(currentQ.errorHighlight)"
          class="p-4 rounded-xl border-2 transition-all text-left"
          :class="{
            'bg-emerald-100 border-emerald-300 text-emerald-800': feedback === 'correct' && selected === currentQ.errorHighlight,
            'bg-rose-100 border-rose-300 text-rose-800': feedback === 'wrong' && selected === currentQ.errorHighlight,
            'bg-white border-slate-200 hover:border-teal-400': feedback === null
          }"
        >
          <div class="text-sm font-semibold mb-1">✗ 错误</div>
          <div class="text-sm text-slate-600">这句话语法存在问题</div>
        </button>
      </div>

      <div v-if="feedback === 'wrong'" class="text-center text-rose-600 text-sm">
        塌方！💥 正确答案：<span class="font-bold">{{ currentQ.correctSentence.slice(0, 30) }}...</span>
      </div>
      <div v-else-if="feedback === 'correct'" class="text-center text-emerald-600 text-sm font-bold">
        💎 挖到一颗宝石！
      </div>
    </div>

    <div v-else class="text-center py-6">
      <div class="text-4xl mb-3">🏆</div>
      <h3 class="text-2xl font-bold text-slate-800 mb-2">结束！</h3>
      <div class="grid grid-cols-3 gap-4 my-6">
        <div class="p-4 bg-emerald-50 rounded-xl">
          <div class="text-2xl font-bold text-emerald-600">{{ score }}</div>
          <div class="text-xs text-slate-500">总分</div>
        </div>
        <div class="p-4 bg-teal-50 rounded-xl">
          <div class="text-2xl font-bold text-teal-600">💎 {{ gems }}</div>
          <div class="text-xs text-slate-500">宝石数</div>
        </div>
        <div class="p-4 bg-cyan-50 rounded-xl">
          <div class="text-2xl font-bold text-cyan-600">{{ elapsed }}s</div>
          <div class="text-xs text-slate-500">用时</div>
        </div>
      </div>
      <button
        @click="start"
        class="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-semibold shadow"
      >
        再来一轮
      </button>
    </div>
  </div>
</template>
