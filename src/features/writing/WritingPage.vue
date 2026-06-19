<script setup lang="ts">
import { ref, computed } from 'vue'

interface SentencePrompt {
  id: number
  prompt: string
  hint: string
  example: string
  focus: string
}

interface WritingTemplate {
  id: number
  title: string
  emoji: string
  structure: string[]
  sample: string
  tips: string[]
  keyPhrases: string[]
}

const sentencePrompts = ref<SentencePrompt[]>([
  { id: 1, prompt: 'apple / red / is', hint: '用这些单词造一个通顺的句子', example: 'The apple is red.', focus: '基本句型' },
  { id: 2, prompt: 'I / school / go to / every day', hint: '整理成通顺的句子，注意时间状语的位置', example: 'I go to school every day.', focus: '日常表达' },
  { id: 3, prompt: 'likes / my mother / cooking', hint: 'who + likes + doing something，注意第三人称单数', example: 'My mother likes cooking.', focus: '兴趣爱好' },
  { id: 4, prompt: 'they / football / are playing / now', hint: '现在进行时 be + doing', example: 'They are playing football now.', focus: '进行时态' },
  { id: 5, prompt: 'tomorrow / will / we / the park / go to', hint: '一般将来时 will + 动词原形', example: 'We will go to the park tomorrow.', focus: '将来时态' },
  { id: 6, prompt: 'yesterday / visited / I / grandmother / my', hint: '一般过去时，动词用过去式', example: 'I visited my grandmother yesterday.', focus: '过去时态' },
  { id: 7, prompt: 'is / the / beautiful / very / garden', hint: '形容词修饰名词', example: 'The garden is very beautiful.', focus: '描写' },
  { id: 8, prompt: 'because / it / raining / stayed at home / I / is', hint: 'because 引导原因状语从句', example: 'I stayed at home because it is raining.', focus: '因果关系' }
])

const currentPromptIdx = ref(0)
const userSentence = ref('')
const sentenceFeedback = ref<{ checked: boolean; issues: string[]; score: number; positives: string[] } | null>(null)

