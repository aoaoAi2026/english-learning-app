<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { evalPronunciation } from '@/composables/useSpeech'
import { playText, stopAudio } from '@/composables/useAudio'
import { useAchievementStore } from '@/stores/achievement'
import type { SpeechScore } from '@/types'

const achievementStore = useAchievementStore()

// ================= 全局状态 =================
type TabMode = 'roleplay' | 'topic' | 'dubbing'
const activeTab = ref<TabMode>('roleplay')

// 语音识别（在组件内实现轻量版，避免 onMounted 初始化冲突）
const SpeechRecognitionCtor =
  (typeof window !== 'undefined' &&
    ((window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition)) ||
  null

interface SpeechRecognitionLike {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((ev: unknown) => void) | null
  onerror: ((ev: unknown) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

const isSpeechSupported = ref(!!SpeechRecognitionCtor)
const isListening = ref(false)
const heardText = ref('')
let recognitionInstance: SpeechRecognitionLike | null = null

function initRecognition() {
  if (!SpeechRecognitionCtor) return
  const r = new SpeechRecognitionCtor()
  r.continuous = false
  r.interimResults = true
  r.lang = 'en-US'
  r.onresult = (ev: unknown) => {
    const e = ev as { resultIndex: number; results: Array<{ isFinal: boolean; 0: { transcript: string } }> }
    let last = ''
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal || i === e.results.length - 1) last = e.results[i][0].transcript
    }
    heardText.value = last
  }
  r.onerror = () => {
    isListening.value = false
  }
  r.onend = () => {
    isListening.value = false
  }
  recognitionInstance = r
}

function startListening(onEnd?: () => void) {
  if (!recognitionInstance) return
  heardText.value = ''
  try {
    recognitionInstance.start()
    isListening.value = true
    if (onEnd) {
      const prev = recognitionInstance.onend
      recognitionInstance.onend = () => {
        isListening.value = false
        if (prev) prev()
        onEnd()
      }
    }
  } catch {
    isListening.value = false
  }
}

function stopListening(): string {
  if (!recognitionInstance) return heardText.value
  try {
    recognitionInstance.stop()
  } catch {
    // ignore
  }
  isListening.value = false
  return heardText.value
}

// 工具函数
function normalize(v: string): string {
  return v.toLowerCase().replace(/[^a-z0-9\s']/g, '').replace(/\s+/g, ' ').trim()
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (a.length === 0) return b.length
  if (b.length === 0) return a.length
  const dp: number[] = new Array(b.length + 1)
  for (let j = 0; j <= b.length; j++) dp[j] = j
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j]
      if (a[i - 1] === b[j - 1]) dp[j] = prev
      else dp[j] = Math.min(prev, dp[j - 1], dp[j]) + 1
      prev = temp
    }
  }
  return dp[b.length]
}

function similarity(a: string, b: string): number {
  const na = normalize(a)
  const nb = normalize(b)
  const dist = levenshtein(na, nb)
  const maxLen = Math.max(na.length, nb.length)
  return maxLen === 0 ? 1 : 1 - dist / maxLen
}

function scoreColor(score: number) {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-orange-500'
  return 'text-red-500'
}

// ================= 情景角色扮演 =================
interface RoleplayTurn {
  id: number
  systemText: string
  systemZh: string
  correctAnswers: string[]
  zhHint: string
}

interface RoleplayScene {
  id: string
  name: string
  emoji: string
  description: string
  turns: RoleplayTurn[]
}

