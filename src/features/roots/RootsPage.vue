<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText } from '@/composables/useAudio'

interface RootEntry {
  id: string
  kind: 'prefix' | 'suffix' | 'root'
  symbol: string
  meaning: string
  origin: string
  examples: { word: string; meaning: string }[]
  relatedWords: string[]
}

const prefixes = ref<RootEntry[]>([
  { id: 'pre-un', kind: 'prefix', symbol: 'un-', meaning: '不，非，相反', origin: '古英语',
    examples: [{ word: 'unhappy', meaning: '不高兴' }, { word: 'unlock', meaning: '解锁' }, { word: 'unknown', meaning: '未知' }],
    relatedWords: ['unfair', 'unusual', 'uncertain', 'unable'] },
  { id: 'pre-re', kind: 'prefix', symbol: 're-', meaning: '再，重新，回', origin: '拉丁语',
    examples: [{ word: 'return', meaning: '返回' }, { word: 'review', meaning: '复习' }, { word: 'rebuild', meaning: '重建' }],
    relatedWords: ['rewrite', 'replay', 'restart', 'remember'] },
  { id: 'pre-pre', kind: 'prefix', symbol: 'pre-', meaning: '在...之前', origin: '拉丁语',
    examples: [{ word: 'preview', meaning: '预览' }, { word: 'prepare', meaning: '准备' }, { word: 'prevent', meaning: '防止' }],
    relatedWords: ['predict', 'prefix', 'prehistoric'] },
  { id: 'pre-dis', kind: 'prefix', symbol: 'dis-', meaning: '不，分离，否定', origin: '拉丁语',
    examples: [{ word: 'disagree', meaning: '不同意' }, { word: 'discover', meaning: '发现' }, { word: 'disappear', meaning: '消失' }],
    relatedWords: ['dislike', 'disorder', 'discount'] },
  { id: 'pre-mis', kind: 'prefix', symbol: 'mis-', meaning: '错误地', origin: '古英语',
    examples: [{ word: 'mistake', meaning: '错误' }, { word: 'misunderstand', meaning: '误解' }, { word: 'mislead', meaning: '误导' }],
    relatedWords: ['misuse', 'misbehave', 'misfortune'] },
  { id: 'pre-in', kind: 'prefix', symbol: 'in-/im-/il-/ir-', meaning: '不，非；进入', origin: '拉丁语',
    examples: [{ word: 'impossible', meaning: '不可能' }, { word: 'incorrect', meaning: '不正确' }, { word: 'irregular', meaning: '不规则' }],
    relatedWords: ['illiterate', 'impatient', 'invisible'] },
  { id: 'pre-inter', kind: 'prefix', symbol: 'inter-', meaning: '在...之间，相互', origin: '拉丁语',
    examples: [{ word: 'international', meaning: '国际的' }, { word: 'internet', meaning: '互联网' }, { word: 'interview', meaning: '面试' }],
    relatedWords: ['interact', 'interrupt', 'intermediate'] },
  { id: 'pre-trans', kind: 'prefix', symbol: 'trans-', meaning: '跨越，穿过，转变', origin: '拉丁语',
    examples: [{ word: 'transport', meaning: '运输' }, { word: 'translate', meaning: '翻译' }, { word: 'transform', meaning: '转变' }],
    relatedWords: ['transfer', 'transparent', 'travel'] },
  { id: 'pre-sub', kind: 'prefix', symbol: 'sub-', meaning: '在下面，次级', origin: '拉丁语',
    examples: [{ word: 'subway', meaning: '地铁' }, { word: 'submarine', meaning: '潜水艇' }, { word: 'subject', meaning: '主题' }],
    relatedWords: ['submit', 'subscribe', 'subtitle'] },
  { id: 'pre-super', kind: 'prefix', symbol: 'super-', meaning: '超级，在上面', origin: '拉丁语',
    examples: [{ word: 'superman', meaning: '超人' }, { word: 'supermarket', meaning: '超市' }, { word: 'superior', meaning: '优越的' }],
    relatedWords: ['supervise', 'supernatural', 'superstar'] },
  { id: 'pre-ex', kind: 'prefix', symbol: 'ex-', meaning: '出，外，前任', origin: '拉丁语',
    examples: [{ word: 'exit', meaning: '出口' }, { word: 'export', meaning: '出口' }, { word: 'exclude', meaning: '排除' }],
    relatedWords: ['exchange', 'excite', 'ex-president'] },
  { id: 'pre-over', kind: 'prefix', symbol: 'over-', meaning: '过度，在上面', origin: '古英语',
    examples: [{ word: 'overcome', meaning: '克服' }, { word: 'overlook', meaning: '俯瞰' }, { word: 'overseas', meaning: '海外' }],
    relatedWords: ['overtime', 'overflow', 'overweight'] },
  { id: 'pre-auto', kind: 'prefix', symbol: 'auto-', meaning: '自己，自动', origin: '希腊语',
    examples: [{ word: 'automatic', meaning: '自动的' }, { word: 'automobile', meaning: '汽车' }, { word: 'autobiography', meaning: '自传' }],
    relatedWords: ['autopilot', 'autonomous', 'autograph'] },
  { id: 'pre-anti', kind: 'prefix', symbol: 'anti-', meaning: '反对，抵抗', origin: '希腊语',
    examples: [{ word: 'antibiotic', meaning: '抗生素' }, { word: 'antivirus', meaning: '杀毒软件' }, { word: 'antiwar', meaning: '反战' }],
    relatedWords: ['antisocial', 'antique'] },
  { id: 'pre-co', kind: 'prefix', symbol: 'co-/con-/com-', meaning: '共同，一起', origin: '拉丁语',
    examples: [{ word: 'cooperate', meaning: '合作' }, { word: 'connect', meaning: '连接' }, { word: 'community', meaning: '社区' }],
    relatedWords: ['company', 'combine', 'coexist'] },
  { id: 'pre-de', kind: 'prefix', symbol: 'de-', meaning: '向下，去除，否定', origin: '拉丁语',
    examples: [{ word: 'decrease', meaning: '减少' }, { word: 'destroy', meaning: '破坏' }, { word: 'decode', meaning: '解码' }],
    relatedWords: ['depart', 'describe', 'defend'] },
  { id: 'pre-bi', kind: 'prefix', symbol: 'bi-/di-', meaning: '二，双', origin: '拉丁语/希腊语',
    examples: [{ word: 'bicycle', meaning: '自行车' }, { word: 'bilingual', meaning: '双语' }, { word: 'dialogue', meaning: '对话' }],
    relatedWords: ['binary', 'biweekly', 'diameter'] },
  { id: 'pre-tri', kind: 'prefix', symbol: 'tri-', meaning: '三', origin: '拉丁语/希腊语',
    examples: [{ word: 'triangle', meaning: '三角形' }, { word: 'triple', meaning: '三倍' }, { word: 'tripod', meaning: '三脚架' }],
    relatedWords: ['trilogy', 'tricycle'] },
  { id: 'pre-multi', kind: 'prefix', symbol: 'multi-', meaning: '多', origin: '拉丁语',
    examples: [{ word: 'multiple', meaning: '多重的' }, { word: 'multimedia', meaning: '多媒体' }, { word: 'multicultural', meaning: '多元文化' }],
    relatedWords: ['multiply', 'multitask'] },
  { id: 'pre-micro', kind: 'prefix', symbol: 'micro-', meaning: '微小', origin: '希腊语',
    examples: [{ word: 'microscope', meaning: '显微镜' }, { word: 'microphone', meaning: '麦克风' }, { word: 'microwave', meaning: '微波' }],
    relatedWords: ['microchip', 'microscopic'] }
])