const templates = ref<WritingTemplate[]>([
  {
    id: 1,
    title: '书信写作（Letter Writing）',
    emoji: '✉️',
    structure: [
      '1. 称呼 (Dear ...,)',
      '2. 问候 (How are you? / Nice to hear from you.)',
      '3. 正文第一段：说明写信目的',
      '4. 正文第二段：详细说明内容',
      '5. 结尾：祝福与期待回信',
      '6. 落款 (Yours, / Best wishes,)'
    ],
    sample: 'Dear Tom,\n\nHow are you? I hope you are doing well.\n\nI am writing to tell you about my school. We have many interesting activities this term. Last week, we had a science fair and my project won the first prize!\n\nWhat about you? How is your school going?\n\nLooking forward to your reply.\n\nBest wishes,\nLi Ming',
    tips: [
      '书信开头用 Dear + 姓名',
      '结尾用 Yours, Best wishes, Sincerely 等',
      '语言要亲切自然，像和朋友说话一样',
      '分段清晰，每段讲一个主题'
    ],
    keyPhrases: ['I am writing to tell you about...', 'How is everything going?', 'Looking forward to your reply.', 'Best wishes,']
  },
  {
    id: 2,
    title: '日记写作（Diary Writing）',
    emoji: '📔',
    structure: [
      '1. 日期与天气 (Monday, June 10. Sunny)',
      '2. 开头：今天发生了什么事',
      '3. 经过：事情如何发展',
      '4. 结尾：感受与收获',
      '5. 用一般过去时为主'
    ],
    sample: 'Sunday, June 15. Sunny\n\nToday was a wonderful day. I went to the park with my family in the morning. We had a picnic under a big tree. My mother made delicious sandwiches and my father taught me how to fly a kite.\n\nIn the afternoon, we went to the bookstore. I bought a new storybook about space exploration. It is very interesting!\n\nI felt very happy today. Spending time with my family is the best thing in the world.',
    tips: [
      '日记第一行要写日期和天气',
      '按时间顺序记叙事件',
      '多使用表示时间的词：in the morning, then, later, in the afternoon',
      '最后写出自己的感受，让日记更有温度'
    ],
    keyPhrases: ['Today was...', 'I went to...', 'In the morning/afternoon/evening', 'It was a wonderful day.', 'I felt happy because...']
  },
  {
    id: 3,
    title: '议论文（Argumentative Writing）',
    emoji: '📝',
    structure: [
      '1. 引入：说明主题和你的观点',
      '2. 观点一（理由 + 例子）',
      '3. 观点二（理由 + 例子）',
      '4. 反方观点（可选，用于辩证）',
      '5. 结论：总结并重申立场'
    ],
    sample: 'Reading Is Important\n\nReading is very important for everyone. We should read books every day.\n\nFirst, reading helps us learn new things. Books teach us about science, history, art, and many other subjects. For example, when I read a science book, I learn about how our world works.\n\nSecond, reading improves our writing. When we read good books, we learn how to write well. We learn new words and new ways to express our ideas.\n\nSome people say reading is boring. But I think it is just like any other hobby - you need to find the right book for you!\n\nIn conclusion, we should read more books. Reading makes us smarter and happier. Let us pick up a book and start reading today!',
    tips: [
      '开头要明确表达观点',
      '每段开头使用 First, Second, Third 让结构清晰',
      '使用例子、数据支撑你的观点',
      '结尾总结全文，呼应开头'
    ],
    keyPhrases: ['In my opinion...', 'First, ... Second, ... Third, ...', 'For example, ...', 'In conclusion, ...', 'Some people say..., but I think...']
  },
  {
    id: 4,
    title: '记叙文（Narrative Writing）',
    emoji: '📖',
    structure: [
      '1. 背景介绍：人物、时间、地点',
      '2. 起因：事情是如何开始的',
      '3. 经过：事件的主要发展过程',
      '4. 高潮：最紧张或最精彩的部分',
      '5. 结局：事情的结果和你的感受'
    ],
    sample: 'An Unforgettable Trip\n\nLast summer, my family and I went to Beijing for a week. It was an unforgettable trip.\n\nOn the first day, we visited the Great Wall. It was amazing! The wall is very long and very old. My father told me stories about its history. I took many photos there.\n\nOn the second day, we went to the Forbidden City. The buildings were beautiful and I learned a lot about Chinese history. In the evening, we tried Beijing Duck. It was delicious!\n\nThe next days, we visited other places like Tiananmen Square and the Summer Palace. Every place was interesting in its own way.\n\nThis trip taught me that our country has a long and great history. I want to visit more places in China and learn more about my country. I will never forget this trip.',
    tips: [
      '写清楚事情发生的时间、地点、人物',
      '按时间顺序写，使用表示时间的词',
      '注意时态的一致性，一般用过去时',
      '加入一些感官描写（看到的、听到的、闻到的）让文章更生动'
    ],
    keyPhrases: ['Last summer/week...', 'On the first day...', 'It was amazing/interesting/wonderful!', 'I learned that...', 'I will never forget...']
  }
])

const expandedTemplate = ref<number | null>(null)

const simpleGrammarChecks = [
  { pattern: /\bi\s+/g, message: '"I" 作为"我"时应始终大写' },
  { pattern: /\bis\s+(a|e|i|o|u)/i, message: '元音开头的单词前应用 "an" 而不是 "a"' },
  { pattern: /\bhe\s+(like|go|play|eat|read|write|work)\b/i, message: '第三人称单数后动词应加 -s/-es' },
  { pattern: /\bshe\s+(like|go|play|eat|read|write|work)\b/i, message: '第三人称单数后动词应加 -s/-es' },
  { pattern: /\btwo\s+\w+[^s]\b/, message: '数字 two 后名词应为复数形式' },
  { pattern: /yesterday\s+\w+[s]\b/i, message: 'yesterday 表示过去，动词应用过去式' },
  { pattern: /tomorrow\s+is\s+\w+/i, message: 'tomorrow 表示将来，应用将来时态 will do' }
]

