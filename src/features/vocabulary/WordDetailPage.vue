<template>
  <AppLayout>
    <div class="word-detail-page" v-if="word">
      <header class="detail-header">
        <button class="back-btn" @click="router.back()">←</button>
        <div class="header-info">
          <h1 class="word-title">{{ word.word }}</h1>
          <div class="phonetics-row">
            <button class="phonetic-btn" @click="playWordAudio('uk')">
              🇬🇧 {{ word.phoneticUK }}
            </button>
            <button class="phonetic-btn" @click="playWordAudio('us')">
              🇺🇸 {{ word.phoneticUS }}
            </button>
            <span class="difficulty">{{ '★'.repeat(word.difficulty) }}</span>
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
        <div v-if="currentStage === 'perceive'" class="stage-card perceive-card">
          <div class="card-header">
            <span class="stage-badge stage-1">第 1 步 · 感知</span>
            <h2 class="stage-title">情境故事：{{ word.word }}</h2>
            <p class="stage-question-text">我听到 / 看到了什么？</p>
          </div>

          <div class="scene-image" @click="playWordAudio('us')">
            <span class="scene-emoji">{{ sceneEmoji }}</span>
            <span class="scene-word">{{ word.word }}</span>
            <span class="scene-play-hint">🔊 点击播放发音</span>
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
                <span class="sentence-play">▶</span>
                <span>{{ highlightWord(ex.en) }}</span>
              </div>
              <div class="sentence-zh">{{ ex.zh }}</div>
            </div>
          </div>

          <div class="stage-progress-actions">
            <span class="progress-label">听一听、看一看，把这个词装进脑子里 →</span>
            <button class="next-stage-btn" @click="nextStage">我听到了，继续</button>
          </div>
        </div>

        <div v-else-if="currentStage === 'understand'" class="stage-card understand-card">
          <div class="card-header">
            <span class="stage-badge stage-2">第 2 步 · 理解</span>
            <h2 class="stage-title">它是什么意思？</h2>
            <p class="stage-question-text">拆解词义、词性、词根、搭配</p>
          </div>

          <div class="meaning-block">
            <div class="part-of-speech-row">
              <span class="pos-chip">{{ getPosName(word.partOfSpeech) }}</span>
              <span class="def-cn">{{ word.definitionCN }}</span>
            </div>
            <p v-if="word.definitionEN" class="def-en">{{ word.definitionEN }}</p>
          </div>

          <div v-if="word.rootAffix" class="root-block">
            <h3 class="block-title">🧩 词根词缀</h3>
            <div class="root-chips">
              <span v-if="word.rootAffix.prefix" class="chip prefix">
                前缀：{{ word.rootAffix.prefix }}
              </span>
              <span v-if="word.rootAffix.root" class="chip root">
                词根：{{ word.rootAffix.root }}
              </span>
              <span v-if="word.rootAffix.suffix" class="chip suffix">
                后缀：{{ word.rootAffix.suffix }}
              </span>
            </div>
            <p v-if="word.rootAffix.meaning" class="root-meaning">
              → {{ word.rootAffix.meaning }}
            </p>
          </div>

          <div v-if="word.collocations && word.collocations.length" class="collocation-block">
            <h3 class="block-title">🔗 常见搭配</h3>
            <div class="collocation-list">
              <span v-for="(c, i) in word.collocations" :key="i" class="collocation-item">{{ c }}</span>
            </div>
          </div>

          <div v-if="(word.synonyms && word.synonyms.length) || (word.antonyms && word.antonyms.length)" class="synonym-block">
            <div v-if="word.synonyms && word.synonyms.length" class="syn-row">
              <span class="syn-label">近义词：</span>
              <span v-for="(s, i) in word.synonyms" :key="'s' + i" class="syn-chip">{{ s }}</span>
            </div>
            <div v-if="word.antonyms && word.antonyms.length" class="syn-row">
              <span class="syn-label">反义词：</span>
              <span v-for="(a, i) in word.antonyms" :key="'a' + i" class="ant-chip">{{ a }}</span>
            </div>
          </div>

          <div v-if="word.memoryTip" class="tip-block memory">
            <strong>💡 记忆技巧：</strong><span>{{ word.memoryTip }}</span>
          </div>

          <div class="stage-progress-actions">
            <span class="progress-label">把意思装进心里 →</span>
            <button class="next-stage-btn" @click="nextStage">我理解了，继续</button>
          </div>
        </div>

        <div v-else-if="currentStage === 'imitate'" class="stage-card imitate-card">
          <div class="card-header">
            <span class="stage-badge stage-3">第 3 步 · 模仿</span>
            <h2 class="stage-title">我能读 / 说对吗？</h2>
            <p class="stage-question-text">先听标准音，再跟读，最后录音评测</p>
          </div>

          <div class="imit-practice-row">
            <button class="imit-listen-btn" @click="playWordAudio('us')">
              🔊 听标准音
            </button>
            <button class="imit-listen-btn slow" @click="playWordAudio('us', 0.6)">
              🐢 慢速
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
            <template v-else-if="isListening">⏹ 停止录音（正在听...）</template>
            <template v-else>🎤 点击跟读评测</template>
          </button>

          <div v-if="speechTranscript" class="transcript-box">
            <p><strong>识别结果：</strong>{{ speechTranscript }}</p>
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
            <strong>🗣 语音难点提示：</strong>
            <span>{{ word.phoneticDifficulty.join('；') }}</span>
          </div>

          <div class="stage-progress-actions">
            <span class="progress-label">大胆说，说错也没关系 →</span>
            <button class="next-stage-btn" @click="nextStage" :disabled="!lastScore">
              我能读了，继续
            </button>
          </div>
        </div>

        <div v-else-if="currentStage === 'apply'" class="stage-card apply-card">
          <div class="card-header">
            <span class="stage-badge stage-4">第 4 步 · 运用</span>
            <h2 class="stage-title">换个场景我还会用吗？</h2>
            <p class="stage-question-text">填空 + 造句练习</p>
          </div>

          <div class="exercise-section">
            <h3 class="exercise-title">📝 练习 1：选词填空</h3>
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
            <h3 class="exercise-title">✍️ 练习 2：自己造一个句子</h3>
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

          <div class="stage-progress-actions">
            <span class="progress-label">完成两个练习，就进入最后一步 →</span>
            <button class="next-stage-btn" @click="nextStage" :disabled="fillResult !== 'correct' || sentenceResult !== 'correct'">
              我会用了，继续
            </button>
          </div>
        </div>

        <div v-else-if="currentStage === 'create'" class="stage-card create-card">
          <div class="card-header">
            <span class="stage-badge stage-5">第 5 步 · 创造</span>
            <h2 class="stage-title">我能自己说出来吗？</h2>
            <p class="stage-question-text">编一个属于你的句子 / 小对话</p>
          </div>

          <div class="create-idea-block">
            <p class="create-hint">💡 小提示：用 <strong>{{ word.word }}</strong> 描述一件事、一个人或一个场景，哪怕只有一句话也很棒。</p>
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

          <p v-if="createResult === 'correct'" class="result success">🌟 太棒了！你已经真正掌握了这个词！</p>
          <p v-else-if="createResult === 'wrong'" class="result error">
            ✗ 再试一次，确保句子包含 <strong>{{ word.word }}</strong> 并且有一定长度。
          </p>

          <div class="stage-progress-actions final">
            <button class="master-btn" @click="markMastered" :disabled="createResult !== 'correct'">
              ✓ 标记已掌握
            </button>
            <button class="next-btn" @click="goNext">下一个词 →</button>
          </div>
        </div>
      </section>

      <section v-if="word.culturalNote" class="cultural-section">
        <div class="cultural-card">
          <strong>🌍 文化小知识</strong>
          <span>{{ word.culturalNote }}</span>
        </div>
      </section>

      <section class="mastery-section">
        <div class="mastery-stars">
          <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= currentLevel }">★</span>
          <span class="level-text">熟练度 L{{ currentLevel }} / L5</span>
        </div>
        <div class="mastery-meta">
          <span>正确 {{ currentMastery?.correctCount ?? 0 }} 次</span>
          <span>错误 {{ currentMastery?.wrongCount ?? 0 }} 次</span>
          <span v-if="lastScore">发音评分 {{ lastScore.overall }}</span>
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
import { useSpeechRecognition, evalPronunciation, playWord, playText } from '@/composables'
import type { SpeechScore, WordEntry } from '@/types'
import { getWordById } from '@/services'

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
  { key: 'perceive', name: '感知', question: '我听到/看到了什么？' },
  { key: 'understand', name: '理解', question: '它是什么意思？' },
  { key: 'imitate', name: '模仿', question: '我能读/说对吗？' },
  { key: 'apply', name: '运用', question: '换场景我还会用吗？' },
  { key: 'create', name: '创造', question: '我能自己说出来吗？' }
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

