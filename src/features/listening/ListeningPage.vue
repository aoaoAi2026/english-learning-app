<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { playText, stopAudio } from '@/composables/useAudio'
import { useAdaptiveEngine } from '@/composables/useAdaptiveEngine'
import { getAllWords } from '@/services/wordService'
import { useAchievementStore } from '@/stores/achievement'
import type { WordEntry } from '@/types'

type ListeningMode = 'word' | 'dictation' | 'qa' | 'cloze'

interface ListeningQuestion {
  id: number
  prompt: string
  answer: string
  zh?: string
  options?: string[]
  blanks?: string[]
  clozeText?: string
  difficulty: number
}

const MODE_LABELS: Record<ListeningMode, { label: string; icon: string; desc: string }> = {
  word: { label: '听音选词', icon: '🔤', desc: '听单词，选正确的含义' },
  dictation: { label: '听写练习', icon: '✍️', desc: '听句子，完整写下来' },
  qa: { label: '听答练习', icon: '🤔', desc: '听短文，选择正确答案' },
  cloze: { label: '信息填空', icon: '📋', desc: '精听句子，填入缺失内容' }
}

const mode = ref<ListeningMode>('word')
const speechRate = ref<number>(1.0)
const currentIndex = ref(0)
const userInput = ref('')
const clozeInputs = ref<string[]>([])
const selectedOption = ref<string | null>(null)
const resultShown = ref<'none' | 'correct' | 'wrong'>('none')
const revealText = ref(false)
const isPlaying = ref(false)
const questions = ref<ListeningQuestion[]>([])
const totalAnswered = ref(0)
const totalCorrect = ref(0)
const sessionCorrectStreak = ref(0)
const adaptive = useAdaptiveEngine()
const achievement = useAchievementStore()
const sessionStartTime = ref<number>(0)
const sessionTimer = ref<number | null>(null)
const sessionMinutes = ref(0)

const playbackSpeeds: number[] = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0]
const speedLabels: Record<number, string> = {
  0.5: '0.5x 慢速',
  0.75: '0.75x 较慢',
  1.0: '1.0x 正常',
  1.25: '1.25x 较快',
  1.5: '1.5x 快速',
  2.0: '2.0x 极速'
}

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function pickRandom<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, Math.min(n, arr.length))
}

