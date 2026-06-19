<script setup lang="ts">
import { ref } from 'vue'
import FlashCardGame from './games/FlashCardGame.vue'
import SpellingBeeGame from './games/SpellingBeeGame.vue'
import MatchingGame from './games/MatchingGame.vue'
import GrammarMineGame from './games/GrammarMineGame.vue'
import ListeningCatcherGame from './games/ListeningCatcherGame.vue'
import DialogKingGame from './games/DialogKingGame.vue'
import SentencePuzzle from './games/SentencePuzzle.vue'
import WordBattleGame from './games/WordBattleGame.vue'
import PronunciationAdventure from './games/PronunciationAdventure.vue'

interface GameCard {
  id: string
  title: string
  icon: string
  description: string
  skill: string
  color: string
}

const games = ref<GameCard[]>([
  {
    id: 'flashcards',
    title: '单词闪卡',
    icon: '🎴',
    description: '翻转卡片学习单词，记忆释义与发音',
    skill: '训练能力：单词记忆 / 发音',
    color: 'from-blue-400 to-indigo-500'
  },
  {
    id: 'spelling-bee',
    title: '拼写蜜蜂',
    icon: '🐝',
    description: '听音拼写单词，锻炼拼写能力',
    skill: '训练能力：拼写 / 听音辨词',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    id: 'matching',
    title: '连连看',
    icon: '🔗',
    description: '连接匹配的单词与释义',
    skill: '训练能力：快速联想 / 反应力',
    color: 'from-pink-400 to-rose-500'
  },
  {
    id: 'grammar-miner',
    title: '语法矿工',
    icon: '⛏️',
    description: '挖掘语法规则，解答语法题目',
    skill: '训练能力：语法规则 / 句式应用',
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'listening-catcher',
    title: '听力捕手',
    icon: '🎧',
    description: '捕捉关键信息，提升听力理解',
    skill: '训练能力：听力 / 信息抓取',
    color: 'from-indigo-400 to-purple-500'
  },
  {
    id: 'conversation-king',
    title: '情景对话王',
    icon: '👑',
    description: '模拟真实场景对话，练习口语表达',
    skill: '训练能力：情景对话 / 口语流畅度',
    color: 'from-red-400 to-pink-500'
  },
  {
    id: 'sentence-puzzle',
    title: '句子拼图',
    icon: '🧩',
    description: '拼凑单词组成完整句子',
    skill: '训练能力：句子结构 / 逻辑',
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 'word-battle',
    title: '单词大作战',
    icon: '⚔️',
    description: '限时选对正确的单词释义（支持双人对战）',
    skill: '训练能力：快速识别 / 反应力',
    color: 'from-orange-400 to-red-500'
  },
  {
    id: 'pronunciation-adventure',
    title: '发音大冒险',
    icon: '🎙️',
    description: '模仿标准发音，获得发音评分',
    skill: '训练能力：发音 / 语调',
    color: 'from-lime-400 to-green-500'
  }
])

const activeGame = ref<string | null>(null)

function openGame(id: string) {
  activeGame.value = id
}

function closeGame() {
  activeGame.value = null
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <header class="mb-8">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎮 游戏中心</h1>
      <p class="text-slate-500">选择一款游戏，在趣味中学习英语</p>
    </header>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <button
        v-for="game in games"
        :key="game.id"
        @click="openGame(game.id)"
        class="relative bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-slate-100 text-left"
      >
        <div :class="['h-24 bg-gradient-to-br flex items-center justify-center text-5xl', game.color]">
          <span>{{ game.icon }}</span>
        </div>
        <div class="p-5">
          <h3 class="text-lg font-bold text-slate-800 mb-1">{{ game.title }}</h3>
          <p class="text-sm text-slate-500 mb-3">{{ game.description }}</p>
          <p class="text-xs text-slate-400 mb-3">{{ game.skill }}</p>
          <span class="inline-block px-4 py-1.5 rounded-lg text-sm font-semibold bg-blue-500 text-white">
            ▶ 开始游戏
          </span>
        </div>
      </button>
    </div>

    <!-- 游戏弹窗容器 -->
    <Teleport to="body">
      <div
        v-if="activeGame"
        class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 overflow-y-auto"
        @click.self="closeGame"
      >
        <FlashCardGame v-if="activeGame === 'flashcards'" @close="closeGame" />
        <SpellingBeeGame v-else-if="activeGame === 'spelling-bee'" @close="closeGame" />
        <MatchingGame v-else-if="activeGame === 'matching'" @close="closeGame" />
        <GrammarMineGame v-else-if="activeGame === 'grammar-miner'" @close="closeGame" />
        <ListeningCatcherGame v-else-if="activeGame === 'listening-catcher'" @close="closeGame" />
        <DialogKingGame v-else-if="activeGame === 'conversation-king'" @close="closeGame" />
        <SentencePuzzle v-else-if="activeGame === 'sentence-puzzle'" @close="closeGame" />
        <WordBattleGame v-else-if="activeGame === 'word-battle'" @close="closeGame" />
        <PronunciationAdventure v-else-if="activeGame === 'pronunciation-adventure'" @close="closeGame" />
      </div>
    </Teleport>
  </div>
</template>
