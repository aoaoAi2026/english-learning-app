<script setup lang="ts">
import { ref, computed } from 'vue'
import { useVocabularyStore } from '@/stores/vocabulary'

interface Article {
  id: string
  icon: string
  title: string
  summary: string
  content: string[]
  tag: string
  readTime: number
}

const vocabStore = useVocabularyStore()

const articles = ref<Article[]>([
  {
    id: 'a1',
    icon: '🎯',
    title: '零基础孩子学英语，家长如何辅导？',
    summary: '给零基础孩子的入门指导建议与家庭陪伴方法。',
    tag: '入门指南',
    readTime: 5,
    content: [
      '孩子从零开始学英语，最重要的不是背多少单词，而是建立"声音—意义"的连接。',
      '建议家长每天陪伴 15-20 分钟，做以下简单活动：',
      '① 听简单儿歌或童谣，跟着节奏律动；',
      '② 看图识词——用带图的闪卡，指着苹果说 "apple"；',
      '③ 做指令游戏——"Touch your nose"、"Show me the red one"；',
      '④ 播放动画/音频——家长不必翻译，让孩子先"浸泡"在语言中。',
      '家庭辅导的关键原则：多重复、多用场景、多鼓励、少纠错。不要让孩子觉得学英语是一件苦差事。'
    ]
  },
  {
    id: 'a2',
    icon: '🔤',
    title: '自然拼读（Phonics）科普：什么是它？为什么重要？',
    summary: '一张图看懂英语自然拼读的核心逻辑。',
    tag: '方法科普',
    readTime: 6,
    content: [
      '自然拼读（Phonics）是英语母语国家儿童学习阅读的主流方法。它的核心思想是：学习字母（或字母组合）与发音之间的对应规则。',
      '举例：字母 c 发 /k/，字母 a 发 /æ/，字母 t 发 /t/，那 "cat" 就可以拼读出来。',
      '掌握了 40 多个核心音（phoneme）及拼写规则，孩子便能够"见词能读，听音能写"。',
      '学习路径建议：',
      '阶段 1（3-5 岁）——认识 26 字母及基础发音；',
      '阶段 2（5-7 岁）——掌握短元音、辅音组合和 CVC 单词；',
      '阶段 3（7-9 岁）——掌握长元音、元音组合、r-控制元音等；',
      '阶段 4（9+ 岁）——学习不规则发音和词根词缀。',
      '家长可以和孩子玩"寻找字母"、"押韵游戏"、"拼单词比赛"来巩固。'
    ]
  },
  {
    id: 'a3',
    icon: '😰',
    title: '孩子不敢开口说英语？别焦虑，这样做！',
    summary: '从"沉默期"到"愿意开口"的五步法。',
    tag: '心理引导',
    readTime: 7,
    content: [
      '很多孩子在学英语的初期会经历"沉默期"——听得懂，但不愿开口说。这是非常正常的现象。',
      '研究表明，孩子在积累 500-1000 小时的可理解听力输入后，才会自然进入"开口阶段"。',
      '家长可以这样做：',
      '① 不要强迫开口——让孩子用动作回答（比如点头、指向）；',
      '② 降低难度——从"跟读"开始，再过渡到"单字"、"短句"、"对话"；',
      '③ 创造安全环境——在家里布置"英语角"，允许孩子自由表达，家长绝对不批评；',
      '④ 用游戏代替"学习"——角色扮演、购物模拟、厨房对话；',
      '⑤ 让孩子当老师——请孩子教你一个刚学的单词，增强自信。',
      '记住：每个孩子开口的时间点不同。和别人比较只会带来焦虑。关注孩子的进步轨迹，而非绝对水平。'
    ]
  },
  {
    id: 'a4',
    icon: '🎲',
    title: '亲子英语游戏指南（10 个家庭小游戏）',
    summary: '让孩子在游戏中自然习得英语的家庭游戏清单。',
    tag: '亲子互动',
    readTime: 8,
    content: [
      '游戏是孩子的语言。家长通过以下 10 个游戏，能和孩子愉快地用英语互动：',
      '① "I Spy"——我说你猜："I spy with my little eye something red"；',
      '② 闪卡大战——快速识别单词，答对得一分；',
      '③ Simon Says——Simon says "touch your head"；',
      '④ 字母 Bingo——听到字母打勾，先连成线的人赢；',
      '⑤ 故事接龙——一人一句编故事；',
      '⑥ 购物模拟——用玩具做商店，练习"how much is it"句型；',
      '⑦ 指令比赛——"Run fast / Jump high / Sit down slowly"；',
      '⑧ 情绪卡片——识别 happy、sad、angry、tired 等情绪词；',
      '⑨ 歌曲翻唱——把熟悉的旋律改歌词；',
      '⑩ 家庭日记——孩子每天用 1-2 句英语记录一件小事。',
      '建议：每个游戏不超过 15 分钟。重点是"玩"而不是"学"。'
    ]
  },
  {
    id: 'a5',
    icon: '📚',
    title: '分级阅读书单推荐（3-12 岁阶段）',
    summary: '根据年龄和水平推荐分级读物，循序渐进。',
    tag: '资源推荐',
    readTime: 6,
    content: [
      '分级阅读（Graded Readers）是孩子从"学英语"过渡到"用英语学"的最佳方式。以下是推荐：',
      '3-5 岁（学龄前）——',
      '· Oxford Reading Tree Level 1-3',
      '· I Can Read 系列（Frog and Toad / Little Bear）',
      '· Eric Carle 绘本（Brown Bear、The Very Hungry Caterpillar）',
      '6-8 岁（小学低年级）——',
      '· Oxford Reading Tree Level 4-7',
      '· Pete the Cat 系列',
      '· Elephant and Piggie 系列（Mo Willems）',
      '9-10 岁（小学中高年级）——',
      '· Roald Dahl 系列（Charlie and the Chocolate Factory 等）',
      '· Magic Tree House 系列',
      '11-12 岁（小学毕业）——',
      '· Harry Potter（第 1-2 本）',
      '· Wonder（R.J. Palacio）',
      '· 蓝思值 400-700L 的章节书',
      '提示：不必按顺序读完全部。选孩子感兴趣的主题，即使稍简单也无妨——流利阅读比"读难书"更重要。'
    ]
  }
])