const wordId = computed(() => route.params.id as string)
const word = computed<WordEntry | undefined>(() => getWordById(wordId.value))

const currentStageIndex = computed(() =>
  stages.findIndex((s) => s.key === currentStage.value)
)

const currentMastery = computed(() => vocabularyStore.mastery[wordId.value])
const currentLevel = computed(() => currentMastery.value?.level ?? 0)

const sceneEmoji = computed(() => {
  const w = word.value?.word.toLowerCase() ?? ''
  const map: Record<string, string> = {
    family: '👨‍👩‍👧', mother: '👩', mom: '👩', father: '👨', dad: '👨',
    brother: '👦', sister: '👧', son: '👦', daughter: '👧',
    baby: '👶', child: '🧒', kid: '🧒', parent: '👨‍👩', grand: '👴',
    hello: '👋', hi: '👋', good: '👍', morning: '🌅', night: '🌙',
    day: '☀️', week: '📅', year: '📆', time: '⏰',
    apple: '🍎', banana: '🍌', food: '🍽', rice: '🍚', bread: '🍞',
    water: '💧', milk: '🥛', egg: '🥚', cake: '🍰', drink: '🥤',
    school: '🏫', book: '📖', read: '📖', pen: '🖊', pencil: '✏️',
    teacher: '👩‍🏫', student: '🧑‍🎓', class: '🏫', lesson: '📝',
    run: '🏃', walk: '🚶', play: '⚽', ball: '⚽', game: '🎮',
    swim: '🏊', dance: '💃', sing: '🎤', music: '🎵',
    cat: '🐱', dog: '🐶', bird: '🐦', fish: '🐟', animal: '🐾',
    house: '🏠', home: '🏠', room: '🚪', door: '🚪', window: '🪟',
    car: '🚗', bus: '🚌', bike: '🚲', train: '🚆', plane: '✈️',
    sun: '☀️', moon: '🌙', star: '⭐', rain: '🌧', snow: '❄️',
    wind: '🌬', cloud: '☁️', hot: '🔥', cold: '❄️', warm: '🌤',
    happy: '😊', sad: '😢', love: '❤️', like: '👍',
    big: '🔆', small: '🔅', new: '🆕', old: '👴',
    red: '🔴', blue: '🔵', green: '🟢', yellow: '🟡', white: '⚪', black: '⚫',
    one: '1️⃣', two: '2️⃣', three: '3️⃣', four: '4️⃣', five: '5️⃣',
    six: '6️⃣', seven: '7️⃣', eight: '8️⃣', nine: '9️⃣', ten: '🔟'
  }
  if (map[w]) return map[w]
  for (const key of Object.keys(map)) {
    if (w.includes(key)) return map[key]
  }
  return '✨'
})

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
  if (v >= 90) return '🏆 发音大师！'
  if (v >= 80) return '👍 非常棒！'
  if (v >= 65) return '🙂 继续努力！'
  if (v >= 50) return '🔁 再听一遍试试？'
  return '💪 别灰心，慢慢来！'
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

