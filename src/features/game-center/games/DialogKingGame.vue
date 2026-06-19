<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import { playText, stopAudio } from '@/composables/useAudio'
import { useSpeechRecognition } from '@/composables/useSpeech'

const emit = defineEmits<{ (e: 'close'): void }>()

interface Scenario {
  id: string
  situation: string
  context: string
  prompt: string
  options: { text: string; score: number; reason: string }[]
}

const SCENARIOS: Scenario[] = [
  {
    id: 'restaurant',
    situation: '🍽 餐厅点餐',
    context: '你走进一家西餐厅，服务员热情地问你："Good evening! Do you have a reservation?"',
    prompt: '你应该如何回应？',
    options: [
      { text: 'Good evening! I would like a table for two, please.', score: 10, reason: '礼貌且明确地提出座位需求。' },
      { text: 'Yes, I have a reservation under the name Li.', score: 8, reason: '回答了预订问题，但没有当前情境下的自然回应。' },
      { text: 'I want food. Give me menu.', score: 3, reason: '语气生硬，语法不完整。' }
    ]
  },
  {
    id: 'greeting',
    situation: '👋 朋友见面',
    context: '你的英国朋友 Amy 说："Hi! How are you doing today?"',
    prompt: '最自然的回答是？',
    options: [
      { text: 'I am fine, thank you. And you?', score: 8, reason: '标准礼貌回答，但略显正式。' },
      { text: "I'm great, thanks! Just got back from school. How about you?", score: 10, reason: '自然亲切，带有分享信息，是地道对话。' },
      { text: 'Yes, I am fine.', score: 4, reason: '过于简短，没有形成对话。' }
    ]
  },
  {
    id: 'shopping',
    situation: '🛍 购物询问',
    context: '店员问你："Can I help you find something?"',
    prompt: '你想买一双运动鞋，如何回答最合适？',
    options: [
      { text: "I'm looking for a pair of sneakers. Do you have any in size 8?", score: 10, reason: '清晰表达需求和细节。' },
      { text: 'I want shoes.', score: 4, reason: '过于简短，信息不足。' },
      { text: 'Yes, please. Where are the clothes?', score: 6, reason: '礼貌但没有具体说要买什么。' }
    ]
  },
  {
    id: 'direction',
    situation: '🗺 问路',
    context: '你在伦敦迷路了，对一位路人说："Excuse me, could you tell me how to get to the subway station?"',
    prompt: '对方回答："Sure! Go straight and turn left at the second traffic light." 你应如何继续？',
    options: [
      { text: 'Thank you very much!', score: 10, reason: '礼貌致谢结束对话。' },
      { text: 'OK, I see.', score: 7, reason: '可以理解，但略缺礼貌。' },
      { text: 'What?', score: 2, reason: '不礼貌且信息不明。' }
    ]
  },
  {
    id: 'apology',
    situation: '🙇 道歉',
    context: '你不小心撞到同学，把他的书弄掉了。',
    prompt: '你应该说什么？',
    options: [
      { text: "Oh, I'm so sorry! Let me help you pick those up.", score: 10, reason: '真诚道歉并主动提供帮助。' },
      { text: 'Sorry.', score: 6, reason: '简短但缺少行动。' },
      { text: "It's your fault.", score: 1, reason: '错误的回应。' }
    ]
  },
  {
    id: 'interview',
    situation: '💼 自我介绍',
    context: '英语课上老师让大家做自我介绍。',
    prompt: '最完整自然的回答是？',
    options: [
      { text: "Hi everyone! My name is Tom. I'm from Shanghai and I love playing basketball and reading.", score: 10, reason: '完整、自然、包含爱好。' },
      { text: 'My name is Tom.', score: 4, reason: '过于简短。' },
      { text: 'Hello Tom, nice to meet you.', score: 2, reason: '混淆了自我介绍的表达。' }
    ]
  }
]

const { isSupported: speechSupported, transcript, start: startSpeech, stop: stopSpeech } = useSpeechRecognition()

const sessionStarted = ref(false)
const sessionOver = ref(false)
const scenarioIndex = ref(0)
const pickedIdx = ref<number | null>(null)
const revealed = ref(false)
const totalScore = ref(0)
const rounds = ref<{ max: number; actual: number }[]>([])
const voiceInput = ref(false)
const voiceResult = ref('')
const voiceScore = ref(0)
const scenarios = ref<Scenario[]>([])

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function startGame() {
  scenarios.value = shuffle(SCENARIOS).slice(0, 5)
  scenarioIndex.value = 0
  pickedIdx.value = null
  revealed.value = false
  totalScore.value = 0
  rounds.value = []
  voiceInput.value = false
  voiceResult.value = ''
  voiceScore.value = 0
  sessionStarted.value = true
  sessionOver.value = false
}

const current = computed(() => scenarios.value[scenarioIndex.value])
const maxOptionScore = computed(() => Math.max(...(current.value?.options.map((o) => o.score) ?? [0])))

function pick(idx: number) {
  if (revealed.value) return
  pickedIdx.value = idx
  revealed.value = true
  const score = current.value.options[idx].score
  totalScore.value += score
  rounds.value.push({ max: maxOptionScore.value, actual: score })
}