function normalizeText(s: string): string {
  return s.trim().toLowerCase().replace(/[.!?,";]/g, '').replace(/\s+/g, ' ')
}

function buildWordQuestions(words: WordEntry[], count = 8): ListeningQuestion[] {
  const pool = pickRandom(words, count * 4 < words.length ? words.length : words.length)
  const list: ListeningQuestion[] = []
  for (let i = 0; i < Math.min(count, pool.length); i++) {
    const w = pool[i]
    const distractorPool = pool.filter((x) => x.id !== w.id)
    const distractors = pickRandom(distractorPool, 3).map((x) => x.definitionCN)
    const options = shuffle([w.definitionCN, ...distractors])
    list.push({
      id: i + 1,
      prompt: w.word,
      answer: w.definitionCN,
      zh: w.word,
      options,
      difficulty: w.difficulty
    })
  }
  return list
}

function buildSentenceForDictation(word: WordEntry): string {
  if (word.exampleSentences && word.exampleSentences.length) {
    return word.exampleSentences[0].en
  }
  const templates = [
    `I like ${word.word}.`,
    `This is a ${word.word}.`,
    `There are many ${word.word}s in the room.`,
    `She gave me a ${word.word} yesterday.`,
    `We need to learn the word ${word.word}.`
  ]
  return templates[Math.floor(Math.random() * templates.length)]
}

function buildDictationQuestions(words: WordEntry[], count = 6): ListeningQuestion[] {
  const pool = pickRandom(words, count)
  const list: ListeningQuestion[] = []
  for (let i = 0; i < pool.length; i++) {
    const w = pool[i]
    const sentence = buildSentenceForDictation(w)
    list.push({
      id: i + 1,
      prompt: sentence,
      answer: sentence,
      zh: w.exampleSentences?.[0]?.zh,
      difficulty: w.difficulty
    })
  }
  return list
}

function buildQAQuestions(words: WordEntry[], count = 5): ListeningQuestion[] {
  const pool = pickRandom(words, count * 4)
  const list: ListeningQuestion[] = []
  const qaTemplates = [
    (subject: WordEntry, objects: WordEntry[]) => ({
      prompt: `Tom has one ${subject.word}. He also has ${objects.length} ${objects.map(o => o.word).join(', ')}. How many things does Tom have in total?`,
      answer: `${objects.length + 1}`,
      zh: `汤姆有一个${subject.definitionCN}，还有${objects.length}个其它物品，总共多少？`
    }),
    (subject: WordEntry) => ({
      prompt: `Today, Lily is reading a book about ${subject.word}. What is Lily doing right now?`,
      answer: 'reading a book',
      zh: `莉莉正在读一本关于${subject.definitionCN}的书，她正在做什么？`
    }),
    (subject: WordEntry) => ({
      prompt: `The ${subject.word} is red and small. My sister likes it very much. What color is the ${subject.word}?`,
      answer: 'red',
      zh: `这个${subject.definitionCN}是红色的，它是什么颜色？`
    }),
    (subject: WordEntry) => ({
      prompt: `Every morning, my father drinks a cup of ${subject.word}. He says it helps him stay awake. What does father drink?`,
      answer: subject.word,
      zh: `爸爸每天早上都会喝一杯${subject.definitionCN}，他喝什么？`
    })
  ]
  for (let i = 0; i < count && i * 4 + 3 < pool.length; i++) {
    const tpl = qaTemplates[i % qaTemplates.length]
    const subject = pool[i * 4]
    const extras = pool.slice(i * 4 + 1, i * 4 + 3)
    const { prompt, answer, zh } = tpl(subject, extras)
    const wrongOptions: string[] = [
      answer === 'red' ? 'blue' : 'yellow',
      answer === 'red' ? 'green' : 'black',
      answer === 'reading a book' ? 'watching TV' : 'swimming'
    ]
    const correctAnswerWord = answer
    const distractors = wrongOptions.filter((o) => o !== correctAnswerWord).slice(0, 3)
    const options = shuffle([correctAnswerWord, ...distractors])
    list.push({
      id: i + 1,
      prompt,
      answer: correctAnswerWord,
      zh,
      options,
      difficulty: Math.min(5, subject.difficulty + 1)
    })
  }
  return list
}

function buildClozeQuestions(words: WordEntry[], count = 6): ListeningQuestion[] {
  const pool = pickRandom(words, count)
  const list: ListeningQuestion[] = []
  for (let i = 0; i < pool.length; i++) {
    const w = pool[i]
    const sentence = buildSentenceForDictation(w)
    const tokens = sentence.split(/\s+/)
    const blankIdx = tokens.findIndex((t) => t.toLowerCase().includes(w.word.toLowerCase()))
    const targetIdx = blankIdx >= 0 ? blankIdx : Math.floor(tokens.length / 2)
    const blanks: string[] = [tokens[targetIdx].replace(/[.!?,]/g, '')]
    const clozeTokens = tokens.slice()
    clozeTokens[targetIdx] = `_____`
    const clozeText = clozeTokens.join(' ')
    list.push({
      id: i + 1,
      prompt: sentence,
      answer: blanks[0],
      zh: w.exampleSentences?.[0]?.zh,
      blanks,
      clozeText,
      difficulty: w.difficulty
    })
  }
  return list
}

const currentItem = computed(() => questions.value[currentIndex.value])
const accuracy = computed(() => {
  if (totalAnswered.value === 0) return 0
  return Math.round((totalCorrect.value / totalAnswered.value) * 100)
})
const adaptiveLevelName = computed(() => adaptive.getLevelName(adaptive.state.value.listeningLevel))
const adaptiveLevelNum = computed(() => adaptive.state.value.listeningLevel)
const progressPct = computed(() => {
  if (questions.value.length === 0) return 0
  return Math.round(((currentIndex.value) / questions.value.length) * 100)
})

function switchMode(newMode: ListeningMode) {
  mode.value = newMode
  regenerateQuestions()
  stopAudio()
  stopPlayingState()
}

function setRate(rate: number) {
  speechRate.value = rate
}

async function playPrompt() {
  if (!currentItem.value) return
  const text = currentItem.value.prompt
  if (isPlaying.value) {
    stopAudio()
    stopPlayingState()
    return
  }
  isPlaying.value = true
  playText(text, speechRate.value, 'us')
  const estimated = Math.max(1500, text.length * 70 * (1 / speechRate.value))
  setTimeout(() => {
    isPlaying.value = false
  }, estimated)
}

function stopPlayingState() {
  isPlaying.value = false
}

function resetPerQuestion() {
  userInput.value = ''
  selectedOption.value = null
  resultShown.value = 'none'
  revealText.value = false
  clozeInputs.value = currentItem.value?.blanks?.map(() => '') || []
}

function submitAnswer() {
  if (!currentItem.value) return
  let correct = false
  if (mode.value === 'word' || mode.value === 'qa') {
    correct = !!selectedOption.value && normalizeText(selectedOption.value) === normalizeText(currentItem.value.answer)
  } else if (mode.value === 'dictation') {
    correct = normalizeText(userInput.value) === normalizeText(currentItem.value.answer)
  } else if (mode.value === 'cloze') {
    const expected = currentItem.value.blanks || []
    correct = clozeInputs.value.length === expected.length && clozeInputs.value.every((v, i) => normalizeText(v) === normalizeText(expected[i]))
  }

  resultShown.value = correct ? 'correct' : 'wrong'
  totalAnswered.value++
  if (correct) {
    totalCorrect.value++
    sessionCorrectStreak.value++
    achievement.addXP(10)
    if (sessionCorrectStreak.value > 0 && sessionCorrectStreak.value % 3 === 0) {
      const rateIdx = playbackSpeeds.indexOf(speechRate.value)
      if (rateIdx >= 0 && rateIdx < playbackSpeeds.length - 1) {
        speechRate.value = playbackSpeeds[rateIdx + 1]
      }
    }
  } else {
    sessionCorrectStreak.value = 0
    if (sessionCorrectStreak.value === 0 && totalAnswered.value % 2 === 0 && playbackSpeeds.indexOf(speechRate.value) > 0) {
      speechRate.value = playbackSpeeds[Math.max(0, playbackSpeeds.indexOf(speechRate.value) - 1)]
    }
  }
  adaptive.adjustListeningDifficulty(totalCorrect.value / Math.max(1, totalAnswered.value))
}

function chooseOption(opt: string) {
  if (resultShown.value !== 'none') return
  selectedOption.value = opt
}

function nextQuestion() {
  if (currentIndex.value + 1 < questions.value.length) {
    currentIndex.value++
    resetPerQuestion()
  } else {
    regenerateQuestions()
  }
}

function prevQuestion() {
  if (currentIndex.value > 0) {
    currentIndex.value--
    resetPerQuestion()
  }
}

async function regenerateQuestions() {
  const words = await getAllWords()
  if (mode.value === 'word') {
    questions.value = buildWordQuestions(words)
  } else if (mode.value === 'dictation') {
    questions.value = buildDictationQuestions(words)
  } else if (mode.value === 'qa') {
    questions.value = buildQAQuestions(words)
  } else if (mode.value === 'cloze') {
    questions.value = buildClozeQuestions(words)
  }
  currentIndex.value = 0
  resetPerQuestion()
}

function resetStats() {
  totalAnswered.value = 0
  totalCorrect.value = 0
  sessionCorrectStreak.value = 0
}

function toggleReveal() {
  revealText.value = !revealText.value
}

onMounted(() => {
  sessionStartTime.value = Date.now()
  regenerateQuestions()
  sessionTimer.value = window.setInterval(() => {
    const elapsed = (Date.now() - sessionStartTime.value) / 60000
    if (elapsed - sessionMinutes.value >= 1) {
      sessionMinutes.value = Math.floor(elapsed)
      achievement.recordStudy(1)
    }
  }, 30000)
})

onUnmounted(() => {
  stopAudio()
  if (sessionTimer.value !== null) {
    clearInterval(sessionTimer.value)
    sessionTimer.value = null
  }
})
</script>

<template>
  <div class="listening-page">
    <header class="page-header">
      <h1 class="page-title">🎧 听力练习</h1>
      <p class="page-subtitle">听音、听写、问答、填空——全面提升听力理解能力</p>
      <div class="header-stats">
        <span class="stat-chip">
          当前水平：{{ adaptiveLevelName }}（L{{ adaptiveLevelNum }}）
        </span>
        <span class="stat-chip">
          播放速度：{{ speechRate }}x
        </span>
        <span class="stat-chip">
          正确率：{{ accuracy }}%
        </span>
      </div>
    </header>

    <section class="mode-switcher">
      <button
        v-for="(info, key) in MODE_LABELS"
        :key="key"
        class="mode-tab"
        :class="{ active: mode === key }"
        @click="switchMode(key as ListeningMode)"
      >
        <span class="mode-icon">{{ info.icon }}</span>
        <span class="mode-label">{{ info.label }}</span>
        <span class="mode-desc">{{ info.desc }}</span>
      </button>
    </section>

    <section class="speed-control">
      <span class="speed-title">⏩ 倍速播放</span>
      <div class="speed-buttons">
        <button
          v-for="rate in playbackSpeeds"
          :key="rate"
          class="speed-btn"
          :class="{ active: speechRate === rate }"
          @click="setRate(rate)"
          :title="speedLabels[rate]"
        >
          {{ rate }}x
        </button>
      </div>
      <button class="refresh-btn" @click="regenerateQuestions">
        🔄 换一批新题
      </button>
    </section>

    <main v-if="questions.length" class="question-area">
      <div class="question-card">
        <div class="question-meta">
          <span>第 {{ currentIndex + 1 }} / {{ questions.length }} 题</span>
          <span v-if="currentItem" class="difficulty">难度 {{ '⭐'.repeat(currentItem.difficulty) }}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progressPct + '%' }"></div>
        </div>

        <div class="play-section">
          <button class="play-btn" :class="{ playing: isPlaying }" @click="playPrompt">
            <span class="play-icon">{{ isPlaying ? '⏹' : '🔊' }}</span>
            <span class="play-text">{{ isPlaying ? '停止播放' : '播放音频' }} ({{ speechRate }}x)</span>
          </button>
          <p class="play-hint">点击按钮可重复播放</p>
        </div>

        <div class="answer-section">
          <!-- 听音选词 / 听答 -->
          <div v-if="mode === 'word' || mode === 'qa'" class="choice-grid">
            <button
              v-for="(opt, i) in currentItem?.options"
              :key="i"
              class="choice-btn"
              :class="{
                selected: selectedOption === opt,
                correct: resultShown !== 'none' && normalizeText(opt) === normalizeText(currentItem?.answer || ''),
                wrong: resultShown === 'wrong' && selectedOption === opt && normalizeText(opt) !== normalizeText(currentItem?.answer || '')
              }"
              @click="chooseOption(opt)"
              :disabled="resultShown !== 'none'"
            >
              <span class="choice-index">{{ ['A', 'B', 'C', 'D'][i] }}</span>
              <span class="choice-text">{{ opt }}</span>
            </button>
          </div>

          <!-- 听写 -->
          <div v-else-if="mode === 'dictation'" class="dictation-area">
            <textarea
              v-model="userInput"
              class="dictation-input"
              placeholder="听一听，完整写下你听到的句子..."
              rows="3"
              :disabled="resultShown !== 'none'"
            ></textarea>
          </div>

          <!-- 信息填空 / 精听 -->
          <div v-else-if="mode === 'cloze'" class="cloze-area">
            <div class="cloze-display" v-if="currentItem">
              <p class="cloze-hint">仔细听音频，填写句中空缺的单词：</p>
              <div class="cloze-sentence">
                <template v-for="(token, idx) in (currentItem.clozeText || '').split(/\s+/)" :key="idx">
                  <template v-if="token === '_____'">
                    <input
                      class="cloze-blank"
                      :class="{
                        'correct-answer': resultShown === 'correct',
                        'wrong-answer': resultShown === 'wrong'
                      }"
                      v-model="clozeInputs[currentItem.clozeText!.split(' ').indexOf(token)]"
                      :disabled="resultShown !== 'none'"
                      placeholder="..."
                    />
                  </template>
                  <template v-else>
                    <span class="cloze-word">{{ token }}</span>
                  </template>
                  <span v-if="idx < (currentItem.clozeText || '').split(' ').length - 1" class="cloze-space"></span>
                </template>
              </div>
            </div>
          </div>

          <div class="answer-actions">
            <button
              v-if="resultShown === 'none'"
              class="primary-btn"
              @click="submitAnswer"
              :disabled="(mode === 'word' || mode === 'qa') ? !selectedOption : mode === 'dictation' ? !userInput.trim() : false"
            >
              ✅ 提交答案
            </button>
            <button class="secondary-btn" @click="toggleReveal">
              {{ revealText ? '🙈 隐藏原文' : '👀 查看原文' }}
            </button>
            <div class="nav-buttons">
              <button class="ghost-btn" @click="prevQuestion" :disabled="currentIndex === 0">
                ← 上一题
              </button>
              <button class="ghost-btn" @click="nextQuestion">
                {{ currentIndex + 1 === questions.length ? '换一批题' : '下一题 →' }}
              </button>
            </div>
          </div>

          <div v-if="revealText && currentItem" class="reveal-box">
            <p class="reveal-en">📖 {{ currentItem.prompt }}</p>
            <p v-if="currentItem.zh" class="reveal-zh">中文：{{ currentItem.zh }}</p>
            <p v-if="mode === 'cloze'" class="reveal-answer">
              答案：<strong>{{ currentItem.answer }}</strong>
            </p>
          </div>

          <div
            v-if="resultShown !== 'none'"
            class="result-feedback"
            :class="resultShown === 'correct' ? 'feedback-correct' : 'feedback-wrong'"
          >
            <p class="feedback-title">
              {{ resultShown === 'correct' ? '🎉 回答正确！+10 XP' : '😅 再想想，加油！' }}
            </p>
            <p v-if="resultShown === 'wrong'" class="feedback-answer">
              正确答案：<strong>{{ currentItem?.answer }}</strong>
            </p>
            <p v-if="currentItem?.zh" class="feedback-hint">{{ currentItem.zh }}</p>
          </div>
        </div>
      </div>

      <aside class="stats-panel">
        <div class="panel-block">
          <h3 class="panel-title">📊 本次练习</h3>
          <div class="accuracy-ring">
            <div class="accuracy-value">{{ accuracy }}%</div>
            <div class="accuracy-label">{{ totalCorrect }} / {{ totalAnswered }} 正确</div>
          </div>
          <button class="reset-btn" @click="resetStats">重置统计</button>
        </div>

        <div class="panel-block">
          <h3 class="panel-title">💡 模式说明</h3>
          <div class="mode-hints">
            <p><strong>🔤 听音选词：</strong>听到单词，选择正确的中文含义</p>
            <p><strong>✍️ 听写练习：</strong>盲听模式，隐藏文本，凭听力写出完整句子</p>
            <p><strong>🤔 听答练习：</strong>听短文内容，根据问题选择正确答案</p>
            <p><strong>📋 信息填空：</strong>精听模式，仔细听并填写句中缺失的单词</p>
          </div>
        </div>

        <div class="panel-block">
          <h3 class="panel-title">⚡ 自适应提示</h3>
          <div class="adaptive-hints">
            <p>🎯 连续答对 3 题 → 自动加快语速</p>
            <p>🐢 连错时适当放慢，专注理解</p>
            <p v-for="ex in adaptive.getRecommendedExercises()" :key="ex.type" class="recommend-line">
              <span class="rec-tag">{{ ex.type }}</span>
              <span class="rec-text">{{ ex.reason }}</span>
            </p>
          </div>
        </div>

        <div class="panel-block">
          <h3 class="panel-title">🏆 进度</h3>
          <div class="achievement-info">
            <p><strong>等级：</strong>Lv.{{ achievement.level }} ({{ achievement.totalXP }} XP)</p>
            <p><strong>连续学习：</strong>{{ achievement.streakDays }} 天</p>
            <p class="progress-hint">
              每答对一题 +10 XP，持续学习打卡解锁更多成就！
            </p>
          </div>
        </div>
      </aside>
    </main>

    <div v-else class="empty-state">
      <p>加载题目中...</p>
    </div>
  </div>