const roleplayScenes: RoleplayScene[] = [
  {
    id: 'restaurant',
    name: '餐厅点餐',
    emoji: '🍽️',
    description: '在餐厅体验点餐流程',
    turns: [
      { id: 1, systemText: 'Good evening! Welcome to our restaurant. Do you have a reservation?', systemZh: '晚上好！欢迎光临我们餐厅。请问有预订吗？', correctAnswers: ['Yes, table for two, please.', 'A table for two, please.', 'Yes, we have a reservation for two.'], zhHint: '回答是否有预订，并说明人数' },
      { id: 2, systemText: 'Sure, right this way. Here is your table. Can I get you something to drink?', systemZh: '好的，这边请。这是您的座位。需要来点饮料吗？', correctAnswers: ['I would like a glass of orange juice, please.', 'Orange juice, please.', 'A glass of water for me.'], zhHint: '点一种饮料' },
      { id: 3, systemText: 'Are you ready to order?', systemZh: '准备好点餐了吗？', correctAnswers: ['Yes, I would like a hamburger and fries, please.', 'I will have the chicken salad.', 'One pizza and a soup, please.'], zhHint: '选择主餐' },
      { id: 4, systemText: 'Would you like anything else?', systemZh: '还需要别的吗？', correctAnswers: ['No, thank you. That is all.', 'Just the bill, please.', 'Nothing else, thank you.'], zhHint: '礼貌拒绝或确认' },
      { id: 5, systemText: 'Here is your bill. Enjoy your meal!', systemZh: '这是您的账单。祝您用餐愉快！', correctAnswers: ['Thank you very much.', 'Thanks a lot.', 'Thank you, keep the change.'], zhHint: '表示感谢' }
    ]
  },
  {
    id: 'airport',
    name: '机场值机',
    emoji: '✈️',
    description: '机场办理登机手续',
    turns: [
      { id: 1, systemText: 'Good morning! May I see your passport, please?', systemZh: '早上好！请出示您的护照。', correctAnswers: ['Here is my passport.', 'Sure, here you go.', 'Yes, here it is.'], zhHint: '递交护照' },
      { id: 2, systemText: 'Where are you flying today?', systemZh: '您今天飞往哪里？', correctAnswers: ['I am flying to London.', 'To New York, please.', 'I am going to Tokyo.'], zhHint: '说出目的地城市' },
      { id: 3, systemText: 'How many bags would you like to check in?', systemZh: '您要托运几件行李？', correctAnswers: ['Just one bag, please.', 'Two suitcases, please.', 'I only have carry-on luggage.'], zhHint: '说明行李件数' },
      { id: 4, systemText: 'Window seat or aisle seat?', systemZh: '靠窗座位还是靠过道座位？', correctAnswers: ['A window seat, please.', 'An aisle seat, please.', 'Either is fine, thank you.'], zhHint: '选择座位类型' },
      { id: 5, systemText: 'Here is your boarding pass. Gate 8, boarding at 9:30. Enjoy your flight!', systemZh: '这是您的登机牌。8 号登机口，9:30 登机。祝您旅途愉快！', correctAnswers: ['Thank you very much.', 'Thanks, have a nice day.', 'Thank you, goodbye.'], zhHint: '表示感谢' }
    ]
  },
  {
    id: 'hotel',
    name: '酒店入住',
    emoji: '🏨',
    description: '酒店前台办理入住',
    turns: [
      { id: 1, systemText: 'Good afternoon! Welcome to the hotel. Do you have a reservation?', systemZh: '下午好！欢迎入住酒店。请问有预订吗？', correctAnswers: ['Yes, I have a reservation under the name Smith.', 'Yes, my name is Smith.', 'I booked a room online.'], zhHint: '确认预订并报上姓名' },
      { id: 2, systemText: 'Let me check. Yes, a double room for two nights. Is that correct?', systemZh: '我查一下。是的，一间双床房，住两晚。对吗？', correctAnswers: ['Yes, that is correct.', 'Yes, exactly.', 'That is right, thank you.'], zhHint: '确认预订信息' },
      { id: 3, systemText: 'Could you please fill out this registration form?', systemZh: '请填写这张登记表好吗？', correctAnswers: ['Sure, no problem.', 'Of course, here you are.', 'Certainly.'], zhHint: '同意并配合' },
      { id: 4, systemText: 'How would you like to pay?', systemZh: '您想怎么支付？', correctAnswers: ['By credit card, please.', 'I will pay by card.', 'Cash, please.'], zhHint: '说明付款方式' },
      { id: 5, systemText: 'Here is your key card. Your room is on the 5th floor, room 512. Enjoy your stay!', systemZh: '这是您的房卡。房间在 5 楼，512 房。祝您入住愉快！', correctAnswers: ['Thank you very much.', 'Thanks, what time is breakfast?', 'Thank you, goodbye.'], zhHint: '感谢或询问早餐时间' }
    ]
  },
  {
    id: 'shopping',
    name: '购物',
    emoji: '🛍️',
    description: '商场购物体验',
    turns: [
      { id: 1, systemText: 'Hello! Can I help you find something today?', systemZh: '您好！需要帮您找什么吗？', correctAnswers: ['I am looking for a blue T-shirt.', 'Just browsing, thank you.', 'Can I see that jacket, please?'], zhHint: '说明购物需求' },
      { id: 2, systemText: 'What size are you looking for?', systemZh: '您要什么尺码？', correctAnswers: ['Medium, please.', 'I need a size large.', 'Size small.'], zhHint: '说明尺码' },
      { id: 3, systemText: 'The fitting rooms are over there. Would you like to try it on?', systemZh: '试衣间在那边。想试穿一下吗？', correctAnswers: ['Yes, please.', 'Sure, I will try it on.', 'No, I will just take it.'], zhHint: '是否试穿' },
      { id: 4, systemText: 'How much is this T-shirt?', systemZh: '这件 T 恤多少钱？', correctAnswers: ['It is 30 dollars.', '30 dollars, please.', 'That costs 30.'], zhHint: '回答价格（模拟店员）' },
      { id: 5, systemText: 'Would you like a bag for that?', systemZh: '需要购物袋吗？', correctAnswers: ['Yes, please.', 'No, thank you.', 'Just one bag, please.'], zhHint: '回答是否需要袋子' }
    ]
  },
  {
    id: 'directions',
    name: '问路',
    emoji: '🗺️',
    description: '在街上向路人问路',
    turns: [
      { id: 1, systemText: 'Excuse me! Could you help me, please?', systemZh: '打扰一下！能帮我个忙吗？', correctAnswers: ['Sure, what can I do for you?', 'Of course, how can I help?', 'Yes, what is the problem?'], zhHint: '礼貌回应并询问' },
      { id: 2, systemText: 'I am lost. Could you tell me how to get to the train station?', systemZh: '我迷路了。请问怎么去火车站？', correctAnswers: ['Go straight and then turn left at the corner.', 'It is two blocks down, on the right.', 'Walk straight for about five minutes.'], zhHint: '指示方向' },
      { id: 3, systemText: 'Is it far from here?', systemZh: '离这儿远吗？', correctAnswers: ['No, it is only a ten-minute walk.', 'It is quite close.', 'About five minutes on foot.'], zhHint: '说明距离' },
      { id: 4, systemText: 'Should I take a bus or can I walk?', systemZh: '我应该坐公交还是可以走过去？', correctAnswers: ['You can walk easily, it is not far.', 'Take bus number 10, it is faster.', 'Walking is fine, it takes ten minutes.'], zhHint: '给出交通建议' },
      { id: 5, systemText: 'Thank you so much for your help!', systemZh: '非常感谢您的帮助！', correctAnswers: ['You are welcome.', 'No problem, happy to help.', 'Anytime, have a good day.'], zhHint: '礼貌回应感谢' }
    ]
  },
  {
    id: 'hospital',
    name: '看病就医',
    emoji: '🏥',
    description: '看医生描述症状',
    turns: [
      { id: 1, systemText: 'Hello! What brings you in today?', systemZh: '您好！今天是哪里不舒服？', correctAnswers: ['I have a bad headache and feel tired.', 'I have a sore throat and a fever.', 'My stomach hurts and I feel sick.'], zhHint: '描述主要症状' },
      { id: 2, systemText: 'How long have you been feeling like this?', systemZh: '这样有多久了？', correctAnswers: ['Since yesterday morning.', 'For about two days now.', 'About three days.'], zhHint: '说明时长' },
      { id: 3, systemText: 'Have you taken any medicine?', systemZh: '您有没有服用什么药？', correctAnswers: ['Yes, I took some aspirin.', 'No, I have not taken anything.', 'Just some cough syrup.'], zhHint: '说明是否用药' },
      { id: 4, systemText: 'Let me check your temperature.', systemZh: '让我量一下您的体温。', correctAnswers: ['OK, thank you doctor.', 'Sure, go ahead.', 'Of course, please.'], zhHint: '配合医生' },
      { id: 5, systemText: 'It is just a cold. Take this medicine three times a day and drink plenty of water.', systemZh: '只是感冒。这个药一天吃三次，多喝水。', correctAnswers: ['Thank you, doctor.', 'Thanks, I will do that.', 'I appreciate your help, doctor.'], zhHint: '感谢医生' }
    ]
  },
  {
    id: 'library',
    name: '图书馆借书',
    emoji: '📚',
    description: '图书馆借还书流程',
    turns: [
      { id: 1, systemText: 'Hello! How can I help you today?', systemZh: '您好！今天需要什么帮助？', correctAnswers: ['I would like to borrow some books.', 'Can I check out these books, please?', 'I need to get a library card.'], zhHint: '说明来意' },
      { id: 2, systemText: 'Do you have a library card?', systemZh: '您有图书馆借书证吗？', correctAnswers: ['Yes, here it is.', 'No, can I get one please?', 'I forgot it, can I use my ID?'], zhHint: '回答有没有借书证' },
      { id: 3, systemText: 'How many books can I borrow at one time?', systemZh: '一次可以借多少本书？', correctAnswers: ['You can borrow up to ten books.', 'Ten books at most, for two weeks.', 'Maximum ten books.'], zhHint: '回答借书限额' },
      { id: 4, systemText: 'When are they due back?', systemZh: '什么时候需要归还？', correctAnswers: ['They are due back in two weeks.', 'Two weeks from today.', 'By the end of the month.'], zhHint: '说明归还日期' },
      { id: 5, systemText: 'Great, here are your books. Enjoy reading!', systemZh: '好的，这是您的书。阅读愉快！', correctAnswers: ['Thank you very much.', 'Thanks, have a nice day.', 'I appreciate your help.'], zhHint: '表示感谢' }
    ]
  },
  {
    id: 'phonecall',
    name: '打电话',
    emoji: '📞',
    description: '日常电话交流',
    turns: [
      { id: 1, systemText: 'Hello, this is Sarah speaking. Who is calling, please?', systemZh: '你好，我是 Sarah。请问哪位？', correctAnswers: ['Hi Sarah, this is Tom.', 'Hello, my name is Tom.', 'Tom here, nice to hear you.'], zhHint: '说明身份' },
      { id: 2, systemText: 'Hi Tom! How are you doing today?', systemZh: '你好 Tom！今天好吗？', correctAnswers: ['I am fine, thanks. And you?', 'Pretty good, thank you.', 'Doing well, thanks for asking.'], zhHint: '回答并问候' },
      { id: 3, systemText: 'Could I speak to your manager, please?', systemZh: '能让你们经理听电话吗？', correctAnswers: ['Sure, let me transfer you.', 'Of course, one moment please.', 'Hold on, I will get him.'], zhHint: '转接电话' },
      { id: 4, systemText: 'I am sorry, he is in a meeting. Can I take a message?', systemZh: '抱歉，他正在开会。您要留言吗？', correctAnswers: ['Yes, please tell him Tom called.', 'Could you ask him to call me back?', 'No, I will call again later.'], zhHint: '留言或决定再打' },
      { id: 5, systemText: 'Okay, I will let him know. Goodbye!', systemZh: '好的，我会转告他。再见！', correctAnswers: ['Thank you, goodbye.', 'Thanks, have a good day.', 'Bye for now.'], zhHint: '结束通话' }
    ]
  }
]

