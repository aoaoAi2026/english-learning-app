<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSpeechRecognition, evalPronunciation } from '@/composables/useSpeech'
import { playText, stopAudio } from '@/composables/useAudio'
import type { SpeechScore } from '@/types'

type Mode = 'script' | 'free'

interface ScriptLine {
  id: number
  role: string
  text: string
  zh: string
}

const mode = ref<Mode>('script')

const scriptLines = ref<ScriptLine[]>([
  { id: 1, role: 'A', text: 'Hello! How are you?', zh: '你好！你好吗？' },
  { id: 2, role: 'B', text: "I'm fine, thank you. And you?", zh: '我很好，谢谢。你呢？' },
  { id: 3, role: 'A', text: "I'm good. Nice to meet you.", zh: '我也很好。很高兴认识你。' },
  { id: 4, role: 'B', text: 'Nice to meet you too. Goodbye!', zh: '我也很高兴认识你。再见！' }
])

const currentLineIndex = ref(0)
const scriptScores = ref<Record<number, SpeechScore>>({})

const { isSupported, isListening, transcript, start: startRecognition, stop: stopRecognition } = useSpeechRecognition()
const currentScriptLine = computed(() => scriptLines.value[currentLineIndex.value])

const freeTranscript = ref('')
const freeRecordings = ref<{ text: string; timestamp: number }[]>([])
const isFreeRecording = ref(false)

const currentScore = computed(() => scriptScores.value[currentScriptLine.value.id])

function playLine(text: string) {
  playText(text, 0.9, 'uk')
}

function startScriptRecording() {
  startRecognition()
}

function evaluateScriptLine() {
  stopRecognition()
  const score = evalPronunciation(currentScriptLine.value.text, transcript.value || '')
  scriptScores.value[currentScriptLine.value.id] = score
}

function nextLine() {
  if (currentLineIndex.value < scriptLines.value.length - 1) {
    currentLineIndex.value++
  } else {
    currentLineIndex.value = 0
  }
  stopAudio()
}

function toggleFreeRecording() {
  if (isFreeRecording.value) {
    stopRecognition()
    isFreeRecording.value = false
    if (freeTranscript.value.trim()) {
      freeRecordings.value.push({
        text: freeTranscript.value.trim(),
        timestamp: Date.now()
      })
    }
  } else {
    freeTranscript.value = ''
    startRecognition()
    isFreeRecording.value = true
  }
}

function saveFreeTranscript() {
  if (freeTranscript.value.trim()) {
    freeRecordings.value.push({
      text: freeTranscript.value.trim(),
      timestamp: Date.now()
    })
    freeTranscript.value = ''
  }
}

function switchMode(newMode: Mode) {
  stopAudio()
  stopRecognition()
  mode.value = newMode
  isFreeRecording.value = false
}

function scoreColor(score: number) {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-orange-500'
  return 'text-red-500'
}

