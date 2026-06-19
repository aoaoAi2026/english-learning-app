<script setup lang="ts">
import { ref } from 'vue'

interface SentencePrompt {
  id: number
  prompt: string
  hint: string
  example: string
}

interface WritingTemplate {
  id: number
  title: string
  emoji: string
  structure: string[]
  sample: string
}

const sentencePrompts = ref<SentencePrompt[]>([
  { id: 1, prompt: 'apple / red / is', hint: '用 these words 造一句话', example: 'The apple is red.' },
  { id: 2, prompt: 'I / school / go to / every day', hint: '整理成通顺的句子', example: 'I go to school every day.' },
  { id: 3, prompt: 'likes / my mother / cooking', hint: 'who + likes + doing something', example: 'My mother likes cooking.' },
  { id: 4, prompt: 'they / football / are playing / now', hint: '现在进行时', example: 'They are playing football now.' },
  { id: 5, prompt: 'tomorrow / will / we / the park / go to', hint: '一般将来时', example: 'We will go to the park tomorrow.' }
])

const currentPromptIdx = ref(0)
const userSentence = ref('')
const sentenceFeedback = ref<{ checked: boolean; issues: string[]; score: number } | null>(null)

const templates = ref<WritingTemplate[]>([
  {
    id: 1,
    title: '书信写作',
    emoji: '✉️',
    structure: [
      '1. 称呼 (Dear ...,)',
      '2. 问候 (How are you? / Nice to hear from you.)',
      '3. 正文第一段：说明写信目的',
      '4. 正文第二段：详细说明内容',
      '5. 结尾：祝福与期待回信',
      '6. 落款 (Yours, / Best wishes,)'
    ],
    sample: 'Dear Tom,\n\nHow are you? I hope you are doing well.\n\nI am writing to tell you about my school...\n\nLooking forward to your reply.\n\nBest wishes,\nLi Ming'
  },
  {
    id: 2,
    title: '日记写作',
    emoji: '📔',
    structure: [
      '1. 日期与天气 (Monday, June 10. Sunny)',
      '2. 开头：今天发生了什么事',
      '3. 经过：事情如何发展',
      '4. 结尾：感受与收获',
      '5. 用一般过去时为主'
    ],
    sample: 'Sunday, June 15. Sunny\n\nToday was a wonderful day. I went to the park with my family...\n\nI felt very happy today.'
  },
  {
    id: 3,
    title: '议论文',
    emoji: '📝',
    structure: [
      '1. 引入：说明主题',
      '2. 观点一：理由 + 例子',
      '3. 观点二：理由 + 例子',
      '4. 反方观点（可选）',
      '5. 结论：总结并重申立场'
    ],
    sample: 'Reading is important for everyone.\n\nFirst, reading helps us learn new things...\nSecond, reading improves our writing...\n\nIn conclusion, we should read more books.'
  }
])

const expandedTemplate = ref<number | null>(null)

function checkSentence() {
  const text = userSentence.value.trim()
  const issues: string[] = []
  const prompt = sentencePrompts.value[currentPromptIdx.value]
  const promptWords = prompt.prompt.toLowerCase().split('/').map(w => w.trim())

  if (!text) {
    sentenceFeedback.value = { checked: true, issues: ['请先输入一个句子'], score: 0 }
    return
  }

  if (text.length < 3) {
    issues.push('句子太短了')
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
  if (usedCount < promptWords.length - 1) {
    issues.push(`应使用提示中的关键词（用到了 ${usedCount}/${promptWords.length} 个）`)
  }

  const simpleGrammarChecks = [
    { pattern: /\bi\s+/g, message: '"I" 作为"我"时应始终大写' },
    { pattern: /\bis\s+(a|e|i|o|u)/i, message: '元音开头的单词前应用 "an" 而不是 "a"' },
    { pattern: /\bhe\s+(like|go|play|eat|read|write|work)\b/i, message: '第三人称单数后动词应加 -s/-es' },
    { pattern: /\bshe\s+(like|go|play|eat|read|write|work)\b/i, message: '第三人称单数后动词应加 -s/-es' },
    { pattern: /\btwo\s+\w+[^s]\b/, message: '数字 two 后名词应为复数形式' }
  ]

  for (const check of simpleGrammarChecks) {
    if (check.pattern.test(textLower)) {
      issues.push(check.message)
    }
  }

  const baseScore = Math.min(100, 60 + usedCount * 10)
  const finalScore = Math.max(0, baseScore - issues.length * 15)

  sentenceFeedback.value = {
    checked: true,
    issues: issues.length > 0 ? issues : ['句子通顺，不错！继续加油 🌟'],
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
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">✍️ 写作工坊</h1>
      <p class="text-slate-500">造句练习 · 简单语法校验 · 写作模板</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <h2 class="text-lg font-bold text-slate-800 mb-2">🛠️ 造句工坊</h2>
      <p class="text-sm text-slate-500 mb-4">
        提示：{{ sentencePrompts[currentPromptIdx].prompt }}
      </p>
      <p class="text-xs text-slate-400 mb-4">{{ sentencePrompts[currentPromptIdx].hint }}</p>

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

      <div v-if="sentenceFeedback" class="mt-4 p-4 rounded-xl" :class="sentenceFeedback.score >= 70 ? 'bg-green-50' : sentenceFeedback.score >= 40 ? 'bg-yellow-50' : 'bg-red-50'">
        <div class="flex items-center justify-between mb-2">
          <p class="text-sm font-semibold text-slate-700">评分</p>
          <p class="text-2xl font-bold" :class="sentenceFeedback.score >= 70 ? 'text-green-600' : sentenceFeedback.score >= 40 ? 'text-yellow-600' : 'text-red-600'">
            {{ sentenceFeedback.score }} / 100
          </p>
        </div>
        <ul class="text-sm text-slate-600 space-y-1">
          <li v-for="(issue, idx) in sentenceFeedback.issues" :key="idx">
            • {{ issue }}
          </li>
        </ul>
      </div>

      <p class="text-xs text-slate-400 mt-4 text-center">
        {{ currentPromptIdx + 1 }} / {{ sentencePrompts.length }} 个练习
      </p>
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
              <h4 class="text-sm font-bold text-slate-700 mb-2">写作结构</h4>
              <ul class="space-y-1">
                <li v-for="(line, idx) in tpl.structure" :key="idx" class="text-sm text-slate-600">
                  {{ line }}
                </li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-bold text-slate-700 mb-2">范文示例</h4>
              <pre class="whitespace-pre-wrap text-sm text-slate-600 bg-blue-50 p-4 rounded-xl font-sans leading-relaxed">{{ tpl.sample }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