</template>

<style scoped>
.listening-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 48px;
}

.page-header {
  text-align: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 32px;
  font-weight: 800;
  color: #1f2937;
  margin: 0 0 8px;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 16px;
}

.header-stats {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.stat-chip {
  background: #eff6ff;
  color: #1d4ed8;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
}

.mode-switcher {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.mode-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 14px 10px;
  background: #fff;
  border: 2px solid #e5e7eb;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-tab:hover {
  border-color: #93c5fd;
  transform: translateY(-2px);
}

.mode-tab.active {
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  border-color: transparent;
  color: #fff;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.25);
}

.mode-icon {
  font-size: 24px;
}

.mode-label {
  font-size: 15px;
  font-weight: 700;
}

.mode-desc {
  font-size: 12px;
  opacity: 0.85;
}

.speed-control {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.speed-title {
  font-size: 14px;
  font-weight: 700;
  color: #374151;
}

.speed-buttons {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.speed-btn {
  padding: 6px 12px;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: #4b5563;
  transition: all 0.15s;
}

.speed-btn:hover {
  background: #e5e7eb;
}

.speed-btn.active {
  background: #f59e0b;
  border-color: #f59e0b;
  color: #fff;
}

.refresh-btn {
  margin-left: auto;
  padding: 8px 16px;
  background: #10b981;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.refresh-btn:hover {
  background: #059669;
  transform: translateY(-1px);
}

.question-area {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 16px;
}

.question-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.question-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 8px;
}

.question-meta .difficulty {
  color: #f59e0b;
}

.progress-bar {
  height: 6px;
  background: #f3f4f6;
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 20px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6, #6366f1);
  border-radius: 999px;
  transition: width 0.3s;
}

.play-section {
  text-align: center;
  padding: 20px 0 24px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.06), rgba(99, 102, 241, 0.08));
  border-radius: 14px;
  margin-bottom: 24px;
}

