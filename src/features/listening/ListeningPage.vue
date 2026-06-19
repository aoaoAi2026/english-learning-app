<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText, stopAudio } from '@/composables/useAudio'

type Mode = 'word' | 'dictation' | 'qa'

interface ListeningItem {
  id: number
  prompt: string
  answer: string
  options?: string[]
}

const mode = ref<Mode>('word')
const speechRate = ref(1.0)
const currentIndex = ref(0)
const userInput = ref('')
const resultShown = ref<'none' | 'correct' | 'wrong'>('none')
const totalAnswered = ref(0)
const totalCorrect = ref(0)

const wordItems = ref<ListeningItem[]>([
  { id: 1, prompt: 'apple', answer: 'apple' },
  { id: 2, prompt: 'banana', answer: 'banana' },
  { id: 3, prompt: 'family', answer: 'family' },
  { id: 4, prompt: 'mother', answer: 'mother' },
  { id: 5, prompt: 'father', answer: 'father' },
  { id: 6, prompt: 'orange', answer: 'orange' }
])

const dictationItems = ref<ListeningItem[]>([
  { id: 1, prompt: 'I like apples.', answer: 'I like apples' },
  { id: 2, prompt: 'She has two brothers.', answer: 'She has two brothers' },
  { id: 3, prompt: 'My mother is a teacher.', answer: 'My mother is a teacher' },
  { id: 4, prompt: 'They play football every day.', answer: 'They play football every day' }
])

const qaItems = ref<ListeningItem[]>([
  {
    id: 1,
    prompt: "Tom has three apples. He gives one to his sister. How many apples does Tom have now?",
    answer: 'two',
    options: ['one', 'two', 'three', 'four']
  },
  {
    id: 2,
    prompt: "Lily's mother is a doctor. Her father is a teacher. What is Lily's mother?",
    answer: 'a doctor',
    options: ['a teacher', 'a doctor', 'a nurse', 'a worker']
  },
  {
    id: 3,
    prompt: "It is sunny today. The children are playing in the park. How is the weather today?",
    answer: 'sunny',
    options: ['rainy', 'cloudy', 'sunny', 'windy']
  }
])

const currentItems = computed(() => {
  if (mode.value === 'word') return wordItems.value
  if (mode.value === 'dictation') return dictationItems.value
  return qaItems.value
})

const currentItem = computed(() => currentItems.value[currentIndex.value])

const accuracy = computed(() => {
  if (totalAnswered.value === 0) return 0
  return Math.round((totalCorrect.value / totalAnswered.value) * 100)
})

function switchMode(newMode: Mode) {
  mode.value = newMode
  currentIndex.value = 0
  userInput.value = ''
  resultShown.value = 'none'
  stopAudio()
}

function playPrompt() {
  playText(currentItem.value.prompt, speechRate.value, 'uk')
}

function setRate(rate: number) {
  speechRate.value = rate
}

function submitAnswer() {
  const normalized = userInput.value.trim().toLowerCase().replace(/[.!?]/g, '')
  const answer = currentItem.value.answer.trim().toLowerCase().replace(/[.!?]/g, '')
  resultShown.value = normalized === answer ? 'correct' : 'wrong'
  totalAnswered.value++
  if (resultShown.value === 'correct') {
    totalCorrect.value++
  }
}

function selectOption(opt: string) {
  userInput.value = opt
}

function nextItem() {
  currentIndex.value = (currentIndex.value + 1) % currentItems.value.length
  userInput.value = ''
  resultShown.value = 'none'
}

function resetStats() {
  totalAnswered.value = 0
  totalCorrect.value = 0
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-4xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎧 听力练习</h1>
      <p class="text-slate-500">听音辨词、听写、听答——提升听力理解能力</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4">
      <div class="flex flex-wrap gap-2 mb-4">
        <button
          @click="switchMode('word')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'word' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          🔤 听音选词
        </button>
        <button
          @click="switchMode('dictation')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'dictation' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          ✍️ 听写
        </button>
        <button
          @click="switchMode('qa')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'qa' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          🤔 听答
        </button>
      </div>

      <div class="flex items-center gap-2 flex-wrap border-t border-slate-100 pt-4">
        <span class="text-sm text-slate-500 mr-2">语速：</span>
        <button
          v-for="rate in [0.5, 0.75, 1.0, 1.25, 1.5, 2.0]"
          :key="rate"
          @click="setRate(rate)"
          class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
          :class="speechRate === rate ? 'bg-orange-400 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          {{ rate }}x
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <div class="text-center mb-6">
        <p class="text-sm text-slate-400 mb-4">{{ currentIndex + 1 }} / {{ currentItems.length }}</p>
        <button
          @click="playPrompt"
          class="px-8 py-4 bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white rounded-2xl text-lg font-bold shadow-lg transition-all hover:scale-105"
        >
          🔊 播放（{{ speechRate }}x）
        </button>
        <p class="text-xs text-slate-400 mt-2">点击播放按钮听音频</p>
      </div>

      <div v-if="mode === 'qa' && currentItem.options" class="mb-4">
        <p class="text-sm text-slate-600 mb-2 text-center">选择正确答案：</p>
        <div class="grid grid-cols-2 gap-2">
          <button
            v-for="opt in currentItem.options"
            :key="opt"
            @click="selectOption(opt)"
            class="p-3 text-sm rounded-xl border-2 transition-colors"
            :class="userInput === opt
              ? 'border-blue-400 bg-blue-50 text-blue-700 font-semibold'
              : 'border-slate-200 hover:border-slate-300 text-slate-600'"
          >
            {{ opt }}
          </button>
        </div>
      </div>

      <div v-else class="mb-4">
        <input
          v-model="userInput"
          @keyup.enter="submitAnswer"
          type="text"
          :placeholder="mode === 'word' ? '你听到的单词是...' : '写下你听到的句子...'"
          class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-center text-lg focus:border-blue-400 focus:outline-none"
        />
      </div>

      <div class="flex items-center justify-center gap-2">
        <button
          @click="submitAnswer"
          class="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold"
        >
          提交答案
        </button>
        <button
          @click="nextItem"
          class="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
        >
          下一题 →
        </button>
      </div>

      <div
        v-if="resultShown !== 'none'"
        class="mt-4 p-4 rounded-xl text-center"
        :class="resultShown === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
      >
        <p class="font-bold text-lg mb-1">{{ resultShown === 'correct' ? '✅ 回答正确！' : '❌ 再试一次' }}</p>
        <p class="text-sm" v-if="resultShown === 'wrong'">
          正确答案：<span class="font-semibold">{{ currentItem.answer }}</span>
        </p>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-bold text-slate-700">📊 正确率统计</h3>
        <button
          @click="resetStats"
          class="text-xs text-slate-400 hover:text-slate-600"
        >
          重置
        </button>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex-1">
          <div class="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
              :style="{ width: `${accuracy}%` }"
            />
          </div>
        </div>
        <div class="text-right">
          <p class="text-2xl font-bold text-slate-800">{{ accuracy }}%</p>
          <p class="text-xs text-slate-500">{{ totalCorrect }} / {{ totalAnswered }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