onMounted(() => {
  if (wordId.value) vocabularyStore.selectWord(wordId.value)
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

function highlightWord(en: string): string {
  if (!word.value) return en
  return en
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
  const words = vocabularyStore.words.length ? vocabularyStore.words : (word.value ? [word.value] : [])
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
    // 进入某步后，若有可直接完成的内容，记录掌握度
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

.detail-header {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.back-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--bg-secondary);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-info {
  flex: 1;
  min-width: 0;
}

.word-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 6px;
  word-break: break-word;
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
  letter-spacing: 2px;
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
  border-radius: 12px;
  padding: 10px 8px;
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.step-nav-item:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.step-nav-item.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.25);
}

.step-nav-item.completed:not(.active) {
  border-color: #10b981;
  color: #10b981;
  background: rgba(16, 185, 129, 0.08);
}

.step-nav-item.pending:not(.active) {
  opacity: 0.7;
}

.step-index {
  display: inline-block;
  width: 22px;
  height: 22px;
  line-height: 22px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  font-weight: 700;
  margin-bottom: 4px;
}

.step-nav-item.active .step-index {
  background: rgba(255, 255, 255, 0.25);
}

.step-label {
  display: block;
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 2px;
}

.step-question {
  display: block;
  font-size: 11px;
  opacity: 0.7;
  line-height: 1.3;
}

.stage-content-wrap {
  margin-top: 16px;
}

.stage-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.card-header {
  margin-bottom: 18px;
  text-align: center;
}

.stage-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
}