const suffixes = ref<RootEntry[]>([
  { id: 'suf-tion', kind: 'suffix', symbol: '-tion/-sion', meaning: '表示动作、状态（名词）', origin: '拉丁语',
    examples: [{ word: 'education', meaning: '教育' }, { word: 'decision', meaning: '决定' }, { word: 'action', meaning: '行动' }],
    relatedWords: ['information', 'solution', 'nation'] },
  { id: 'suf-ness', kind: 'suffix', symbol: '-ness', meaning: '表示性质、状态（名词）', origin: '古英语',
    examples: [{ word: 'happiness', meaning: '幸福' }, { word: 'kindness', meaning: '善良' }, { word: 'darkness', meaning: '黑暗' }],
    relatedWords: ['sadness', 'weakness', 'illness'] },
  { id: 'suf-ment', kind: 'suffix', symbol: '-ment', meaning: '表示行为、结果（名词）', origin: '拉丁语/法语',
    examples: [{ word: 'development', meaning: '发展' }, { word: 'government', meaning: '政府' }, { word: 'movement', meaning: '运动' }],
    relatedWords: ['agreement', 'treatment', 'environment'] },
  { id: 'suf-able', kind: 'suffix', symbol: '-able/-ible', meaning: '可...的（形容词）', origin: '拉丁语',
    examples: [{ word: 'comfortable', meaning: '舒适的' }, { word: 'possible', meaning: '可能的' }, { word: 'visible', meaning: '可见的' }],
    relatedWords: ['readable', 'believable', 'accessible'] },
  { id: 'suf-ful', kind: 'suffix', symbol: '-ful', meaning: '充满...的（形容词）', origin: '古英语',
    examples: [{ word: 'beautiful', meaning: '美丽的' }, { word: 'helpful', meaning: '有帮助的' }, { word: 'careful', meaning: '小心的' }],
    relatedWords: ['wonderful', 'powerful', 'grateful'] },
  { id: 'suf-less', kind: 'suffix', symbol: '-less', meaning: '没有...的（形容词）', origin: '古英语',
    examples: [{ word: 'homeless', meaning: '无家可归的' }, { word: 'careless', meaning: '粗心的' }, { word: 'endless', meaning: '无尽的' }],
    relatedWords: ['useless', 'helpless', 'wireless'] },
  { id: 'suf-ly', kind: 'suffix', symbol: '-ly', meaning: '...地（副词）', origin: '古英语',
    examples: [{ word: 'quickly', meaning: '快速地' }, { word: 'carefully', meaning: '小心地' }, { word: 'happily', meaning: '幸福地' }],
    relatedWords: ['slowly', 'usually', 'finally'] },
  { id: 'suf-er', kind: 'suffix', symbol: '-er/-or', meaning: '做...的人/物（名词）', origin: '古英语/拉丁语',
    examples: [{ word: 'teacher', meaning: '老师' }, { word: 'worker', meaning: '工人' }, { word: 'actor', meaning: '演员' }],
    relatedWords: ['writer', 'doctor', 'professor'] },
  { id: 'suf-ist', kind: 'suffix', symbol: '-ist', meaning: '从事...的人（名词）', origin: '希腊语',
    examples: [{ word: 'scientist', meaning: '科学家' }, { word: 'artist', meaning: '艺术家' }, { word: 'pianist', meaning: '钢琴家' }],
    relatedWords: ['dentist', 'journalist', 'economist'] },
  { id: 'suf-ize', kind: 'suffix', symbol: '-ize/-ise', meaning: '使...化（动词）', origin: '希腊语',
    examples: [{ word: 'realize', meaning: '实现' }, { word: 'organize', meaning: '组织' }, { word: 'modernize', meaning: '现代化' }],
    relatedWords: ['recognize', 'emphasize', 'criticize'] },
  { id: 'suf-ous', kind: 'suffix', symbol: '-ous/-ious', meaning: '具有...的（形容词）', origin: '拉丁语',
    examples: [{ word: 'famous', meaning: '著名的' }, { word: 'dangerous', meaning: '危险的' }, { word: 'curious', meaning: '好奇的' }],
    relatedWords: ['serious', 'nervous', 'delicious'] },
  { id: 'suf-al', kind: 'suffix', symbol: '-al', meaning: '...的（形容词）', origin: '拉丁语',
    examples: [{ word: 'national', meaning: '国家的' }, { word: 'natural', meaning: '自然的' }, { word: 'musical', meaning: '音乐的' }],
    relatedWords: ['personal', 'medical', 'traditional'] },
  { id: 'suf-ity', kind: 'suffix', symbol: '-ity/-ty', meaning: '...性（名词）', origin: '拉丁语',
    examples: [{ word: 'ability', meaning: '能力' }, { word: 'reality', meaning: '现实' }, { word: 'activity', meaning: '活动' }],
    relatedWords: ['possibility', 'university', 'society'] },
  { id: 'suf-ive', kind: 'suffix', symbol: '-ive', meaning: '有...性质的（形容词）', origin: '拉丁语',
    examples: [{ word: 'active', meaning: '积极的' }, { word: 'creative', meaning: '有创造力的' }, { word: 'expensive', meaning: '昂贵的' }],
    relatedWords: ['attractive', 'effective', 'native'] },
  { id: 'suf-ship', kind: 'suffix', symbol: '-ship', meaning: '...关系、状态（名词）', origin: '古英语',
    examples: [{ word: 'friendship', meaning: '友谊' }, { word: 'leadership', meaning: '领导' }, { word: 'relationship', meaning: '关系' }],
    relatedWords: ['membership', 'ownership', 'scholarship'] }
])

