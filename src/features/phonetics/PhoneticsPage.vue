<script setup lang="ts">
import { ref } from 'vue'
import { playText } from '@/composables/useAudio'

interface IPAEntry {
  symbol: string
  name: string
  example: string
  exampleZh: string
  mouth: string
}

interface IPAComparison {
  title: string
  sounds: IPAEntry[]
  tip: string
}

const monophthongs = ref<IPAEntry[]>([
  { symbol: '/iː/', name: '长 i', example: 'see', exampleZh: '看见', mouth: '嘴角向两侧拉开，舌头抬到口腔上部' },
  { symbol: '/ɪ/', name: '短 i', example: 'sit', exampleZh: '坐', mouth: '舌位略低，肌肉放松' },
  { symbol: '/e/', name: '短 e', example: 'bed', exampleZh: '床', mouth: '嘴巴张开一半，舌头中位' },
  { symbol: '/æ/', name: '短 a', example: 'cat', exampleZh: '猫', mouth: '嘴张大，舌头放平在口腔底部' },
  { symbol: '/ɑː/', name: '长 a', example: 'car', exampleZh: '汽车', mouth: '嘴巴张大，舌头放平在底部' },
  { symbol: '/ɒ/', name: '短 o', example: 'hot', exampleZh: '热', mouth: '嘴张成圆形' },
  { symbol: '/ɔː/', name: '长 o', example: 'four', exampleZh: '四', mouth: '嘴张成圆形拉长' },
  { symbol: '/ʊ/', name: '短 u', example: 'book', exampleZh: '书', mouth: '嘴唇略圆' },
  { symbol: '/uː/', name: '长 u', example: 'moon', exampleZh: '月亮', mouth: '嘴唇收圆' },
  { symbol: '/ʌ/', name: '短 uh', example: 'cup', exampleZh: '杯子', mouth: '嘴微张，舌头放松' },
  { symbol: '/ɜː/', name: '长 er', example: 'bird', exampleZh: '鸟', mouth: '嘴角略拉，舌头中位' },
  { symbol: '/ə/', name: '中央元音', example: 'about', exampleZh: '关于', mouth: '嘴自然放松' }
])

const diphthongs = ref<IPAEntry[]>([
  { symbol: '/eɪ/', name: 'ay', example: 'day', exampleZh: '天', mouth: '从 /e/ 滑到 /ɪ/' },
  { symbol: '/aɪ/', name: 'eye', example: 'my', exampleZh: '我的', mouth: '从 /a/ 滑到 /ɪ/' },
  { symbol: '/ɔɪ/', name: 'oy', example: 'boy', exampleZh: '男孩', mouth: '从 /ɔ/ 滑到 /ɪ/' },
  { symbol: '/aʊ/', name: 'ow', example: 'now', exampleZh: '现在', mouth: '从 /a/ 滑到 /ʊ/' },
  { symbol: '/əʊ/', name: 'oh', example: 'go', exampleZh: '去', mouth: '从 /ə/ 滑到 /ʊ/' },
  { symbol: '/ɪə/', name: 'ear', example: 'ear', exampleZh: '耳朵', mouth: '从 /ɪ/ 滑到 /ə/' },
  { symbol: '/eə/', name: 'air', example: 'air', exampleZh: '空气', mouth: '从 /e/ 滑到 /ə/' },
  { symbol: '/ʊə/', name: 'oor', example: 'tour', exampleZh: '旅行', mouth: '从 /ʊ/ 滑到 /ə/' }
])

const voicelessConsonants = ref<IPAEntry[]>([
  { symbol: '/p/', name: 'p', example: 'pen', exampleZh: '笔', mouth: '双唇紧闭后爆开，不震动声带' },
  { symbol: '/t/', name: 't', example: 'top', exampleZh: '顶部', mouth: '舌尖顶上齿龈后爆开' },
  { symbol: '/k/', name: 'k', example: 'cake', exampleZh: '蛋糕', mouth: '舌根顶住上颚后爆开' },
  { symbol: '/f/', name: 'f', example: 'fish', exampleZh: '鱼', mouth: '上齿轻咬下唇，气流从缝隙吹出' },
  { symbol: '/s/', name: 's', example: 'sun', exampleZh: '太阳', mouth: '舌尖靠近上齿龈，气流摩擦' },
  { symbol: '/θ/', name: 'th (清)', example: 'think', exampleZh: '想', mouth: '舌尖轻放在上下齿之间' },
  { symbol: '/ʃ/', name: 'sh', example: 'ship', exampleZh: '船', mouth: '舌头收圆，气息摩擦' },
  { symbol: '/h/', name: 'h', example: 'hot', exampleZh: '热', mouth: '气息从喉咙送出' },
  { symbol: '/tʃ/', name: 'ch', example: 'chair', exampleZh: '椅子', mouth: '舌头先顶后放，送气' }
])