const currentSceneId = ref(roleplayScenes[0].id)
const roleplayTurnIndex = ref(0)
const roleplayTurnScores = ref<(number | null)[]>([])
const roleplayState = ref<'idle' | 'system_speaking' | 'listening' | 'evaluated' | 'finished'>('idle')
const roleplayLastScore = ref<SpeechScore | null>(null)
const roleplayLastCorrect = ref(false)
const roleplayTotalScore = ref(0)
const roleplayXP = ref(0)
const roleplayManualInput = ref('')

const currentScene = computed(() => roleplayScenes.find((s) => s.id === currentSceneId.value)!)
const currentTurn = computed(() => currentScene.value.turns[roleplayTurnIndex.value])

function initRoleplay(sceneId: string) {
  currentSceneId.value = sceneId
  roleplayTurnIndex.value = 0
  roleplayTurnScores.value = currentScene.value.turns.map(() => null)
  roleplayState.value = 'system_speaking'
  roleplayLastScore.value = null
  roleplayTotalScore.value = 0
  roleplayXP.value = 0
  stopAudio()
  setTimeout(() => playText(currentTurn.value.systemText, 0.95, 'en'), 400)
}

function roleplayListen() {
  if (isListening.value) return
  roleplayState.value = 'listening'
  startListening()
}

function roleplayStopAndEvaluate(manualOverride?: string) {
  const text = manualOverride ?? stopListening()
  roleplayManualInput.value = ''
  evaluateRoleplayTurn(text)
}

function evaluateRoleplayTurn(heard: string) {
  const answers = currentTurn.value.correctAnswers
  const bestMatch = answers.reduce<{ score: number; ans: string }>(
    (best, ans) => {
      const sim = similarity(ans, heard)
      return sim > best.score ? { score: sim, ans } : best
    },
    { score: 0, ans: answers[0] }
  )
  // 使用 evalPronunciation 生成完整评分（流利度/完整度/准确度）
  const pronunciation = evalPronunciation(bestMatch.ans, heard)
  const overallScore = Math.max(0, Math.min(100, Math.round(bestMatch.score * 100 * 0.7 + pronunciation.accuracy * 0.3)))
  roleplayLastScore.value = { ...pronunciation, overall: overallScore }
  roleplayLastCorrect.value = bestMatch.score >= 0.55 || overallScore >= 60
  roleplayTurnScores.value[roleplayTurnIndex.value] = overallScore
  roleplayState.value = 'evaluated'
}

function roleplayNextTurn() {
  if (roleplayTurnIndex.value + 1 >= currentScene.value.turns.length) {
    // 完成
    const valid = roleplayTurnScores.value.filter((s): s is number => s !== null)
    const total = valid.length > 0 ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : 0
    roleplayTotalScore.value = total
    const xp = Math.max(5, Math.round(total / 2) + currentScene.value.turns.length * 2)
    roleplayXP.value = xp
    achievementStore.addXP(xp)
    achievementStore.recordPronunciation(total)
    roleplayState.value = 'finished'
    return
  }
  roleplayTurnIndex.value += 1
  roleplayLastScore.value = null
  roleplayState.value = 'system_speaking'
  stopAudio()
  setTimeout(() => playText(currentTurn.value.systemText, 0.95, 'en'), 400)
}

function replaySystem() {
  playText(currentTurn.value.systemText, 0.95, 'en')
}

// ================= 话题陈述 =================
interface TopicTalk {
  id: string
  title: string
  zh: string
  keywords: string[]
  exampleSentences: string[]
  prepTimeSec: number
  talkTimeSec: number
}

const topicTalks: TopicTalk[] = [
  { id: 'family', title: 'My Family', zh: '我的家庭', keywords: ['mother', 'father', 'brother', 'sister', 'happy'], exampleSentences: ['There are four people in my family.', 'My mother is a kind teacher.', 'We love each other very much.'], prepTimeSec: 30, talkTimeSec: 60 },
  { id: 'hobbies', title: 'My Hobbies', zh: '我的爱好', keywords: ['reading', 'playing', 'basketball', 'music', 'fun'], exampleSentences: ['I enjoy reading books in my free time.', 'Playing basketball with friends is fun.', 'I also love listening to music.'], prepTimeSec: 30, talkTimeSec: 60 },
  { id: 'food', title: 'My Favorite Food', zh: '我最喜欢的食物', keywords: ['delicious', 'healthy', 'vegetables', 'favorite', 'taste'], exampleSentences: ['My favorite food is noodles.', 'It is delicious and healthy.', 'My mom cooks it for me every weekend.'], prepTimeSec: 30, talkTimeSec: 60 },
  { id: 'trip', title: 'A Trip I Remembered', zh: '一次难忘的旅行', keywords: ['travel', 'beautiful', 'amazing', 'memorable', 'adventure'], exampleSentences: ['Last summer, I went to Beijing with my family.', 'We visited the Great Wall, it was amazing.', 'I will never forget that trip.'], prepTimeSec: 30, talkTimeSec: 60 },
  { id: 'school', title: 'My School Day', zh: '我的学校一天', keywords: ['morning', 'class', 'teacher', 'friends', 'homework'], exampleSentences: ['I wake up early every morning for school.', 'My teacher is very kind and helpful.', 'I enjoy playing with my friends at break time.'], prepTimeSec: 30, talkTimeSec: 60 }
]