.play-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 32px;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  color: #fff;
  border: none;
  border-radius: 14px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.25);
  transition: all 0.2s;
}

.play-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(59, 130, 246, 0.3);
}

.play-btn.playing {
  background: linear-gradient(135deg, #ef4444, #f97316);
  animation: pulse 1.2s infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 8px 20px rgba(239, 68, 68, 0.25); }
  50% { box-shadow: 0 12px 28px rgba(239, 68, 68, 0.4); }
}

.play-icon {
  font-size: 22px;
}

.play-hint {
  font-size: 12px;
  color: #6b7280;
  margin: 8px 0 0;
}

.answer-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.choice-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.choice-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #fff;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  text-align: left;
  transition: all 0.15s;
}

.choice-btn:hover:not(:disabled) {
  border-color: #3b82f6;
  background: #eff6ff;
}

.choice-btn.selected {
  border-color: #3b82f6;
  background: #dbeafe;
}

.choice-btn.correct {
  border-color: #10b981;
  background: #d1fae5;
  color: #065f46;
}

.choice-btn.wrong {
  border-color: #ef4444;
  background: #fee2e2;
  color: #991b1b;
}

.choice-index {
  width: 28px;
  height: 28px;
  background: #f3f4f6;
  color: #4b5563;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

.choice-btn.correct .choice-index {
  background: #10b981;
  color: #fff;
}

.choice-btn.wrong .choice-index {
  background: #ef4444;
  color: #fff;
}

.choice-text {
  font-size: 14px;
  font-weight: 600;
}

.dictation-area {
  width: 100%;
}

.dictation-input {
  width: 100%;
  padding: 14px 16px;
  font-size: 16px;
  font-family: inherit;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  resize: vertical;
  outline: none;
  transition: border 0.15s;
  box-sizing: border-box;
}

.dictation-input:focus {
  border-color: #3b82f6;
}

.cloze-display {
  padding: 18px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.06), rgba(59, 130, 246, 0.06));
  border-radius: 12px;
}

