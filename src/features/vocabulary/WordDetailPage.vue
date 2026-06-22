<template>
  <div v-if="wordLoading" class="loading-state">
    <div class="loading-spinner"></div>
    <p>加载中...</p>
  </div>

  <div class="word-detail-page" v-else-if="word">
    <header class="detail-header">
      <button class="back-btn" @click="router.back()">← 返回</button>
      <div class="header-info">
        <div class="word-title-row">
          <h1 class="word-title">{{ word.word }}</h1>
          <div class="word-meta-inline">
            <span class="pos-tag">{{ getPosName(word.partOfSpeech) }}</span>
            <span class="grade-tag">{{ word.gradeLevel }}年级</span>
            <div class="difficulty-indicator" :title="'难度 ' + word.difficulty">
              <span
                v-for="i in 5"
                :key="i"
                class="diff-dot"
                :class="{ filled: i <= word.difficulty }"
              ></span>
            </div>
          </div>
        </div>
        <div class="phonetics-row">
          <button class="phonetic-btn" @click="playWordAudio('uk')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            <span class="accent-label">UK</span>
            <span class="phonetic-text">{{ word.phoneticUK }}</span>
          </button>
          <button class="phonetic-btn" @click="playWordAudio('us')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            <span class="accent-label">US</span>
            <span class="phonetic-text">{{ word.phoneticUS }}</span>
          </button>
        </div>
      </div>
    </header>

    <section class="steps-nav">
      <button
        v-for="(s, idx) in stages"
        :key="s.key"
        class="step-nav-item"
        :class="{
          active: currentStage === s.key,
          completed: stageStates[s.key]?.completed,
          pending: idx > currentStageIndex
        }"
        @click="jumpToStage(s.key)"
      >
        <span class="step-index">{{ idx + 1 }}</span>
        <span class="step-label">{{ s.name }}</span>
        <span class="step-question">{{ s.question }}</span>
      </button>
    </section>

    <section class="stage-content-wrap">
      <!-- 感知阶段 -->
      <div v-if="currentStage === 'perceive'" class="stage-card">
        <div class="card-header">
          <span class="stage-badge stage-1">第 1 步 · 感知</span>
          <h2 class="stage-title">情境与例句</h2>
          <p class="stage-question-text">我听到 / 看到了什么？</p>
        </div>

        <div class="scene-panel" @click="playWordAudio('us')">
          <div class="scene-word">
            <span v-if="wordEmoji" class="scene-emoji">{{ wordEmoji }}</span>
            {{ word.word }}
          </div>
          <span class="scene-play-hint">点击播放发音</span>
        </div>

        <div class="scene-sentences">
          <div
            v-for="(ex, i) in word.exampleSentences"
            :key="i"
            class="scene-sentence-item"
            :class="{ active: activeSentence === i }"
            @click="playSentence(ex.en, i)"
          >
            <div class="sentence-en">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              <span>{{ ex.en }}</span>
            </div>
            <div class="sentence-zh">{{ ex.zh }}</div>
          </div>
        </div>

        <div class="stage-progress-actions">
          <span class="progress-label">读一读，感受单词的发音</span>
          <button class="next-stage-btn" @click="nextStage">我听到了，继续</button>
        </div>
      </div>

      <!-- 理解阶段 -->
      <div v-else-if="currentStage === 'understand'" class="stage-card">
        <div class="card-header">
          <span class="stage-badge stage-2">第 2 步 · 理解</span>
          <h2 class="stage-title">它是什么意思？</h2>
          <p class="stage-question-text">拆解词义、词性、词根、搭配</p>
        </div>

        <div class="meaning-block">
          <div class="def-main">
            <span class="pos-chip">{{ getPosName(word.partOfSpeech) }}</span>
            <span class="def-cn">{{ word.definitionCN }}</span>
          </div>
          <p v-if="word.definitionEN" class="def-en">{{ word.definitionEN }}</p>
        </div>

        <div class="root-block" v-if="wordAnalysis">
          <h3 class="block-title">词根词缀解析</h3>
          <div class="root-visual">
            <div class="root-parts">
              <div v-if="wordAnalysis.prefix" class="part-item prefix">
                <div class="part-symbol">{{ wordAnalysis.prefix.symbol }}</div>
                <div class="part-label">前缀</div>
                <div class="part-meaning">{{ wordAnalysis.prefix.meaning }}</div>
              </div>
              <div v-if="wordAnalysis.root" class="part-item root">
                <div class="part-symbol">{{ wordAnalysis.root.symbol }}</div>
                <div class="part-label">词根</div>
                <div class="part-meaning">{{ wordAnalysis.root.meaning }}</div>
              </div>
              <div v-if="wordAnalysis.suffix" class="part-item suffix">
                <div class="part-symbol">{{ wordAnalysis.suffix.symbol }}</div>
                <div class="part-label">后缀</div>
                <div class="part-meaning">{{ wordAnalysis.suffix.meaning }}</div>
              </div>
            </div>
            <div class="root-equals">=</div>
            <div class="root-result">
              <div class="result-word">{{ word.word }}</div>
              <div class="result-meaning">{{ word.definitionCN }}</div>
            </div>
          </div>

          <div v-if="memoryTip" class="root-memory-tip">
            <span class="tip-head">记忆提示</span>
            <span class="tip-content">{{ memoryTip }}</span>
          </div>

          <div v-if="wordAnalysis.relatedWords.length > 0" class="root-related">
            <h4 class="related-title">同词根单词</h4>
            <div class="related-list">
              <span v-for="(rw, i) in wordAnalysis.relatedWords" :key="i" class="related-item">
                {{ rw }}
              </span>
            </div>
          </div>
        </div>

        <div v-if="word.collocations && word.collocations.length" class="collocation-block">
          <h3 class="block-title">常见搭配</h3>
          <div class="collocation-list">
            <span v-for="(c, i) in word.collocations" :key="i" class="collocation-item">{{ c }}</span>
          </div>
        </div>

        <div v-if="(word.synonyms && word.synonyms.length) || (word.antonyms && word.antonyms.length)" class="synonym-block">
          <div v-if="word.synonyms && word.synonyms.length" class="syn-row">
            <span class="syn-label">近义词</span>
            <span v-for="(s, i) in word.synonyms" :key="'s' + i" class="syn-chip">{{ s }}</span>
          </div>
          <div v-if="word.antonyms && word.antonyms.length" class="syn-row">
            <span class="syn-label">反义词</span>
            <span v-for="(a, i) in word.antonyms" :key="'a' + i" class="ant-chip">{{ a }}</span>
          </div>
        </div>

        <div class="stage-progress-actions">
          <span class="progress-label">把意思装进心里</span>
          <button class="next-stage-btn" @click="nextStage">我理解了，继续</button>
        </div>
      </div>

      <!-- 模仿阶段 -->
      <div v-else-if="currentStage === 'imitate'" class="stage-card">
        <div class="card-header">
          <span class="stage-badge stage-3">第 3 步 · 模仿</span>
          <h2 class="stage-title">我能读 / 说对吗？</h2>
          <p class="stage-question-text">先听标准音，再跟读，最后录音评测</p>
        </div>

        <div class="imit-practice-row">
          <button class="imit-listen-btn" @click="playWordAudio('us')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            听标准音
          </button>
          <button class="imit-listen-btn slow" @click="playWordAudio('us', 0.6)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
            </svg>
            慢速
          </button>
        </div>

        <div class="imit-target-row">
          <span class="imit-target-word">{{ word.word }}</span>
          <span class="imit-target-phonetic">{{ word.phoneticUS }}</span>
        </div>

        <button
          class="record-btn"
          :class="{ recording: isListening }"
          @click="toggleRecording"
          :disabled="!speechSupported"
        >
          <template v-if="!speechSupported">浏览器不支持语音识别</template>
          <template v-else-if="isListening">● 停止录音（正在听...）</template>
          <template v-else>● 点击跟读评测</template>
        </button>

        <div v-if="speechTranscript" class="transcript-box">
          <div class="transcript-label">识别结果</div>
          <p>{{ speechTranscript }}</p>
        </div>

        <div v-if="lastScore" class="score-box">
          <div class="score-main">
            <span class="score-value" :class="scoreColor">{{ lastScore.overall }}</span>
            <span class="score-label">/ 100</span>
            <span class="score-tag">{{ scoreComment }}</span>
          </div>

          <div class="score-bars">
            <div class="bar-item" v-for="dim in scoreDimensions" :key="dim.key">
              <span class="bar-label">{{ dim.name }}</span>
              <div class="bar-bg">
                <div class="bar-fill" :style="{ width: (lastScore as any)[dim.key] + '%' }"></div>
              </div>
              <span class="bar-value">{{ (lastScore as any)[dim.key] }}</span>
            </div>
          </div>

          <div v-if="lastScore.mispronouncedWords && lastScore.mispronouncedWords.length" class="mispronounce-block">
            <h4 class="mispronounce-title">逐词反馈</h4>
            <div v-for="(mw, i) in lastScore.mispronouncedWords" :key="i" class="mispronounce-row">
              <span class="mw-word">{{ mw.word }}</span>
              <span class="mw-type">{{ errorTypeLabel(mw.errorType) }}</span>
              <span v-if="mw.actual" class="mw-actual">实际：{{ mw.actual }}</span>
            </div>
          </div>
        </div>

        <div v-if="word.phoneticDifficulty && word.phoneticDifficulty.length" class="phonetic-tip-block">
          <span class="tip-head">语音难点提示</span>
          <span>{{ word.phoneticDifficulty.join('；') }}</span>
        </div>

        <div class="stage-progress-actions">
          <span class="progress-label">大胆说，说错也没关系</span>
          <button class="next-stage-btn" @click="nextStage" :disabled="!lastScore">
            我能读了，继续
          </button>
        </div>
      </div>

      <!-- 运用阶段 -->
      <div v-else-if="currentStage === 'apply'" class="stage-card">
        <div class="card-header">
          <span class="stage-badge stage-4">第 4 步 · 运用</span>
          <h2 class="stage-title">换个场景我还会用吗？</h2>
          <p class="stage-question-text">填空 + 造句练习</p>
        </div>

        <div class="exercise-section">
          <h3 class="exercise-title">练习 1：选词填空</h3>
          <p class="fill-question">{{ fillExercise.question }}</p>
          <div class="fill-options">
            <button
              v-for="(opt, i) in fillExercise.options"
              :key="i"
              class="fill-option-btn"
              :class="{
                selected: fillSelected === i,
                correct: fillResult === 'correct' && fillSelected === i,
                wrong: fillResult === 'wrong' && fillSelected === i
              }"
              @click="selectFill(i)"
              :disabled="fillResult !== ''"
            >
              {{ opt }}
            </button>
          </div>
          <p v-if="fillResult === 'correct'" class="result success">✓ 答对啦！</p>
          <p v-else-if="fillResult === 'wrong'" class="result error">
            ✗ 再想想，正确答案：<strong>{{ fillExercise.answer }}</strong>
          </p>
        </div>

        <div class="exercise-section">
          <h3 class="exercise-title">练习 2：自己造一个句子</h3>
          <p class="write-hint">用 <strong>{{ word.word }}</strong> 写一个完整的英文句子吧</p>
          <textarea
            v-model="sentenceInput"
            class="sentence-textarea"
            placeholder="例如：I {{ word.word }} every day."
            rows="3"
          ></textarea>
          <div class="spell-actions">
            <button class="secondary-btn" @click="sentenceInput = ''; sentenceResult = ''">清空</button>
            <button class="primary-btn" @click="checkSentence">检查</button>
          </div>
          <p v-if="sentenceResult === 'correct'" class="result success">✓ 不错的句子！</p>
          <p v-else-if="sentenceResult === 'wrong'" class="result error">✗ 句子里要包含这个词，而且要超过 3 个单词哦</p>
        </div>

        <div v-if="wordAnalysis" class="exercise-section">
          <h3 class="exercise-title">练习 3：词根词缀测试</h3>
          <p class="root-question">{{ rootAffixExercise.question }}</p>
          <div class="fill-options">
            <button
              v-for="(opt, i) in rootAffixExercise.options"
              :key="i"
              class="fill-option-btn"
              :class="{
                selected: rootAffixSelected === i,
                correct: rootAffixResult === 'correct' && rootAffixSelected === i,
                wrong: rootAffixResult === 'wrong' && rootAffixSelected === i
              }"
              @click="selectRootAffix(i)"
              :disabled="rootAffixResult !== ''"
            >
              {{ opt }}
            </button>
          </div>
          <p v-if="rootAffixResult === 'correct'" class="result success">✓ 太棒了！你掌握了词根词缀！</p>
          <p v-else-if="rootAffixResult === 'wrong'" class="result error">
            ✗ 再想想，正确答案：<strong>{{ rootAffixExercise.answer }}</strong>
          </p>
        </div>

        <div class="stage-progress-actions">
          <span class="progress-label">完成练习，就进入最后一步</span>
          <button class="next-stage-btn" @click="nextStage" :disabled="!isApplyStageComplete">
            我会用了，继续
          </button>
        </div>
      </div>

      <!-- 创造阶段 -->
      <div v-else-if="currentStage === 'create'" class="stage-card">
        <div class="card-header">
          <span class="stage-badge stage-5">第 5 步 · 创造</span>
          <h2 class="stage-title">我能自己说出来吗？</h2>
          <p class="stage-question-text">编一个属于你的句子</p>
        </div>

        <div class="create-idea-block">
          <p class="create-hint">小提示：用 <strong>{{ word.word }}</strong> 描述一件事、一个人或一个场景，哪怕只有一句话也很棒。</p>
          <p class="create-example">示例：<em>My favorite hobby is to {{ word.word }} with my friends on weekends.</em></p>
        </div>

        <textarea
          v-model="createInput"
          class="create-textarea"
          :placeholder="'用 ' + word?.word + ' 写一个句子或一小段话...'"
          rows="4"
        ></textarea>

        <div class="create-actions">
          <button class="secondary-btn" @click="createInput = ''; createResult = ''">清空</button>
          <button class="primary-btn" @click="checkCreate">提交作品</button>
        </div>

        <p v-if="createResult === 'correct'" class="result success">太棒了！你已经真正掌握了这个词！</p>
        <p v-else-if="createResult === 'wrong'" class="result error">
          ✗ 再试一次，确保句子包含 <strong>{{ word.word }}</strong> 并且有一定长度。
        </p>

        <div class="stage-progress-actions final">
          <button class="master-btn" @click="markMastered" :disabled="createResult !== 'correct'">
            标记已掌握
          </button>
          <button class="next-btn" @click="goNext">下一个词 →</button>
        </div>
      </div>
    </section>

    <section v-if="word.culturalNote" class="cultural-section">
      <div class="cultural-card">
        <strong>文化小知识</strong>
        <span>{{ word.culturalNote }}</span>
      </div>
    </section>

    <section class="mastery-section">
      <div class="mastery-stars">
        <span
          v-for="i in 5"
          :key="i"
          class="mastery-dot"
          :class="{ filled: i <= currentLevel }"
        ></span>
        <span class="level-text">熟练度 L{{ currentLevel }} / L5</span>
      </div>
      <div class="mastery-meta">
        <span>正确 {{ currentMastery?.correctCount ?? 0 }} 次</span>
        <span>错误 {{ currentMastery?.wrongCount ?? 0 }} 次</span>
        <span v-if="lastScore">评分 {{ lastScore.overall }}</span>
      </div>
    </section>
  </div>

  <div v-else class="empty-state">
    <p>单词未找到</p>
    <button class="btn-primary" @click="router.push('/vocabulary')">返回词库</button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVocabularyStore } from '@/stores'
