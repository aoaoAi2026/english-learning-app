<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText, stopAudio } from '@/composables/useAudio'

interface GameCard {
  id: string
  title: string
  icon: string
  description: string
  skill: string
  playable: boolean
  color: string
}

const games = ref<GameCard[]>([
  {
    id: 'flashcards',
    title: '单词闪卡',
    icon: '🎴',
    description: '翻转卡片学习单词，记忆释义与发音',
    skill: '训练能力：单词记忆 / 发音',
    playable: true,
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 'spelling-bee',
    title: '拼写蜜蜂',
    icon: '🐝',
    description: '听音拼写单词，锻炼拼写能力',
    skill: '训练能力：拼写 / 听音辨词',
    playable: true,
    color: 'from-yellow-400 to-orange-500'
  },
  {
    id: 'matching',
    title: '连连看',
    icon: '🔗',
    description: '连接匹配的单词与释义',
    skill: '训练能力：快速联想 / 反应力',
    playable: false,
    color: 'from-pink-400 to-rose-500'
  },
  {
    id: 'grammar-miner',
    title: '语法矿工',
    icon: '⛏️',
    description: '挖掘语法规则，解答语法题目',
    skill: '训练能力：语法规则 / 句式应用',
    playable: false,
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'listening-catcher',
    title: '听力捕手',
    icon: '🎧',
    description: '捕捉关键信息，提升听力理解',
    skill: '训练能力：听力 / 信息抓取',
    playable: false,
    color: 'from-indigo-400 to-purple-500'
  },
  {
    id: 'conversation-king',
    title: '情景对话王',
    icon: '👑',
    description: '模拟真实场景对话，练习口语表达',
    skill: '训练能力：情景对话 / 口语流畅度',
    playable: false,
    color: 'from-red-400 to-pink-500'
  },
  {
    id: 'sentence-puzzle',
    title: '句子拼图',
    icon: '🧩',
    description: '拼凑单词组成完整句子',
    skill: '训练能力：句子结构 / 逻辑',
    playable: false,
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'word-battle',
    title: '单词大作战',
    icon: '⚔️',
    description: '限时选对正确的单词释义',
    skill: '训练能力：快速识别 / 反应力',
    playable: false,
    color: 'from-orange-400 to-red-500'
  },
  {
    id: 'pronunciation-adventure',
    title: '发音大冒险',
    icon: '🎙️',
    description: '模仿标准发音，获得发音评分',
    skill: '训练能力：发音 / 语调',
    playable: false,
    color: 'from-green-400 to-emerald-500'
  }
])

const activeGame = ref<string | null>(null)
const flashcardIndex = ref(0)
const flashcards = ref([
  { word: 'apple', zh: '苹果', phonetic: '/ˈæpl/' },
  { word: 'banana', zh: '香蕉', phonetic: '/bəˈnɑːnə/' },
  { word: 'cat', zh: '猫', phonetic: '/kæt/' },
  { word: 'dog', zh: '狗', phonetic: '/dɒɡ/' },
  { word: 'egg', zh: '鸡蛋', phonetic: '/eɡ/' }
])
const isFlipped = ref(false)

const spellingWord = ref('')
const spellingInput = ref('')
const spellingResult = ref<'none' | 'correct' | 'wrong'>('none')
const spellingWordList = ref(['apple', 'banana', 'cat', 'dog', 'egg', 'family', 'mother', 'father'])
const spellingIndex = ref(0)

const currentCard = computed(() => flashcards.value[flashcardIndex.value])
const currentSpellingWord = computed(() => spellingWordList.value[spellingIndex.value])

function startGame(id: string) {
  const game = games.value.find(g => g.id === id)
  if (!game?.playable) return
  activeGame.value = id
  if (id === 'flashcards') {
    flashcardIndex.value = 0
    isFlipped.value = false
  } else if (id === 'spelling-bee') {
    spellingIndex.value = 0
    spellingInput.value = ''
    spellingResult.value = 'none'
    spellingWord.value = currentSpellingWord.value
  }
}

function closeGame() {
  stopAudio()
  activeGame.value = null
}

function flipCard() {
  isFlipped.value = !isFlipped.value
}

function nextCard() {
  flashcardIndex.value = (flashcardIndex.value + 1) % flashcards.value.length
  isFlipped.value = false
}

function playWordSound(word: string) {
  playText(word, 0.9, 'uk')
}

function playSpellingWord() {
  playText(spellingWord.value, 0.9, 'uk')
}

