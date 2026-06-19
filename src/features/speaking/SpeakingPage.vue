<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSpeechRecognition, evalPronunciation } from '@/composables/useSpeech'
import { playText, stopAudio } from '@/composables/useAudio'
import type { SpeechScore } from '@/types'

type SpeakingMode = 'script' | 'roleplay' | 'topic' | 'free'

interface ScriptLine {
  id: number
  role: string
  text: string
  zh: string
}

interface RoleplayScene {
  id: string
  name: string
  emoji: string
  description: string
  lines: ScriptLine[]
  keywords: string[]
}

interface TopicItem {
  id: number
  topic: string
  zh: string
  keywords: string[]
  sampleSentences: string[]
}

const mode = ref<SpeakingMode>('script')
const currentLineIndex = ref(0)
const scriptScores = ref<Record<string | number, SpeechScore>>({})
const currentSceneId = ref<string>('restaurant')
const currentTopicId = ref<number>(1)
const { isSupported, isListening, transcript, start: startRecognition, stop: stopRecognition } = useSpeechRecognition()

const scriptLines = ref<ScriptLine[]>([
  { id: 1, role: 'A', text: 'Hello! How are you?', zh: '你好！你好吗？' },
  { id: 2, role: 'B', text: "I'm fine, thank you. And you?", zh: '我很好，谢谢。你呢？' },
  { id: 3, role: 'A', text: "I'm good. Nice to meet you.", zh: '我也很好。很高兴认识你。' },
  { id: 4, role: 'B', text: 'Nice to meet you too. Goodbye!', zh: '我也很高兴认识你。再见！' }
])