const currentTopicId = ref(topicTalks[0].id)
const topicState = ref<'idle' | 'preparing' | 'talking' | 'finished'>('idle')
const topicTimer = ref(0)
const topicHeardText = ref('')
const topicResult = ref<{ sentences: number; keywordsUsed: number; score: number; xp: number } | null>(null)
let topicTimerHandle: number | null = null

const currentTopic = computed(() => topicTalks.find((t) => t.id === currentTopicId.value)!)

function startTopicPrep() {
  topicState.value = 'preparing'
  topicTimer.value = currentTopic.value.prepTimeSec
  topicHeardText.value = ''
  topicResult.value = null
  clearTopicTimer()
  topicTimerHandle = window.setInterval(() => {
    topicTimer.value -= 1
    if (topicTimer.value <= 0) {
      clearTopicTimer()
      startTopicTalk()
    }
  }, 1000)
}

function startTopicTalk() {
  topicState.value = 'talking'
  topicTimer.value = currentTopic.value.talkTimeSec
  // 开始录音
  heardText.value = ''
  startListening()
  clearTopicTimer()
  topicTimerHandle = window.setInterval(() => {
    topicTimer.value -= 1
    if (topicTimer.value <= 0) {
      clearTopicTimer()
      finishTopicTalk()
    }
  }, 1000)
}

function finishTopicTalk(manualText?: string) {
  clearTopicTimer()
  const text = manualText ?? stopListening()
  topicHeardText.value = text
  // 评分
  const normalized = normalize(text)
  const words = normalized ? normalized.split(' ') : []
  // 句子数：以句号/感叹号/问号或停顿时的逗号计数
  const sentences = Math.max(1, (text.match(/[.!?。！？]/g) || []).length || Math.max(1, Math.floor(words.length / 10)))
  // 关键词命中
  const keywordsUsed = currentTopic.value.keywords.filter((k) => normalized.includes(k.toLowerCase())).length
  // 流利度 = 总词数 / （停顿近似：逗号数+1），但这里简化
  const wordCount = words.length
  // 综合评分
  const sentenceScore = Math.min(100, sentences * 25) // 每句 25 分
  const keywordScore = Math.round((keywordsUsed / currentTopic.value.keywords.length) * 100)
  const fluencyScore = Math.min(100, Math.round(wordCount / (currentTopic.value.talkTimeSec / 30)))
  const overall = Math.round((sentenceScore * 0.4 + keywordScore * 0.35 + fluencyScore * 0.25))
  const xp = Math.max(5, Math.round(overall / 3) + 10)
  topicResult.value = { sentences, keywordsUsed, score: overall, xp }
  achievementStore.addXP(xp)
  achievementStore.recordPronunciation(Math.min(100, overall))
  topicState.value = 'finished'
}

function clearTopicTimer() {
  if (topicTimerHandle !== null) {
    clearInterval(topicTimerHandle)
    topicTimerHandle = null
  }
}

function resetTopic() {
  clearTopicTimer()
  stopListening()
  topicState.value = 'idle'
  topicHeardText.value = ''
  topicResult.value = null
}

// ================= 配音秀 =================
interface DubbingScript {
  id: string
  title: string
  emoji: string
  description: string
  lines: { id: number; text: string; zh: string; character: string }[]
}

const dubbingScripts: DubbingScript[] = [
  {
    id: 'alice',
    title: '爱丽丝梦游仙境',
    emoji: '🐰',
    description: '经典童话片段',
    lines: [
      { id: 1, text: 'Oh dear! I shall be late!', zh: '哎呀！我要迟到了！', character: '兔子' },
      { id: 2, text: 'Curiouser and curiouser!', zh: '越来越奇怪了！', character: '爱丽丝' },
      { id: 3, text: 'Who are you? said the Caterpillar.', zh: '你是谁？毛毛虫说。', character: '毛毛虫' },
      { id: 4, text: 'I am Alice, and I do not know who I am now.', zh: '我是爱丽丝，我现在也不知道自己是谁了。', character: '爱丽丝' },
      { id: 5, text: 'We are all mad here. I am mad. You are mad.', zh: '我们这儿都是疯子。我是疯子，你也是疯子。', character: '柴郡猫' }
    ]
  },
  {
    id: 'lionking',
    title: '狮子王',
    emoji: '🦁',
    description: '经典动画片段',
    lines: [
      { id: 1, text: 'Everything the light touches is our kingdom.', zh: '阳光照到的一切都是我们的王国。', character: '木法沙' },
      { id: 2, text: 'But what about that shadowy place?', zh: '那阴影里的地方呢？', character: '辛巴' },
      { id: 3, text: 'That is beyond our borders. You must never go there.', zh: '那超出我们的边界。你绝对不能去那儿。', character: '木法沙' },
      { id: 4, text: 'I just want to be brave like you, dad.', zh: '爸爸，我只想像你一样勇敢。', character: '辛巴' },
      { id: 5, text: 'Remember who you are. You are my son, and the one true king.', zh: '记住你是谁。你是我的儿子，也是真正的国王。', character: '木法沙' }
    ]
  },
  {
    id: 'toystory',
    title: '玩具总动员',
    emoji: '🤠',
    description: '皮克斯经典',
    lines: [
      { id: 1, text: 'Reach for the sky!', zh: '伸向天空！', character: '伍迪' },
      { id: 2, text: 'You are a toy! You are not the real Buzz Lightyear!', zh: '你是个玩具！你不是真的巴斯光年！', character: '伍迪' },
      { id: 3, text: 'To infinity and beyond!', zh: '飞向宇宙，浩瀚无垠！', character: '巴斯光年' },
      { id: 4, text: 'I thought you were going to leave without saying goodbye.', zh: '我还以为你要不辞而别了。', character: '伍迪' },
      { id: 5, text: 'So long, partner. See you on the other side.', zh: '再见了，伙伴。另一端见。', character: '伍迪' }
    ]
  },
  {
    id: 'frozen',
    title: '冰雪奇缘',
    emoji: '❄️',
    description: '迪士尼热门',
    lines: [
      { id: 1, text: 'Let it go, let it go! Cannot hold it back anymore!', zh: '随它吧，随它吧！再也无法隐藏！', character: '艾莎' },
      { id: 2, text: 'The cold never bothered me anyway.', zh: '寒冷从不会困扰我。', character: '艾莎' },
      { id: 3, text: 'Do you want to build a snowman?', zh: '你想堆个雪人吗？', character: '安娜' },
      { id: 4, text: 'Some people are worth melting for.', zh: '有些人值得你为他融化。', character: '雪宝' },
      { id: 5, text: 'Only an act of true love can thaw a frozen heart.', zh: '只有真爱之行动才能融化一颗冰冻的心。', character: '旁白' }
    ]
  },
  {
    id: 'pinocchio',
    title: '木偶奇遇记',
    emoji: '🤥',
    description: '经典童话',
    lines: [
      { id: 1, text: 'I want to be a real boy!', zh: '我想成为一个真正的男孩！', character: '匹诺曹' },
      { id: 2, text: 'My nose grows when I tell a lie.', zh: '我说谎时鼻子会变长。', character: '匹诺曹' },
      { id: 3, text: 'A lie keeps growing and growing until it is as plain as the nose on your face.', zh: '谎言不断增长，直到像你脸上的鼻子一样明显。', character: '蓝仙女' },
      { id: 4, text: 'I will never lie again, I promise!', zh: '我再也不说谎了，我保证！', character: '匹诺曹' },
      { id: 5, text: 'Prove yourself brave, truthful, and unselfish, and someday you will be a real boy.', zh: '证明自己勇敢、诚实、无私，有一天你会成为真正的男孩。', character: '蓝仙女' }
    ]
  }
]

