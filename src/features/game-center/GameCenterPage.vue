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
  <div class="game-center-page">
    <header class="page-header">
      <div class="header-decoration-left">🎮</div>
      <div class="header-main">
        <h1>🎮 游戏中心</h1>
        <p class="page-subtitle">选择一款游戏，在趣味中学习英语 🌟</p>
      </div>
      <div class="header-decoration-right">🎯</div>
    </header>

    <div class="games-grid">
      <button
        v-for="(game, index) in games"
        :key="game.id"
        @click="openGame(game.id)"
        class="game-card"
        :style="{ animationDelay: `${index * 0.05}s` }"
      >
        <div class="game-icon-wrapper" :class="game.color">
          <span class="game-icon">{{ game.icon }}</span>
          <div class="game-shine"></div>
        </div>
        <div class="game-content">
          <h3 class="game-title">{{ game.title }}</h3>
          <p class="game-description">{{ game.description }}</p>
          <p class="game-skill">{{ game.skill }}</p>
          <button class="play-btn">
            <span>🎮</span>
            <span>开始游戏</span>
          </button>
        </div>
      </button>
    </div>

    <Teleport to="body">
      <div
        v-if="activeGame"
        class="game-modal-overlay"
      >
        <div class="game-modal">
          <button class="modal-close" @click="closeGame">✕</button>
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
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.game-center-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 16px;
  position: relative;
  min-height: 100vh;
}

.page-header {
  text-align: center;
  margin-bottom: 32px;
  position: relative;
}

.header-decoration-left,
.header-decoration-right {
  position: absolute;
  font-size: 36px;
  animation: bounce 2s ease-in-out infinite;
}

.header-decoration-left {
  left: 0;
  top: 50%;
  transform: translateY(-50%);
}

.header-decoration-right {
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  animation-delay: 0.5s;
}

.page-header h1 {
  font-size: 32px;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 8px;
  text-shadow: 2px 2px 8px rgba(255, 107, 157, 0.2);
}

.page-subtitle {
  font-size: 15px;
  color: var(--text-secondary);
  font-weight: 500;
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 20px;
}

@media (min-width: 640px) {
  .games-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .games-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* 游戏卡片 - 可爱风格 */
.game-card {
  background: var(--bg-secondary);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  border: 2px solid transparent;
  animation: slide-up 0.4s ease backwards;
  text-align: left;
}

.game-card::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(135deg, var(--primary-light), var(--accent-blue), var(--accent-green));
  border-radius: 24px;
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s;
}

.game-card:hover::before {
  opacity: 1;
}

.game-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(255, 107, 157, 0.2);
}

.game-icon-wrapper {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.game-icon {
  font-size: 56px;
  transition: transform 0.3s;
  z-index: 1;
}

.game-card:hover .game-icon {
  transform: scale(1.2);
}

.game-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  transition: left 0.6s;
}

.game-card:hover .game-shine {
  left: 100%;
}

.game-content {
  padding: 20px;
}

.game-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 8px;
}

.game-description {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  line-height: 1.5;
}

.game-skill {
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 16px;
  padding: 6px 12px;
  background: rgba(255, 107, 157, 0.08);
  border-radius: 20px;
  display: inline-block;
}

.play-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 15px;
  font-weight: 600;
  transition: all 0.3s;
}

.play-btn:hover {
  transform: scale(1.02);
  box-shadow: 0 6px 20px rgba(255, 107, 157, 0.4);
}

.play-btn:active {
  transform: scale(0.98);
}

/* 游戏弹窗 */
.game-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  padding: 20px;
  animation: fade 0.3s ease;
}

.game-modal {
  background: var(--bg-secondary);
  border-radius: 28px;
  width: 100%;
  max-width: 800px;
  max-height: 90vh;
  overflow: hidden;
  position: relative;
  animation: scale-in 0.3s ease;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  font-size: 20px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s;
  z-index: 10;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.modal-close:hover {
  background: var(--danger);
  color: white;
  transform: rotate(90deg);
}

/* 颜色渐变类 */
.from-blue-400 { background: linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%); }
.from-indigo-500 { background: linear-gradient(135deg, #6366F1 0%, #4F46E5 100%); }
.from-yellow-400 { background: linear-gradient(135deg, #FACC15 0%, #F59E0B 100%); }
.from-orange-500 { background: linear-gradient(135deg, #FB923C 0%, #F97316 100%); }
.from-pink-400 { background: linear-gradient(135deg, #F472B6 0%, #EC4899 100%); }
.from-rose-500 { background: linear-gradient(135deg, #FB7185 0%, #F43F5E 100%); }
.from-emerald-400 { background: linear-gradient(135deg, #34D399 0%, #10B981 100%); }
.from-teal-500 { background: linear-gradient(135deg, #14B8A6 0%, #0D9488 100%); }
.from-purple-500 { background: linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%); }
.from-red-400 { background: linear-gradient(135deg, #F87171 0%, #EF4444 100%); }
.from-cyan-400 { background: linear-gradient(135deg, #22D3EE 0%, #06B6D4 100%); }
.from-lime-400 { background: linear-gradient(135deg, #A3E635 0%, #84CC16 100%); }
.from-green-500 { background: linear-gradient(135deg, #4ADE80 0%, #22C55E 100%); }

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
