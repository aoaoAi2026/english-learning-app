<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText, stopAudio } from '@/composables/useAudio'
import { useAdaptiveEngine } from '@/composables/useAdaptiveEngine'

type ListeningMode = 'word' | 'dictation' | 'qa' | 'blind' | 'intensive'
type PlaybackSpeed = 0.5 | 0.75 | 1.0 | 1.25 | 1.5 | 2.0

interface ListeningItem {
  id: number
  prompt: string
  answer: string
  zh?: string
  options?: string[]
  difficulty: number
}

const mode = ref<ListeningMode>('word')
const speechRate = ref<PlaybackSpeed>(1.0)
const currentIndex = ref(0)
const userInput = ref('')
const resultShown = ref<'none' | 'correct' | 'wrong'>('none')
const totalAnswered = ref(0)
const totalCorrect = ref(0)
const revealText = ref(false)
const playCount = ref(0)
const hintLevel = ref(0)
const adaptive = useAdaptiveEngine()

const wordItems = ref<ListeningItem[]>([
  { id: 1, prompt: 'apple', answer: 'apple', zh: '苹果', difficulty: 1 },
  { id: 2, prompt: 'banana', answer: 'banana', zh: '香蕉', difficulty: 1 },
  { id: 3, prompt: 'family', answer: 'family', zh: '家庭', difficulty: 1 },
  { id: 4, prompt: 'mother', answer: 'mother', zh: '妈妈', difficulty: 1 },
  { id: 5, prompt: 'father', answer: 'father', zh: '爸爸', difficulty: 1 },
  { id: 6, prompt: 'orange', answer: 'orange', zh: '橙子', difficulty: 1 },
  { id: 7, prompt: 'beautiful', answer: 'beautiful', zh: '美丽的', difficulty: 2 },
  { id: 8, prompt: 'dangerous', answer: 'dangerous', zh: '危险的', difficulty: 2 }
])

const dictationItems = ref<ListeningItem[]>([
  { id: 1, prompt: 'I like apples.', answer: 'I like apples', zh: '我喜欢苹果。', difficulty: 1 },
  { id: 2, prompt: 'She has two brothers.', answer: 'She has two brothers', zh: '她有两个兄弟。', difficulty: 1 },
  { id: 3, prompt: 'My mother is a teacher.', answer: 'My mother is a teacher', zh: '我妈妈是一名老师。', difficulty: 2 },
  { id: 4, prompt: 'They play football every day.', answer: 'They play football every day', zh: '他们每天踢足球。', difficulty: 2 },
  { id: 5, prompt: 'Learning English is fun and useful.', answer: 'Learning English is fun and useful', zh: '学习英语既有趣又有用。', difficulty: 3 }
])

const qaItems = ref<ListeningItem[]>([
  {
    id: 1,
    prompt: "Tom has three apples. He gives one to his sister. How many apples does Tom have now?",
    answer: 'two',
    zh: '汤姆有三个苹果，他给了一个给妹妹，现在还剩几个？',
    options: ['one', 'two', 'three', 'four'],
    difficulty: 2
  },
  {
    id: 2,
    prompt: "Lily's mother is a doctor. Her father is a teacher. What is Lily's mother?",
    answer: 'a doctor',
    zh: '莉莉的妈妈是医生，爸爸是老师，请问莉莉的妈妈是什么职业？',
    options: ['a teacher', 'a doctor', 'a nurse', 'a worker'],
    difficulty: 2
  },
  {
    id: 3,
    prompt: "It is sunny today. The children are playing in the park. How is the weather today?",
    answer: 'sunny',
    zh: '今天天气晴朗，孩子们在公园里玩，今天的天气怎么样？',
    options: ['rainy', 'cloudy', 'sunny', 'windy'],
    difficulty: 2
  },
  {
    id: 4,
    prompt: "The train leaves at nine o'clock in the morning. We need to arrive thirty minutes before departure. What time should we arrive?",
    answer: 'half past eight',
    zh: '火车早上九点出发，我们需要提前三十分钟到达，应该几点到达？',
    options: ['eight o\'clock', 'half past eight', 'nine o\'clock', 'half past nine'],
    difficulty: 3
  }
])

const blindItems = ref<ListeningItem[]>([
  { id: 1, prompt: 'Good morning! How are you today?', answer: 'Good morning How are you today', zh: '早上好！你今天好吗？', difficulty: 2 },
  { id: 2, prompt: 'I would like a cup of coffee, please.', answer: 'I would like a cup of coffee please', zh: '我想要一杯咖啡，谢谢。', difficulty: 2 },
  { id: 3, prompt: 'Excuse me, could you tell me how to get to the station?', answer: 'Excuse me could you tell me how to get to the station', zh: '打扰了，能告诉我怎么去车站吗？', difficulty: 3 },
  { id: 4, prompt: 'Reading is a good habit that helps us learn new things.', answer: 'Reading is a good habit that helps us learn new things', zh: '阅读是帮助我们学习新事物的好习惯。', difficulty: 3 },
  { id: 5, prompt: 'The weather is very nice today. Let us go for a walk in the park.', answer: 'The weather is very nice today Let us go for a walk in the park', zh: '今天天气很好，我们去公园散步吧。', difficulty: 3 }
])