const currentDubbingId = ref(dubbingScripts[0].id)
const dubbingLineIndex = ref(0)
const dubbingLineScores = ref<number[]>([])
const dubbingState = ref<'idle' | 'listening' | 'evaluated' | 'finished'>('idle')
const dubbingLastScore = ref<number | null>(null)
const dubbingManualInput = ref('')
const dubbingProgress = ref(0)

const currentDubbing = computed(() => dubbingScripts.find((d) => d.id === currentDubbingId.value)!)
const currentDubbingLine = computed(() => currentDubbing.value.lines[dubbingLineIndex.value])

function initDubbing(id: string) {
  currentDubbingId.value = id
  dubbingLineIndex.value = 0
  dubbingLineScores.value = []
  dubbingLastScore.value = null
  dubbingProgress.value = 0
  dubbingState.value = 'idle'
}

function playDubbingLine() {
  playText(currentDubbingLine.value.text, 0.9, 'en')
}

function dubbingListen() {
  if (isListening.value) return
  heardText.value = ''
  dubbingState.value = 'listening'
  startListening()
}

function dubbingEvaluate(manualOverride?: string) {
  const heard = manualOverride ?? stopListening()
  dubbingManualInput.value = ''
  const score = Math.round(similarity(currentDubbingLine.value.text, heard) * 100)
  dubbingLastScore.value = score
  dubbingLineScores.value.push(score)
  dubbingProgress.value = Math.round((dubbingLineScores.value.length / currentDubbing.value.lines.length) * 100)
  dubbingState.value = 'evaluated'
}

function dubbingNextLine() {
  if (dubbingLineIndex.value + 1 >= currentDubbing.value.lines.length) {
    dubbingState.value = 'finished'
    return
  }
  dubbingLineIndex.value += 1
  dubbingState.value = 'idle'
  dubbingLastScore.value = null
}

function dubbingResultScore() {
  const scores = dubbingLineScores.value
  if (scores.length === 0) return 0
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
}

function dubbingXP() {
  const score = dubbingResultScore()
  const lines = currentDubbing.value.lines.length
  return Math.max(5, Math.round(score / 3) + lines * 2)
}

function recordDubbingXP() {
  achievementStore.addXP(dubbingXP())
  achievementStore.recordPronunciation(dubbingResultScore())
}

// ================= 生命周期 =================
onMounted(() => {
  initRecognition()
})

onUnmounted(() => {
  stopAudio()
  clearTopicTimer()
  try {
    if (recognitionInstance) recognitionInstance.stop()
  } catch {
    // ignore
  }
})
</script>