const expandedArticleId = ref<string | null>(null)
const showParentalPanel = ref(false)
const dailyStudyMinutes = ref([25, 32, 28, 45, 30, 55, 40])
const studyActivities = ref([
  { name: '单词学习', minutes: 85, color: 'bg-blue-500' },
  { name: '听力练习', minutes: 60, color: 'bg-emerald-500' },
  { name: '阅读', minutes: 45, color: 'bg-purple-500' },
  { name: '口语跟读', minutes: 30, color: 'bg-orange-500' },
  { name: '语法', minutes: 25, color: 'bg-pink-500' },
  { name: '游戏', minutes: 35, color: 'bg-yellow-500' }
])

const totalWeekMinutes = computed(() => dailyStudyMinutes.value.reduce((sum, v) => sum + v, 0))
const avgDailyMinutes = computed(() => Math.round(totalWeekMinutes.value / 7))
const masteredCount = computed(() => vocabStore.masteredCount || 180)
const wordCount = computed(() => vocabStore.words.length || 500)

function toggleArticle(id: string) {
  expandedArticleId.value = expandedArticleId.value === id ? null : id
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">👨‍👩‍👧 家长学院</h1>
      <p class="text-slate-500">为家长提供科学的英语教育理念与实用方法</p>
    </header>

    <button
      @click="showParentalPanel = !showParentalPanel"
      class="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 rounded-2xl p-5 text-white text-left shadow-lg transition-all mb-6"
    >
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-bold mb-1">📊 家长控制面板</h2>
          <p class="text-sm text-white/80">查看孩子的学习时长与进度统计</p>
        </div>
        <span class="text-2xl transition-transform" :class="{ 'rotate-180': showParentalPanel }">⌄</span>
      </div>
    </button>

    <div v-if="showParentalPanel" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6 space-y-6">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div class="bg-blue-50 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-blue-700">{{ wordCount }}</p>
          <p class="text-xs text-slate-500 mt-1">已学单词</p>
        </div>
        <div class="bg-emerald-50 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-emerald-700">{{ masteredCount }}</p>
          <p class="text-xs text-slate-500 mt-1">已掌握</p>
        </div>
        <div class="bg-purple-50 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-purple-700">{{ totalWeekMinutes }}</p>
          <p class="text-xs text-slate-500 mt-1">本周学习（分钟）</p>
        </div>
        <div class="bg-orange-50 rounded-2xl p-4 text-center">
          <p class="text-3xl font-bold text-orange-700">{{ avgDailyMinutes }}</p>
          <p class="text-xs text-slate-500 mt-1">日均学习（分钟）</p>
        </div>
      </div>

      <div>
        <h3 class="text-sm font-bold text-slate-700 mb-3">📅 每日学习时长（本周）</h3>
        <div class="flex items-end gap-2 h-32">
          <div
            v-for="(m, idx) in dailyStudyMinutes"
            :key="idx"
            class="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg relative group transition-all hover:from-blue-600 hover:to-blue-400"
            :style="{ height: `${(m / Math.max(...dailyStudyMinutes)) * 100}%`, minHeight: '8px' }"
          >
            <div class="absolute -top-7 left-1/2 -translate-x-1/2 text-xs bg-slate-800 text-white px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {{ m }}min
            </div>
          </div>
        </div>
        <div class="flex justify-between text-xs text-slate-400 mt-2">
          <span>周一</span><span>周二</span><span>周三</span><span>周四</span><span>周五</span><span>周六</span><span>周日</span>
        </div>
      </div>

      <div>
        <h3 class="text-sm font-bold text-slate-700 mb-3">🎯 学习内容分布（本周）</h3>
        <div class="space-y-2">
          <div v-for="act in studyActivities" :key="act.name" class="flex items-center gap-3">
            <span class="w-20 text-xs text-slate-600 text-right">{{ act.name }}</span>
            <div class="flex-1 h-6 bg-slate-100 rounded-full overflow-hidden">
              <div
                :class="act.color"
                class="h-full rounded-full flex items-center justify-end pr-2 transition-all"
                :style="{ width: `${Math.min(100, (act.minutes / Math.max(...studyActivities.map(a => a.minutes))) * 100)}%` }"
              >
                <span class="text-xs text-white font-semibold">{{ act.minutes }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
        <p class="font-semibold mb-1">💡 给家长的建议</p>
        <p class="text-xs leading-relaxed">
          孩子本周学习表现不错！建议：① 保持每天 30 分钟以上的稳定节奏；② 适当增加"口语跟读"时间——它目前占比偏低；③ 在周末安排一次"家庭英语时间"，让孩子主动使用所学内容。
        </p>
      </div>
    </div>

    <div class="space-y-3">
      <div
        v-for="article in articles"
        :key="article.id"
        class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-shadow hover:shadow-md"
      >
        <div
          @click="toggleArticle(article.id)"
          class="p-5 cursor-pointer"
        >
          <div class="flex items-start gap-4">
            <div class="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-200 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
              {{ article.icon }}
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-2 flex-wrap">
                <span class="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full font-semibold">{{ article.tag }}</span>
                <span class="text-xs text-slate-400">📖 {{ article.readTime }} 分钟阅读</span>
              </div>
              <h3 class="text-base font-bold text-slate-800 mb-1">{{ article.title }}</h3>
              <p class="text-sm text-slate-500">{{ article.summary }}</p>
            </div>
            <span class="text-xl text-slate-400 transition-transform flex-shrink-0" :class="{ 'rotate-180': expandedArticleId === article.id }">⌄</span>
          </div>
        </div>

        <div v-if="expandedArticleId === article.id" class="border-t border-slate-100 p-5 bg-slate-50">
          <div class="space-y-2">
            <p
              v-for="(line, idx) in article.content"
              :key="idx"
              class="text-sm text-slate-700 leading-relaxed"
              :class="{ 'font-semibold text-slate-800 mt-3': line.startsWith('①') || line.startsWith('②') || line.startsWith('③') || line.startsWith('④') || line.startsWith('⑤') || line.startsWith('阶段') || line.startsWith('⑥') || line.startsWith('⑦') || line.startsWith('⑧') || line.startsWith('⑨') || line.startsWith('⑩') || line.endsWith('——') || line.endsWith('——') || /^\d/.test(line) }"
            >
              {{ line }}
            </p>
          </div>
          <div class="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>👍 这篇文章有帮助</span>
            <span>📌 收藏到我的书单</span>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl p-6 text-center border border-amber-200">
      <p class="text-2xl mb-2">💛</p>
      <h3 class="text-lg font-bold text-slate-800 mb-2">和孩子一起成长</h3>
      <p class="text-sm text-slate-600 leading-relaxed">
        教育的本质，是一棵树摇动另一棵树。<br>
        你的耐心和陪伴，是孩子最好的英语学习环境。
      </p>
    </div>
  </div>
</template>