const intensiveItems = ref<ListeningItem[]>([
  {
    id: 1,
    prompt: 'The beautiful girl is reading an interesting book in the library.',
    answer: 'The beautiful girl is reading an interesting book in the library',
    zh: '这个漂亮的女孩正在图书馆里读一本有趣的书。',
    difficulty: 3
  },
  {
    id: 2,
    prompt: 'My family goes to the supermarket every Sunday to buy fresh food and drinks.',
    answer: 'My family goes to the supermarket every Sunday to buy fresh food and drinks',
    zh: '我们家每个星期天都会去超市买新鲜的食物和饮料。',
    difficulty: 3
  },
  {
    id: 3,
    prompt: 'Learning a new language takes time and practice, but it is very rewarding.',
    answer: 'Learning a new language takes time and practice but it is very rewarding',
    zh: '学习一门新语言需要时间和练习，但它是非常值得的。',
    difficulty: 4
  }
])

const currentItems = computed(() => {
  switch (mode.value) {
    case 'word': return wordItems.value
    case 'dictation': return dictationItems.value
    case 'qa': return qaItems.value
    case 'blind': return blindItems.value
    case 'intensive': return intensiveItems.value
    default: return wordItems.value
  }
})

const currentItem = computed(() => currentItems.value[currentIndex.value])

const accuracy = computed(() => {
  if (totalAnswered.value === 0) return 0
  return Math.round((totalCorrect.value / totalAnswered.value) * 100)
})

const adaptiveLevelName = computed(() => adaptive.getLevelName(adaptive.state.value.listeningLevel))
const adaptiveLevelNum = computed(() => adaptive.state.value.listeningLevel)

function switchMode(newMode: ListeningMode) {
  mode.value = newMode
  currentIndex.value = 0
  userInput.value = ''
  resultShown.value = 'none'
  revealText.value = false
  playCount.value = 0
  hintLevel.value = 0
  stopAudio()
}

function playPrompt() {
  playText(currentItem.value.prompt, speechRate.value, 'uk')
  playCount.value++
}

function setRate(rate: PlaybackSpeed) {
  speechRate.value = rate
}

function submitAnswer() {
  const normalized = userInput.value.trim().toLowerCase().replace(/[.!?]/g, '').replace(/\s+/g, ' ')
  const answer = currentItem.value.answer.trim().toLowerCase().replace(/[.!?]/g, '').replace(/\s+/g, ' ')
  const isCorrect = normalized === answer || normalized.includes(answer) || answer.includes(normalized)
  resultShown.value = isCorrect ? 'correct' : 'wrong'
  totalAnswered.value++
  if (isCorrect) {
    totalCorrect.value++
    const newRate = totalCorrect.value / totalAnswered.value
    adaptive.adjustListeningDifficulty(newRate)
  }
}

function selectOption(opt: string) {
  userInput.value = opt
}

function nextItem() {
  currentIndex.value = (currentIndex.value + 1) % currentItems.value.length
  userInput.value = ''
  resultShown.value = 'none'
  revealText.value = false
  playCount.value = 0
  hintLevel.value = 0
}

function resetStats() {
  totalAnswered.value = 0
  totalCorrect.value = 0
}

function toggleReveal() {
  revealText.value = !revealText.value
}

function showHint() {
  hintLevel.value = Math.min(hintLevel.value + 1, 3)
}

function getHintText(): string {
  const answer = currentItem.value.answer
  const zh = currentItem.value.zh || ''
  if (hintLevel.value === 0) return ''
  if (hintLevel.value === 1) return `提示：共 ${answer.split(' ').length} 个单词，${zh}`
  if (hintLevel.value === 2) {
    const words = answer.split(' ')
    return words.map(w => w[0] + '_'.repeat(Math.max(w.length - 1, 0))).join(' ')
  }
  return answer
}