const roots = ref<RootEntry[]>([
  { id: 'root-ject', kind: 'root', symbol: 'ject', meaning: '投，扔', origin: '拉丁语 jacere',
    examples: [{ word: 'project', meaning: '项目；投射' }, { word: 'reject', meaning: '拒绝' }, { word: 'inject', meaning: '注射' }],
    relatedWords: ['subject', 'object', 'eject'] },
  { id: 'root-port', kind: 'root', symbol: 'port', meaning: '携带，运送', origin: '拉丁语 portare',
    examples: [{ word: 'transport', meaning: '运输' }, { word: 'import', meaning: '进口' }, { word: 'export', meaning: '出口' }],
    relatedWords: ['report', 'support', 'portable'] },
  { id: 'root-duct', kind: 'root', symbol: 'duct/duc', meaning: '引导，带领', origin: '拉丁语 ducere',
    examples: [{ word: 'conduct', meaning: '引导；行为' }, { word: 'produce', meaning: '生产' }, { word: 'reduce', meaning: '减少' }],
    relatedWords: ['introduce', 'educate', 'product'] },
  { id: 'root-spect', kind: 'root', symbol: 'spect', meaning: '看', origin: '拉丁语 spectare',
    examples: [{ word: 'inspect', meaning: '检查' }, { word: 'respect', meaning: '尊重' }, { word: 'expect', meaning: '期待' }],
    relatedWords: ['spectacle', 'prospect', 'suspect'] },
  { id: 'root-scrib', kind: 'root', symbol: 'scrib/script', meaning: '写', origin: '拉丁语 scribere',
    examples: [{ word: 'describe', meaning: '描述' }, { word: 'prescription', meaning: '处方' }, { word: 'subscribe', meaning: '订阅' }],
    relatedWords: ['inscribe', 'manuscript', 'script'] },
  { id: 'root-struct', kind: 'root', symbol: 'struct', meaning: '建造', origin: '拉丁语 struere',
    examples: [{ word: 'structure', meaning: '结构' }, { word: 'construct', meaning: '建造' }, { word: 'instruct', meaning: '指导' }],
    relatedWords: ['destruction', 'infrastructure', 'obstruct'] },
  { id: 'root-tract', kind: 'root', symbol: 'tract', meaning: '拉，拖', origin: '拉丁语 trahere',
    examples: [{ word: 'attract', meaning: '吸引' }, { word: 'extract', meaning: '提取' }, { word: 'contract', meaning: '合同' }],
    relatedWords: ['distract', 'subtract', 'tractor'] },
  { id: 'root-form', kind: 'root', symbol: 'form', meaning: '形状，形式', origin: '拉丁语 forma',
    examples: [{ word: 'information', meaning: '信息' }, { word: 'transform', meaning: '转变' }, { word: 'reform', meaning: '改革' }],
    relatedWords: ['perform', 'uniform', 'format'] },
  { id: 'root-graph', kind: 'root', symbol: 'graph/gram', meaning: '写，画，文字', origin: '希腊语 graphein',
    examples: [{ word: 'photograph', meaning: '照片' }, { word: 'program', meaning: '程序' }, { word: 'telegram', meaning: '电报' }],
    relatedWords: ['geography', 'biography', 'grammar'] },
  { id: 'root-tele', kind: 'root', symbol: 'tele', meaning: '远', origin: '希腊语 tele',
    examples: [{ word: 'telephone', meaning: '电话' }, { word: 'television', meaning: '电视' }, { word: 'telescope', meaning: '望远镜' }],
    relatedWords: ['telegram', 'telepathy', 'teleport'] },
  { id: 'root-audio', kind: 'root', symbol: 'aud/audio', meaning: '听', origin: '拉丁语 audire',
    examples: [{ word: 'audience', meaning: '观众' }, { word: 'audio', meaning: '音频' }, { word: 'auditorium', meaning: '礼堂' }],
    relatedWords: ['audible', 'audit', 'audition'] },
  { id: 'root-vision', kind: 'root', symbol: 'vis/vid', meaning: '看', origin: '拉丁语 videre',
    examples: [{ word: 'visible', meaning: '可见的' }, { word: 'vision', meaning: '视力' }, { word: 'video', meaning: '视频' }],
    relatedWords: ['visit', 'revise', 'evidence'] },
  { id: 'root-dict', kind: 'root', symbol: 'dict', meaning: '说，言', origin: '拉丁语 dicere',
    examples: [{ word: 'dictionary', meaning: '词典' }, { word: 'predict', meaning: '预测' }, { word: 'dictate', meaning: '口述' }],
    relatedWords: ['contradict', 'verdict', 'addict'] },
  { id: 'root-cred', kind: 'root', symbol: 'cred', meaning: '相信', origin: '拉丁语 credere',
    examples: [{ word: 'credit', meaning: '信用' }, { word: 'incredible', meaning: '难以置信的' }, { word: 'credible', meaning: '可信的' }],
    relatedWords: ['credential', 'creed', 'discredit'] },
  { id: 'root-man', kind: 'root', symbol: 'man/manu', meaning: '手', origin: '拉丁语 manus',
    examples: [{ word: 'manual', meaning: '手动的' }, { word: 'manufacture', meaning: '制造' }, { word: 'manuscript', meaning: '手稿' }],
    relatedWords: ['manage', 'manipulate', 'manicure'] },
  { id: 'root-ped', kind: 'root', symbol: 'ped/pod', meaning: '脚；儿童', origin: '拉丁语/希腊语',
    examples: [{ word: 'pedal', meaning: '踏板' }, { word: 'pedestrian', meaning: '行人' }, { word: 'podium', meaning: '讲台' }],
    relatedWords: ['pediatric', 'centipede', 'tripod'] },
  { id: 'root-cap', kind: 'root', symbol: 'cap/cip/ceiv', meaning: '拿，抓；头', origin: '拉丁语 capere',
    examples: [{ word: 'capture', meaning: '捕获' }, { word: 'receive', meaning: '接收' }, { word: 'captain', meaning: '队长' }],
    relatedWords: ['accept', 'concept', 'deceive'] },
  { id: 'root-mit', kind: 'root', symbol: 'mit/miss', meaning: '送，发', origin: '拉丁语 mittere',
    examples: [{ word: 'submit', meaning: '提交' }, { word: 'transmit', meaning: '传输' }, { word: 'mission', meaning: '任务' }],
    relatedWords: ['admit', 'permit', 'missile'] },
  { id: 'root-pos', kind: 'root', symbol: 'pos/pon', meaning: '放置', origin: '拉丁语 ponere',
    examples: [{ word: 'position', meaning: '位置' }, { word: 'compose', meaning: '组成' }, { word: 'expose', meaning: '暴露' }],
    relatedWords: ['propose', 'oppose', 'deposit'] },
  { id: 'root-vert', kind: 'root', symbol: 'vert/vers', meaning: '转', origin: '拉丁语 vertere',
    examples: [{ word: 'convert', meaning: '转换' }, { word: 'reverse', meaning: '反向' }, { word: 'universe', meaning: '宇宙' }],
    relatedWords: ['advertise', 'diverse', 'version'] },
  { id: 'root-voc', kind: 'root', symbol: 'voc/vok', meaning: '声音，叫', origin: '拉丁语 vocare',
    examples: [{ word: 'voice', meaning: '声音' }, { word: 'vocabulary', meaning: '词汇' }, { word: 'invoke', meaning: '调用' }],
    relatedWords: ['advocate', 'provoke', 'vocal'] },
  { id: 'root-mot', kind: 'root', symbol: 'mot/mov', meaning: '移动', origin: '拉丁语 movere',
    examples: [{ word: 'motion', meaning: '运动' }, { word: 'motor', meaning: '马达' }, { word: 'move', meaning: '移动' }],
    relatedWords: ['promote', 'remote', 'movie'] },
  { id: 'root-temp', kind: 'root', symbol: 'temp/tempor', meaning: '时间', origin: '拉丁语 tempus',
    examples: [{ word: 'temporary', meaning: '临时的' }, { word: 'contemporary', meaning: '当代的' }, { word: 'tempo', meaning: '节奏' }],
    relatedWords: ['temporal', 'extemporaneous'] },
  { id: 'root-geo', kind: 'root', symbol: 'geo', meaning: '地球，土地', origin: '希腊语 ge',
    examples: [{ word: 'geography', meaning: '地理' }, { word: 'geology', meaning: '地质学' }, { word: 'geometry', meaning: '几何' }],
    relatedWords: ['geopolitics', 'geocentric'] },
  { id: 'root-bio', kind: 'root', symbol: 'bio', meaning: '生命', origin: '希腊语 bios',
    examples: [{ word: 'biology', meaning: '生物学' }, { word: 'biography', meaning: '传记' }, { word: 'antibiotic', meaning: '抗生素' }],
    relatedWords: ['biodiversity', 'biochemistry', 'biosphere'] },
  { id: 'root-chrono', kind: 'root', symbol: 'chrono', meaning: '时间', origin: '希腊语 chronos',
    examples: [{ word: 'chronological', meaning: '按时间顺序' }, { word: 'chronic', meaning: '慢性的' }, { word: 'synchronize', meaning: '同步' }],
    relatedWords: ['chronicle', 'anachronism'] },
  { id: 'root-log', kind: 'root', symbol: 'log/logue', meaning: '话语，学科', origin: '希腊语 logos',
    examples: [{ word: 'dialogue', meaning: '对话' }, { word: 'biology', meaning: '生物学' }, { word: 'logic', meaning: '逻辑' }],
    relatedWords: ['psychology', 'technology', 'catalogue'] },
  { id: 'root-morph', kind: 'root', symbol: 'morph', meaning: '形状，形式', origin: '希腊语 morphe',
    examples: [{ word: 'metamorphosis', meaning: '变形' }, { word: 'morphology', meaning: '形态学' }, { word: 'amorphous', meaning: '无定形的' }],
    relatedWords: ['polymorphic', 'anthropomorphic'] },
  { id: 'root-path', kind: 'root', symbol: 'path/pathy', meaning: '感情，疾病', origin: '希腊语 pathos',
    examples: [{ word: 'sympathy', meaning: '同情' }, { word: 'pathology', meaning: '病理学' }, { word: 'empathy', meaning: '共情' }],
    relatedWords: ['apathy', 'telepathy', 'pathetic'] },
  { id: 'root-phil', kind: 'root', symbol: 'phil/philo', meaning: '爱', origin: '希腊语 philos',
    examples: [{ word: 'philosophy', meaning: '哲学' }, { word: 'philanthropy', meaning: '慈善' }, { word: 'bibliophile', meaning: '爱书人' }],
    relatedWords: ['Philadelphia', 'philharmonic'] }
])