function scoreBg(score: number) {
  if (score >= 80) return 'bg-green-100'
  if (score >= 60) return 'bg-orange-100'
  return 'bg-red-100'
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-4xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎙️ 口语练习</h1>
      <p class="text-slate-500">情景角色扮演 + 自由录音，锻炼发音与口语流畅度</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4">
      <div class="flex gap-2 flex-wrap">
        <button
          @click="switchMode('script')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'script' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          🎭 情景对话
        </button>
        <button
          @click="switchMode('free')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'free' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          🎤 自由录音
        </button>
      </div>
      <p v-if="!isSupported" class="mt-4 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm">
        ⚠️ 当前浏览器不支持语音识别功能，建议使用 Chrome / Edge 浏览器。
      </p>
    </div>

    <div v-if="mode === 'script'" class="space-y-4">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <p class="text-xs text-slate-400 mb-3">对话脚本 {{ currentLineIndex + 1 }} / {{ scriptLines.length }}</p>

        <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 mb-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">
              {{ currentScriptLine.role }}
            </span>
            <span class="text-xs text-slate-500">角色 {{ currentScriptLine.role }}</span>
            <button
              @click="playLine(currentScriptLine.text)"
              class="ml-auto text-slate-400 hover:text-blue-500 text-xl"
              title="朗读示范"
            >
              🔊
            </button>
          </div>
          <p class="text-xl font-bold text-slate-800 mb-2">{{ currentScriptLine.text }}</p>
          <p class="text-sm text-slate-500">{{ currentScriptLine.zh }}</p>
        </div>

        <div class="text-center space-y-3">
          <button
            @click="startScriptRecording"
            :disabled="!isSupported"
            class="px-8 py-3 rounded-2xl text-base font-bold shadow-lg transition-all"
            :class="isListening
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
              : 'bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white'"
          >
            {{ isListening ? '🔴 正在录音...' : '🎤 跟读录音' }}
          </button>

          <div v-if="transcript" class="p-3 bg-slate-50 rounded-xl">
            <p class="text-xs text-slate-400 mb-1">你的朗读：</p>
            <p class="text-sm text-slate-700">{{ transcript }}</p>
          </div>

          <div class="flex items-center justify-center gap-2">
            <button
              @click="evaluateScriptLine"
              :disabled="!transcript"
              class="px-5 py-2 bg-green-500 hover:bg-green-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl text-sm font-semibold"
            >
              📊 评测发音
            </button>
            <button
              @click="nextLine"
              class="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
            >
              下一句 →
            </button>
          </div>

          <div v-if="currentScore" class="mt-4 p-4 rounded-xl" :class="scoreBg(currentScore.overall)">
            <div class="grid grid-cols-4 gap-3 text-center">
              <div>
                <p class="text-2xl font-bold" :class="scoreColor(currentScore.overall)">{{ currentScore.overall }}</p>
                <p class="text-xs text-slate-500">总分</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(currentScore.completeness)">{{ currentScore.completeness }}</p>
                <p class="text-xs text-slate-500">完整度</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(currentScore.accuracy)">{{ currentScore.accuracy }}</p>
                <p class="text-xs text-slate-500">准确度</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(currentScore.fluency)">{{ currentScore.fluency }}</p>
                <p class="text-xs text-slate-500">流畅度</p>
              </div>
            </div>
            <p v-if="currentScore.mispronouncedWords.length > 0" class="text-xs text-slate-500 mt-3 text-center">
              可能读错的词：{{ currentScore.mispronouncedWords.map(w => w.word).join('、') }}
            </p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">📜 全文进度</h3>
        <div class="space-y-2">
          <div
            v-for="(line, idx) in scriptLines"
            :key="line.id"
            class="flex items-center gap-3 p-2 rounded-lg"
            :class="currentLineIndex === idx ? 'bg-blue-50' : 'bg-slate-50'"
          >
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
              :class="scriptScores[line.id] ? 'bg-green-500 text-white' : 'bg-slate-300 text-slate-600'"
            >
              {{ scriptScores[line.id] ? '✓' : idx + 1 }}
            </span>
            <div class="flex-1">
              <p class="text-sm text-slate-700">{{ line.text }}</p>
            </div>
            <span v-if="scriptScores[line.id]" class="text-sm font-bold" :class="scoreColor(scriptScores[line.id].overall)">
              {{ scriptScores[line.id].overall }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div class="text-center space-y-4">
        <button
          @click="toggleFreeRecording"
          :disabled="!isSupported"
          class="w-full max-w-md mx-auto px-8 py-5 rounded-2xl text-xl font-bold shadow-lg transition-all"
          :class="isFreeRecording
            ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
            : 'bg-gradient-to-br from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white'"
        >
          {{ isFreeRecording ? '🔴 停止录音并保存' : '🎤 开始自由录音' }}
        </button>

        <div v-if="isFreeRecording || freeTranscript" class="p-4 bg-slate-50 rounded-xl min-h-24">
          <p class="text-xs text-slate-400 mb-2">识别到的内容：</p>
          <p class="text-sm text-slate-700">{{ freeTranscript || '...' }}</p>
        </div>

        <button
          v-if="freeTranscript && !isFreeRecording"
          @click="saveFreeTranscript"
          class="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold"
        >
          💾 保存
        </button>
      </div>

      <div v-if="freeRecordings.length > 0" class="mt-6">
        <h3 class="text-sm font-bold text-slate-700 mb-3">📁 录音记录</h3>
        <div class="space-y-2 max-h-64 overflow-y-auto">
          <div
            v-for="(rec, idx) in freeRecordings"
            :key="idx"
            class="p-3 bg-slate-50 rounded-lg"
          >
            <p class="text-sm text-slate-700 mb-1">{{ rec.text }}</p>
            <p class="text-xs text-slate-400">{{ new Date(rec.timestamp).toLocaleString() }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