.cloze-hint {
  font-size: 13px;
  color: #4b5563;
  margin: 0 0 12px;
}

.cloze-sentence {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  line-height: 2;
}

.cloze-word {
  padding: 2px 4px;
}

.cloze-space {
  width: 2px;
}

.cloze-blank {
  width: 120px;
  padding: 6px 10px;
  border: 2px dashed #f59e0b;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  text-align: center;
  font-family: inherit;
  background: #fffbeb;
  outline: none;
}

.cloze-blank:focus {
  border-style: solid;
  border-color: #f59e0b;
}

.cloze-blank.correct-answer {
  border-color: #10b981;
  background: #d1fae5;
  color: #065f46;
}

.cloze-blank.wrong-answer {
  border-color: #ef4444;
  background: #fee2e2;
  color: #991b1b;
}

.answer-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.primary-btn, .secondary-btn, .ghost-btn {
  padding: 10px 18px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: all 0.15s;
}

.primary-btn {
  background: #3b82f6;
  color: #fff;
}

.primary-btn:hover:not(:disabled) {
  background: #2563eb;
}

.primary-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.secondary-btn {
  background: #f3f4f6;
  color: #374151;
}

.secondary-btn:hover {
  background: #e5e7eb;
}

.ghost-btn {
  background: transparent;
  color: #6b7280;
  border: 1px solid #d1d5db;
}