type TabKind = 'prefix' | 'suffix' | 'root'
const activeTab = ref<TabKind>('prefix')
const expandedId = ref<string | null>(null)

const currentItems = computed(() => {
  if (activeTab.value === 'prefix') return prefixes.value
  if (activeTab.value === 'suffix') return suffixes.value
  return roots.value
})

const totalCount = computed(() => prefixes.value.length + suffixes.value.length + roots.value.length)

function toggle(id: string) {
  expandedId.value = expandedId.value === id ? null : id
}

function speak(word: string) {
  playText(word, 0.9, 'en')
}

function tabName(kind: TabKind) {
  if (kind === 'prefix') return `前缀 (${prefixes.value.length})`
  if (kind === 'suffix') return `后缀 (${suffixes.value.length})`
  return `词根 (${roots.value.length})`
}

function cardColor(kind: string) {
  if (kind === 'prefix') return 'from-emerald-100 to-teal-100 border-emerald-200'
  if (kind === 'suffix') return 'from-sky-100 to-blue-100 border-sky-200'
  return 'from-violet-100 to-purple-100 border-violet-200'
}

function headerColor(kind: string) {
  if (kind === 'prefix') return 'bg-emerald-500 text-white'
  if (kind === 'suffix') return 'bg-sky-500 text-white'
  return 'bg-violet-500 text-white'
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-5xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🌳 词根词缀</h1>
      <p class="text-slate-500">掌握 {{ totalCount }} 个核心词根词缀，快速扩展词汇量</p>
    </header>

    <div class="flex gap-2 mb-6 bg-white rounded-2xl p-2 shadow-sm border border-slate-100">
      <button
        v-for="tab in (['prefix', 'suffix', 'root'] as TabKind[])"
        :key="tab"
        @click="activeTab = tab"
        class="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
        :class="activeTab === tab ? headerColor(tab) : 'text-slate-500 hover:bg-slate-50'"
      >
        {{ tabName(tab) }}
      </button>
    </div>

    <div class="space-y-3">
      <div
        v-for="item in currentItems"
        :key="item.id"
        class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-shadow hover:shadow-md"
      >
        <div
          @click="toggle(item.id)"
          class="p-4 cursor-pointer flex items-center gap-4"
          :class="[cardColor(item.kind), expandedId === item.id ? 'rounded-none' : '']"
        >
          <div class="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow"
            :class="headerColor(item.kind)"
          >
            {{ item.symbol.slice(0, 6) }}
          </div>
          <div class="flex-1">
            <p class="font-bold text-slate-800">{{ item.symbol }}</p>
            <p class="text-sm text-slate-600">{{ item.meaning }}</p>
            <p class="text-xs text-slate-500 mt-0.5">来源：{{ item.origin }}</p>
          </div>
          <span class="text-slate-500 text-xl transition-transform" :class="{ 'rotate-180': expandedId === item.id }">⌄</span>
        </div>

        <div v-if="expandedId === item.id" class="p-5 bg-white border-t border-slate-100">
          <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">核心例词</h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
            <div
              v-for="ex in item.examples"
              :key="ex.word"
              @click="speak(ex.word)"
              class="p-3 bg-slate-50 hover:bg-blue-50 rounded-xl cursor-pointer transition-colors"
            >
              <p class="font-semibold text-slate-800">{{ ex.word }} 🔊</p>
              <p class="text-xs text-slate-500">{{ ex.meaning }}</p>
            </div>
          </div>

          <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">相关派生词</h4>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="rw in item.relatedWords"
              :key="rw"
              @click="speak(rw)"
              class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-lg"
            >
              {{ rw }} 🔊
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-5 text-center">
      <p class="text-sm text-indigo-700">
        💡 小贴士：记忆词根词缀是扩展词汇的高效方法。一个核心词根往往能衍生出 20-50 个相关单词！
      </p>
    </div>
  </div>
</template>