.stage-1 { background: #f59e0b; }
.stage-2 { background: #10b981; }
.stage-3 { background: #3b82f6; }
.stage-4 { background: #8b5cf6; }
.stage-5 { background: #ec4899; }

.stage-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 4px;
  color: var(--text-primary);
}

.stage-question-text {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}

.scene-image {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.12), rgba(139, 92, 246, 0.12));
  border-radius: 16px;
  padding: 32px 20px;
  text-align: center;
  margin-bottom: 18px;
  cursor: pointer;
  transition: transform 0.15s;
}

.scene-image:hover { transform: translateY(-2px); }

.scene-emoji {
  display: block;
  font-size: 72px;
  line-height: 1;
  margin-bottom: 8px;
}

.scene-word {
  display: block;
  font-size: 36px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 8px;
}

.scene-play-hint {
  display: block;
  font-size: 13px;
  color: var(--text-secondary);
}

.scene-sentences {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.scene-sentence-item {
  padding: 14px;
  background: var(--bg-secondary);
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.2s;
}

.scene-sentence-item:hover {
  border-color: var(--accent);
}

.scene-sentence-item.active {
  background: rgba(59, 130, 246, 0.08);
  border-color: #3b82f6;
}

.sentence-en {
  font-size: 15px;
  margin-bottom: 4px;
  line-height: 1.5;
  color: var(--text-primary);
}

.sentence-play {
  display: inline-block;
  color: var(--accent);
  margin-right: 6px;
  font-size: 12px;
}

.sentence-zh {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
  padding-left: 18px;
}

.meaning-block {
  background: var(--bg-secondary);
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 16px;
}

.part-of-speech-row {
  display: flex;
  gap: 12px;
  align-items: baseline;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.pos-chip {
  padding: 3px 10px;
  background: var(--accent);
  color: #fff;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
}

.def-cn {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.def-en {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 4px 0 0;
  line-height: 1.6;
}

.block-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 10px;
  color: var(--text-primary);
}

.root-block, .collocation-block, .synonym-block {
  background: rgba(139, 92, 246, 0.05);
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 14px;
}

.root-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.chip {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
}

.chip.prefix { background: rgba(245, 158, 11, 0.15); color: #b45309; }
.chip.root { background: rgba(16, 185, 129, 0.15); color: #047857; }
.chip.suffix { background: rgba(59, 130, 246, 0.15); color: #1d4ed8; }

.root-meaning {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--text-secondary);
}

.collocation-list {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.collocation-item {
  padding: 6px 14px;
  background: var(--bg-primary);
  border-radius: 999px;
  font-size: 13px;
  color: var(--text-primary);
  border: 1px solid var(--border);
}

.synonym-block {
  background: rgba(59, 130, 246, 0.05);
}

.syn-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 6px;
}

.syn-row:last-child { margin-bottom: 0; }

.syn-label {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

.syn-chip, .ant-chip {
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 12px;
}

.syn-chip { background: rgba(16, 185, 129, 0.15); color: #047857; }
.ant-chip { background: rgba(239, 68, 68, 0.15); color: #b91c1c; }

.tip-block.memory {
  padding: 14px;
  background: rgba(245, 158, 11, 0.08);
  border-radius: 10px;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 14px;
}

.imit-practice-row {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.imit-listen-btn {
  padding: 10px 18px;
  border-radius: 20px;
  background: rgba(59, 130, 246, 0.1);
  color: #1d4ed8;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.imit-listen-btn.slow {
  background: rgba(139, 92, 246, 0.1);
  color: #6d28d9;
  border-color: rgba(139, 92, 246, 0.3);
}

.imit-target-row {
  text-align: center;
  padding: 18px;
  background: var(--bg-secondary);
  border-radius: 12px;
  margin-bottom: 18px;
}

.imit-target-word {
  display: block;
  font-size: 40px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 4px;
  letter-spacing: 1px;
}

.imit-target-phonetic {
  display: block;
  font-size: 16px;
  color: var(--text-secondary);
}

.record-btn {
  display: block;
  width: 100%;
  padding: 16px;
  border-radius: 16px;
  background: var(--accent);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 16px;
}

.record-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.record-btn.recording {
  background: #ef4444;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(0.98); }
}

.transcript-box {
  padding: 12px;
  background: var(--bg-secondary);
  border-radius: 10px;
  margin-bottom: 16px;
  font-size: 14px;
  color: var(--text-primary);
  word-break: break-word;
}

.score-box {
  padding: 18px;
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.05), rgba(139, 92, 246, 0.05));
  border-radius: 12px;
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
  font-size: 60px;
  font-weight: 800;
  line-height: 1;
}

.score-value.color-excellent { color: #10b981; }
.score-value.color-good { color: #3b82f6; }
.score-value.color-ok { color: #f59e0b; }
.score-value.color-low { color: #ef4444; }

.score-label {
  font-size: 18px;
  color: var(--text-secondary);
}

.score-tag {
  padding: 4px 12px;
  background: #fff;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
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
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

.bar-bg {
  flex: 1;
  height: 10px;
  background: var(--bg-primary);
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #8b5cf6);
  transition: width 0.5s ease;
}

.bar-value {
  width: 32px;
  font-size: 13px;
  text-align: right;
  font-weight: 600;
  color: var(--text-primary);
}

.mispronounce-block {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.mispronounce-title {
  font-size: 14px;
  margin: 0 0 8px;
  color: var(--text-primary);
}

.mispronounce-row {
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 6px 0;
  font-size: 13px;
  flex-wrap: wrap;
}

.mw-word {
  font-weight: 600;
  color: var(--accent);
}

.mw-type {
  padding: 2px 8px;
  background: rgba(239, 68, 68, 0.12);
  color: #b91c1c;
  border-radius: 6px;
  font-size: 12px;
}

.mw-actual {
  color: var(--text-secondary);
}

.phonetic-tip-block {
  padding: 14px;
  background: rgba(59, 130, 246, 0.08);
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.6;
  margin-top: 10px;
}

.exercise-section {
  padding: 16px;
  background: var(--bg-secondary);
  border-radius: 10px;
  margin-bottom: 16px;
}

.exercise-title {
  font-size: 15px;
  margin: 0 0 10px;
  font-weight: 600;
}

.fill-question {
  font-size: 16px;
  color: var(--text-primary);
  margin-bottom: 12px;
  line-height: 1.6;
  font-weight: 500;
}

.fill-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 12px;
}

.fill-option-btn {
  padding: 12px;
  background: var(--bg-primary);
  border: 2px solid var(--border);
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.15s;
}

.fill-option-btn:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
}

.fill-option-btn.selected {
  border-color: var(--accent);
  background: rgba(79, 70, 229, 0.08);
}

.fill-option-btn.correct {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.12);
  color: #047857;
}

.fill-option-btn.wrong {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.12);
  color: #b91c1c;
}

.write-hint {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.sentence-textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 15px;
  font-family: inherit;
  resize: vertical;
  margin-bottom: 12px;
}

.spell-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 6px;
}

.primary-btn, .secondary-btn {
  padding: 10px 22px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
}

.primary-btn {
  background: var(--accent);
  color: #fff;
}

.secondary-btn {
  background: var(--bg-primary);
  color: var(--text-secondary);
  border: 1px solid var(--border);
}

.primary-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.result {
  text-align: center;
  margin-top: 12px;
  font-size: 15px;
  font-weight: 600;
}

.result.success { color: #10b981; }
.result.error { color: #ef4444; }

.create-idea-block {
  padding: 16px;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.08), rgba(139, 92, 246, 0.08));
  border-radius: 12px;
  margin-bottom: 14px;
  line-height: 1.7;
}

.create-hint {
  font-size: 14px;
  margin: 0 0 8px;
  color: var(--text-primary);
}

.create-example {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}

.create-textarea {
  width: 100%;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 15px;
  font-family: inherit;
  resize: vertical;
  margin-bottom: 12px;
}

.create-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 6px;
}

.stage-progress-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
}

.progress-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.next-stage-btn {
  padding: 10px 20px;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}

.next-stage-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  background: #9ca3af;
}

.stage-progress-actions.final {
  background: transparent;
  border-top: 1px solid var(--border);
}

.master-btn, .next-btn {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
}

.master-btn {
  background: #10b981;
  color: #fff;
}

.master-btn:disabled {
  opacity: 0.45;
  background: #9ca3af;
  cursor: not-allowed;
}

.next-btn {
  background: var(--accent);
  color: #fff;
}

.cultural-section {
  margin: 20px 0 10px;
}

.cultural-card {
  padding: 16px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.08));
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-primary);
}

.mastery-section {
  margin-top: 22px;
  padding: 18px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 12px;
  text-align: center;
}

.mastery-stars {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.star {
  font-size: 22px;
  color: #d1d5db;
}

.star.filled {
  color: #fbbf24;
}

.level-text {
  margin-left: 8px;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
}

.mastery-meta {
  display: flex;
  justify-content: center;
  gap: 16px;
  font-size: 13px;
  color: var(--text-secondary);
  flex-wrap: wrap;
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
  color: #fff;
  border-radius: 8px;
}

@media (max-width: 640px) {
  .word-title { font-size: 26px; }
  .scene-word { font-size: 28px; }
  .scene-emoji { font-size: 56px; }
  .stage-title { font-size: 18px; }
  .imit-target-word { font-size: 30px; }
  .score-value { font-size: 44px; }

  .steps-nav {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 4px;
  }

  .step-nav-item {
    padding: 8px 4px;
  }

  .step-label { font-size: 12px; }
  .step-question {
    display: none;
  }

  .stage-card {
    padding: 18px 14px;
  }

  .fill-options {
    grid-template-columns: 1fr;
  }

  .mastery-meta {
    gap: 10px;
    font-size: 12px;
  }
}
</style>