function checkSentence() {
  const text = userSentence.value.trim()
  const prompt = sentencePrompts.value[currentPromptIdx.value]
  const promptWords = prompt.prompt.toLowerCase().split('/').map(w => w.trim())
  const issues: string[] = []
  const positives: string[] = []

  if (!text) {
    sentenceFeedback.value = { checked: true, issues: ['请先输入一个句子'], score: 0, positives: [] }
    return
  }

  if (text.length < 3) {
    issues.push('句子太短了，至少需要 3 个以上单词')
  }
  if (!/[.!?]$/.test(text) && text.length > 0) {
    issues.push('建议以句号、感叹号或问号结尾')
  }
  if (!/^[A-Z]/.test(text)) {
    issues.push('英语句子首字母应大写')
  }

  const textLower = text.toLowerCase()
  let usedCount = 0
  for (const w of promptWords) {
    if (textLower.includes(w)) usedCount++
  }

  if (usedCount < promptWords.length) {
    issues.push(`应该使用提示中的关键词（用到了 ${usedCount}/${promptWords.length} 个）`)
  } else {
    positives.push('✓ 正确使用了所有关键词')
  }

  for (const check of simpleGrammarChecks) {
    if (check.pattern.test(textLower)) {
      issues.push(check.message)
    }
  }

  if (/^(the|i|my|this|that|it|he|she|we|they)\b/i.test(textLower)) {
    positives.push('✓ 句子开头合适')
  }

  if (/\w+ing\b/.test(textLower) && prompt.prompt.toLowerCase().includes('playing')) {
    positives.push('✓ 正确使用了现在进行时结构')
  }

  if (issues.length === 0 && positives.length === 0) {
    positives.push('✓ 句子通顺，不错！')
  }

  const baseScore = Math.min(100, 60 + usedCount * 10)
  const finalScore = Math.max(0, baseScore - issues.length * 15)

  sentenceFeedback.value = {
    checked: true,
    issues,
    positives,
    score: finalScore
  }
}

function nextPrompt() {
  currentPromptIdx.value = (currentPromptIdx.value + 1) % sentencePrompts.value.length
  userSentence.value = ''
  sentenceFeedback.value = null
}

function useExample() {
  userSentence.value = sentencePrompts.value[currentPromptIdx.value].example
  sentenceFeedback.value = null
}

function toggleTemplate(id: number) {
  expandedTemplate.value = expandedTemplate.value === id ? null : id
}

