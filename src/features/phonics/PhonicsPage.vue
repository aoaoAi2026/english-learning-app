<script setup lang="ts">
import { ref } from 'vue'
import { playText } from '@/composables/useAudio'

interface PhonicsItem {
  letter: string
  sound: string
  examples: { word: string; zh: string }[]
}

interface PhonicsLevel {
  level: number
  title: string
  subtitle: string
  items: PhonicsItem[]
}

const levels = ref<PhonicsLevel[]>([
  {
    level: 1,
    title: '26 字母基本发音',
    subtitle: '认识 26 个字母及其在单词中的基本发音',
    items: [
      { letter: 'Aa', sound: '/æ/', examples: [{ word: 'apple', zh: '苹果' }, { word: 'ant', zh: '蚂蚁' }, { word: 'cat', zh: '猫' }] },
      { letter: 'Bb', sound: '/b/', examples: [{ word: 'ball', zh: '球' }, { word: 'book', zh: '书' }, { word: 'boy', zh: '男孩' }] },
      { letter: 'Cc', sound: '/k/', examples: [{ word: 'cat', zh: '猫' }, { word: 'cake', zh: '蛋糕' }, { word: 'car', zh: '汽车' }] },
      { letter: 'Dd', sound: '/d/', examples: [{ word: 'dog', zh: '狗' }, { word: 'door', zh: '门' }, { word: 'duck', zh: '鸭子' }] },
      { letter: 'Ee', sound: '/e/', examples: [{ word: 'egg', zh: '鸡蛋' }, { word: 'elephant', zh: '大象' }, { word: 'bed', zh: '床' }] },
      { letter: 'Ff', sound: '/f/', examples: [{ word: 'fish', zh: '鱼' }, { word: 'four', zh: '四' }, { word: 'food', zh: '食物' }] },
      { letter: 'Gg', sound: '/g/', examples: [{ word: 'go', zh: '去' }, { word: 'girl', zh: '女孩' }, { word: 'good', zh: '好的' }] },
      { letter: 'Hh', sound: '/h/', examples: [{ word: 'hat', zh: '帽子' }, { word: 'hot', zh: '热的' }, { word: 'house', zh: '房子' }] },
      { letter: 'Ii', sound: '/ɪ/', examples: [{ word: 'igloo', zh: '冰屋' }, { word: 'is', zh: '是' }, { word: 'in', zh: '在...里' }] },
      { letter: 'Jj', sound: '/dʒ/', examples: [{ word: 'jump', zh: '跳' }, { word: 'juice', zh: '果汁' }, { word: 'jet', zh: '喷气式飞机' }] },
      { letter: 'Kk', sound: '/k/', examples: [{ word: 'key', zh: '钥匙' }, { word: 'kite', zh: '风筝' }, { word: 'king', zh: '国王' }] },
      { letter: 'Ll', sound: '/l/', examples: [{ word: 'lion', zh: '狮子' }, { word: 'look', zh: '看' }, { word: 'love', zh: '爱' }] },
      { letter: 'Mm', sound: '/m/', examples: [{ word: 'monkey', zh: '猴子' }, { word: 'milk', zh: '牛奶' }, { word: 'mother', zh: '母亲' }] },
      { letter: 'Nn', sound: '/n/', examples: [{ word: 'nose', zh: '鼻子' }, { word: 'no', zh: '不' }, { word: 'night', zh: '夜晚' }] },
      { letter: 'Oo', sound: '/ɒ/', examples: [{ word: 'orange', zh: '橙子' }, { word: 'on', zh: '在...上' }, { word: 'ox', zh: '牛' }] },
      { letter: 'Pp', sound: '/p/', examples: [{ word: 'pig', zh: '猪' }, { word: 'park', zh: '公园' }, { word: 'pen', zh: '钢笔' }] },
      { letter: 'Qq', sound: '/kw/', examples: [{ word: 'queen', zh: '女王' }, { word: 'question', zh: '问题' }, { word: 'quiet', zh: '安静' }] },
      { letter: 'Rr', sound: '/r/', examples: [{ word: 'rabbit', zh: '兔子' }, { word: 'run', zh: '跑' }, { word: 'red', zh: '红色' }] },
      { letter: 'Ss', sound: '/s/', examples: [{ word: 'sun', zh: '太阳' }, { word: 'sea', zh: '海' }, { word: 'school', zh: '学校' }] },
      { letter: 'Tt', sound: '/t/', examples: [{ word: 'tiger', zh: '老虎' }, { word: 'tree', zh: '树' }, { word: 'top', zh: '顶部' }] },
      { letter: 'Uu', sound: '/ʌ/', examples: [{ word: 'umbrella', zh: '雨伞' }, { word: 'up', zh: '向上' }, { word: 'under', zh: '在...下' }] },
      { letter: 'Vv', sound: '/v/', examples: [{ word: 'van', zh: '面包车' }, { word: 'violin', zh: '小提琴' }, { word: 'vase', zh: '花瓶' }] },
      { letter: 'Ww', sound: '/w/', examples: [{ word: 'water', zh: '水' }, { word: 'window', zh: '窗户' }, { word: 'white', zh: '白色' }] },
      { letter: 'Xx', sound: '/ks/', examples: [{ word: 'box', zh: '盒子' }, { word: 'fox', zh: '狐狸' }, { word: 'six', zh: '六' }] },
      { letter: 'Yy', sound: '/j/', examples: [{ word: 'yellow', zh: '黄色' }, { word: 'yes', zh: '是' }, { word: 'young', zh: '年轻' }] },
      { letter: 'Zz', sound: '/z/', examples: [{ word: 'zoo', zh: '动物园' }, { word: 'zero', zh: '零' }, { word: 'zebra', zh: '斑马' }] }
    ]
  },
  {
    level: 2,
    title: '短元音 CVC 单词',
    subtitle: '辅音-元音-辅音结构：掌握 5 个短元音的基本发音',
    items: [
      { letter: 'a /æ/', sound: '短元音 a', examples: [{ word: 'cat', zh: '猫' }, { word: 'hat', zh: '帽子' }, { word: 'bag', zh: '包' }, { word: 'map', zh: '地图' }] },
      { letter: 'e /e/', sound: '短元音 e', examples: [{ word: 'bed', zh: '床' }, { word: 'pen', zh: '笔' }, { word: 'red', zh: '红' }, { word: 'ten', zh: '十' }] },
      { letter: 'i /ɪ/', sound: '短元音 i', examples: [{ word: 'big', zh: '大' }, { word: 'pig', zh: '猪' }, { word: 'sit', zh: '坐' }, { word: 'win', zh: '赢' }] },
      { letter: 'o /ɒ/', sound: '短元音 o', examples: [{ word: 'dog', zh: '狗' }, { word: 'hot', zh: '热' }, { word: 'pot', zh: '锅' }, { word: 'top', zh: '顶' }] },
      { letter: 'u /ʌ/', sound: '短元音 u', examples: [{ word: 'sun', zh: '太阳' }, { word: 'cup', zh: '杯子' }, { word: 'run', zh: '跑' }, { word: 'mud', zh: '泥' }] }
    ]
  },
  {
    level: 3,
    title: '长元音',
    subtitle: '元音字母在单词中发字母本身的音',
    items: [
      { letter: 'a-e /eɪ/', sound: '长 a', examples: [{ word: 'cake', zh: '蛋糕' }, { word: 'name', zh: '名字' }, { word: 'lake', zh: '湖' }] },
      { letter: 'e-e /iː/', sound: '长 e', examples: [{ word: 'these', zh: '这些' }, { word: 'we', zh: '我们' }, { word: 'tree', zh: '树' }] },
      { letter: 'i-e /aɪ/', sound: '长 i', examples: [{ word: 'kite', zh: '风筝' }, { word: 'five', zh: '五' }, { word: 'like', zh: '喜欢' }] },
      { letter: 'o-e /əʊ/', sound: '长 o', examples: [{ word: 'home', zh: '家' }, { word: 'nose', zh: '鼻子' }, { word: 'note', zh: '便条' }] },
      { letter: 'u-e /juː/', sound: '长 u', examples: [{ word: 'cute', zh: '可爱' }, { word: 'mule', zh: '骡子' }, { word: 'use', zh: '使用' }] }
    ]
  },
  {
    level: 4,
    title: '辅音组合 (Digraphs)',
    subtitle: '两个字母组合发一个音',
    items: [
      { letter: 'sh /ʃ/', sound: 'ship 的 sh', examples: [{ word: 'ship', zh: '船' }, { word: 'shop', zh: '商店' }, { word: 'fish', zh: '鱼' }] },
      { letter: 'ch /tʃ/', sound: 'chair 的 ch', examples: [{ word: 'chair', zh: '椅子' }, { word: 'cheese', zh: '奶酪' }, { word: 'beach', zh: '海滩' }] },
      { letter: 'th /θ/ /ð/', sound: 'think 的 th', examples: [{ word: 'think', zh: '想' }, { word: 'three', zh: '三' }, { word: 'this', zh: '这个' }] },
      { letter: 'wh /w/', sound: 'what 的 wh', examples: [{ word: 'what', zh: '什么' }, { word: 'when', zh: '何时' }, { word: 'why', zh: '为什么' }] },
      { letter: 'ck /k/', sound: 'clock 的 ck', examples: [{ word: 'clock', zh: '钟' }, { word: 'duck', zh: '鸭子' }, { word: 'black', zh: '黑' }] },
      { letter: 'ph /f/', sound: 'phone 的 ph', examples: [{ word: 'phone', zh: '电话' }, { word: 'photo', zh: '照片' }, { word: 'graph', zh: '图表' }] }
    ]
  },
  {
    level: 5,
    title: '元音组合 (Vowel Teams)',
    subtitle: '两个元音字母组合发音',
    items: [
      { letter: 'ai /eɪ/', sound: 'rain 的 ai', examples: [{ word: 'rain', zh: '雨' }, { word: 'mail', zh: '邮件' }, { word: 'tail', zh: '尾巴' }] },
      { letter: 'ay /eɪ/', sound: 'day 的 ay', examples: [{ word: 'day', zh: '天' }, { word: 'play', zh: '玩' }, { word: 'way', zh: '方式' }] },
      { letter: 'ee /iː/', sound: 'see 的 ee', examples: [{ word: 'see', zh: '看见' }, { word: 'tree', zh: '树' }, { word: 'feet', zh: '脚' }] },
      { letter: 'ea /iː/', sound: 'tea 的 ea', examples: [{ word: 'tea', zh: '茶' }, { word: 'read', zh: '读' }, { word: 'sea', zh: '海' }] },
      { letter: 'oa /əʊ/', sound: 'boat 的 oa', examples: [{ word: 'boat', zh: '船' }, { word: 'road', zh: '路' }, { word: 'coat', zh: '外套' }] },
      { letter: 'ow /aʊ/', sound: 'cow 的 ow', examples: [{ word: 'cow', zh: '牛' }, { word: 'down', zh: '下' }, { word: 'town', zh: '镇' }] },
      { letter: 'oo /uː/', sound: 'moon 的 oo', examples: [{ word: 'moon', zh: '月亮' }, { word: 'book', zh: '书' }, { word: 'food', zh: '食物' }] }
    ]
  },
  {
    level: 6,
    title: 'r 控制元音 & 双元音',
    subtitle: '进阶拼读规则',
    items: [
      { letter: 'ar /ɑː/', sound: 'car 的 ar', examples: [{ word: 'car', zh: '汽车' }, { word: 'star', zh: '星' }, { word: 'farm', zh: '农场' }] },
      { letter: 'er /ə/', sound: 'her 的 er', examples: [{ word: 'her', zh: '她的' }, { word: 'sister', zh: '姐妹' }, { word: 'winter', zh: '冬天' }] },
      { letter: 'ir /ɜː/', sound: 'bird 的 ir', examples: [{ word: 'bird', zh: '鸟' }, { word: 'girl', zh: '女孩' }, { word: 'first', zh: '第一' }] },
      { letter: 'or /ɔː/', sound: 'for 的 or', examples: [{ word: 'for', zh: '为了' }, { word: 'horse', zh: '马' }, { word: 'morning', zh: '早晨' }] },
      { letter: 'ur /ɜː/', sound: 'burn 的 ur', examples: [{ word: 'burn', zh: '燃烧' }, { word: 'hurt', zh: '受伤' }, { word: 'turn', zh: '转动' }] },
      { letter: 'oi /ɔɪ/', sound: 'coin 的 oi', examples: [{ word: 'coin', zh: '硬币' }, { word: 'oil', zh: '油' }, { word: 'join', zh: '加入' }] },
      { letter: 'ou /aʊ/', sound: 'out 的 ou', examples: [{ word: 'out', zh: '外面' }, { word: 'house', zh: '房子' }, { word: 'cloud', zh: '云' }] }
    ]
  }
])

