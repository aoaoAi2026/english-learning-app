<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { getAllWords } from '@/services/wordService'
import { playText, stopAudio } from '@/composables/useAudio'
import { useSpeechRecognition, evalPronunciation } from '@/composables/useSpeech'
import type { WordEntry } from '@/types'

const emit = defineEmits<{ (e: 'close'): void }>()

const { isSupported, transcript, start: startSpeech, stop: stopSpeech } = useSpeechRecognition()

const allWords = getAllWords()
const grade = ref<number | 'all'>('all')
const sessionStarted = ref(false)
const sessionOver = ref(false)
const qIndex = ref(0)
const words = ref<WordEntry[]>([])
const scores = ref<number[]>([])
const currentTranscript = ref('')
const listening = ref(false)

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

function startGame() {
  words.value = shuffle(pool.value).slice(0, 8)
  qIndex.value = 0
  scores.value = []
  currentTranscript.value = ''
  listening.value = false
  sessionStarted.value = true
  sessionOver.value = false
}

const current = computed(() => words.value[qIndex.value])

function playCurrent() {
  if (current.value) playText(current.value.word, 0.85, 'us')
}

function startRecord() {
  if (!isSupported) return
  currentTranscript.value = ''
  listening.value = true
  startSpeech()
}

function stopRecord() {
  if (!isSupported) return
  listening.value = false
  stopSpeech()
  setTimeout(() => {
    currentTranscript.value = transcript.value.trim()
    if (!current.value) return
    const res = evalPronunciation(current.value.word, currentTranscript.value)
    scores.value[qIndex.value] = res.overall
  }, 200)
}

function next() {
  if (scores.value.length < qIndex.value + 1) {
    scores.value[qIndex.value] = 0
  }
  if (qIndex.value + 1 >= words.value.length) {
    sessionOver.value = true
    return
  }
  qIndex.value++
  currentTranscript.value = ''
}

function skip() {
  scores.value[qIndex.value] = 0
  next()
}

const average = computed(() => {
  if (scores.value.length === 0) return 0
  const sum = scores.value.reduce((a, b) => a + b, 0)
  return Math.round(sum / scores.value.length)
})

// race progress: each word the character advances proportionally
const progress = computed(() => {
  const total = words.value.length
  if (total === 0) return 0
  const weighted = scores.value.reduce((acc, s) => acc + s / 100, 0)
  return Math.min(100, Math.round((weighted / total) * 100))
})

onBeforeUnmount(() => stopAudio())
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">🎙 发音大冒险</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-lime-50 to-green-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-green-600 mb-1">🏁 终点到达</p>
        <p class="text-slate-600">平均分 <b>{{ average }}</b> / 100 · 进度 <b>{{ progress }}%</b></p>
        <div class="mt-3 space-y-1 text-sm text-left max-h-40 overflow-y-auto">
          <div v-for="(w, i) in words" :key="w.id" class="flex justify-between gap-2 px-2 py-1 bg-white rounded">
            <span class="text-slate-700">{{ w.word }}</span>
            <span
              class="font-mono font-semibold"
              :class="(scores[i] ?? 0) >= 80 ? 'text-green-600' : (scores[i] ?? 0) >= 50 ? 'text-yellow-600' : 'text-red-500'"
            >{{ scores[i] ?? 0 }}</span>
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
            :class="grade === g ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ g === 'all' ? '全部' : `G${g}` }}
          </button>
        </div>
      </div>

      <div class="space-y-2 text-sm text-slate-600">
        <p>
          🎙 先点击 🔊 听标准发音，然后点击 🎤 跟读，系统将为你的发音评分。评分越高，小人向前跑得越快！
        </p>
        <p v-if="!isSupported" class="text-red-500">⚠ 当前浏览器不支持 Web Speech API，评分功能可能无法使用。请使用 Chrome 或 Edge。</p>
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-lime-500 to-green-500 hover:from-lime-600 hover:to-green-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再来一次' : '▶ 开始冒险' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <!-- 进度条 -->
      <div class="relative h-14 bg-gradient-to-r from-lime-100 via-yellow-100 to-green-200 rounded-xl overflow-hidden">
        <div class="absolute top-0 left-0 h-full transition-all duration-700" :style="{ width: progress + '%' }">
          <div class="absolute right-0 top-1/2 -translate-y-1/2 text-3xl">🏃</div>
        </div>
        <div class="absolute right-2 top-1/2 -translate-y-1/2 text-3xl">🏁</div>
        <div class="absolute bottom-1 right-2 text-xs text-slate-500 font-mono">{{ progress }}%</div>
      </div>

      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">{{ qIndex + 1 }} / {{ words.length }}</span>
        <span class="text-green-600 font-semibold">平均分 {{ average }}</span>
      </div>

      <div class="bg-gradient-to-br from-lime-50 to-green-100 rounded-xl p-5 text-center">
        <p class="text-3xl font-bold text-slate-800 mb-1">{{ current?.word }}</p>
        <p class="text-sm text-slate-500 mb-1">{{ current?.phoneticUS }}</p>
        <p class="text-xs text-slate-500 mb-3">{{ current?.definitionCN }}</p>
        <button
          @click="playCurrent"
          class="px-6 py-3 bg-white rounded-xl text-lg font-bold text-green-600 shadow hover:shadow-md"
        >
          🔊 听标准发音
        </button>
      </div>

      <div class="bg-green-50 rounded-xl p-4 text-center">
        <p class="text-sm text-slate-600 mb-2">请跟读上面的单词：</p>
        <button
          v-if="!listening"
          @click="startRecord"
          :disabled="!isSupported"
          class="px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-slate-300 text-white rounded-xl text-lg font-bold shadow"
        >
          🎤 开始录音
        </button>
        <button
          v-else
          @click="stopRecord"
          class="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl text-lg font-bold shadow animate-pulse"
        >
          ⏹ 停止录音
        </button>
        <p v-if="currentTranscript" class="mt-3 text-sm text-slate-600 italic">
          "你说的是: {{ currentTranscript }}"
        </p>
        <div v-if="scores[qIndex] !== undefined" class="mt-3">
          <span
            class="inline-block px-4 py-2 rounded-full font-bold text-lg"
            :class="{
              'bg-green-100 text-green-700': scores[qIndex] >= 80,
              'bg-yellow-100 text-yellow-700': scores[qIndex] >= 50 && scores[qIndex] < 80,
              'bg-red-100 text-red-700': scores[qIndex] < 50
            }"
          >
            评分: {{ scores[qIndex] }} / 100
          </span>
        </div>
      </div>

      <div class="flex gap-2">
        <button
          @click="skip"
          class="flex-1 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-sm font-semibold"
        >
          跳过
        </button>
        <button
          v-if="scores[qIndex] !== undefined"
          @click="next"
          class="flex-1 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold"
        >
          {{ qIndex + 1 >= words.length ? '到达终点' : '下一个单词 →' }}
        </button>
      </div>
    </div>
  </div>
</template>