const voicedConsonants = ref<IPAEntry[]>([
  { symbol: '/b/', name: 'b', example: 'boy', exampleZh: '男孩', mouth: '双唇紧闭后爆开，震动声带' },
  { symbol: '/d/', name: 'd', example: 'dog', exampleZh: '狗', mouth: '舌尖顶上齿龈后爆开，震动声带' },
  { symbol: '/g/', name: 'g', example: 'go', exampleZh: '去', mouth: '舌根顶住上颚后爆开，震动声带' },
  { symbol: '/v/', name: 'v', example: 'van', exampleZh: '面包车', mouth: '上齿轻咬下唇，震动声带' },
  { symbol: '/z/', name: 'z', example: 'zoo', exampleZh: '动物园', mouth: '舌尖靠近上齿龈，震动声带' },
  { symbol: '/ð/', name: 'th (浊)', example: 'this', exampleZh: '这个', mouth: '舌尖轻放在上下齿之间，震动声带' },
  { symbol: '/ʒ/', name: 'zh', example: 'measure', exampleZh: '测量', mouth: '舌头收圆，震动声带' },
  { symbol: '/dʒ/', name: 'j', example: 'jump', exampleZh: '跳', mouth: '舌头先顶后放，震动声带' },
  { symbol: '/r/', name: 'r', example: 'red', exampleZh: '红', mouth: '舌头卷起，不碰到上颚' }
])

const nasals = ref<IPAEntry[]>([
  { symbol: '/m/', name: 'm', example: 'mother', exampleZh: '母亲', mouth: '双唇紧闭，气流从鼻腔出来' },
  { symbol: '/n/', name: 'n', example: 'no', exampleZh: '不', mouth: '舌尖顶上齿龈，气流从鼻腔出来' },
  { symbol: '/ŋ/', name: 'ng', example: 'sing', exampleZh: '唱', mouth: '舌根抬起，气流从鼻腔出来' }
])

const semiAndLiquids = ref<IPAEntry[]>([
  { symbol: '/l/', name: 'l', example: 'light', exampleZh: '光', mouth: '舌尖顶上齿龈，两侧留出空隙' },
  { symbol: '/w/', name: 'w', example: 'water', exampleZh: '水', mouth: '嘴唇收圆，快速过渡到元音' },
  { symbol: '/j/', name: 'y', example: 'yes', exampleZh: '是', mouth: '舌面前部抬起' }
])

const selectedSymbol = ref<IPAEntry | null>(null)

function selectSymbol(symbol: IPAEntry) {
  selectedSymbol.value = symbol
  playText(symbol.example, 0.9, 'en')
}