const activeLevel = ref(1)

function playWord(word: string) {
  playText(word, 0.9, 'en')
}

function setLevel(l: number) {
  activeLevel.value = l
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🔤 自然拼读</h1>
      <p class="text-slate-500">从字母发音到组合规则，系统掌握自然拼读 6 级</p>
    </header>

    <div class="flex gap-2 flex-wrap mb-6">
      <button
        v-for="lv in levels"
        :key="lv.level"
        @click="setLevel(lv.level)"
        class="px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
        :class="activeLevel === lv.level ? 'bg-purple-500 text-white shadow' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'"
      >
        Level {{ lv.level }}
      </button>
    </div>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <h2 class="text-xl font-bold text-slate-800 mb-1">
        Level {{ levels[activeLevel - 1].level }}：{{ levels[activeLevel - 1].title }}
      </h2>
      <p class="text-sm text-slate-500 mb-6">{{ levels[activeLevel - 1].subtitle }}</p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="item in levels[activeLevel - 1].items"
          :key="item.letter"
          class="p-4 border border-slate-200 rounded-xl hover:border-purple-300 hover:shadow-sm transition-all"
        >
          <div class="flex items-baseline justify-between mb-3">
            <span class="text-2xl font-bold text-purple-700">{{ item.letter }}</span>
            <span class="text-sm text-slate-400">{{ item.sound }}</span>
          </div>
          <ul class="space-y-1">
            <li
              v-for="(ex, idx) in item.examples"
              :key="idx"
              @click="playWord(ex.word)"
              class="flex items-center justify-between text-sm cursor-pointer hover:bg-purple-50 px-2 py-1 rounded transition-colors"
            >
              <span class="text-slate-700 font-medium">{{ ex.word }}</span>
              <span class="text-xs text-slate-400">{{ ex.zh }} 🔊</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="bg-purple-50 rounded-2xl p-4 text-center">
      <p class="text-xs text-purple-700">💡 小贴士：点击任意单词可以听发音，多多跟读练习口腔肌肉</p>
    </div>
  </div>
</template>
