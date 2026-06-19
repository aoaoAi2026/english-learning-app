<template>
  <AppLayout>
    <div class="word-detail-page" v-if="word">
      <header class="detail-header">
        <button class="back-btn" @click="router.push('/vocabulary')">←</button>
        <div class="header-info">
          <h1 class="word-title">{{ word.word }}</h1>
          <div class="phonetics-row">
            <button class="phonetic-btn" @click="speakWord('uk')">
              🇬🇧 {{ word.phoneticUK }}
            </button>
            <button class="phonetic-btn" @click="speakWord('us')">
              🇺🇸 {{ word.phoneticUS }}
            </button>
            <span class="difficulty">{{ '★'.repeat(word.difficulty) }}</span>
          </div>
        </div>
      </header>

      <section class="stage-section">
        <div class="stage-tabs">
          <button v-for="s in stages" :key="s.key" class="stage-tab" :class="{ active: currentStage === s.key }" @click="currentStage = s.key">
            {{ s.emoji }} {{ s.name }}
          </button>
        </div>

        <div v-if="currentStage === 'perceive'" class="stage-content perceive">
          <div class="image-box">
            <span class="big-word">{{ word.word }}</span>
            <span v-if="word.imageUrl" class="hint">{{ word.definitionCN }}</span>
          </div>
          <p class="stage-tip">点击上方音标按钮收听发音</p>
        </div>

        <div v-else-if="currentStage === 'understand'" class="stage-content understand">
          <div class="definition-card">
            <span class="pos">{{ getPosName(word.partOfSpeech) }}</span>
            <h3 class="cn-def">{{ word.definitionCN }}</h3>
            <p v-if="word.definitionEN" class="en-def">{{ word.definitionEN }}</p>
          </div>
          <div class="examples-list">
            <div v-for="(ex, idx) in word.exampleSentences" :key="idx" class="example-item">
              <p class="example-en">{{ ex.en }}</p>
              <p class="example-zh">{{ ex.zh }}</p>
            </div>
          </div>
          <div v-if="word.rootAffix" class="root-box">
            <strong>词根词缀：</strong>
            <span v-if="word.rootAffix.prefix">{{ word.rootAffix.prefix }} </span>
            <span v-if="word.rootAffix.root">+ {{ word.rootAffix.root }} </span>
            <span v-if="word.rootAffix.suffix">+ {{ word.rootAffix.suffix }}</span>
            <span v-if="word.rootAffix.meaning" class="meaning">→ {{ word.rootAffix.meaning }}</span>
          </div>
        </div>

        <div v-else-if="currentStage === 'imitate'" class="stage-content imitate">
          <div class="practice-card">
            <div class="big-phrase">{{ word.word }}</div>
            <button class="record-btn" :class="{ recording: isListening }" @click="toggleRecording">
              {{ isListening ? '⏹ 停止录音' : '🎤 点击跟读' }}
            </button>
            <div v-if="speechTranscript" class="transcript-box">
              <p><strong>识别结果：</strong>{{ speechTranscript }}</p>
            </div>
            <div v-if="lastScore" class="score-box">
              <div class="score-main">
                <span class="score-value">{{ lastScore.overall }}</span>
                <span class="score-label">/ 100</span>
              </div>
              <div class="score-bars">
                <div class="bar-item">
                  <span class="bar-label">完整性</span>
                  <div class="bar-bg"><div class="bar-fill" :style="{ width: lastScore.completeness + '%' }"></div></div>
                  <span class="bar-value">{{ lastScore.completeness }}</span>
                </div>
                <div class="bar-item">
                  <span class="bar-label">准确度</span>
                  <div class="bar-bg"><div class="bar-fill" :style="{ width: lastScore.accuracy + '%' }"></div></div>
                  <span class="bar-value">{{ lastScore.accuracy }}</span>
                </div>
                <div class="bar-item">
                  <span class="bar-label">流畅度</span>
                  <div class="bar-bg"><div class="bar-fill" :style="{ width: lastScore.fluency + '%' }"></div></div>
                  <span class="bar-value">{{ lastScore.fluency }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="currentStage === 'apply'" class="stage-content apply">
          <h3 class="stage-subtitle">拖拽字母拼成单词</h3>
          <div class="spell-target">{{ userSpell.join(' ') || '　' }}</div>
          <div class="letter-pool">
            <button v-for="(ch, idx) in shuffledLetters" :key="idx" class="letter-btn" :disabled="usedIndexes.has(idx)" @click="pickLetter(idx)">
              {{ ch }}
            </button>
          </div>
          <div class="spell-actions">
            <button class="secondary-btn" @click="resetSpell">清除</button>
            <button class="primary-btn" @click="checkSpell">检查</button>
          </div>
          <p v-if="spellResult === 'correct'" class="result success">✓ 正确！</p>
          <p v-else-if="spellResult === 'wrong'" class="result error">✗ 再试一次</p>
        </div>

        <div v-else-if="currentStage === 'create'" class="stage-content create">
          <h3 class="stage-subtitle">看中文写英文</h3>
          <p class="cn-hint">{{ word.definitionCN }}</p>
          <input v-model="createInput" class="create-input" type="text" placeholder="输入英文单词..." @keyup.enter="checkCreate" />
          <div class="spell-actions">
            <button class="secondary-btn" @click="createInput = ''; createResult = ''">清除</button>
            <button class="primary-btn" @click="checkCreate">检查</button>
          </div>
          <p v-if="createResult === 'correct'" class="result success">✓ 太棒了！</p>
          <p v-else-if="createResult === 'wrong'" class="result error">✗ 正确答案：{{ word.word }}</p>
        </div>
      </section>

      <section v-if="word.memoryTip || word.culturalNote" class="tips-section">
        <div v-if="word.memoryTip" class="tip-card">
          <strong>💡 记忆技巧：</strong>
          <span>{{ word.memoryTip }}</span>
        </div>
        <div v-if="word.culturalNote" class="tip-card cultural">
          <strong>🌍 文化注释：</strong>
          <span>{{ word.culturalNote }}</span>
        </div>
      </section>

      <section class="mastery-section">
        <div class="mastery-stars">
          <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= currentLevel }">★</span>
          <span class="level-text">熟练度 L{{ currentLevel }}</span>
        </div>
        <div class="action-buttons">
          <button class="master-btn" @click="markMastered">✓ 已掌握</button>
          <button class="next-btn" @click="goNext">下一个 →</button>
        </div>
      </section>
    </div>

    <div v-else class="empty-state">
      <p>单词未找到</p>
      <button class="btn" @click="router.push('/vocabulary')">返回词库</button>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '@/components/layout/AppLayout.vue'