import { useSpeechRecognition, evalPronunciation, playWord, playText } from '@/composables'
import type { SpeechScore, WordEntry, WordAnalysis } from '@/types'
import { getWordById } from '@/services'
import { analyzeWord, generateMemoryTip } from '@/utils/rootAffixAnalyzer'
import { getWordEmoji } from '@/utils/emojiMapper'

const route = useRoute()
const router = useRouter()
const vocabularyStore = useVocabularyStore()

const {
  isSupported: speechSupported,
  isListening,
  transcript,
  start: startSpeech,
  stop: stopSpeech
} = useSpeechRecognition()

const stages = [
  { key: 'perceive', name: '感知', question: '听到了什么？' },
  { key: 'understand', name: '理解', question: '是什么意思？' },
  { key: 'imitate', name: '模仿', question: '能读对吗？' },
  { key: 'apply', name: '运用', question: '换场景会用吗？' },
  { key: 'create', name: '创造', question: '能自己说吗？' }
] as const

type StageKey = typeof stages[number]['key']

interface StageState {
  completed: boolean
  visited: boolean
}

const currentStage = ref<StageKey>('perceive')
const stageStates = ref<Record<string, StageState>>({
  perceive: { completed: false, visited: true },
  understand: { completed: false, visited: false },
  imitate: { completed: false, visited: false },
  apply: { completed: false, visited: false },
  create: { completed: false, visited: false }
})