const currentPrompt = computed(() => sentencePrompts.value[currentPromptIdx.value])
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">✍️ 写作工坊</h1>
      <p class="text-slate-500">造句练习 · 语法校验 · 写作模板库</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <div class="flex items-center justify-between mb-2">
        <h2 class="text-lg font-bold text-slate-800">🛠️ 造句工坊</h2>
        <span class="text-xs text-slate-500">第 {{ currentPromptIdx + 1 }} / {{ sentencePrompts.length }} 题</span>
      </div>

      <div class="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl mb-4">
        <div class="flex items-center gap-2 mb-2">
          <span class="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold">{{ currentPrompt.focus }}</span>
        </div>
        <p class="text-base font-bold text-slate-800 mb-1">{{ currentPrompt.prompt }}</p>
        <p class="text-sm text-slate-600">{{ currentPrompt.hint }}</p>
      </div>

      <textarea
        v-model="userSentence"
        rows="3"
        placeholder="在这里写下你的英文句子..."
        class="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-base focus:border-blue-400 focus:outline-none"
      />

      <div class="flex items-center gap-2 mt-4 flex-wrap">
        <button
          @click="checkSentence"
          class="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl text-sm font-semibold"
        >
          📋 检查
        </button>
        <button
          @click="useExample"
          class="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
        >
          💡 查看示例
        </button>
        <button
          @click="nextPrompt"
          class="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm"
        >
          下一题 →
        </button>
      </div>

      <div v-if="sentenceFeedback" class="mt-4 p-4 rounded-xl"
        :class="sentenceFeedback.score >= 70 ? 'bg-green-50' : sentenceFeedback.score >= 40 ? 'bg-yellow-50' : 'bg-red-50'">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold text-slate-700">评分</p>
          <p class="text-2xl font-bold"
            :class="sentenceFeedback.score >= 70 ? 'text-green-600' : sentenceFeedback.score >= 40 ? 'text-yellow-600' : 'text-red-600'">
            {{ sentenceFeedback.score }} / 100
          </p>
        </div>
        <ul v-if="sentenceFeedback.positives.length > 0" class="text-sm text-green-700 space-y-1 mb-2">
          <li v-for="(p, idx) in sentenceFeedback.positives" :key="idx">{{ p }}</li>
        </ul>
        <ul v-if="sentenceFeedback.issues.length > 0" class="text-sm text-slate-700 space-y-1">
          <li v-for="(issue, idx) in sentenceFeedback.issues" :key="idx">
            ⚠️ {{ issue }}
          </li>
        </ul>
      </div>

      <div class="mt-4 p-4 bg-slate-50 rounded-xl">
        <p class="text-xs font-bold text-slate-700 mb-2">📚 参考答案</p>
        <p class="text-sm text-slate-600 italic">{{ currentPrompt.example }}</p>
      </div>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h2 class="text-lg font-bold text-slate-800 mb-4">📚 写作模板库</h2>
      <div class="space-y-3">
        <div
          v-for="tpl in templates"
          :key="tpl.id"
          class="border border-slate-200 rounded-xl overflow-hidden"
        >
          <div
            @click="toggleTemplate(tpl.id)"
            class="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 cursor-pointer"
          >
            <div class="flex items-center gap-3">
              <span class="text-2xl">{{ tpl.emoji }}</span>
              <span class="font-semibold text-slate-800">{{ tpl.title }}</span>
            </div>
            <span class="text-slate-400">{{ expandedTemplate === tpl.id ? '▲' : '▼' }}</span>
          </div>
          <div v-if="expandedTemplate === tpl.id" class="p-5 space-y-4">
            <div>
              <h4 class="text-sm font-bold text-slate-700 mb-2">📋 写作结构</h4>
              <ul class="space-y-1">
                <li v-for="(line, idx) in tpl.structure" :key="idx" class="text-sm text-slate-600">
                  {{ line }}
                </li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-bold text-slate-700 mb-2">💡 关键短语</h4>
              <div class="flex flex-wrap gap-2">
                <span v-for="(phrase, idx) in tpl.keyPhrases" :key="idx" class="px-2 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs">
                  {{ phrase }}
                </span>
              </div>
            </div>
            <div>
              <h4 class="text-sm font-bold text-slate-700 mb-2">⭐ 写作技巧</h4>
              <ul class="space-y-1">
                <li v-for="(tip, idx) in tpl.tips" :key="idx" class="text-sm text-slate-600">
                  • {{ tip }}
                </li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-bold text-slate-700 mb-2">📝 范文示例</h4>
              <pre class="whitespace-pre-wrap text-sm text-slate-600 bg-blue-50 p-4 rounded-xl font-sans leading-relaxed">{{ tpl.sample }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <h3 class="text-sm font-bold text-slate-700 mb-3">✍️ 写作提升技巧</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
        <div class="p-3 bg-blue-50 rounded-lg">
          <p class="font-bold text-blue-700 mb-1">① 多背范文</p>
          <p>背诵优秀范文，积累好词好句，写作时自然能用上</p>
        </div>
        <div class="p-3 bg-emerald-50 rounded-lg">
          <p class="font-bold text-emerald-700 mb-1">② 先写后改</p>
          <p>先把想表达的写出来，再回头修改语法和用词</p>
        </div>
        <div class="p-3 bg-orange-50 rounded-lg">
          <p class="font-bold text-orange-700 mb-1">③ 注意时态</p>
          <p>过去的事用过去时，将来的事用将来时，保持时态一致</p>
        </div>
        <div class="p-3 bg-purple-50 rounded-lg">
          <p class="font-bold text-purple-700 mb-1">④ 多用连词</p>
          <p>使用 and, but, because, so 让句子之间更连贯</p>
        </div>
      </div>
    </div>
  </div>
</template>