import { useVocabularyStore } from '@/stores'
import { useSpeechRecognition, evalPronunciation, useSpeechSynthesis, playWord } from '@/composables'
import type { SpeechScore } from '@/types'
import { getWordById } from '@/services'

const route = useRoute()
const router = useRouter()
const vocabularyStore = useVocabularyStore()
const { isListening, transcript, start, stop } = useSpeechRecognition()
const synthesis = useSpeechSynthesis('')

const stages = [
  { key: 'perceive', name: '感知', emoji: '👁' },
  { key: 'understand', name: '理解', emoji: '📖' },
  { key: 'imitate', name: '模仿', emoji: '🎤' },
  { key: 'apply', name: '运用', emoji: '✏' },
  { key: 'create', name: '创造', emoji: '🌟' }
]

const currentStage = ref('perceive')
const lastScore = ref<SpeechScore | null>(null)
const speechTranscript = ref('')
const shuffledLetters = ref<string[]>([])
const usedIndexes = ref<Set<number>>(new Set())
const userSpell = ref<string[]>([])
const spellResult = ref<'correct' | 'wrong' | ''>('')
const createInput = ref('')
const createResult = ref<'correct' | 'wrong' | ''>('')

const wordId = computed(() => route.params.id as string)
const word = computed(() => getWordById(wordId.value))

const currentLevel = computed(() => {
  const m = vocabularyStore.mastery[wordId.value]
  return m ? m.level : 0
})