const lastScore = ref<SpeechScore | null>(null)
const speechTranscript = ref('')
const activeSentence = ref<number | null>(null)

const fillSelected = ref<number | null>(null)
const fillResult = ref<'correct' | 'wrong' | ''>('')
const sentenceInput = ref('')
const sentenceResult = ref<'correct' | 'wrong' | ''>('')
const createInput = ref('')
const createResult = ref<'correct' | 'wrong' | ''>('')

const rootAffixSelected = ref<number | null>(null)
const rootAffixResult = ref<'correct' | 'wrong' | ''>('')

const wordId = computed(() => route.params.id as string)
const word = ref<WordEntry | undefined>(undefined)
const wordLoading = ref(true)
const wordAnalysis = ref<WordAnalysis | null>(null)
const wordEmoji = computed(() => word.value ? getWordEmoji(word.value.word) : '')
const memoryTip = ref<string>('')

async function loadWord() {
  wordLoading.value = true
  try {
    const fromStore = vocabularyStore.getWordById(wordId.value)
    if (fromStore) {
      word.value = fromStore
    } else {
      word.value = await getWordById(wordId.value)
    }
    if (word.value) {
      const analysis = await analyzeWord(word.value.word)
      wordAnalysis.value = analysis
      memoryTip.value = analysis ? generateMemoryTip(word.value.word, analysis) : ''
    }
  } finally {
    wordLoading.value = false
  }
}

