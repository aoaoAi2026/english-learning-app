<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getAllWords } from '@/services/wordService'
import { stopAudio } from '@/composables/useAudio'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface BattleQuestion {
  word: WordEntry
  options: string[]
  answer: string
  kind: 'meaning' | 'word'
}

interface Player {
  name: string
  score: number
}

const allWords = getAllWords()
const mode = ref<'single' | 'battle'>('single')
const totalRounds = ref(10)
const sessionStarted = ref(false)
const sessionOver = ref(false)
const round = ref(0)
const questions = ref<BattleQuestion[]>([])
const p1Answer = ref<string | null>(null)
const p2Answer = ref<string | null>(null)
const roundRevealed = ref(false)
const p1 = ref<Player>({ name: '玩家 1', score: 0 })
const p2 = ref<Player>({ name: '玩家 2', score: 0 })
const timeLeft = ref(10)
let timer: ReturnType<typeof setInterval> | null = null

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildQuestions(): BattleQuestion[] {
  const picks = shuffle(allWords).slice(0, totalRounds.value)
  return picks.map((w, i) => {
    const kind: 'meaning' | 'word' = i % 2 === 0 ? 'meaning' : 'word'
    const distractors = shuffle(allWords.filter((x) => x.id !== w.id)).slice(0, 3)
    if (kind === 'meaning') {
      const answer = w.definitionCN
      const options = shuffle([answer, ...distractors.map((d) => d.definitionCN)])
      return { word: w, options, answer, kind }
    } else {
      const answer = w.word
      const options = shuffle([answer, ...distractors.map((d) => d.word)])
      return { word: w, options, answer, kind }
    }
  })
}

function startGame() {
  questions.value = buildQuestions()
  round.value = 0
  p1Answer.value = null
  p2Answer.value = null
  roundRevealed.value = false
  p1.value.score = 0
  p2.value.score = 0
  sessionStarted.value = true
  sessionOver.value = false
  startTimer()
}

function startTimer() {
  if (timer) clearInterval(timer)
  timeLeft.value = 10
  timer = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      revealRound(true)
    }
  }, 1000)
}