function toggleVoice() {
  voiceInput.value = !voiceInput.value
  if (voiceInput.value) {
    voiceResult.value = ''
    voiceScore.value = 0
    startSpeech()
  } else {
    stopSpeech()
    const t = transcript.value.trim().toLowerCase()
    if (!t) {
      voiceResult.value = '没有听到你的回答。请重试或选择下方选项。'
      voiceScore.value = 0
      return
    }
    voiceResult.value = `你说的是: "${transcript.value.trim()}"`
    const keywords = ['thank', 'please', 'sorry', 'excuse', 'i would', 'i am', 'looking for', 'hi', 'hello']
    const hit = keywords.filter((k) => t.includes(k)).length
    voiceScore.value = Math.min(10, 3 + hit * 2)
  }
}

function playContext() {
  if (current.value) playText(current.value.context, 0.9, 'uk')
}

function next() {
  if (scenarioIndex.value + 1 >= scenarios.value.length) {
    sessionOver.value = true
    return
  }
  scenarioIndex.value++
  pickedIdx.value = null
  revealed.value = false
  voiceInput.value = false
  voiceResult.value = ''
  voiceScore.value = 0
  stopSpeech()
}

const finalScore = computed(() => {
  const max = scenarios.value.length * 10
  return { total: totalScore.value, max }
})

onBeforeUnmount(() => stopAudio())
</script>

<template>
  <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-xl font-bold text-slate-800">👑 情景对话王</h2>
      <button @click="emit('close')" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
    </div>

    <div v-if="!sessionStarted || sessionOver" class="space-y-4">
      <div v-if="sessionOver" class="p-4 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl text-center">
        <p class="text-2xl font-bold text-pink-600 mb-1">🏆 挑战完成</p>
        <p class="text-slate-600">
          总得分 <b>{{ finalScore.total }}</b> / {{ finalScore.max }}
        </p>
        <div class="flex flex-wrap gap-2 justify-center mt-3">
          <div v-for="(r, i) in rounds" :key="i" class="px-3 py-1 rounded-full text-xs text-white bg-pink-500">
            第{{ i + 1 }}轮 {{ r.actual }}/{{ r.max }}
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <p class="text-sm text-slate-600">
          每道题模拟一个真实场景，选择最自然的英语回答。最高分的回答越地道！你也可以使用语音输入功能说出你的答案。
        </p>
      </div>

      <button
        @click="startGame"
        class="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl font-semibold"
      >
        {{ sessionOver ? '🔄 再来一局' : '▶ 开始挑战' }}
      </button>
    </div>

    <div v-else class="space-y-4">
      <div class="flex items-center justify-between text-sm">
        <span class="text-slate-500">{{ scenarioIndex + 1 }} / {{ scenarios.length }}</span>
        <span class="text-pink-600 font-semibold">⭐ {{ totalScore }}</span>
      </div>

      <div class="bg-gradient-to-br from-red-50 to-pink-100 rounded-xl p-5">
        <p class="text-lg font-bold text-slate-800 mb-2">{{ current?.situation }}</p>
        <p class="text-sm text-slate-600 mb-3 italic">{{ current?.context }}</p>
        <button
          @click="playContext"
          class="px-4 py-2 bg-white rounded-lg text-sm text-pink-600 font-semibold shadow hover:shadow-md"
        >
          🔊 听一下
        </button>
        <p class="mt-3 text-sm font-semibold text-slate-700">{{ current?.prompt }}</p>
      </div>

      <div class="space-y-2">
        <button
          v-for="(opt, i) in current.options"
          :key="i"
          @click="pick(i)"
          :disabled="revealed"
          class="w-full text-left px-4 py-3 rounded-xl border-2 font-medium transition-all text-sm"
          :class="{
            'border-slate-200 hover:border-pink-400 hover:bg-pink-50': !revealed,
            'border-green-500 bg-green-50 text-green-700': revealed && opt.score === maxOptionScore,
            'border-orange-400 bg-orange-50 text-orange-700':
              revealed && pickedIdx === i && opt.score > 0 && opt.score < maxOptionScore,
            'border-red-500 bg-red-50 text-red-700': revealed && pickedIdx === i && opt.score === 0,
            'bg-slate-50 text-slate-400': revealed && pickedIdx !== i
          }"
        >
          <div class="flex items-start justify-between gap-2">
            <span>{{ opt.text }}</span>
            <span v-if="revealed" class="text-xs font-bold whitespace-nowrap">
              {{ opt.score }} 分
            </span>
          </div>
          <p v-if="revealed" class="text-xs mt-1 text-slate-500">{{ opt.reason }}</p>
        </button>
      </div>

      <div class="bg-pink-50 rounded-xl p-3 text-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="font-semibold text-pink-700">🎙 语音回答（可选）</span>
          <button
            v-if="speechSupported"
            @click="toggleVoice"
            class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
            :class="
              voiceInput
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-pink-500 text-white hover:bg-pink-600'
            "
          >
            {{ voiceInput ? '⏹ 停止' : '▶ 开始录音' }}
          </button>
          <span v-else class="text-xs text-slate-400">浏览器不支持语音识别</span>
        </div>
        <p v-if="voiceResult" class="text-slate-700">{{ voiceResult }}</p>
        <p v-if="voiceScore > 0" class="text-pink-600 font-semibold text-xs mt-1">
          语音表达评分: {{ voiceScore }} / 10
        </p>
      </div>

      <button
        v-if="revealed"
        @click="next"
        class="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-semibold"
      >
        {{ scenarioIndex + 1 >= scenarios.length ? '查看结果' : '下一题 →' }}
      </button>
    </div>
  </div>
</template>