const currentStageIndex = computed(() =>
  stages.findIndex((s) => s.key === currentStage.value)
)

const currentMastery = computed(() => vocabularyStore.mastery[wordId.value])
const currentLevel = computed(() => currentMastery.value?.level ?? 0)

const rootAffixExercise = computed(() => {
  if (!wordAnalysis.value || !word.value) return { question: '', options: [], answer: '' }

  const analysis = wordAnalysis.value
  const parts: { type: string; symbol: string; meaning: string }[] = []

  if (analysis.prefix) {
    parts.push({ type: '前缀', symbol: analysis.prefix.symbol, meaning: analysis.prefix.meaning })
  }
  if (analysis.root) {
    parts.push({ type: '词根', symbol: analysis.root.symbol, meaning: analysis.root.meaning })
  }
  if (analysis.suffix) {
    parts.push({ type: '后缀', symbol: analysis.suffix.symbol, meaning: analysis.suffix.meaning })
  }

  if (parts.length === 0) return { question: '', options: [], answer: '' }

  const randomPart = parts[Math.floor(Math.random() * parts.length)]
  const wrongOptions = generateWrongOptions(randomPart.meaning)
  const options = shuffle([randomPart.meaning, ...wrongOptions])

  return {
    question: `单词 "${word.value.word}" 中的${randomPart.type} "${randomPart.symbol}" 是什么意思？`,
    options,
    answer: randomPart.meaning
  }
})

const isApplyStageComplete = computed(() => {
  const hasRootAffixExercise = wordAnalysis.value !== null
  const rootAffixComplete = !hasRootAffixExercise || rootAffixResult.value === 'correct'
  return fillResult.value === 'correct' && sentenceResult.value === 'correct' && rootAffixComplete
})

function generateWrongOptions(correctMeaning: string): string[] {
  const allMeanings = [
    '不，非，相反',
    '再，重新，回',
    '分离，否定',
    '在...之前',
    '错误地',
    '使成为，进入',
    '向外，超过',
    '向下，减少',
    '向上，增加',
    '之间，相互',
    '一起，共同',
    '穿过，通过',
    '离开，远离',
    '前面，向前',
    '后面，向后',
    '能够，可以',
    '充满，完全',
    '自由，释放',
    '真实，真正',
    '美丽，好看'
  ]
  return allMeanings
    .filter((m) => m !== correctMeaning)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
}

const fillExercise = computed(() => {
  if (!word.value) return { question: '', options: [], answer: '' }
  const w = word.value.word
  const distractors = buildDistractors(w, word.value)
  const options = shuffle([w, ...distractors].slice(0, 4))
  const firstSentence = word.value.exampleSentences[0]?.en ?? ''
  const question = firstSentence
    ? firstSentence.replace(new RegExp(`\\b${w}\\b`, 'i'), '______')
    : `用一个合适的词填空：I like to ______ .`
  return { question, options, answer: w }
})

const scoreDimensions = [
  { key: 'completeness', name: '完整性' },
  { key: 'accuracy', name: '准确度' },
  { key: 'fluency', name: '流利度' },
  { key: 'stress', name: '重音' },
  { key: 'intonation', name: '语调' }
] as const

const scoreColor = computed(() => {
  const v = lastScore.value?.overall ?? 0
  if (v >= 85) return 'color-excellent'
  if (v >= 70) return 'color-good'
  if (v >= 50) return 'color-ok'
  return 'color-low'
})

const scoreComment = computed(() => {
  const v = lastScore.value?.overall ?? 0
  if (v >= 90) return '发音优秀！'
  if (v >= 80) return '很棒！'
  if (v >= 65) return '继续努力！'
  if (v >= 50) return '再听一遍试试？'
  return '别灰心，慢慢来！'
})

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildDistractors(target: string, w: WordEntry): string[] {
  const pool: string[] = []
  if (w.synonyms) pool.push(...w.synonyms.slice(0, 2))
  if (w.wordFamily) pool.push(...w.wordFamily.slice(0, 2))
  if (w.antonyms) pool.push(...w.antonyms.slice(0, 2))
  const fallback = ['do', 'go', 'get', 'make', 'have', 'like', 'play', 'see']
  for (const f of fallback) {
    if (f.toLowerCase() !== target.toLowerCase()) pool.push(f)
  }
  return pool.slice(0, 3)
}