watch(wordId, (id) => {
  if (id) {
    vocabularyStore.selectWord(id)
    resetSpelling()
    currentStage.value = 'perceive'
  }
})

onMounted(() => {
  if (wordId.value) vocabularyStore.selectWord(wordId.value)
  if (word.value) {
    synthesis.speak(word.value.word, { lang: 'en-US' })
    resetSpelling()
  }
})

function speakWord(type: 'uk' | 'us') {
  if (word.value) playWord(word.value, type)
}

function toggleRecording() {
  if (isListening.value) {
    stop()
    setTimeout(() => {
      speechTranscript.value = transcript.value
      if (word.value && speechTranscript.value) {
        lastScore.value = evalPronunciation(word.value.word, speechTranscript.value)
      }
    }, 300)
  } else {
    speechTranscript.value = ''
    lastScore.value = null
    start()
  }
}

function shuffleLetters() {
  if (!word.value) return []
  const letters = word.value.word.split('')
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[letters[i], letters[j]] = [letters[j], letters[i]]
  }
  return letters
}

function resetSpelling() {
  shuffledLetters.value = shuffleLetters()
  usedIndexes.value = new Set()
  userSpell.value = []
  spellResult.value = ''
  createInput.value = ''
  createResult.value = ''
}

function pickLetter(idx: number) {
  if (usedIndexes.value.has(idx)) return
  usedIndexes.value.add(idx)
  userSpell.value.push(shuffledLetters.value[idx])
  spellResult.value = ''
}

function resetSpell() {
  usedIndexes.value = new Set()
  userSpell.value = []
  spellResult.value = ''
}

function checkSpell() {
  if (!word.value) return
  spellResult.value = userSpell.value.join('').toLowerCase() === word.value.word.toLowerCase() ? 'correct' : 'wrong'
  if (spellResult.value === 'correct') {
    vocabularyStore.reviewWord(wordId.value, true)
  }
}

function checkCreate() {
  if (!word.value || !createInput.value.trim()) return
  createResult.value = createInput.value.trim().toLowerCase() === word.value.word.toLowerCase() ? 'correct' : 'wrong'
  if (createResult.value === 'correct') {
    vocabularyStore.reviewWord(wordId.value, true, lastScore.value?.overall)
  }
}

function markMastered() {
  vocabularyStore.reviewWord(wordId.value, true, lastScore.value?.overall ?? 90)
  goNext()
}

function goNext() {
  const words = vocabularyStore.words
  const idx = words.findIndex(w => w.id === wordId.value)
  const nextIdx = idx < words.length - 1 ? idx + 1 : 0
  router.push(`/vocabulary/${words[nextIdx].id}`)
}

function getPosName(pos: string): string {
  const map: Record<string, string> = {
    noun: 'n. 名词', verb: 'v. 动词', adjective: 'adj. 形容词', adverb: 'adv. 副词',
    pronoun: 'pron. 代词', preposition: 'prep. 介词', conjunction: 'conj. 连词',
    article: 'art. 冠词', numeral: 'num. 数词'
  }
  return map[pos] || pos
}

onUnmounted(() => {
  if (isListening.value) stop()
})
</script>

<style scoped>
.word-detail-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 16px;
}

.detail-header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.back-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-secondary);
  font-size: 18px;
}

.header-info {
  flex: 1;
}

.word-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 6px;
}

.phonetics-row {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.phonetic-btn {
  padding: 6px 12px;
  border-radius: 20px;
  background: var(--bg-secondary);
  font-size: 13px;
}

.difficulty {
  color: #fbbf24;
  font-size: 13px;
}

.stage-section {
  margin: 20px 0;
}

.stage-tabs {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 8px;
  margin-bottom: 16px;
}

.stage-tab {
  padding: 8px 12px;
  border-radius: 10px;
  background: var(--bg-secondary);
  font-size: 13px;
  color: var(--text-secondary);
  white-space: nowrap;
}

.stage-tab.active {
  background: var(--accent);
  color: white;
}

.stage-content {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 20px;
}

.image-box {
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(139, 92, 246, 0.1));
  border-radius: 12px;
  padding: 40px 20px;
  text-align: center;
  margin-bottom: 12px;
}