const comparisons = ref<IPAComparison[]>([
  {
    title: 'th 的两种发音 /θ/ vs /ð/',
    sounds: [
      { symbol: '/θ/', name: '清', example: 'think', exampleZh: '想', mouth: '舌尖轻咬，气流摩擦，声带不震动' },
      { symbol: '/ð/', name: '浊', example: 'this', exampleZh: '这个', mouth: '舌尖轻咬，震动声带，像 z 的位置' }
    ],
    tip: '中文里没有 th 音。很多学生容易发成 s/z，或者直接漏掉。练习时请把舌尖真正放在上下齿之间。'
  },
  {
    title: 'r vs l /r/ vs /l/',
    sounds: [
      { symbol: '/r/', name: 'r', example: 'red', exampleZh: '红', mouth: '舌头卷起悬空，不要碰到任何部位' },
      { symbol: '/l/', name: 'l', example: 'light', exampleZh: '光', mouth: '舌尖顶上齿龈固定' }
    ],
    tip: '中文中 r 和 l 容易混淆。练习 r 时嘴微张，舌头向后卷但不接触；练习 l 时舌尖必须顶到上齿龈。'
  },
  {
    title: 'v vs w /v/ vs /w/',
    sounds: [
      { symbol: '/v/', name: 'v', example: 'van', exampleZh: '面包车', mouth: '上齿必须咬下唇，震动声带' },
      { symbol: '/w/', name: 'w', example: 'water', exampleZh: '水', mouth: '嘴唇收圆放松，类似发"乌"但短' }
    ],
    tip: '中文没有 v 音。学生常把 very 读成 wery。发 v 时故意让上齿咬住下唇，感受震动。'
  },
  {
    title: '长元音 vs 短元音',
    sounds: [
      { symbol: '/iː/', name: '长', example: 'sheep', exampleZh: '绵羊', mouth: '嘴角用力向两侧拉，声音拉长' },
      { symbol: '/ɪ/', name: '短', example: 'ship', exampleZh: '船', mouth: '嘴放松，短促有力' }
    ],
    tip: '英语长短元音区分意思（ship/sheep, live/leave）。长元音嘴巴更紧张，声音更长；短元音更放松。'
  }
])
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🔣 国际音标</h1>
      <p class="text-slate-500">48 个国际音标表 · 点击音标听发音，查看口型示意</p>
    </header>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <h2 class="text-lg font-bold text-slate-800 mb-3">单元音 (Monophthongs) - 12 个</h2>
      <div class="grid grid-cols-3 md:grid-cols-6 gap-2">
        <button
          v-for="s in monophthongs"
          :key="s.symbol"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.symbol === s.symbol ? 'border-blue-400 bg-blue-50 shadow' : 'border-slate-200 hover:border-blue-300'"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.example }}</p>
        </button>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <h2 class="text-lg font-bold text-slate-800 mb-3">双元音 (Diphthongs) - 8 个</h2>
      <div class="grid grid-cols-3 md:grid-cols-4 gap-2">
        <button
          v-for="s in diphthongs"
          :key="s.symbol"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.symbol === s.symbol ? 'border-green-400 bg-green-50 shadow' : 'border-slate-200 hover:border-green-300'"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.example }}</p>
        </button>
      </div>
    </section>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <h2 class="text-lg font-bold text-slate-800 mb-3">清辅音 (Voiceless) - 9 个</h2>
      <div class="grid grid-cols-3 md:grid-cols-5 gap-2 mb-4">
        <button
          v-for="s in voicelessConsonants"
          :key="s.symbol"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.symbol === s.symbol ? 'border-orange-400 bg-orange-50 shadow' : 'border-slate-200 hover:border-orange-300'"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.example }}</p>
        </button>
      </div>

      <h2 class="text-lg font-bold text-slate-800 mb-3 mt-4">浊辅音 (Voiced) - 9 个</h2>
      <div class="grid grid-cols-3 md:grid-cols-5 gap-2 mb-4">
        <button
          v-for="s in voicedConsonants"
          :key="s.symbol"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.symbol === s.symbol ? 'border-purple-400 bg-purple-50 shadow' : 'border-slate-200 hover:border-purple-300'"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.example }}</p>
        </button>
      </div>

      <h2 class="text-lg font-bold text-slate-800 mb-3 mt-4">鼻音 - 3 个</h2>
      <div class="grid grid-cols-3 md:grid-cols-5 gap-2 mb-4">
        <button
          v-for="s in nasals"
          :key="s.symbol"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.symbol === s.symbol ? 'border-pink-400 bg-pink-50 shadow' : 'border-slate-200 hover:border-pink-300'"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.example }}</p>
        </button>
      </div>

      <h2 class="text-lg font-bold text-slate-800 mb-3 mt-4">半元音与边音 - 3 个</h2>
      <div class="grid grid-cols-3 md:grid-cols-5 gap-2">
        <button
          v-for="s in semiAndLiquids"
          :key="s.symbol"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.symbol === s.symbol ? 'border-cyan-400 bg-cyan-50 shadow' : 'border-slate-200 hover:border-cyan-300'"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.example }}</p>
        </button>
      </div>
    </section>

    <div v-if="selectedSymbol" class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 mb-4 border-2 border-blue-200">
      <div class="flex items-baseline justify-between mb-3">
        <h3 class="text-3xl font-bold text-blue-700">{{ selectedSymbol.symbol }}</h3>
        <span class="text-sm text-slate-500">{{ selectedSymbol.name }}</span>
      </div>
      <p class="text-sm text-slate-600 mb-3">
        例词：<span class="font-bold text-slate-800">{{ selectedSymbol.example }}</span>（{{ selectedSymbol.exampleZh }}）
      </p>
      <p class="text-sm text-slate-600 bg-white rounded-lg p-3 mb-3">
        <span class="font-semibold text-blue-600">口型示意：</span>{{ selectedSymbol.mouth }}
      </p>
      <button
        @click="playText(selectedSymbol.example, 0.9, 'en')"
        class="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold"
      >
        🔊 再听一次
      </button>
    </div>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h2 class="text-lg font-bold text-slate-800 mb-4">🎯 中国学生难点专项对比</h2>
      <div class="space-y-3">
        <div
          v-for="comp in comparisons"
          :key="comp.title"
          class="border border-slate-200 rounded-xl p-4"
        >
          <h3 class="text-sm font-bold text-slate-700 mb-3">{{ comp.title }}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
            <button
              v-for="s in comp.sounds"
              :key="s.symbol"
              @click="selectSymbol(s)"
              class="flex items-center justify-between p-3 bg-slate-50 hover:bg-blue-50 rounded-xl text-left transition-colors"
            >
              <div>
                <p class="font-bold text-slate-800">{{ s.symbol }} · {{ s.example }}</p>
                <p class="text-xs text-slate-500">{{ s.mouth }}</p>
              </div>
              <span class="text-xs text-slate-400">🔊</span>
            </button>
          </div>
          <p class="text-xs text-slate-500 bg-yellow-50 p-3 rounded-lg">💡 {{ comp.tip }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