watch(wordId, (id) => {
  if (id) {
    vocabularyStore.selectWord(id)
    resetAllState()
  }
})

onMounted(async () => {
  if (wordId.value) vocabularyStore.selectWord(wordId.value)
  await loadWord()
})

onUnmounted(() => {
  if (isListening.value) stopSpeech()
})

function resetAllState() {
  currentStage.value = 'perceive'
  lastScore.value = null
  speechTranscript.value = ''
  activeSentence.value = null
  fillSelected.value = null
  fillResult.value = ''
  sentenceInput.value = ''
  sentenceResult.value = ''
  rootAffixSelected.value = null
  rootAffixResult.value = ''
  createInput.value = ''
  createResult.value = ''
  stageStates.value = {
    perceive: { completed: false, visited: true },
    understand: { completed: false, visited: false },
    imitate: { completed: false, visited: false },
    apply: { completed: false, visited: false },
    create: { completed: false, visited: false }
  }
}

function playWordAudio(type: 'uk' | 'us', rate = 1.0) {
  if (word.value) playWord(word.value, type, rate)
}

function playSentence(en: string, idx: number) {
  activeSentence.value = idx
  playText(en, 0.9)
  setTimeout(() => {
    if (activeSentence.value === idx) activeSentence.value = null
  }, 3000)
}

function getPosName(pos: string): string {
  const map: Record<string, string> = {
    noun: 'n. 名词',
    verb: 'v. 动词',
    adjective: 'adj. 形容词',
    adverb: 'adv. 副词',
    pronoun: 'pron. 代词',
    preposition: 'prep. 介词',
    conjunction: 'conj. 连词',
    article: 'art. 冠词',
    numeral: 'num. 数词',
    interjection: 'int. 感叹词'
  }
  return map[pos] || pos
}

function toggleRecording() {
  if (!speechSupported) return
  if (isListening.value) {
    stopSpeech()
    setTimeout(() => {
      speechTranscript.value = transcript.value
      if (word.value && speechTranscript.value) {
        lastScore.value = evalPronunciation(word.value.word, speechTranscript.value)
      }
    }, 300)
  } else {
    speechTranscript.value = ''
    startSpeech()
  }
}

function errorTypeLabel(t: string): string {
  switch (t) {
    case 'pronunciation':
      return '发音不准'
    case 'omission':
      return '漏读'
    case 'insertion':
      return '多读'
    case 'stress':
      return '重音错误'
    default:
      return t
  }
}

function selectFill(i: number) {
  if (fillResult.value) return
  fillSelected.value = i
  const chosen = fillExercise.value.options[i]
  const correct = chosen.toLowerCase() === fillExercise.value.answer.toLowerCase()
  fillResult.value = correct ? 'correct' : 'wrong'
}

function selectRootAffix(i: number) {
  if (rootAffixResult.value) return
  rootAffixSelected.value = i
  const chosen = rootAffixExercise.value.options[i]
  const correct = chosen === rootAffixExercise.value.answer
  rootAffixResult.value = correct ? 'correct' : 'wrong'
}

function checkSentence() {
  const txt = sentenceInput.value.trim()
  if (!word.value) return
  const words = txt.split(/\s+/).filter((w) => w.length > 0)
  const hasWord = txt.toLowerCase().includes(word.value.word.toLowerCase())
  if (words.length >= 3 && hasWord) {
    sentenceResult.value = 'correct'
  } else {
    sentenceResult.value = 'wrong'
  }
}

function checkCreate() {
  const txt = createInput.value.trim()
  if (!word.value) return
  const words = txt.split(/\s+/).filter((w) => w.length > 0)
  const hasWord = txt.toLowerCase().includes(word.value.word.toLowerCase())
  if (words.length >= 4 && hasWord) {
    createResult.value = 'correct'
  } else {
    createResult.value = 'wrong'
  }
}

function markMastered() {
  if (!wordId.value) return
  vocabularyStore.reviewWord(wordId.value, true, lastScore.value?.overall ?? 80)
  stageStates.value[currentStage.value].completed = true
  goNext()
}

function goNext() {
  const words = vocabularyStore.words.length ? vocabularyStore.words : word.value ? [word.value] : []
  const idx = words.findIndex((w) => w.id === wordId.value)
  const nextIdx = idx < 0 ? 0 : (idx + 1) % words.length
  if (words[nextIdx]) {
    router.push(`/vocabulary/${words[nextIdx].id}`)
  } else {
    router.push('/vocabulary')
  }
}

function nextStage() {
  stageStates.value[currentStage.value].completed = true
  const idx = currentStageIndex.value
  if (idx < stages.length - 1) {
    const nextKey = stages[idx + 1].key
    stageStates.value[nextKey].visited = true
    currentStage.value = nextKey
    if (nextKey === 'imitate' || nextKey === 'create') {
      vocabularyStore.reviewWord(wordId.value, true, lastScore.value?.overall)
    }
  }
}

function jumpToStage(key: StageKey) {
  stageStates.value[key].visited = true
  currentStage.value = key
}
</script>

<style scoped>
.word-detail-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 16px 16px 48px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  gap: 16px;
  color: var(--text-secondary);
}