function endGame() {
  sessionOver.value = true
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function revealRound(timeUp: boolean = false) {
  if (roundRevealed.value) return
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  roundRevealed.value = true
  if (p1Answer.value === current.value.answer) p1.value.score += 10
  if (mode.value === 'battle') {
    if (p2Answer.value === current.value.answer) p2.value.score += 10
  } else {
    // single-player: simple AI scoring
    const aiChance = 0.65
    if (Math.random() < aiChance) p2.value.score += 10
  }
  if (timeUp) {
    // No-op additional
  }
}

function answer(player: 1 | 2, opt: string) {
  if (roundRevealed.value) return
  if (player === 1) {
    if (p1Answer.value) return
    p1Answer.value = opt
  } else {
    if (p2Answer.value) return
    p2Answer.value = opt
  }
  const bothAnswered = mode.value === 'battle' ? p1Answer.value && p2Answer.value : p1Answer.value
  if (bothAnswered) {
    revealRound(false)
  }
}

function nextRound() {
  if (round.value + 1 >= questions.value.length) {
    endGame()
    return
  }
  round.value++
  p1Answer.value = null
  p2Answer.value = null
  roundRevealed.value = false
  startTimer()
}

const current = computed(() => questions.value[round.value])

const leader = computed(() => {
  if (!sessionOver.value) return null
  if (p1.value.score > p2.value.score) return p1.value.name
  if (p2.value.score > p1.value.score) return p2.value.name
  return '平局'
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
  stopAudio()
})
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">⚔ 单词大作战</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-orange-600 mb-1">🏆 游戏结束</p>
        <div class="flex items-center justify-center gap-6 mt-2">
          <div class="text-center">
            <p class="text-sm text-slate-500">{{ p1.name }}</p>
            <p class="text-2xl font-bold" :class="leader === p1.name ? 'text-orange-600' : 'text-slate-500'">
              {{ p1.score }}
            </p>
          </div>
          <div class="text-slate-400 text-xl">VS</div>
          <div class="text-center">
            <p class="text-sm text-slate-500">{{ p2.name }}</p>
            <p class="text-2xl font-bold" :class="leader === p2.name ? 'text-orange-600' : 'text-slate-500'">
              {{ p2.score }}
            </p>
          </div>
        </div>
        <p class="text-orange-600 font-semibold mt-3">{{ leader === '平局' ? '平局！' : leader + ' 获胜！' }}</p>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">游戏模式：</label>
        <div class="flex gap-2">
          <button
            @click="mode = 'single'"
            class="flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="mode === 'single' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'"
          >
            单人挑战 AI
          </button>
          <button
            @click="mode = 'battle'"
            class="flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="mode === 'battle' ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-600'"
          >
            双人对战
          </button>
        </div>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-semibold text-slate-700">回合数：{{ totalRounds }}</label>
        <input v-model.number="totalRounds" type="range" min="5" max="20" step="5" class="w-full" />
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再战一局' : '▶ 开始战斗' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">回合 {{ round + 1 }} / {{ questions.length }}</span>
        <span class="text-indigo-600 font-mono font-bold">⏱ {{ timeLeft }}s</span>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div
          class="rounded-xl p-3 text-center"
          :class="
            p1Answer
              ? roundRevealed && p1Answer === current.answer
                ? 'bg-green-100 text-green-700'
                : roundRevealed
                  ? 'bg-red-100 text-red-700'
                  : 'bg-orange-100 text-orange-700'
              : 'bg-slate-100 text-slate-500'
          "
        >
          <p class="text-xs font-semibold">{{ p1.name }}</p>
          <p class="text-2xl font-bold">{{ p1.score }}</p>
        </div>
        <div
          class="rounded-xl p-3 text-center"
          :class="
            p2Answer
              ? roundRevealed && p2Answer === current.answer
                ? 'bg-green-100 text-green-700'
                : roundRevealed
                  ? 'bg-red-100 text-red-700'
                  : 'bg-orange-100 text-orange-700'
              : 'bg-slate-100 text-slate-500'
          "
        >
          <p class="text-xs font-semibold">{{ p2.name }} {{ mode === 'single' ? '(AI)' : '' }}</p>
          <p class="text-2xl font-bold">{{ p2.score }}</p>
        </div>
      </div>

      <div class="bg-gradient-to-br from-orange-50 to-red-100 rounded-xl p-5 text-center">
        <p class="text-sm text-slate-500 mb-1">{{ current?.kind === 'meaning' ? '这个单词的含义是？' : '这个含义对应的单词是？' }}</p>
        <p class="text-2xl font-bold text-slate-800">
          {{ current?.kind === 'meaning' ? current.word.word : current.word.definitionCN }}
        </p>
        <p v-if="current?.kind === 'meaning'" class="text-xs text-slate-500 mt-1">{{ current.word.phoneticUS }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="space-y-2">
          <p class="text-xs font-semibold text-orange-700 text-center">🎯 {{ p1.name }} 作答</p>
          <button
            v-for="(opt, i) in current.options"
            :key="'p1-' + i"
            @click="answer(1, opt)"
            :disabled="!!p1Answer"
            class="w-full px-3 py-2 rounded-lg text-sm font-medium border-2 transition-all text-left"
            :class="{
              'border-slate-200 hover:border-orange-400 hover:bg-orange-50': !p1Answer,
              'border-orange-500 bg-orange-50 text-orange-700': p1Answer === opt && !roundRevealed,
              'border-green-500 bg-green-50 text-green-700': roundRevealed && opt === current.answer,
              'border-red-500 bg-red-50 text-red-700': roundRevealed && p1Answer === opt && opt !== current.answer,
              'bg-slate-50 text-slate-400': roundRevealed && p1Answer !== opt && opt !== current.answer
            }"
          >
            {{ String.fromCharCode(65 + i) }}. {{ opt }}
          </button>
        </div>

        <div class="space-y-2">
          <p class="text-xs font-semibold text-red-700 text-center">🎯 {{ p2.name }} 作答</p>
          <template v-if="mode === 'battle'">
            <button
              v-for="(opt, i) in current.options"
              :key="'p2-' + i"
              @click="answer(2, opt)"
              :disabled="!!p2Answer"
              class="w-full px-3 py-2 rounded-lg text-sm font-medium border-2 transition-all text-left"
              :class="[
                !p2Answer ? 'border-slate-200 hover:border-red-400 hover:bg-red-50' : '',
                p2Answer === opt && !roundRevealed ? 'border-red-500 bg-red-50 text-red-700' : '',
                roundRevealed && opt === current.answer ? 'border-green-500 bg-green-50 text-green-700' : '',
                roundRevealed && p2Answer === opt && opt !== current.answer ? 'border-red-500 bg-red-50 text-red-700' : '',
                roundRevealed && p2Answer !== opt && opt !== current.answer ? 'bg-slate-50 text-slate-400' : ''
              ]"
            >
              {{ String.fromCharCode(65 + i) }}. {{ opt }}
            </button>
          </template>
          <template v-else>
            <div class="text-center text-sm text-slate-500 py-6">
              AI 对手自动作答中...
              <span v-if="roundRevealed">
                {{ p2.score }} 分
              </span>
            </div>
          </template>
        </div>
      </div>

      <button
        v-if="roundRevealed"
        @click="nextRound"
        class="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold"
      >
        {{ round + 1 >= questions.length ? '查看结果' : '下一回合 →' }}
      </button>
    </div>
  </div>
</template>