.ghost-btn:hover:not(:disabled) {
  background: #f3f4f6;
  color: #1f2937;
}

.ghost-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.nav-buttons {
  display: flex;
  gap: 8px;
  margin-left: auto;
}

.reveal-box {
  padding: 14px 18px;
  background: #f9fafb;
  border: 1px dashed #d1d5db;
  border-radius: 12px;
}

.reveal-en {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 6px;
  line-height: 1.5;
}

.reveal-zh, .reveal-answer {
  font-size: 13px;
  color: #4b5563;
  margin: 4px 0 0;
}

.result-feedback {
  padding: 16px 20px;
  border-radius: 12px;
  text-align: center;
}

.feedback-correct {
  background: #d1fae5;
  color: #065f46;
}

.feedback-wrong {
  background: #fee2e2;
  color: #991b1b;
}

.feedback-title {
  font-size: 17px;
  font-weight: 800;
  margin: 0 0 6px;
}

.feedback-answer, .feedback-hint {
  font-size: 14px;
  margin: 2px 0;
}

.stats-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.panel-block {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 18px;
}

.panel-title {
  font-size: 14px;
  font-weight: 800;
  color: #1f2937;
  margin: 0 0 12px;
}

.accuracy-ring {
  text-align: center;
  margin-bottom: 10px;
}