.loading-spinner {
  width: 28px;
  height: 28px;
  border: 2.5px solid var(--bg-tertiary);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.detail-header {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 16px;
}

.back-btn {
  font-size: 13px;
  color: var(--text-secondary);
  padding: 6px 12px;
  border-radius: var(--radius);
  transition: background var(--anim-fast) ease;
  white-space: nowrap;
}

.back-btn:hover {
  background: var(--bg-secondary);
  color: var(--text);
}

.header-info {
  flex: 1;
  min-width: 0;
}

.word-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.word-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--text);
  margin: 0;
  letter-spacing: -0.01em;
}

.word-meta-inline {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.pos-tag {
  font-size: 12px;
  padding: 2px 8px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  color: var(--text-secondary);
  font-weight: 500;
}

.grade-tag {
  font-size: 12px;
  padding: 2px 8px;
  background: rgba(37, 99, 235, 0.08);
  color: var(--primary);
  border-radius: var(--radius);
  font-weight: 500;
}

.difficulty-indicator {
  display: inline-flex;
  gap: 3px;
  align-items: center;
}

.diff-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bg-tertiary);
}

.diff-dot.filled {
  background: var(--warning);
}

.phonetics-row {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}

.phonetic-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius);
  background: var(--bg-secondary);
  font-size: 13px;
  color: var(--text-secondary);
  transition: all var(--anim-fast) ease;
}

.phonetic-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text);
}

.accent-label {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

.phonetic-text {
  font-family: ui-monospace, SFMono-Regular, monospace;
  color: var(--text);
}

.steps-nav {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin: 20px 0;
}

.step-nav-item {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 12px 8px;
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--anim-fast) ease;
}

.step-nav-item:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.step-nav-item.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.step-nav-item.completed:not(.active) {
  border-color: var(--success);
  color: var(--success);
  background: rgba(22, 163, 74, 0.05);
}

.step-nav-item.pending:not(.active) {
  opacity: 0.6;
}

.step-index {
  display: inline-block;
  width: 22px;
  height: 22px;
  line-height: 22px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  font-weight: 600;
  margin-bottom: 6px;
  font-size: 11px;
  color: var(--text-secondary);
}

.step-nav-item.active .step-index {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.step-nav-item.completed:not(.active) .step-index {
  background: rgba(22, 163, 74, 0.15);
  color: var(--success);
}

.step-label {
  display: block;
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 2px;
}

.step-question {
  display: block;
  font-size: 11px;
  opacity: 0.8;
  line-height: 1.4;
}

.stage-content-wrap {
  margin-top: 16px;
}

.stage-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px 20px;
  margin-bottom: 16px;
  box-shadow: var(--shadow-sm);
}

.card-header {
  margin-bottom: 20px;
  text-align: center;
}

.stage-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}

.stage-1 {
  background: var(--warning);
}
.stage-2 {
  background: var(--success);
}
.stage-3 {
  background: var(--primary);
}
.stage-4 {
  background: #7c3aed;
}
.stage-5 {
  background: #db2777;
}

.stage-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 4px;
  color: var(--text);
}

.stage-question-text {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}

.scene-panel {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 24px 20px;
  text-align: center;
  margin-bottom: 20px;
  cursor: pointer;
  transition: background var(--anim-fast) ease;
  border: 1px dashed var(--border);
}

.scene-panel:hover {
  background: var(--bg-tertiary);
}

.scene-word {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-size: 36px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 8px;
  letter-spacing: -0.01em;
}

.scene-emoji {
  font-size: 56px;
  line-height: 1;
}

.scene-play-hint {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
}