<template>
  <div class="p-4 md:p-6 lg:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🎙️ 口语练习中心</h1>
      <p class="text-slate-500 text-sm md:text-base">情景角色扮演 · 话题陈述 · 配音秀 —— 大胆开口说英语</p>
      <p v-if="!isSpeechSupported" class="mt-3 p-3 bg-amber-50 text-amber-700 rounded-lg text-sm">
        ⚠️ 当前浏览器不支持语音识别（建议使用 Chrome/Edge），您可以使用文本输入模式完成练习。
      </p>
    </header>

    <!-- Tab 切换 -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-2 mb-4 md:mb-6">
      <div class="grid grid-cols-3 gap-2">
        <button
          @click="activeTab = 'roleplay'"
          class="px-3 md:px-4 py-2 md:py-3 rounded-xl text-sm md:text-base font-semibold transition-all"
          :class="activeTab === 'roleplay' ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow' : 'text-slate-600 hover:bg-slate-100'"
        >
          🎭 角色扮演
        </button>
        <button
          @click="activeTab = 'topic'"
          class="px-3 md:px-4 py-2 md:py-3 rounded-xl text-sm md:text-base font-semibold transition-all"
          :class="activeTab === 'topic' ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow' : 'text-slate-600 hover:bg-slate-100'"
        >
          💬 话题陈述
        </button>
        <button
          @click="activeTab = 'dubbing'"
          class="px-3 md:px-4 py-2 md:py-3 rounded-xl text-sm md:text-base font-semibold transition-all"
          :class="activeTab === 'dubbing' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow' : 'text-slate-600 hover:bg-slate-100'"
        >
          🎬 配音秀
        </button>
      </div>
    </div>

    <!-- ============ 角色扮演 ============ -->
    <section v-show="activeTab === 'roleplay'" class="space-y-4 animate-[fadeIn_0.3s]">
      <!-- 场景选择 -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">🎭 选择场景（共 8 个）</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          <button
            v-for="scene in roleplayScenes"
            :key="scene.id"
            @click="initRoleplay(scene.id)"
            class="p-3 md:p-4 rounded-xl text-center transition-all border-2"
            :class="currentSceneId === scene.id
              ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-300 text-indigo-800 shadow'
              : 'bg-slate-50 border-transparent text-slate-700 hover:bg-indigo-50 hover:border-indigo-200'"
          >
            <span class="text-2xl md:text-3xl block mb-1">{{ scene.emoji }}</span>
            <span class="text-xs md:text-sm font-semibold block">{{ scene.name }}</span>
            <span class="text-[10px] md:text-xs text-slate-400 block mt-1">{{ scene.turns.length }} 轮</span>
          </button>
        </div>
        <p class="text-xs md:text-sm text-slate-500 text-center mt-3">{{ currentScene.description }}。点击场景开始角色扮演。</p>
      </div>

      <!-- 游戏区域 -->
      <div v-if="roleplayState !== 'idle'" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-6 space-y-4">
        <!-- 进度 -->
        <div class="flex items-center justify-between text-xs md:text-sm text-slate-600">
          <span>{{ currentScene.emoji }} {{ currentScene.name }} · 第 {{ roleplayTurnIndex + 1 }} / {{ currentScene.turns.length }} 轮</span>
          <span>✓ 已完成: {{ roleplayTurnScores.filter((s) => s !== null).length }}</span>
        </div>
        <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all" :style="{ width: ((roleplayTurnIndex + (roleplayState === 'finished' ? 1 : 0)) / currentScene.turns.length) * 100 + '%' }"></div>
        </div>

        <!-- 系统对话 -->
        <div class="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 md:p-5 border border-indigo-100">
          <div class="flex items-start gap-3">
            <span class="text-2xl md:text-3xl">🤖</span>
            <div class="flex-1">
              <p class="text-xs text-slate-500 mb-1">系统（角色）</p>
              <p class="text-lg md:text-xl font-bold text-slate-800 mb-2">{{ currentTurn.systemText }}</p>
              <p class="text-xs md:text-sm text-slate-500">{{ currentTurn.systemZh }}</p>
            </div>
            <button @click="replaySystem" class="text-slate-400 hover:text-indigo-600 text-lg md:text-xl" title="朗读示范">🔊</button>
          </div>
        </div>

        <!-- 提示 -->
        <div class="p-3 md:p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <p class="text-xs text-amber-700 font-semibold mb-2">💡 提示：{{ currentTurn.zhHint }}</p>
          <p class="text-xs text-amber-600">可用答案示例（任一即可）：</p>
          <ul class="text-xs text-amber-800 list-disc list-inside mt-1 space-y-0.5">
            <li v-for="(a, idx) in currentTurn.correctAnswers" :key="idx">{{ a }}</li>
          </ul>
        </div>

        <!-- 操作 -->
        <div class="space-y-3">
          <div v-if="roleplayState === 'system_speaking' || roleplayState === 'listening'" class="text-center space-y-3">
            <button
              v-if="!isListening"
              @click="roleplayListen"
              class="px-6 md:px-8 py-3 md:py-4 rounded-2xl text-base md:text-lg font-bold shadow-lg transition-all bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
            >
              🎤 开始录音回答
            </button>
            <button
              v-else
              @click="roleplayStopAndEvaluate()"
              class="px-6 md:px-8 py-3 md:py-4 rounded-2xl text-base md:text-lg font-bold shadow-lg transition-all bg-gradient-to-br from-red-500 to-rose-600 text-white animate-pulse"
            >
              ⏹ 停止录音并评分
            </button>
            <div v-if="heardText" class="p-3 bg-slate-50 rounded-xl">
              <p class="text-xs text-slate-400 mb-1">识别到的内容：</p>
              <p class="text-sm text-slate-700">{{ heardText }}</p>
            </div>
            <div class="flex items-center justify-center gap-2">
              <input
                v-model="roleplayManualInput"
                type="text"
                placeholder="或手动输入回答..."
                class="px-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-indigo-400 focus:outline-none flex-1 max-w-xs"
                @keyup.enter="roleplayStopAndEvaluate(roleplayManualInput)"
              />
              <button @click="roleplayStopAndEvaluate(roleplayManualInput)" :disabled="!roleplayManualInput.trim()" class="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-semibold disabled:opacity-50">
                评分
              </button>
            </div>
          </div>

          <!-- 评分结果 -->
          <div v-if="roleplayState === 'evaluated' && roleplayLastScore" class="rounded-2xl p-4 md:p-5 text-center border-2" :class="roleplayLastCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'">
            <div class="text-5xl mb-2">{{ roleplayLastCorrect ? '✅' : '❌' }}</div>
            <div class="text-3xl font-bold mb-1" :class="scoreColor(roleplayLastScore.overall)">{{ roleplayLastScore.overall }} / 100</div>
            <p class="text-xs text-slate-500 mb-3">{{ roleplayLastCorrect ? '回答正确！' : '再试试，别灰心！' }}</p>
            <div class="grid grid-cols-3 gap-2 md:gap-3 max-w-md mx-auto text-xs md:text-sm">
              <div class="p-2 bg-white rounded-lg">
                <div class="font-bold" :class="scoreColor(roleplayLastScore.completeness)">{{ roleplayLastScore.completeness }}</div>
                <div class="text-slate-500">内容完整度</div>
              </div>
              <div class="p-2 bg-white rounded-lg">
                <div class="font-bold" :class="scoreColor(roleplayLastScore.fluency)">{{ roleplayLastScore.fluency }}</div>
                <div class="text-slate-500">流利度</div>
              </div>
              <div class="p-2 bg-white rounded-lg">
                <div class="font-bold" :class="scoreColor(roleplayLastScore.accuracy)">{{ roleplayLastScore.accuracy }}</div>
                <div class="text-slate-500">语法准确度</div>
              </div>
            </div>
            <p v-if="heardText" class="text-xs text-slate-600 mt-3">你说：{{ heardText }}</p>
            <p class="text-xs text-slate-600 mt-1">
              标准答案：<span class="font-semibold">{{ currentTurn.correctAnswers[0] }}</span>
            </p>
            <button @click="roleplayNextTurn" class="mt-4 px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:shadow">
              下一轮 →
            </button>
          </div>

          <!-- 完成画面 -->
          <div v-if="roleplayState === 'finished'" class="rounded-2xl p-6 text-center bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200">
            <div class="text-6xl mb-2">🏆</div>
            <h3 class="text-xl md:text-2xl font-bold text-slate-800 mb-2">{{ currentScene.name }} 完成！</h3>
            <div class="text-4xl font-bold text-indigo-600 mb-3">{{ roleplayTotalScore }} / 100</div>
            <p class="text-sm text-slate-600 mb-4">获得 <span class="font-bold text-amber-600">+{{ roleplayXP }} XP</span> 经验值奖励！</p>
            <div class="flex flex-wrap items-center justify-center gap-2">
              <button @click="initRoleplay(currentSceneId)" class="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:shadow text-sm">
                🔁 再玩一次
              </button>
              <button @click="roleplayState = 'idle'" class="px-5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 text-sm">
                选择其他场景
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 轮次进度 -->
      <div v-if="roleplayState !== 'idle'" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">📋 各轮评分</h3>
        <div class="space-y-2">
          <div v-for="(turn, idx) in currentScene.turns" :key="turn.id" class="flex items-center gap-3 p-2 rounded-lg" :class="roleplayTurnIndex === idx ? 'bg-indigo-50' : 'bg-slate-50'">
            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" :class="roleplayTurnScores[idx] !== null ? (roleplayTurnScores[idx]! >= 60 ? 'bg-green-500 text-white' : 'bg-red-400 text-white') : 'bg-slate-300 text-slate-600'">
              {{ roleplayTurnScores[idx] !== null ? (roleplayTurnScores[idx]! >= 60 ? '✓' : '✗') : idx + 1 }}
            </span>
            <div class="flex-1 min-w-0">
              <p class="text-xs md:text-sm text-slate-700 truncate">{{ turn.systemText }}</p>
            </div>
            <span v-if="roleplayTurnScores[idx] !== null" class="text-xs md:text-sm font-bold" :class="scoreColor(roleplayTurnScores[idx]!)">{{ roleplayTurnScores[idx] }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 话题陈述 ============ -->
    <section v-show="activeTab === 'topic'" class="space-y-4 animate-[fadeIn_0.3s]">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">💬 选择话题（共 5 个）</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-3">
          <button
            v-for="t in topicTalks"
            :key="t.id"
            @click="currentTopicId = t.id; resetTopic()"
            class="p-3 md:p-4 rounded-xl text-center transition-all border-2"
            :class="currentTopicId === t.id
              ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-300 text-emerald-800 shadow'
              : 'bg-slate-50 border-transparent text-slate-700 hover:bg-emerald-50 hover:border-emerald-200'"
          >
            <span class="text-sm md:text-base font-bold block">{{ t.title }}</span>
            <span class="text-xs text-slate-400 block mt-1">{{ t.zh }}</span>
            <span class="text-[10px] text-slate-500 block mt-2">{{ t.prepTimeSec }}s 准备 · {{ t.talkTimeSec }}s 陈述</span>
          </button>
        </div>
      </div>

      <!-- 话题信息 -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-6 space-y-4">
        <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 md:p-5 border border-emerald-100">
          <p class="text-xs text-slate-500 mb-1">话题</p>
          <h3 class="text-2xl md:text-3xl font-bold text-slate-800 mb-1">{{ currentTopic.title }}</h3>
          <p class="text-sm text-slate-600 mb-4">{{ currentTopic.zh }}</p>

          <p class="text-xs text-slate-500 mb-2">🔑 关键词（尽量使用这些词）</p>
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-for="kw in currentTopic.keywords" :key="kw" class="px-3 py-1.5 bg-white text-emerald-700 rounded-lg text-xs font-semibold border border-emerald-200 shadow-sm">
              {{ kw }}
            </span>
          </div>

          <p class="text-xs text-slate-500 mb-2">💡 示例句子（可参考）</p>
          <div class="space-y-2">
            <div v-for="(s, idx) in currentTopic.exampleSentences" :key="idx" class="p-3 bg-white rounded-xl flex items-start gap-2">
              <button @click="playText(s, 0.95, 'en')" class="text-slate-400 hover:text-emerald-600 text-sm flex-shrink-0 mt-0.5">🔊</button>
              <p class="text-sm text-slate-700">{{ s }}</p>
            </div>
          </div>
        </div>

        <!-- 状态机：idle / preparing / talking / finished -->
        <div class="text-center space-y-4">
          <div v-if="topicState === 'idle'">
            <p class="text-sm text-slate-600 mb-3">📝 准备 {{ currentTopic.prepTimeSec }} 秒后，限时 {{ currentTopic.talkTimeSec }} 秒用英语陈述你的话题</p>
            <button @click="startTopicPrep" class="px-8 py-3 rounded-2xl text-base font-bold shadow-lg transition-all bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white">
              🎤 开始准备
            </button>
          </div>

          <div v-else-if="topicState === 'preparing'" class="py-4">
            <div class="text-xs text-slate-500 mb-2">⏰ 准备时间</div>
            <div class="text-6xl md:text-7xl font-bold text-emerald-600 mb-2">{{ topicTimer }}s</div>
            <p class="text-sm text-slate-600">思考一下你想说什么，组织好思路</p>
            <button @click="startTopicTalk" class="mt-4 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm">
              直接开始陈述 →
            </button>
          </div>

          <div v-else-if="topicState === 'talking'" class="py-4">
            <div class="text-xs text-slate-500 mb-2">🎤 陈述剩余时间</div>
            <div class="text-6xl md:text-7xl font-bold text-teal-600 mb-2 animate-pulse">{{ topicTimer }}s</div>
            <div class="w-full h-3 rounded-full bg-slate-100 overflow-hidden max-w-md mx-auto">
              <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all" :style="{ width: (topicTimer / currentTopic.talkTimeSec) * 100 + '%' }"></div>
            </div>
            <div v-if="heardText" class="p-3 bg-slate-50 rounded-xl mt-3 max-w-md mx-auto">
              <p class="text-xs text-slate-400 mb-1">识别到的内容：</p>
              <p class="text-sm text-slate-700">{{ heardText }}</p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2 mt-4">
              <button @click="finishTopicTalk()" class="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm">
                结束并评分
              </button>
              <input
                v-model="roleplayManualInput"
                type="text"
                placeholder="手动输入文本..."
                class="px-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-emerald-400 focus:outline-none max-w-xs"
              />
              <button @click="finishTopicTalk(roleplayManualInput)" :disabled="!roleplayManualInput.trim()" class="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-semibold disabled:opacity-50">
                使用文本评分
              </button>
            </div>
          </div>

          <div v-else-if="topicState === 'finished' && topicResult" class="py-4">
            <div class="text-5xl mb-2">🏆</div>
            <div class="text-4xl font-bold text-emerald-600 mb-2">{{ topicResult.score }} / 100</div>
            <p class="text-sm text-slate-600 mb-4">获得 <span class="font-bold text-amber-600">+{{ topicResult.xp }} XP</span> 经验值！</p>
            <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto text-sm">
              <div class="p-3 bg-emerald-50 rounded-xl">
                <div class="text-2xl font-bold text-emerald-600">{{ topicResult.sentences }}</div>
                <div class="text-xs text-slate-500">句子数</div>
              </div>
              <div class="p-3 bg-teal-50 rounded-xl">
                <div class="text-2xl font-bold text-teal-600">{{ topicResult.keywordsUsed }} / {{ currentTopic.keywords.length }}</div>
                <div class="text-xs text-slate-500">关键词命中</div>
              </div>
              <div class="p-3 bg-cyan-50 rounded-xl">
                <div class="text-2xl font-bold text-cyan-600">{{ (topicHeardText || '').split(' ').filter(Boolean).length }}</div>
                <div class="text-xs text-slate-500">总词数</div>
              </div>
            </div>
            <div v-if="topicHeardText" class="mt-4 p-3 bg-slate-50 rounded-xl max-w-lg mx-auto text-left">
              <p class="text-xs text-slate-400 mb-1">你的陈述：</p>
              <p class="text-sm text-slate-700">{{ topicHeardText }}</p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2 mt-5">
              <button @click="startTopicPrep" class="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-sm hover:shadow">
                🔁 再来一次
              </button>
              <button @click="resetTopic" class="px-5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50">
                返回
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ 配音秀 ============ -->
    <section v-show="activeTab === 'dubbing'" class="space-y-4 animate-[fadeIn_0.3s]">
      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-5">
        <h3 class="text-sm font-bold text-slate-700 mb-3">🎬 选择剧本（共 5 个）</h3>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-3">
          <button
            v-for="d in dubbingScripts"
            :key="d.id"
            @click="initDubbing(d.id)"
            class="p-3 md:p-4 rounded-xl text-center transition-all border-2"
            :class="currentDubbingId === d.id
              ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300 text-amber-800 shadow'
              : 'bg-slate-50 border-transparent text-slate-700 hover:bg-amber-50 hover:border-amber-200'"
          >
            <span class="text-2xl md:text-3xl block mb-1">{{ d.emoji }}</span>
            <span class="text-xs md:text-sm font-bold block">{{ d.title }}</span>
            <span class="text-[10px] text-slate-400 block mt-1">{{ d.lines.length }} 句</span>
          </button>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 md:p-6 space-y-4">
        <!-- 标题与进度 -->
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
          <div class="flex items-center gap-2">
            <span class="text-2xl md:text-3xl">{{ currentDubbing.emoji }}</span>
            <div>
              <h3 class="text-base md:text-lg font-bold text-slate-800">{{ currentDubbing.title }}</h3>
              <p class="text-xs text-slate-500">第 {{ dubbingLineIndex + 1 }} / {{ currentDubbing.lines.length }} 句 · {{ currentDubbing.description }}</p>
            </div>
          </div>
          <div class="text-right">
            <span class="text-xs text-slate-500">进度 {{ dubbingProgress }}%</span>
          </div>
        </div>
        <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div class="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all" :style="{ width: dubbingProgress + '%' }"></div>
        </div>

        <!-- 当前台词 -->
        <div class="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 md:p-5 border border-amber-100">
          <div class="flex items-start gap-3">
            <span class="text-xl md:text-2xl">🎬</span>
            <div class="flex-1">
              <p class="text-xs text-slate-500 mb-1">{{ currentDubbingLine.character }} · 角色</p>
              <p class="text-xl md:text-2xl font-bold text-slate-800 mb-2">{{ currentDubbingLine.text }}</p>
              <p class="text-sm text-slate-500">{{ currentDubbingLine.zh }}</p>
            </div>
            <button @click="playDubbingLine" class="text-slate-400 hover:text-amber-600 text-lg md:text-xl" title="朗读示范">🔊</button>
          </div>
        </div>

        <!-- 操作 -->
        <div class="space-y-3 text-center">
          <div v-if="dubbingState === 'idle'">
            <button @click="playDubbingLine" class="px-5 py-2 mb-2 rounded-xl bg-white border border-amber-300 text-amber-700 font-semibold text-sm hover:bg-amber-50">
              🔊 先听示范
            </button>
            <div>
              <button @click="dubbingListen" class="px-8 py-3 rounded-2xl text-base font-bold shadow-lg transition-all bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white">
                🎤 开始录音跟读
              </button>
            </div>
          </div>

          <div v-if="dubbingState === 'listening'" class="space-y-3">
            <button @click="dubbingEvaluate()" class="px-8 py-3 rounded-2xl text-base font-bold shadow-lg transition-all bg-gradient-to-br from-red-500 to-rose-600 text-white animate-pulse">
              ⏹ 停止录音并评分
            </button>
            <div v-if="heardText" class="p-3 bg-slate-50 rounded-xl">
              <p class="text-xs text-slate-400 mb-1">识别到的内容：</p>
              <p class="text-sm text-slate-700">{{ heardText }}</p>
            </div>
            <div class="flex items-center justify-center gap-2">
              <input
                v-model="dubbingManualInput"
                type="text"
                placeholder="或手动输入台词..."
                class="px-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-amber-400 focus:outline-none flex-1 max-w-xs"
                @keyup.enter="dubbingEvaluate(dubbingManualInput)"
              />
              <button @click="dubbingEvaluate(dubbingManualInput)" :disabled="!dubbingManualInput.trim()" class="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-semibold disabled:opacity-50">
                评分
              </button>
            </div>
          </div>

          <div v-if="dubbingState === 'evaluated' && dubbingLastScore !== null" class="rounded-2xl p-5 border-2" :class="dubbingLastScore >= 60 ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'">
            <div class="text-5xl mb-2">{{ dubbingLastScore >= 80 ? '🌟' : dubbingLastScore >= 60 ? '✅' : '❌' }}</div>
            <div class="text-4xl font-bold mb-1" :class="scoreColor(dubbingLastScore)">{{ dubbingLastScore }} / 100</div>
            <p class="text-xs text-slate-500 mb-2">跟读相似度评分（Levenshtein 距离）</p>
            <p v-if="heardText" class="text-xs text-slate-600">你说：{{ heardText }}</p>
            <div class="flex flex-wrap items-center justify-center gap-2 mt-4">
              <button @click="dubbingNextLine" class="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-sm hover:shadow">
                下一句 →
              </button>
              <button @click="dubbingLastScore = null; dubbingState = 'idle'" class="px-5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50">
                🔁 重试这句
              </button>
            </div>
          </div>

          <div v-if="dubbingState === 'finished'" class="rounded-2xl p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
            <div class="text-5xl mb-2">🏆</div>
            <h3 class="text-xl md:text-2xl font-bold text-slate-800 mb-2">{{ currentDubbing.title }} 配音完成！</h3>
            <div class="text-4xl font-bold text-amber-600 mb-3">{{ dubbingResultScore() }} / 100</div>
            <p class="text-sm text-slate-600 mb-4">获得 <span class="font-bold text-amber-600">+{{ dubbingXP() }} XP</span> 经验值奖励！</p>
            <div class="grid grid-cols-5 gap-2 max-w-xl mx-auto mb-4">
              <div
                v-for="(line, idx) in currentDubbing.lines"
                :key="line.id"
                class="p-2 md:p-3 rounded-xl text-xs md:text-sm"
                :class="dubbingLineScores[idx] >= 80 ? 'bg-emerald-100' : dubbingLineScores[idx] >= 60 ? 'bg-orange-100' : 'bg-red-100'"
              >
                <div class="text-lg md:text-xl font-bold" :class="scoreColor(dubbingLineScores[idx])">{{ dubbingLineScores[idx] }}</div>
                <div class="text-slate-500 text-[10px]">{{ line.character }}</div>
              </div>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2">
              <button @click="() => { recordDubbingXP(); initDubbing(currentDubbingId) }" class="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-sm hover:shadow">
                🔁 再配一次
              </button>
              <button @click="initDubbing(currentDubbingId)" class="px-5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50">
                选择其他剧本
              </button>
            </div>
          </div>
        </div>

        <!-- 剧本完整列表 -->
        <div class="mt-4 p-3 md:p-4 bg-slate-50 rounded-xl">
          <p class="text-xs font-bold text-slate-700 mb-2">📜 完整剧本</p>
          <div class="space-y-1.5">
            <p v-for="(line, idx) in currentDubbing.lines" :key="line.id" class="text-xs md:text-sm text-slate-700">
              <span class="font-semibold text-amber-600">{{ line.character }}：</span>{{ line.text }}
              <span v-if="dubbingLineScores[idx] !== undefined" class="ml-1 font-bold" :class="scoreColor(dubbingLineScores[idx])">({{ dubbingLineScores[idx] }})</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="mt-8 text-center text-xs text-slate-400">
      💡 提示：确保浏览器允许麦克风访问，使用 Chrome 或 Edge 获得最佳体验。
    </footer>
  </div>
</template>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