.accuracy-value {
  font-size: 40px;
  font-weight: 800;
  color: #3b82f6;
  line-height: 1.1;
}

.accuracy-label {
  font-size: 13px;
  color: #6b7280;
}

.reset-btn {
  width: 100%;
  padding: 8px 12px;
  background: #f3f4f6;
  border: none;
  border-radius: 8px;
  font-size: 12px;
  color: #4b5563;
  cursor: pointer;
}

.reset-btn:hover {
  background: #e5e7eb;
}

.mode-hints p, .adaptive-hints p {
  font-size: 12px;
  color: #4b5563;
  margin: 0 0 6px;
  line-height: 1.6;
}

.recommend-line {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  margin-top: 8px;
}

.rec-tag {
  flex-shrink: 0;
  padding: 2px 8px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 11px;
  font-weight: 700;
  border-radius: 6px;
}

.rec-text {
  font-size: 12px;
  color: #4b5563;
}

.achievement-info p {
  font-size: 13px;
  color: #374151;
  margin: 0 0 6px;
}

.progress-hint {
  margin-top: 8px !important;
  font-size: 12px !important;
  color: #6b7280 !important;
  line-height: 1.5;
}

.empty-state {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 48px;
  text-align: center;
  color: #6b7280;
}

@media (max-width: 900px) {
  .question-area {
    grid-template-columns: 1fr;
  }

  .mode-switcher {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .page-title {
    font-size: 24px;
  }

  .choice-grid {
    grid-template-columns: 1fr;
  }

  .stats-panel {
    order: 2;
  }
}

@media (max-width: 520px) {
  .listening-page {
    padding: 16px 8px 32px;
  }

  .header-stats {
    gap: 6px;
  }

  .stat-chip {
    font-size: 12px;
    padding: 4px 10px;
  }

  .mode-tab {
    padding: 10px 6px;
  }

  .mode-icon {
    font-size: 20px;
  }

  .mode-label {
    font-size: 13px;
  }

  .mode-desc {
    display: none;
  }

  .speed-control {
    padding: 10px;
  }

  .speed-btn {
    padding: 4px 8px;
    font-size: 12px;
  }

  .refresh-btn {
    width: 100%;
    margin-left: 0;
  }

  .question-card {
    padding: 16px;
  }

  .play-btn {
    padding: 12px 20px;
    font-size: 15px;
  }

  .nav-buttons {
    width: 100%;
    margin-left: 0;
    justify-content: space-between;
  }
}
</style>