.scene-sentences {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.scene-sentence-item {
  padding: 12px 14px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  cursor: pointer;
  border: 1px solid transparent;
  transition: all var(--anim-fast) ease;
}

.scene-sentence-item:hover {
  border-color: var(--border);
}

.scene-sentence-item.active {
  background: rgba(37, 99, 235, 0.05);
  border-color: var(--primary);
}

.sentence-en {
  font-size: 14px;
  margin-bottom: 4px;
  line-height: 1.6;
  color: var(--text);
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.sentence-en svg {
  color: var(--text-muted);
  flex-shrink: 0;
  margin-top: 5px;
}

.sentence-zh {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  padding-left: 20px;
}

.meaning-block {
  background: var(--bg-secondary);
  border-radius: var(--radius);
  padding: 14px 16px;
  margin-bottom: 16px;
}

.def-main {
  display: flex;
  gap: 12px;
  align-items: baseline;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.pos-chip {
  padding: 2px 10px;
  background: var(--primary);
  color: #fff;
  border-radius: var(--radius);
  font-size: 12px;
  font-weight: 500;
  flex-shrink: 0;
}

.def-cn {
  font-size: 16px;
  font-weight: 500;
  color: var(--text);
}

.def-en {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 4px 0 0;
  line-height: 1.6;
}

.block-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
  color: var(--text);
}

.root-block {
  background: var(--bg-secondary);
  border-radius: var(--radius);
  padding: 14px 16px;
  margin-bottom: 14px;
}

.root-visual {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px 0;
  flex-wrap: wrap;
}

.root-parts {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.part-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 14px;
  border-radius: var(--radius);
  min-width: 80px;
  border: 1px solid var(--border);
  background: var(--bg-primary);
}

.part-item.prefix {
  border-color: rgba(217, 119, 6, 0.3);
  background: rgba(217, 119, 6, 0.05);
}

.part-item.root {
  border-color: rgba(22, 163, 74, 0.3);
  background: rgba(22, 163, 74, 0.05);
}

.part-item.suffix {
  border-color: rgba(37, 99, 235, 0.3);
  background: rgba(37, 99, 235, 0.05);
}

.part-symbol {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
  font-family: ui-monospace, SFMono-Regular, monospace;
}

.part-item.prefix .part-symbol {
  color: var(--warning);
}
.part-item.root .part-symbol {
  color: var(--success);
}
.part-item.suffix .part-symbol {
  color: var(--primary);
}

.part-label {
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 4px;
  font-weight: 500;
}

.part-meaning {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
  text-align: center;
}

.root-equals {
  font-size: 20px;
  font-weight: 300;
  color: var(--text-muted);
  padding: 0 8px;
}

.root-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 20px;
  background: var(--bg-primary);
  border-radius: var(--radius);
  border: 1px dashed var(--border);
}

.result-word {
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
}

.result-meaning {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.root-memory-tip {
  padding: 10px 12px;
  background: rgba(217, 119, 6, 0.05);
  border-radius: var(--radius);
  font-size: 13px;
  line-height: 1.6;
  margin-top: 12px;
  color: var(--text);
  border: 1px solid rgba(217, 119, 6, 0.15);
  display: flex;
  gap: 8px;
}

.tip-head {
  font-weight: 600;
  color: var(--warning);
  flex-shrink: 0;
}

.tip-content {
  color: var(--text);
}

.root-related {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.related-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin: 0 0 8px;
}

.related-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.related-item {
  padding: 4px 10px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  font-size: 12px;
  color: var(--text-secondary);
}

.collocation-block,
.synonym-block {
  background: var(--bg-secondary);
  border-radius: var(--radius);
  padding: 14px 16px;
  margin-bottom: 14px;
}

.collocation-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.collocation-item {
  padding: 4px 10px;
  background: var(--bg-primary);
  border-radius: var(--radius);
  font-size: 13px;
  color: var(--text-secondary);
  border: 1px solid var(--border);
}

.synonym-block {
  background: rgba(22, 163, 74, 0.05);
}

.syn-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 6px;
}

.syn-row:last-child {
  margin-bottom: 0;
}

.syn-label {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
  min-width: 60px;
}

.syn-chip,
.ant-chip {
  padding: 2px 8px;
  border-radius: var(--radius);
  font-size: 12px;
  background: var(--bg-primary);
}

.syn-chip {
  color: var(--success);
  border: 1px solid rgba(22, 163, 74, 0.2);
}

.ant-chip {
  color: #dc2626;
  border: 1px solid rgba(220, 38, 38, 0.2);
  background: rgba(220, 38, 38, 0.05);
}

/* 模仿阶段 */
.imit-practice-row {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.imit-listen-btn {
  padding: 10px 18px;
  border-radius: var(--radius);
  background: var(--bg-secondary);
  color: var(--primary);
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border);
  transition: all var(--anim-fast) ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.imit-listen-btn:hover {
  background: rgba(37, 99, 235, 0.05);
  border-color: var(--primary);
}

.imit-listen-btn.slow {
  color: #7c3aed;
  background: rgba(124, 58, 237, 0.05);
  border-color: rgba(124, 58, 237, 0.2);
}

.imit-listen-btn.slow:hover {
  background: rgba(124, 58, 237, 0.1);
}

.imit-target-row {
  text-align: center;
  padding: 20px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  margin-bottom: 18px;
}

.imit-target-word {
  display: block;
  font-size: 32px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 4px;
  letter-spacing: -0.01em;
}

.imit-target-phonetic {
  display: block;
  font-size: 14px;
  color: var(--text-secondary);
  font-family: ui-monospace, SFMono-Regular, monospace;
}

.record-btn {
  display: block;
  width: 100%;
  padding: 14px;
  border-radius: var(--radius);
  background: var(--primary);
  color: #fff;
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 16px;
  transition: background var(--anim-fast) ease;
}

.record-btn:hover:not(:disabled) {
  background: var(--primary-dark);
}

.record-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

.record-btn.recording {
  background: #dc2626;
  animation: pulse-soft 1.5s ease-in-out infinite;
}

@keyframes pulse-soft {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

.transcript-box {
  padding: 12px 14px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  margin-bottom: 16px;
  font-size: 14px;
  color: var(--text);
  word-break: break-word;
}

.transcript-label {
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 500;
  margin-bottom: 4px;
}

.score-box {
  padding: 18px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  margin-bottom: 16px;
}

.score-main {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.score-value {
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
}

.score-value.color-excellent { color: var(--success); }
.score-value.color-good { color: var(--primary); }
.score-value.color-ok { color: var(--warning); }
.score-value.color-low { color: #dc2626; }

.score-label {
  font-size: 14px;
  color: var(--text-muted);
}

.score-tag {
  padding: 4px 12px;
  background: var(--bg-primary);
  border-radius: var(--radius);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  border: 1px solid var(--border);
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
  width: 64px;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.bar-bg {
  flex: 1;
  height: 8px;
  background: var(--bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: var(--primary);
  border-radius: var(--radius-full);
  transition: width 0.3s ease;
}

.bar-value {
  width: 32px;
  font-size: 12px;
  text-align: right;
  font-weight: 500;
  color: var(--text-secondary);
}

.mispronounce-block {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.mispronounce-title {
  font-size: 13px;
  margin: 0 0 8px;
  color: var(--text-secondary);
  font-weight: 600;
}

.mispronounce-row {
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 4px 0;
  font-size: 13px;
  flex-wrap: wrap;
}

.mw-word {
  font-weight: 600;
  color: var(--text);
}

.mw-type {
  padding: 2px 8px;
  background: rgba(220, 38, 38, 0.08);
  color: #dc2626;
  border-radius: var(--radius);
  font-size: 12px;
}

.mw-actual {
  color: var(--text-secondary);
  font-size: 12px;
}

.phonetic-tip-block {
  padding: 12px 14px;
  background: rgba(37, 99, 235, 0.05);
  border-radius: var(--radius);
  font-size: 13px;
  line-height: 1.6;
  margin-top: 10px;
  color: var(--text);
  display: flex;
  gap: 8px;
  border: 1px solid rgba(37, 99, 235, 0.15);
}

/* 练习 */
.exercise-section {
  padding: 16px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  margin-bottom: 14px;
}

.exercise-title {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 10px;
  color: var(--text);
}

.fill-question,
.root-question {
  font-size: 14px;
  color: var(--text);
  margin-bottom: 12px;
  line-height: 1.6;
  font-weight: 500;
}

.root-question {
  color: var(--text);
}

.fill-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}

.fill-option-btn {
  padding: 10px 12px;
  background: var(--bg-primary);
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
  cursor: pointer;
  transition: all var(--anim-fast) ease;
}

.fill-option-btn:hover:not(:disabled) {
  border-color: var(--primary);
  color: var(--primary);
}

.fill-option-btn.selected {
  border-color: var(--primary);
  background: rgba(37, 99, 235, 0.05);
}

.fill-option-btn.correct {
  border-color: var(--success);
  background: rgba(22, 163, 74, 0.08);
  color: var(--success);
}

.fill-option-btn.wrong {
  border-color: #dc2626;
  background: rgba(220, 38, 38, 0.08);
  color: #dc2626;
}

.write-hint {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.sentence-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-primary);
  color: var(--text);
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  margin-bottom: 12px;
  outline: none;
  transition: border-color var(--anim-fast) ease, box-shadow var(--anim-fast) ease;
  line-height: 1.6;
}

.sentence-textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.spell-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 6px;
}

.primary-btn {
  padding: 8px 18px;
  border-radius: var(--radius);
  background: var(--primary);
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  transition: background var(--anim-fast) ease;
}

.primary-btn:hover {
  background: var(--primary-dark);
}

.secondary-btn {
  padding: 8px 18px;
  border-radius: var(--radius);
  background: var(--bg-primary);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border);
  transition: all var(--anim-fast) ease;
}

.secondary-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text);
}

.result {
  text-align: center;
  margin-top: 12px;
  font-size: 14px;
}

.result.success {
  color: var(--success);
  font-weight: 500;
}

.result.error {
  color: #dc2626;
}

/* 创造阶段 */
.create-idea-block {
  padding: 14px 16px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  margin-bottom: 16px;
}

.create-hint {
  font-size: 13px;
  color: var(--text);
  margin: 0 0 6px;
  line-height: 1.6;
}

.create-example {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
  font-style: italic;
}

.create-textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-primary);
  color: var(--text);
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  margin-bottom: 12px;
  outline: none;
  transition: border-color var(--anim-fast) ease, box-shadow var(--anim-fast) ease;
  line-height: 1.6;
}