const playbackSpeeds: PlaybackSpeed[] = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0]
const speedLabels: Record<PlaybackSpeed, string> = {
  0.5: '0.5x 慢速',
  0.75: '0.75x 较慢',
  1.0: '1.0x 正常',
  1.25: '1.25x 较快',
  1.5: '1.5x 快速',
  2.0: '2.0x 极速'
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎧 听力练习</h1>
      <p class="text-slate-500">听音、听写、问答、盲听、精听——全面提升听力理解能力</p>
      <div class="mt-3 text-sm text-slate-600">
        <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
          当前自适应水平：{{ adaptiveLevelName }}（L{{ adaptiveLevelNum }}）
        </span>
      </div>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4">
      <div class="mb-4">
        <h3 class="text-sm font-bold text-slate-700 mb-2">🎯 练习模式</h3>
        <div class="flex flex-wrap gap-2">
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
          <button
            @click="switchMode('blind')"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="mode === 'blind' ? 'bg-purple-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            👂 盲听
          </button>
          <button
            @click="switchMode('intensive')"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            :class="mode === 'intensive' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            📖 精听
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2 flex-wrap border-t border-slate-100 pt-4">
        <span class="text-sm text-slate-500 mr-2">⏩ 播放速度：</span>
        <button
          v-for="rate in playbackSpeeds"
          :key="rate"
          @click="setRate(rate)"
          class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
          :class="speechRate === rate ? 'bg-orange-400 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          :title="speedLabels[rate]"
        >
          {{ rate }}x
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div class="md:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
        <div class="text-center mb-4">
          <p class="text-xs text-slate-400 mb-2">
            第 {{ currentIndex + 1 }} / {{ currentItems.length }} 题 · 难度
            <span v-for="s in currentItem.difficulty" :key="s">⭐</span>
          </p>
          <button
            @click="playPrompt"
            class="px-8 py-4 bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white rounded-2xl text-lg font-bold shadow-lg transition-all hover:scale-105"
          >
            🔊 播放音频（{{ speechRate }}x）
          </button>
          <p class="text-xs text-slate-400 mt-2">已播放 {{ playCount }} 次</p>
        </div>

        <div v-if="mode === 'qa' && currentItem.options" class="mb-4">
          <p class="text-sm text-slate-600 mb-2 text-center">选择正确答案：</p>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="opt in currentItem.options"
              :key="opt"
              @click="selectOption(opt)"
              class="p-3 text-sm rounded-xl border-2 transition-colors text-left"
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
            :placeholder="mode === 'word' ? '写下你听到的单词...' : mode === 'blind' ? '盲听：写下你听到的句子...' : '精听：逐字写下...'"
            class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-center text-lg focus:border-blue-400 focus:outline-none"
          />
        </div>

        <div v-if="(mode === 'blind' || mode === 'intensive') && hintLevel < 3" class="text-center mb-3">
          <button
            @click="showHint"
            class="text-xs text-slate-500 hover:text-slate-700 underline"
          >
            💡 需要提示？（{{ hintLevel }}/3）
          </button>
        </div>
        <div v-if="hintLevel > 0" class="text-center mb-3 p-3 bg-amber-50 rounded-xl">
          <p class="text-sm text-amber-700">{{ getHintText() }}</p>
        </div>

        <div v-if="mode === 'blind' || mode === 'intensive'" class="text-center mb-3">
          <button
            @click="toggleReveal"
            class="text-xs text-slate-500 hover:text-slate-700 underline"
          >
            {{ revealText ? '🙈 隐藏原文' : '👀 显示原文' }}
          </button>
        </div>
        <div v-if="revealText" class="mb-3 p-4 bg-slate-50 rounded-xl">
          <p class="text-base font-semibold text-slate-700 text-center mb-1">{{ currentItem.prompt }}</p>
          <p class="text-xs text-slate-500 text-center">{{ currentItem.zh }}</p>
        </div>

        <div class="flex items-center justify-center gap-2">
          <button
            @click="submitAnswer"
            class="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold"
          >
            ✅ 提交答案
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
          <p class="text-xs text-slate-500 mt-1" v-if="currentItem.zh">{{ currentItem.zh }}</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-4">
        <div>
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-sm font-bold text-slate-700">📊 正确率</h3>
            <button @click="resetStats" class="text-xs text-slate-400 hover:text-slate-600">重置</button>
          </div>
          <div class="h-4 bg-slate-100 rounded-full overflow-hidden mb-2">
            <div class="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500" :style="{ width: `${accuracy}%` }" />
          </div>
          <div class="flex items-center justify-between">
            <p class="text-3xl font-bold text-slate-800">{{ accuracy }}%</p>
            <p class="text-xs text-slate-500">{{ totalCorrect }} / {{ totalAnswered }}</p>
          </div>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <h3 class="text-sm font-bold text-slate-700 mb-3">💡 模式说明</h3>
          <div class="space-y-2 text-xs text-slate-600">
            <p><strong class="text-blue-600">听音选词：</strong>听单词，输入单词拼写</p>
            <p><strong class="text-blue-600">听写：</strong>听句子，完整写下来</p>
            <p><strong class="text-blue-600">听答：</strong>听短文，选择正确答案</p>
            <p><strong class="text-purple-600">盲听：</strong>不看原文，凭听力写句子</p>
            <p><strong class="text-emerald-600">精听：</strong>逐字逐句仔细听，提高精度</p>
          </div>
        </div>

        <div class="border-t border-slate-100 pt-4">
          <h3 class="text-sm font-bold text-slate-700 mb-2">⚡ 自适应推荐</h3>
          <div class="space-y-2">
            <div v-for="ex in adaptive.getRecommendedExercises()" :key="ex.type" class="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">
              <p class="font-semibold text-slate-700">{{ ex.type }}（难度 L{{ ex.difficulty }}）</p>
              <p class="text-slate-500">{{ ex.reason }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