const scenes = ref<RoleplayScene[]>([
  {
    id: 'restaurant',
    name: '餐厅点餐',
    emoji: '🍽️',
    description: '在餐厅点餐的日常对话',
    keywords: ['menu', 'order', 'delicious', 'bill', 'waiter'],
    lines: [
      { id: 1, role: 'Waiter', text: 'Good evening! Welcome to our restaurant.', zh: '晚上好！欢迎光临我们的餐厅。' },
      { id: 2, role: 'You', text: 'Good evening! Do you have a table for two?', zh: '晚上好！请问有两人桌吗？' },
      { id: 3, role: 'Waiter', text: 'Yes, of course. This way please.', zh: '有的，请到这边来。' },
      { id: 4, role: 'You', text: 'Thank you. Can I see the menu?', zh: '谢谢。能看一下菜单吗？' },
      { id: 5, role: 'Waiter', text: 'Here is the menu. Are you ready to order?', zh: '这是菜单。准备好点餐了吗？' },
      { id: 6, role: 'You', text: "Yes. I'd like a hamburger and a salad.", zh: '是的。我想要一个汉堡和一份沙拉。' },
      { id: 7, role: 'Waiter', text: 'Would you like something to drink?', zh: '您想喝点什么吗？' },
      { id: 8, role: 'You', text: 'A glass of orange juice, please.', zh: '请给我一杯橙汁。' }
    ]
  },
  {
    id: 'airport',
    name: '机场出行',
    emoji: '✈️',
    description: '机场登机、行李托运等常见对话',
    keywords: ['flight', 'boarding', 'passport', 'luggage', 'gate'],
    lines: [
      { id: 1, role: 'Officer', text: 'Good morning! May I see your passport?', zh: '早上好！能看一下您的护照吗？' },
      { id: 2, role: 'You', text: 'Good morning. Here is my passport.', zh: '早上好。这是我的护照。' },
      { id: 3, role: 'Officer', text: 'Thank you. Where are you flying today?', zh: '谢谢。您今天飞往哪里？' },
      { id: 4, role: 'You', text: 'I am flying to London.', zh: '我飞往伦敦。' },
      { id: 5, role: 'Officer', text: 'How many bags would you like to check?', zh: '您要托运几个行李？' },
      { id: 6, role: 'You', text: 'Just one, please.', zh: '只要一个。' },
      { id: 7, role: 'Officer', text: 'Here is your boarding pass. Gate 5.', zh: '这是您的登机牌。5号登机口。' }
    ]
  },
  {
    id: 'shopping',
    name: '商场购物',
    emoji: '🛒',
    description: '购物时询问价格、尺码等对话',
    keywords: ['price', 'size', 'color', 'discount', 'expensive'],
    lines: [
      { id: 1, role: 'Shopkeeper', text: 'Hello! Can I help you find something?', zh: '您好！需要帮您找什么吗？' },
      { id: 2, role: 'You', text: "I'm looking for a blue T-shirt.", zh: '我在找一件蓝色的T恤。' },
      { id: 3, role: 'Shopkeeper', text: 'What size are you looking for?', zh: '您要什么尺码？' },
      { id: 4, role: 'You', text: 'Medium, please. How much is this?', zh: '中码，谢谢。这个多少钱？' },
      { id: 5, role: 'Shopkeeper', text: 'It is 50 dollars. Would you like to try it?', zh: '50美元。想试穿一下吗？' },
      { id: 6, role: 'You', text: "Yes, please. Where is the fitting room?", zh: '好的。试衣间在哪里？' },
      { id: 7, role: 'Shopkeeper', text: 'Right over there. Let me know if you need help.', zh: '就在那里。有需要请告诉我。' }
    ]
  },
  {
    id: 'hospital',
    name: '医院就医',
    emoji: '🏥',
    description: '看病时描述症状等日常对话',
    keywords: ['doctor', 'headache', 'medicine', 'symptom', 'appointment'],
    lines: [
      { id: 1, role: 'Doctor', text: 'Hello! What seems to be the problem?', zh: '您好！请问哪里不舒服？' },
      { id: 2, role: 'You', text: "I have a bad headache and I feel tired.", zh: '我头痛得厉害，而且感觉很累。' },
      { id: 3, role: 'Doctor', text: 'How long have you had these symptoms?', zh: '这些症状持续多久了？' },
      { id: 4, role: 'You', text: 'Since yesterday morning.', zh: '从昨天早上开始。' },
      { id: 5, role: 'Doctor', text: "I see. Let me check your temperature.", zh: '明白了。让我量一下您的体温。' },
      { id: 6, role: 'Doctor', text: "It's just a cold. Take this medicine three times a day.", zh: '只是感冒。这个药一天吃三次。' },
      { id: 7, role: 'You', text: 'Thank you, doctor.', zh: '谢谢医生。' }
    ]
  },
  {
    id: 'school',
    name: '校园英语',
    emoji: '📚',
    description: '校园里和老师同学的日常对话',
    keywords: ['homework', 'teacher', 'classmate', 'exam', 'lesson'],
    lines: [
      { id: 1, role: 'Teacher', text: 'Good morning class! Is everyone here today?', zh: '同学们早上好！今天大家都到齐了吗？' },
      { id: 2, role: 'You', text: 'Good morning teacher! Tom is not here.', zh: '老师早上好！汤姆不在。' },
      { id: 3, role: 'Teacher', text: "OK. Let's begin today's lesson.", zh: '好的。我们开始今天的课程。' },
      { id: 4, role: 'Classmate', text: 'Did you finish the math homework?', zh: '你做完数学作业了吗？' },
      { id: 5, role: 'You', text: 'Yes, but question 5 was difficult.', zh: '做完了，但第五题很难。' },
      { id: 6, role: 'Classmate', text: 'Can you help me? I do not understand it.', zh: '你能帮我吗？我不明白。' },
      { id: 7, role: 'You', text: 'Sure. Let me show you how to do it.', zh: '当然。让我教你怎么做。' }
    ]
  }
])

