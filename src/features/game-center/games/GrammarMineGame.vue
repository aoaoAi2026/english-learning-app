<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getGrammarPoints } from '@/services/grammarService'
import { stopAudio } from '@/composables/useAudio'
import type { GrammarPoint, GrammarExercise } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

interface Question {
  exercise: GrammarExercise
  gem: string
  color: string
  grammar: GrammarPoint
}

interface Gem {
  label: string
  color: string
  count: number
}

const allGrammar = getGrammarPoints()
const grade = ref<number | 'all'>('all')
const sessionStarted = ref(false)
const sessionOver = ref(false)
const questions = ref<Question[]>([])
const qIndex = ref(0)
const picked = ref<string | null>(null)
const revealed = ref(false)
const correctCount = ref(0)
const wrongCount = ref(0)
const collapseAnim = ref(false)
const gems = ref<Gem[]>([
  { label: '🔷 蓝宝石', color: 'from-blue-400 to-blue-600', count: 0 },
  { label: '🔶 黄宝石', color: 'from-yellow-400 to-amber-500', count: 0 },
  { label: '🔴 红宝石', color: 'from-red-400 to-rose-600', count: 0 },
  { label: '🟢 绿宝石', color: 'from-emerald-400 to-green-600', count: 0 }
])

const gemPalette = [
  { gem: '🔷', color: 'from-blue-400 to-blue-600', paletteIdx: 0 },
  { gem: '🔶', color: 'from-yellow-400 to-amber-500', paletteIdx: 1 },
  { gem: '🔴', color: 'from-red-400 to-rose-600', paletteIdx: 2 },
  { gem: '🟢', color: 'from-emerald-400 to-green-600', paletteIdx: 3 }
]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const pool = computed(() => {
  if (grade.value === 'all') return allGrammar
  return allGrammar.filter((g) => g.gradeLevel === grade.value)
})

function buildQuestions(): Question[] {
  const qs: Question[] = []
  const source = shuffle(pool.value)
  for (const gp of source) {
    for (const ex of gp.exercises) {
      const gem = gemPalette[qs.length % gemPalette.length]
      qs.push({ exercise: ex, gem: gem.gem, color: gem.color, grammar: gp })
    }
  }
  return shuffle(qs).slice(0, 10)
}

function startGame() {
  questions.value = buildQuestions()
  qIndex.value = 0
  picked.value = null
  revealed.value = false
  correctCount.value = 0
  wrongCount.value = 0
  gems.value.forEach((g) => (g.count = 0))
  sessionStarted.value = true
  sessionOver.value = false
}

const current = computed(() => questions.value[qIndex.value])

function pick(opt: string) {
  if (revealed.value) return
  picked.value = opt
  revealed.value = true
  if (opt === current.value.exercise.answer) {
    correctCount.value++
    const idx = (qIndex.value) % gems.value.length
    gems.value[idx].count++
  } else {
    wrongCount.value++
    collapseAnim.value = true
    setTimeout(() => {
      collapseAnim.value = false
    }, 700)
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
}

const score = computed(() => correctCount.value * 20 - wrongCount.value * 5)

onBeforeUnmount(() => stopAudio())
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">⛏ 语法矿工</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-emerald-600 mb-1">💎 挖矿结束</p>
        <p class="text-slate-600">
          正确 <b>{{ correctCount }}</b> · 塌方 <b>{{ wrongCount }}</b> 次 · 得分 <b>{{ score }}</b>
        </p>
        <div class="flex flex-wrap gap-2 justify-center mt-3">
          <div
            v-for="g in gems"
            :key="g.label"
            class="px-3 py-1 rounded-full text-sm text-white font-semibold bg-gradient-to-r"
            :class="g.color"
          >
            {{ g.label }} × {{ g.count }}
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
            :class="grade === g ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ g === 'all' ? '全部' : `G${g}` }}
          </button>
        </div>
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再挖一次' : '⛏ 开始挖矿' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">进度: {{ qIndex + 1 }} / {{ questions.length }}</span>
        <div class="flex gap-3">
          <span class="text-emerald-600 font-semibold">💎 {{ correctCount }}</span>
          <span class="text-red-500 font-semibold">⚠ {{ wrongCount }}</span>
        </div>
      </div>

      <div
        :class="[
          'relative rounded-xl p-5 transition-transform duration-500',
          collapseAnim ? 'skew-x-3 bg-red-100 scale-95' : 'bg-gradient-to-br from-stone-50 to-amber-50'
        ]"
      >
        <div class="flex items-start gap-3 mb-3">
          <span class="text-3xl">{{ current?.gem }}</span>
          <div class="flex-1">
            <p class="text-xs text-slate-500 mb-1">
              语法: {{ current?.grammar.title }}
            </p>
            <p class="text-lg font-semibold text-slate-800">{{ current?.exercise.question }}</p>
          </div>
        </div>

        <div v-if="current?.exercise.options && current.exercise.options.length > 0" class="space-y-2">
          <button
            v-for="(opt, i) in current.exercise.options"
            :key="i"
            @click="pick(opt)"
            :disabled="revealed"
            class="w-full text-left px-4 py-3 rounded-xl border-2 font-medium transition-all"
            :class="{
              'border-slate-200 hover:border-emerald-400 hover:bg-emerald-50': !revealed && picked !== opt,
              'border-emerald-500 bg-emerald-50 text-emerald-700': revealed && opt === current.exercise.answer,
              'border-red-500 bg-red-50 text-red-700': revealed && picked === opt && opt !== current.exercise.answer,
              'bg-slate-50': revealed && opt !== current.exercise.answer && picked !== opt
            }"
          >
            <span class="inline-block w-6 text-slate-400">{{ String.fromCharCode(65 + i) }}.</span>
            {{ opt }}
          </button>
        </div>
        <div v-else class="space-y-2">
          <p class="text-xs text-slate-500">填空题 · 请判断正确答案：</p>
          <button
            @click="pick('correct')"
            :disabled="revealed"
            class="w-full px-4 py-3 rounded-xl border-2 font-medium transition-all"
            :class="
              revealed
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 hover:border-emerald-400 hover:bg-emerald-50'
            "
          >
            ✓ 我认为这句话是正确的
          </button>
          <button
            @click="pick('wrong')"
            :disabled="revealed"
            class="w-full px-4 py-3 rounded-xl border-2 font-medium transition-all"
            :class="
              revealed
                ? 'border-red-500 bg-red-50 text-red-700'
                : 'border-slate-200 hover:border-red-400 hover:bg-red-50'
            "
          >
            ✗ 这句话有语法问题
          </button>
        </div>

        <div v-if="revealed" class="mt-4 p-3 bg-white/80 rounded-lg text-sm">
          <p class="font-semibold" :class="picked === current.exercise.answer ? 'text-emerald-600' : 'text-red-600'">
            {{ picked === current.exercise.answer ? '🎉 挖到宝石！' : '💥 矿道塌方！' }}
          </p>
          <p v-if="current?.exercise.explanation" class="text-slate-600 mt-1">
            解析: {{ current.exercise.explanation }}
          </p>
          <p class="text-slate-500 mt-1">正确答案: <b>{{ current?.exercise.answer }}</b></p>
        </div>
      </div>

      <button
        v-if="revealed"
        @click="next"
        class="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold"
      >
        {{ qIndex + 1 >= questions.length ? '查看结果' : '下一题 →' }}
      </button>
    </div>
  </div>
</template>
