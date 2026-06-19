<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getGrammarPoints } from '@/services/grammarService'
import { playText } from '@/composables/useAudio'
import type { GrammarPoint, GrammarExercise } from '@/types'

const grammarPoints = ref<GrammarPoint[]>([])
const expandedId = ref<string | null>(null)
const exerciseAnswers = ref<Record<string, { value: string; checked: boolean; correct: boolean }>>({})

onMounted(() => {
  grammarPoints.value = getGrammarPoints()
})

function toggle(id: string) {
  expandedId.value = expandedId.value === id ? null : id
}

function speakSentence(text: string) {
  playText(text, 0.9, 'uk')
}

function answerKey(exerciseId: string, choice?: string) {
  if (!exerciseAnswers.value[exerciseId]) {
    exerciseAnswers.value[exerciseId] = { value: '', checked: false, correct: false }
  }
  if (choice !== undefined) {
    exerciseAnswers.value[exerciseId].value = choice
  }
  return exerciseAnswers.value[exerciseId]
}

function checkExercise(ex: GrammarExercise) {
  const state = exerciseAnswers.value[ex.id]
  if (!state) return
  const normalizedInput = state.value.trim().toLowerCase()
  const normalizedAnswer = ex.answer.trim().toLowerCase()
  state.checked = true
  state.correct = normalizedInput === normalizedAnswer
}

function resetExercise(exId: string) {
  if (exerciseAnswers.value[exId]) {
    exerciseAnswers.value[exId] = { value: '', checked: false, correct: false }
  }
}

function difficultyStars(difficulty: number) {
  return '⭐'.repeat(difficulty)
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-8">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">📘 语法学习</h1>
      <p class="text-slate-500">系统学习语法规则，配合例句与练习掌握要点</p>
    </header>

    <div class="space-y-4">
      <div
        v-for="point in grammarPoints"
        :key="point.id"
        class="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 overflow-hidden"
      >
        <div
          @click="toggle(point.id)"
          class="p-5 cursor-pointer flex items-start justify-between gap-4"
        >
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1 flex-wrap">
              <span class="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full">G{{ point.gradeLevel }}</span>
              <span class="px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded-full">{{ point.subcategory }}</span>
              <span class="text-xs text-slate-400">{{ difficultyStars(point.difficulty) }}</span>
            </div>
            <h3 class="text-lg font-bold text-slate-800">{{ point.title }}</h3>
          </div>
          <span class="text-2xl text-slate-300 transition-transform" :class="{ 'rotate-180': expandedId === point.id }">⌄</span>
        </div>

        <div v-if="expandedId === point.id" class="border-t border-slate-100 p-5 space-y-6 bg-slate-50">
          <section>
            <h4 class="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>📋</span> 规则说明
            </h4>
            <p class="text-sm text-slate-600 leading-relaxed">{{ point.rule }}</p>
          </section>

          <section>
            <h4 class="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>💬</span> 例句
            </h4>
            <div class="space-y-2">
              <div
                v-for="(ex, idx) in point.examples"
                :key="idx"
                class="flex items-start gap-3 bg-white p-3 rounded-xl border border-slate-100"
              >
                <div class="flex-1">
                  <p class="text-sm font-semibold text-slate-800">{{ ex.en }}</p>
                  <p class="text-xs text-slate-500 mt-1">{{ ex.zh }}</p>
                </div>
                <button
                  @click="speakSentence(ex.en)"
                  class="text-slate-400 hover:text-blue-500 text-lg"
                  title="朗读"
                >
                  🔊
                </button>
              </div>
            </div>
          </section>

          <section>
            <h4 class="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>⚠️</span> 常见错误
            </h4>
            <div class="space-y-2">
              <div
                v-for="(mistake, idx) in point.commonMistakes"
                :key="idx"
                class="bg-white p-3 rounded-xl border border-slate-100"
              >
                <div class="flex items-center gap-2 mb-1">
                  <span
                    class="px-2 py-0.5 text-xs rounded-full font-semibold"
                    :class="{
                      'bg-red-100 text-red-700': mistake.errorLayer === 'L1',
                      'bg-orange-100 text-orange-700': mistake.errorLayer === 'L2',
                      'bg-yellow-100 text-yellow-700': mistake.errorLayer === 'L3',
                      'bg-blue-100 text-blue-700': mistake.errorLayer === 'L4'
                    }"
                  >{{ mistake.errorLayer }}</span>
                </div>
                <p class="text-sm text-red-500 line-through mb-1">❌ {{ mistake.wrong }}</p>
                <p class="text-sm text-green-700 mb-1">✅ {{ mistake.correct }}</p>
                <p class="text-xs text-slate-500">{{ mistake.reason }}</p>
              </div>
            </div>
          </section>

          <section>
            <h4 class="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>✏️</span> 练习题
            </h4>
            <div class="space-y-3">
              <div
                v-for="ex in point.exercises"
                :key="ex.id"
                class="bg-white p-4 rounded-xl border border-slate-100"
              >
                <p class="text-sm font-semibold text-slate-800 mb-3">{{ ex.question }}</p>

                <div v-if="ex.type === 'choice' && ex.options" class="grid grid-cols-2 gap-2 mb-3">
                  <button
                    v-for="opt in ex.options"
                    :key="opt"
                    @click="answerKey(ex.id, opt)"
                    class="p-2 text-sm rounded-lg border-2 transition-colors"
                    :class="exerciseAnswers[ex.id]?.value === opt
                      ? 'border-blue-400 bg-blue-50 text-blue-700'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'"
                  >
                    {{ opt }}
                  </button>
                </div>

                <input
                  v-else
                  v-model="answerKey(ex.id).value"
                  type="text"
                  placeholder="输入你的答案..."
                  class="w-full px-3 py-2 border-2 border-slate-200 rounded-lg text-sm focus:border-blue-400 focus:outline-none mb-3"
                  @keyup.enter="checkExercise(ex)"
                />

                <div class="flex items-center gap-2">
                  <button
                    @click="checkExercise(ex)"
                    class="px-4 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg font-semibold"
                  >
                    提交
                  </button>
                  <button
                    @click="resetExercise(ex.id)"
                    class="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm rounded-lg"
                  >
                    重置
                  </button>
                </div>

                <div
                  v-if="answerKey(ex.id).checked"
                  class="mt-3 p-3 rounded-lg text-sm"
                  :class="answerKey(ex.id).correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
                >
                  <p class="font-semibold mb-1">{{ answerKey(ex.id).correct ? '✅ 答对了！' : '❌ 再想想' }}</p>
                  <p v-if="!answerKey(ex.id).correct" class="text-xs">
                    正确答案：<span class="font-semibold">{{ ex.answer }}</span>
                  </p>
                  <p v-if="ex.explanation" class="text-xs mt-1 opacity-80">{{ ex.explanation }}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