const topics = ref<TopicItem[]>([
  {
    id: 1,
    topic: 'My Family',
    zh: '我的家庭',
    keywords: ['mother', 'father', 'brother', 'sister', 'happy'],
    sampleSentences: [
      'There are four people in my family.',
      'My mother is a kind teacher.',
      'I love my family very much.'
    ]
  },
  {
    id: 2,
    topic: 'My Favorite Hobby',
    zh: '我最喜欢的爱好',
    keywords: ['reading', 'playing', 'enjoy', 'interesting', 'fun'],
    sampleSentences: [
      'My favorite hobby is reading.',
      'I enjoy playing basketball with my friends.',
      'Reading makes me happy and smart.'
    ]
  },
  {
    id: 3,
    topic: 'A Nice Day',
    zh: '美好的一天',
    keywords: ['morning', 'sunny', 'park', 'happy', 'wonderful'],
    sampleSentences: [
      'It was a sunny morning.',
      'I went to the park with my family.',
      'We had a wonderful day together.'
    ]
  },
  {
    id: 4,
    topic: 'Traveling',
    zh: '旅行',
    keywords: ['travel', 'airport', 'hotel', 'beautiful', 'adventure'],
    sampleSentences: [
      'I love traveling to new places.',
      'Last summer I visited Beijing.',
      'The Great Wall was amazing.'
    ]
  },
  {
    id: 5,
    topic: 'Healthy Lifestyle',
    zh: '健康生活方式',
    keywords: ['exercise', 'healthy', 'vegetables', 'sleep', 'strong'],
    sampleSentences: [
      'A healthy lifestyle is important.',
      'I exercise every day for thirty minutes.',
      'Eating vegetables makes us strong.'
    ]
  }
])

const freeTranscript = ref('')
const freeRecordings = ref<{ text: string; timestamp: number }[]>([])
const isFreeRecording = ref(false)
const currentScriptLine = computed(() => scriptLines.value[currentLineIndex.value])
const currentScene = computed(() => scenes.value.find(s => s.id === currentSceneId.value) || scenes.value[0])
const currentSceneLine = computed(() => currentScene.value.lines[currentLineIndex.value % currentScene.value.lines.length])
const currentTopic = computed(() => topics.value.find(t => t.id === currentTopicId.value) || topics.value[0])

function playLine(text: string) {
  playText(text, 0.9, 'uk')
}

function startScriptRecording() {
  startRecognition()
}

function evaluateScriptLine() {
  stopRecognition()
  let targetLine = ''
  if (mode.value === 'roleplay') {
    targetLine = currentSceneLine.value.text
  } else {
    targetLine = currentScriptLine.value.text
  }
  const score = evalPronunciation(targetLine, transcript.value || '')
  if (mode.value === 'roleplay') {
    scriptScores.value[`scene-${currentSceneLine.value.id}`] = score
  } else {
    scriptScores.value[currentScriptLine.value.id] = score
  }
}

function nextLine() {
  if (mode.value === 'roleplay') {
    currentLineIndex.value = (currentLineIndex.value + 1) % currentScene.value.lines.length
  } else {
    currentLineIndex.value = (currentLineIndex.value + 1) % scriptLines.value.length
  }
  stopAudio()
}

function switchScene(sceneId: string) {
  currentSceneId.value = sceneId
  currentLineIndex.value = 0
  stopAudio()
}