function checkSpelling() {
  if (spellingInput.value.trim().toLowerCase() === spellingWord.value.toLowerCase()) {
    spellingResult.value = 'correct'
  } else {
    spellingResult.value = 'wrong'
  }
}

function nextSpelling() {
  spellingIndex.value = (spellingIndex.value + 1) % spellingWordList.value.length
  spellingWord.value = spellingWordList.value[spellingIndex.value]
  spellingInput.value = ''
  spellingResult.value = 'none'
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <header class="mb-8">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎮 游戏中心</h1>
      <p class="text-slate-500">选择一款游戏，在趣味中学习英语</p>
    </header>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="game in games"
        :key="game.id"
        class="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100"
        :class="{ 'opacity-60': !game.playable }"
      >
        <div :class="['h-24 bg-gradient-to-br flex items-center justify-center text-5xl', game.color]">
          <span>{{ game.icon }}</span>
        </div>
        <div class="p-5">
          <h3 class="text-lg font-bold text-slate-800 mb-1">{{ game.title }}</h3>
          <p class="text-sm text-slate-500 mb-3">{{ game.description }}</p>
          <p class="text-xs text-slate-400 mb-4">{{ game.skill }}</p>
          <button
            @click="startGame(game.id)"
            :disabled="!game.playable"
            class="w-full py-2.5 rounded-lg text-sm font-semibold transition-colors"
            :class="game.playable ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-slate-200 text-slate-500 cursor-not-allowed'"
          >
            {{ game.playable ? '▶ 开始游戏' : '敬请期待' }}
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="activeGame"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="closeGame"
    >
      <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold text-slate-800">
            {{ activeGame === 'flashcards' ? '🎴 单词闪卡' : '🐝 拼写蜜蜂' }}
          </h2>
          <button @click="closeGame" class="text-slate-400 hover:text-slate-600 text-2xl leading-none">×</button>
        </div>

        <div v-if="activeGame === 'flashcards'" class="text-center">
          <div
            @click="flipCard"
            class="mx-auto mb-4 cursor-pointer bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-8 min-h-48 flex flex-col items-center justify-center select-none hover:scale-105 transition-transform"
          >
            <template v-if="!isFlipped">
              <p class="text-3xl font-bold text-slate-800 mb-2">{{ currentCard.word }}</p>
              <p class="text-sm text-slate-500">{{ currentCard.phonetic }}</p>
              <button
                @click.stop="playWordSound(currentCard.word)"
                class="mt-3 px-4 py-1.5 bg-white rounded-full text-sm text-blue-600 shadow hover:shadow-md"
              >
                🔊 播放发音
              </button>
              <p class="mt-3 text-xs text-slate-400">点击卡片查看中文</p>
            </template>
            <template v-else>
              <p class="text-4xl font-bold text-blue-600 mb-2">{{ currentCard.zh }}</p>
              <p class="text-sm text-slate-500">{{ currentCard.word }}</p>
              <p class="mt-3 text-xs text-slate-400">点击卡片翻回</p>
            </template>
          </div>
          <p class="text-sm text-slate-500 mb-3">{{ flashcardIndex + 1 }} / {{ flashcards.length }}</p>
          <button
            @click="nextCard"
            class="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold"
          >
            下一张 →
          </button>
        </div>

        <div v-if="activeGame === 'spelling-bee'" class="space-y-4">
          <p class="text-center text-slate-600 text-sm">听单词发音，正确拼写它</p>
          <div class="flex justify-center">
            <button
              @click="playSpellingWord"
              class="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-white rounded-xl text-lg font-bold"
            >
              🔊 播放单词
            </button>
          </div>
          <input
            v-model="spellingInput"
            @keyup.enter="checkSpelling"
            type="text"
            placeholder="请输入单词拼写..."
            class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-400 focus:outline-none text-center text-lg"
          />
          <button
            @click="checkSpelling"
            class="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold"
          >
            检查答案
          </button>
          <div
            v-if="spellingResult !== 'none'"
            class="text-center py-3 rounded-xl font-semibold"
            :class="spellingResult === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
          >
            {{ spellingResult === 'correct' ? '✅ 太棒了！答对了！' : `❌ 再试试，正确答案：${spellingWord}` }}
          </div>
          <p class="text-center text-xs text-slate-400">{{ spellingIndex + 1 }} / {{ spellingWordList.length }}</p>
          <button
            @click="nextSpelling"
            class="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
          >
            下一个单词 →
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