.create-textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.create-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 8px;
}

/* 进度动作 */
.stage-progress-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 16px;
  margin-top: 16px;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
}

.progress-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.next-stage-btn {
  padding: 8px 18px;
  background: var(--primary);
  color: #fff;
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  transition: all var(--anim-fast) ease;
}

.next-stage-btn:hover:not(:disabled) {
  background: var(--primary-dark);
}

.next-stage-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

.stage-progress-actions.final {
  justify-content: center;
  gap: 12px;
}

.master-btn {
  padding: 10px 24px;
  background: var(--success);
  color: #fff;
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  transition: background var(--anim-fast) ease;
}

.master-btn:hover:not(:disabled) {
  background: #15803d;
}

.master-btn:disabled {
  background: var(--text-muted);
  cursor: not-allowed;
}

.next-btn {
  padding: 10px 24px;
  background: var(--bg-secondary);
  color: var(--text);
  border-radius: var(--radius);
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border);
  transition: all var(--anim-fast) ease;
}

.next-btn:hover {
  background: var(--bg-tertiary);
  border-color: var(--border-strong);
}

/* 文化小知识 */
.cultural-section {
  margin-top: 16px;
}

.cultural-card {
  padding: 14px 16px;
  background: rgba(124, 58, 237, 0.05);
  border-radius: var(--radius);
  border: 1px solid rgba(124, 58, 237, 0.15);
  font-size: 13px;
  line-height: 1.6;
  color: var(--text);
  display: flex;
  gap: 10px;
}

.cultural-card strong {
  color: #7c3aed;
  font-weight: 600;
  flex-shrink: 0;
}

/* 掌握度 */
.mastery-section {
  padding: 16px;
  background: var(--bg-primary);
  border-radius: var(--radius);
  border: 1px solid var(--border);
  margin-top: 16px;
}

.mastery-stars {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.mastery-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--bg-tertiary);
}

.mastery-dot.filled {
  background: var(--success);
}

.level-text {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

.mastery-meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--text-muted);
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
  font-size: 14px;
}

.empty-state p {
  margin-bottom: 16px;
}

.empty-state .btn-primary {
  display: inline-block;
  padding: 10px 20px;
}

/* 响应式 */
@media (max-width: 768px) {
  .steps-nav {
    grid-template-columns: repeat(5, 1fr);
    gap: 4px;
  }

  .step-nav-item {
    padding: 8px 4px;
  }

  .step-label {
    font-size: 11px;
  }

  .step-question {
    display: none;
  }

  .word-title {
    font-size: 22px;
  }

  .stage-title {
    font-size: 17px;
  }

  .scene-word {
    font-size: 28px;
  }

  .fill-options {
    grid-template-columns: 1fr;
  }

  .root-visual {
    gap: 8px;
  }
}
</style>