.big-word {
  font-size: 48px;
  font-weight: 700;
  color: var(--accent);
  display: block;
  margin-bottom: 8px;
}

.hint {
  color: var(--text-secondary);
  font-size: 14px;
}

.stage-tip {
  text-align: center;
  color: var(--text-secondary);
  font-size: 13px;
}

.definition-card {
  background: var(--bg-secondary);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 16px;
}

.pos {
  display: inline-block;
  padding: 3px 10px;
  background: var(--bg-primary);
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.cn-def {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 6px;
}

.en-def {
  color: var(--text-secondary);
  font-size: 14px;
}

.examples-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 16px;
}

.example-item {
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: 8px;
}

.example-en {
  font-size: 15px;
  margin-bottom: 4px;
}

.example-zh {
  font-size: 13px;
  color: var(--text-secondary);
}

.root-box {
  padding: 12px;
  background: rgba(139, 92, 246, 0.08);
  border-radius: 8px;
  font-size: 14px;
}

.meaning {
  color: var(--accent);
  margin-left: 4px;
}

.practice-card {
  text-align: center;
}

.big-phrase {
  font-size: 36px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 20px;
}

.record-btn {
  padding: 14px 32px;
  border-radius: 30px;
  background: var(--accent);
  color: white;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
}

.record-btn.recording {
  background: var(--error);
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.75; }
}

.transcript-box {
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 14px;
}

.score-box {
  margin-top: 16px;
}

.score-main {
  margin-bottom: 16px;
}

.score-value {
  font-size: 48px;
  font-weight: 700;
  color: var(--accent);
}

.score-label {
  font-size: 18px;
  color: var(--text-secondary);
}

.score-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.bar-label {
  width: 60px;
  font-size: 13px;
  color: var(--text-secondary);
  text-align: left;
}

.bar-bg {
  flex: 1;
  height: 8px;
  background: var(--bg-secondary);
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #8b5cf6);
  transition: width 0.3s;
}

.bar-value {
  width: 40px;
  font-size: 13px;
  text-align: right;
}

.stage-subtitle {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
  text-align: center;
}

.spell-target {
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: 10px;
  text-align: center;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: 8px;
  margin-bottom: 16px;
  min-height: 70px;
}

.letter-pool {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-bottom: 16px;
}

.letter-btn {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  font-size: 18px;
  font-weight: 600;
  text-transform: uppercase;
}

.letter-btn:disabled {
  opacity: 0.3;
}

.spell-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.primary-btn, .secondary-btn {
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
}

.primary-btn {
  background: var(--accent);
  color: white;
}

.secondary-btn {
  background: var(--bg-secondary);
  color: var(--text-secondary);
}

.result {
  text-align: center;
  margin-top: 16px;
  font-size: 18px;
  font-weight: 600;
}

.result.success { color: #10b981; }
.result.error { color: var(--error); }

.cn-hint {
  text-align: center;
  font-size: 20px;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.create-input {
  width: 100%;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 18px;
  text-align: center;
  margin-bottom: 16px;
}

.tips-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 20px 0;
}

.tip-card {
  padding: 16px;
  background: rgba(245, 158, 11, 0.08);
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.6;
}

.tip-card.cultural {
  background: rgba(139, 92, 246, 0.08);
}

.mastery-section {
  margin-top: 24px;
  padding: 20px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.mastery-stars {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-bottom: 16px;
}

.star {
  font-size: 24px;
  color: #d1d5db;
}

.star.filled {
  color: #fbbf24;
}

.level-text {
  margin-left: 10px;
  color: var(--text-secondary);
  font-size: 14px;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.master-btn, .next-btn {
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
}

.master-btn {
  background: #10b981;
  color: white;
}

.next-btn {
  background: var(--accent);
  color: white;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-secondary);
}

.empty-state .btn {
  margin-top: 16px;
  padding: 10px 24px;
  background: var(--accent);
  color: white;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .word-title { font-size: 26px; }
  .big-word { font-size: 36px; }
  .big-phrase { font-size: 26px; }
}
</style>