function switchTopic(topicId: number) {
  currentTopicId.value = topicId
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

function switchMode(newMode: SpeakingMode) {
  stopAudio()
  stopRecognition()
  mode.value = newMode
  isFreeRecording.value = false
  currentLineIndex.value = 0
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

function getActiveScriptScore(): SpeechScore | undefined {
  if (mode.value === 'roleplay') {
    const key = `scene-${currentSceneLine.value?.id ?? 0}`
    return scriptScores.value[key]
  }
  return scriptScores.value[currentScriptLine.value?.id ?? 0]
}

function getSceneScriptScore(lineId: number): SpeechScore | undefined {
  return scriptScores.value[`scene-${lineId}`]
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎙️ 口语练习</h1>
      <p class="text-slate-500">情景对话、角色扮演、话题陈述——大胆开口说英语</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4">
      <div class="flex gap-2 flex-wrap">
        <button
          @click="switchMode('script')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'script' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          📜 情景对话
        </button>
        <button
          @click="switchMode('roleplay')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'roleplay' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          🎭 角色扮演
        </button>
        <button
          @click="switchMode('topic')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'topic' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
        >
          💬 话题陈述
        </button>
        <button
          @click="switchMode('free')"
          class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          :class="mode === 'free' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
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

          <div v-if="getActiveScriptScore()" class="mt-4 p-4 rounded-xl" :class="scoreBg(getActiveScriptScore()!.overall)">
            <div class="grid grid-cols-4 gap-3 text-center">
              <div>
                <p class="text-2xl font-bold" :class="scoreColor(getActiveScriptScore()!.overall)">{{ getActiveScriptScore()!.overall }}</p>
                <p class="text-xs text-slate-500">总分</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(getActiveScriptScore()!.completeness)">{{ getActiveScriptScore()!.completeness }}</p>
                <p class="text-xs text-slate-500">完整度</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(getActiveScriptScore()!.accuracy)">{{ getActiveScriptScore()!.accuracy }}</p>
                <p class="text-xs text-slate-500">准确度</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(getActiveScriptScore()!.fluency)">{{ getActiveScriptScore()!.fluency }}</p>
                <p class="text-xs text-slate-500">流畅度</p>
              </div>
            </div>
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
            <span v-if="scriptScores[line.id]" class="text-sm font-bold" :class="scoreColor(scriptScores[line.id]!.overall)">
              {{ scriptScores[line.id]!.overall }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="mode === 'roleplay'" class="space-y-4">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">🎭 选择场景</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
          <button
            v-for="scene in scenes"
            :key="scene.id"
            @click="switchScene(scene.id)"
            class="p-3 rounded-xl text-center transition-all"
            :class="currentSceneId === scene.id
              ? 'bg-purple-500 text-white shadow-lg'
              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'"
          >
            <span class="text-2xl block mb-1">{{ scene.emoji }}</span>
            <span class="text-xs font-semibold block">{{ scene.name }}</span>
          </button>
        </div>
        <p class="text-xs text-slate-500 text-center">{{ currentScene.description }}</p>

        <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 mt-4 mb-4">
          <div class="flex items-center gap-2 mb-2">
            <span class="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center text-sm font-bold">
              {{ currentSceneLine.role.charAt(0) }}
            </span>
            <span class="text-xs text-slate-500">{{ currentSceneLine.role }}</span>
            <button
              @click="playLine(currentSceneLine.text)"
              class="ml-auto text-slate-400 hover:text-purple-500 text-xl"
              title="朗读示范"
            >
              🔊
            </button>
          </div>
          <p class="text-lg font-bold text-slate-800 mb-2">{{ currentSceneLine.text }}</p>
          <p class="text-sm text-slate-500">{{ currentSceneLine.zh }}</p>
        </div>

        <div class="mb-4 p-3 bg-amber-50 rounded-xl">
          <p class="text-xs text-amber-700 font-semibold mb-2">🔑 关键词汇</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="kw in currentScene.keywords" :key="kw" class="px-2 py-1 bg-white text-amber-700 rounded-lg text-xs font-semibold border border-amber-200">
              {{ kw }}
            </span>
          </div>
        </div>

        <div class="text-center space-y-3">
          <button
            @click="startScriptRecording"
            :disabled="!isSupported"
            class="px-8 py-3 rounded-2xl text-base font-bold shadow-lg transition-all"
            :class="isListening
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
              : 'bg-gradient-to-br from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white'"
          >
            {{ isListening ? '🔴 正在录音...' : '🎤 扮演角色' }}
          </button>

          <div v-if="transcript" class="p-3 bg-slate-50 rounded-xl">
            <p class="text-xs text-slate-400 mb-1">你的表演：</p>
            <p class="text-sm text-slate-700">{{ transcript }}</p>
          </div>

          <div class="flex items-center justify-center gap-2">
            <button
              @click="evaluateScriptLine"
              :disabled="!transcript"
              class="px-5 py-2 bg-green-500 hover:bg-green-600 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl text-sm font-semibold"
            >
              📊 评测
            </button>
            <button
              @click="nextLine"
              class="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
            >
              下一句 →
            </button>
          </div>

          <div v-if="getActiveScriptScore()" class="mt-4 p-4 rounded-xl" :class="scoreBg(getActiveScriptScore()!.overall)">
            <div class="grid grid-cols-4 gap-3 text-center">
              <div>
                <p class="text-2xl font-bold" :class="scoreColor(getActiveScriptScore()!.overall)">{{ getActiveScriptScore()!.overall }}</p>
                <p class="text-xs text-slate-500">总分</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(getActiveScriptScore()!.completeness)">{{ getActiveScriptScore()!.completeness }}</p>
                <p class="text-xs text-slate-500">完整度</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(getActiveScriptScore()!.accuracy)">{{ getActiveScriptScore()!.accuracy }}</p>
                <p class="text-xs text-slate-500">准确度</p>
              </div>
              <div>
                <p class="text-xl font-bold" :class="scoreColor(getActiveScriptScore()!.fluency)">{{ getActiveScriptScore()!.fluency }}</p>
                <p class="text-xs text-slate-500">流畅度</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">🎭 {{ currentScene.name }} - 场景剧本</h3>
        <div class="space-y-2">
          <div
            v-for="(line, idx) in currentScene.lines"
            :key="line.id"
            class="flex items-center gap-3 p-2 rounded-lg"
            :class="currentLineIndex === idx ? 'bg-purple-50' : 'bg-slate-50'"
          >
            <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
              :class="getSceneScriptScore(line.id) ? 'bg-green-500 text-white' : 'bg-slate-300 text-slate-600'"
            >
              {{ getSceneScriptScore(line.id) ? '✓' : idx + 1 }}
            </span>
            <div class="flex-1">
              <p class="text-xs text-slate-400">{{ line.role }}</p>
              <p class="text-sm text-slate-700">{{ line.text }}</p>
            </div>
            <span v-if="getSceneScriptScore(line.id)" class="text-sm font-bold" :class="scoreColor(getSceneScriptScore(line.id)!.overall)">
              {{ getSceneScriptScore(line.id)!.overall }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="mode === 'topic'" class="space-y-4">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">💬 选择话题</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
          <button
            v-for="t in topics"
            :key="t.id"
            @click="switchTopic(t.id)"
            class="p-3 rounded-xl text-center transition-all"
            :class="currentTopicId === t.id
              ? 'bg-emerald-500 text-white shadow-lg'
              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'"
          >
            <span class="text-xs font-semibold block">{{ t.topic }}</span>
            <span class="text-xs text-slate-400 block mt-1">{{ t.zh }}</span>
          </button>
        </div>

        <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-4">
          <p class="text-sm text-slate-500 mb-1">话题</p>
          <h3 class="text-2xl font-bold text-slate-800 mb-2">{{ currentTopic.topic }}</h3>
          <p class="text-sm text-slate-600 mb-4">{{ currentTopic.zh }}</p>

          <p class="text-xs text-slate-500 mb-2">🔑 关键词</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="kw in currentTopic.keywords" :key="kw" class="px-3 py-1 bg-white text-emerald-700 rounded-lg text-xs font-semibold border border-emerald-200">
              {{ kw }}
            </span>
          </div>

          <p class="text-xs text-slate-500 mb-2">💡 示例句子</p>
          <div class="space-y-2">
            <div
              v-for="(s, idx) in currentTopic.sampleSentences"
              :key="idx"
              class="p-3 bg-white rounded-xl flex items-start gap-2"
            >
              <button @click="playLine(s)" class="text-slate-400 hover:text-emerald-600 text-sm flex-shrink-0 mt-0.5">🔊</button>
              <p class="text-sm text-slate-700">{{ s }}</p>
            </div>
          </div>
        </div>

        <div class="text-center space-y-3">
          <p class="text-sm text-slate-600">📝 请用英语就这个话题进行3句话左右的陈述，大胆开口吧！</p>
          <button
            @click="toggleFreeRecording"
            :disabled="!isSupported"
            class="px-8 py-3 rounded-2xl text-base font-bold shadow-lg transition-all"
            :class="isListening
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
              : 'bg-gradient-to-br from-emerald-400 to-emerald-600 hover:from-emerald-500 hover:to-emerald-700 text-white'"
          >
            {{ isListening ? '🔴 正在录音... 点击停止' : '🎤 开始陈述' }}
          </button>

          <div v-if="transcript" class="p-4 bg-slate-50 rounded-xl text-left">
            <p class="text-xs text-slate-400 mb-1">你的陈述：</p>
            <p class="text-sm text-slate-700">{{ transcript }}</p>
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
            : 'bg-gradient-to-br from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white'"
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
