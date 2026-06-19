import type { RootAffixEntry, RootAffixKind } from '@/types'

export const prefixes: RootAffixEntry[] = [
  {
    id: 'pre-un', kind: 'prefix', symbol: 'un-', meaning: '不，非，相反',
    origin: '古英语',
    examples: [
      { word: 'unhappy', meaning: '不高兴' },
      { word: 'unlock', meaning: '解锁' },
      { word: 'unknown', meaning: '未知' },
      { word: 'unusual', meaning: '不寻常' }
    ],
    relatedWords: ['unfair', 'unable', 'uncertain', 'uncomfortable']
  },
  {
    id: 'pre-re', kind: 'prefix', symbol: 're-', meaning: '再，重新，回',
    origin: '拉丁语',
    examples: [
      { word: 'return', meaning: '返回' },
      { word: 'review', meaning: '复习' },
      { word: 'rebuild', meaning: '重建' },
      { word: 'rewrite', meaning: '重写' }
    ],
    relatedWords: ['replay', 'restart', 'remember', 'recover']
  },
  {
    id: 'pre-dis', kind: 'prefix', symbol: 'dis-', meaning: '不，分离，否定',
    origin: '拉丁语',
    examples: [
      { word: 'disagree', meaning: '不同意' },
      { word: 'discover', meaning: '发现' },
      { word: 'disappear', meaning: '消失' },
      { word: 'dislike', meaning: '不喜欢' }
    ],
    relatedWords: ['disorder', 'discount', 'disconnect', 'disappear']
  },
  {
    id: 'pre-im', kind: 'prefix', symbol: 'im-/in-', meaning: '不，非，进入',
    origin: '拉丁语',
    examples: [
      { word: 'impossible', meaning: '不可能' },
      { word: 'impatient', meaning: '不耐烦' },
      { word: 'invisible', meaning: '看不见' },
      { word: 'incorrect', meaning: '不正确' }
    ],
    relatedWords: ['illiterate', 'immature', 'incomplete', 'independent']
  },
  {
    id: 'pre-pre', kind: 'prefix', symbol: 'pre-', meaning: '在...之前',
    origin: '拉丁语',
    examples: [
      { word: 'preview', meaning: '预览' },
      { word: 'prepare', meaning: '准备' },
      { word: 'prevent', meaning: '防止' },
      { word: 'predict', meaning: '预测' }
    ],
    relatedWords: ['prefix', 'prehistoric', 'precaution', 'prediction']
  },
  {
    id: 'pre-mis', kind: 'prefix', symbol: 'mis-', meaning: '错误地',
    origin: '古英语',
    examples: [
      { word: 'mistake', meaning: '错误' },
      { word: 'misunderstand', meaning: '误解' },
      { word: 'mislead', meaning: '误导' },
      { word: 'misuse', meaning: '误用' }
    ],
    relatedWords: ['misbehave', 'misfortune', 'misguide', 'mishear']
  },
  {
    id: 'pre-en', kind: 'prefix', symbol: 'en-/em-', meaning: '使成为，进入',
    origin: '拉丁语/法语',
    examples: [
      { word: 'enable', meaning: '使能够' },
      { word: 'encourage', meaning: '鼓励' },
      { word: 'enjoy', meaning: '享受' },
      { word: 'enlarge', meaning: '扩大' }
    ],
    relatedWords: ['enrich', 'ensure', 'embrace', 'employ']
  },
  {
    id: 'pre-inter', kind: 'prefix', symbol: 'inter-', meaning: '在...之间，相互',
    origin: '拉丁语',
    examples: [
      { word: 'international', meaning: '国际的' },
      { word: 'internet', meaning: '互联网' },
      { word: 'interview', meaning: '面试' },
      { word: 'interact', meaning: '互动' }
    ],
    relatedWords: ['interrupt', 'intermediate', 'interior', 'interface']
  },
  {
    id: 'pre-tele', kind: 'prefix', symbol: 'tele-', meaning: '远距离',
    origin: '希腊语',
    examples: [
      { word: 'telephone', meaning: '电话' },
      { word: 'television', meaning: '电视' },
      { word: 'telescope', meaning: '望远镜' },
      { word: 'telegram', meaning: '电报' }
    ],
    relatedWords: ['telepathy', 'teleport', 'telecom', 'telecast']
  },
  {
    id: 'pre-trans', kind: 'prefix', symbol: 'trans-', meaning: '跨越，穿过，转变',
    origin: '拉丁语',
    examples: [
      { word: 'transport', meaning: '运输' },
      { word: 'translate', meaning: '翻译' },
      { word: 'transform', meaning: '转变' },
      { word: 'transfer', meaning: '转移' }
    ],
    relatedWords: ['transparent', 'travel', 'transaction', 'transplant']
  },
  {
    id: 'pre-sub', kind: 'prefix', symbol: 'sub-', meaning: '在下面，次级',
    origin: '拉丁语',
    examples: [
      { word: 'subway', meaning: '地铁' },
      { word: 'submarine', meaning: '潜水艇' },
      { word: 'subject', meaning: '主题' },
      { word: 'submit', meaning: '提交' }
    ],
    relatedWords: ['subscribe', 'subtitle', 'suburb', 'substance']
  },
  {
    id: 'pre-super', kind: 'prefix', symbol: 'super-', meaning: '超级，在上面',
    origin: '拉丁语',
    examples: [
      { word: 'superman', meaning: '超人' },
      { word: 'supermarket', meaning: '超市' },
      { word: 'superior', meaning: '优越的' },
      { word: 'supervise', meaning: '监督' }
    ],
    relatedWords: ['supernatural', 'superstar', 'superb', 'supervisor']
  },
  {
    id: 'pre-multi', kind: 'prefix', symbol: 'multi-', meaning: '多',
    origin: '拉丁语',
    examples: [
      { word: 'multiple', meaning: '多重的' },
      { word: 'multimedia', meaning: '多媒体' },
      { word: 'multicultural', meaning: '多元文化' },
      { word: 'multiply', meaning: '乘' }
    ],
    relatedWords: ['multitask', 'multinational', 'multitool', 'multiverse']
  },
  {
    id: 'pre-over', kind: 'prefix', symbol: 'over-', meaning: '过度，在上面',
    origin: '古英语',
    examples: [
      { word: 'overcome', meaning: '克服' },
      { word: 'overlook', meaning: '俯瞰' },
      { word: 'overseas', meaning: '海外' },
      { word: 'overtime', meaning: '加班' }
    ],
    relatedWords: ['overflow', 'overweight', 'overnight', 'overseas']
  },
  {
    id: 'pre-under', kind: 'prefix', symbol: 'under-', meaning: '在下面，不足',
    origin: '古英语',
    examples: [
      { word: 'understand', meaning: '理解' },
      { word: 'underground', meaning: '地下' },
      { word: 'underline', meaning: '下划线' },
      { word: 'underestimate', meaning: '低估' }
    ],
    relatedWords: ['underwear', 'underneath', 'undertake', 'undercover']
  },
  {
    id: 'pre-semi', kind: 'prefix', symbol: 'semi-', meaning: '半',
    origin: '拉丁语',
    examples: [
      { word: 'semicircle', meaning: '半圆' },
      { word: 'semifinal', meaning: '半决赛' },
      { word: 'semiconductor', meaning: '半导体' },
      { word: 'semiautomatic', meaning: '半自动' }
    ],
    relatedWords: ['semiformal', 'semigloss', 'semimonthly', 'semitransparent']
  },
  {
    id: 'pre-anti', kind: 'prefix', symbol: 'anti-', meaning: '反对，抵抗',
    origin: '希腊语',
    examples: [
      { word: 'antibiotic', meaning: '抗生素' },
      { word: 'antivirus', meaning: '杀毒软件' },
      { word: 'antiwar', meaning: '反战' },
      { word: 'antisocial', meaning: '反社会' }
    ],
    relatedWords: ['antique', 'antibody', 'antifreeze', 'antislavery']
  },
  {
    id: 'pre-auto', kind: 'prefix', symbol: 'auto-', meaning: '自己，自动',
    origin: '希腊语',
    examples: [
      { word: 'automatic', meaning: '自动的' },
      { word: 'automobile', meaning: '汽车' },
      { word: 'autobiography', meaning: '自传' },
      { word: 'autopilot', meaning: '自动驾驶' }
    ],
    relatedWords: ['autonomous', 'autograph', 'autograph', 'autonomy']
  },
  {
    id: 'pre-bi', kind: 'prefix', symbol: 'bi-', meaning: '二，双',
    origin: '拉丁语',
    examples: [
      { word: 'bicycle', meaning: '自行车' },
      { word: 'bilingual', meaning: '双语' },
      { word: 'biweekly', meaning: '两周一次' },
      { word: 'binary', meaning: '二进制' }
    ],
    relatedWords: ['bilateral', 'biography', 'biology', 'biochemistry']
  },
  {
    id: 'pre-co', kind: 'prefix', symbol: 'co-/con-/com-', meaning: '共同，一起',
    origin: '拉丁语',
    examples: [
      { word: 'cooperate', meaning: '合作' },
      { word: 'connect', meaning: '连接' },
      { word: 'community', meaning: '社区' },
      { word: 'combine', meaning: '结合' }
    ],
    relatedWords: ['company', 'coexist', 'coauthor', 'companion']
  }
]

export const suffixes: RootAffixEntry[] = [
  {
    id: 'suf-er', kind: 'suffix', symbol: '-er/-or', meaning: '做...的人/物（名词）',
    origin: '古英语/拉丁语',
    examples: [
      { word: 'teacher', meaning: '老师' },
      { word: 'worker', meaning: '工人' },
      { word: 'actor', meaning: '演员' },
      { word: 'doctor', meaning: '医生' }
    ],
    relatedWords: ['writer', 'player', 'professor', 'inventor']
  },
  {
    id: 'suf-tion', kind: 'suffix', symbol: '-tion/-sion', meaning: '表示动作、状态（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'education', meaning: '教育' },
      { word: 'decision', meaning: '决定' },
      { word: 'action', meaning: '行动' },
      { word: 'information', meaning: '信息' }
    ],
    relatedWords: ['solution', 'nation', 'collection', 'direction']
  },
  {
    id: 'suf-ness', kind: 'suffix', symbol: '-ness', meaning: '表示性质、状态（名词）',
    origin: '古英语',
    examples: [
      { word: 'happiness', meaning: '幸福' },
      { word: 'kindness', meaning: '善良' },
      { word: 'darkness', meaning: '黑暗' },
      { word: 'sadness', meaning: '悲伤' }
    ],
    relatedWords: ['weakness', 'illness', 'sickness', 'kindness']
  },
  {
    id: 'suf-ment', kind: 'suffix', symbol: '-ment', meaning: '表示行为、结果（名词）',
    origin: '拉丁语/法语',
    examples: [
      { word: 'development', meaning: '发展' },
      { word: 'government', meaning: '政府' },
      { word: 'movement', meaning: '运动' },
      { word: 'agreement', meaning: '协议' }
    ],
    relatedWords: ['treatment', 'environment', 'management', 'achievement']
  },
  {
    id: 'suf-ist', kind: 'suffix', symbol: '-ist', meaning: '从事...的人（名词）',
    origin: '希腊语',
    examples: [
      { word: 'scientist', meaning: '科学家' },
      { word: 'artist', meaning: '艺术家' },
      { word: 'pianist', meaning: '钢琴家' },
      { word: 'dentist', meaning: '牙医' }
    ],
    relatedWords: ['journalist', 'economist', 'specialist', 'tourist']
  },
  {
    id: 'suf-ful', kind: 'suffix', symbol: '-ful', meaning: '充满...的（形容词）',
    origin: '古英语',
    examples: [
      { word: 'beautiful', meaning: '美丽的' },
      { word: 'helpful', meaning: '有帮助的' },
      { word: 'careful', meaning: '小心的' },
      { word: 'wonderful', meaning: '精彩的' }
    ],
    relatedWords: ['powerful', 'grateful', 'peaceful', 'successful']
  },
  {
    id: 'suf-less', kind: 'suffix', symbol: '-less', meaning: '没有...的（形容词）',
    origin: '古英语',
    examples: [
      { word: 'homeless', meaning: '无家可归的' },
      { word: 'careless', meaning: '粗心的' },
      { word: 'endless', meaning: '无尽的' },
      { word: 'useless', meaning: '无用的' }
    ],
    relatedWords: ['helpless', 'wireless', 'hopeless', 'meaningless']
  },
  {
    id: 'suf-able', kind: 'suffix', symbol: '-able/-ible', meaning: '可...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'comfortable', meaning: '舒适的' },
      { word: 'possible', meaning: '可能的' },
      { word: 'visible', meaning: '可见的' },
      { word: 'readable', meaning: '可读的' }
    ],
    relatedWords: ['believable', 'accessible', 'available', 'acceptable']
  },
  {
    id: 'suf-ous', kind: 'suffix', symbol: '-ous/-ious', meaning: '具有...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'famous', meaning: '著名的' },
      { word: 'dangerous', meaning: '危险的' },
      { word: 'curious', meaning: '好奇的' },
      { word: 'serious', meaning: '严肃的' }
    ],
    relatedWords: ['nervous', 'delicious', 'precious', 'numerous']
  },
  {
    id: 'suf-ive', kind: 'suffix', symbol: '-ive', meaning: '有...性质的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'active', meaning: '积极的' },
      { word: 'creative', meaning: '有创造力的' },
      { word: 'expensive', meaning: '昂贵的' },
      { word: 'attractive', meaning: '有吸引力的' }
    ],
    relatedWords: ['effective', 'native', 'positive', 'negative']
  },
  {
    id: 'suf-al', kind: 'suffix', symbol: '-al', meaning: '...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'national', meaning: '国家的' },
      { word: 'natural', meaning: '自然的' },
      { word: 'musical', meaning: '音乐的' },
      { word: 'personal', meaning: '个人的' }
    ],
    relatedWords: ['medical', 'traditional', 'natural', 'cultural']
  },
  {
    id: 'suf-ly', kind: 'suffix', symbol: '-ly', meaning: '...地（副词）',
    origin: '古英语',
    examples: [
      { word: 'quickly', meaning: '快速地' },
      { word: 'carefully', meaning: '小心地' },
      { word: 'happily', meaning: '幸福地' },
      { word: 'slowly', meaning: '慢慢地' }
    ],
    relatedWords: ['usually', 'finally', 'really', 'certainly']
  },
  {
    id: 'suf-ize', kind: 'suffix', symbol: '-ize/-ise', meaning: '使...化（动词）',
    origin: '希腊语',
    examples: [
      { word: 'realize', meaning: '实现' },
      { word: 'organize', meaning: '组织' },
      { word: 'modernize', meaning: '现代化' },
      { word: 'recognize', meaning: '认出' }
    ],
    relatedWords: ['emphasize', 'criticize', 'memorize', 'summarize']
  },
  {
    id: 'suf-ity', kind: 'suffix', symbol: '-ity/-ty', meaning: '...性（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'ability', meaning: '能力' },
      { word: 'reality', meaning: '现实' },
      { word: 'activity', meaning: '活动' },
      { word: 'possibility', meaning: '可能性' }
    ],
    relatedWords: ['university', 'society', 'quality', 'security']
  },
  {
    id: 'suf-ship', kind: 'suffix', symbol: '-ship', meaning: '...关系、状态（名词）',
    origin: '古英语',
    examples: [
      { word: 'friendship', meaning: '友谊' },
      { word: 'leadership', meaning: '领导' },
      { word: 'relationship', meaning: '关系' },
      { word: 'membership', meaning: '成员资格' }
    ],
    relatedWords: ['ownership', 'scholarship', 'partnership', 'sponsorship']
  }
]

export const roots: RootAffixEntry[] = [
  {
    id: 'root-dict', kind: 'root', symbol: 'dict', meaning: '说，言',
    origin: '拉丁语 dicere',
    examples: [
      { word: 'dictionary', meaning: '词典' },
      { word: 'predict', meaning: '预测' },
      { word: 'dictate', meaning: '口述' },
      { word: 'contradict', meaning: '矛盾' }
    ],
    relatedWords: ['verdict', 'addict', 'dictator', 'diction']
  },
  {
    id: 'root-spect', kind: 'root', symbol: 'spect', meaning: '看',
    origin: '拉丁语 spectare',
    examples: [
      { word: 'inspect', meaning: '检查' },
      { word: 'respect', meaning: '尊重' },
      { word: 'expect', meaning: '期待' },
      { word: 'spectacle', meaning: '景象' }
    ],
    relatedWords: ['prospect', 'suspect', 'aspect', 'spectator']
  },
  {
    id: 'root-port', kind: 'root', symbol: 'port', meaning: '携带，运送',
    origin: '拉丁语 portare',
    examples: [
      { word: 'transport', meaning: '运输' },
      { word: 'import', meaning: '进口' },
      { word: 'export', meaning: '出口' },
      { word: 'report', meaning: '报告' }
    ],
    relatedWords: ['support', 'portable', 'transport', 'report']
  },
  {
    id: 'root-struct', kind: 'root', symbol: 'struct', meaning: '建造',
    origin: '拉丁语 struere',
    examples: [
      { word: 'structure', meaning: '结构' },
      { word: 'construct', meaning: '建造' },
      { word: 'instruct', meaning: '指导' },
      { word: 'destruction', meaning: '破坏' }
    ],
    relatedWords: ['infrastructure', 'obstruct', 'instruction', 'construction']
  },
  {
    id: 'root-scrib', kind: 'root', symbol: 'scrib/script', meaning: '写',
    origin: '拉丁语 scribere',
    examples: [
      { word: 'describe', meaning: '描述' },
      { word: 'prescription', meaning: '处方' },
      { word: 'subscribe', meaning: '订阅' },
      { word: 'inscribe', meaning: '题写' }
    ],
    relatedWords: ['manuscript', 'script', 'description', 'prescribe']
  },
  {
    id: 'root-audio', kind: 'root', symbol: 'aud/audio', meaning: '听',
    origin: '拉丁语 audire',
    examples: [
      { word: 'audience', meaning: '观众' },
      { word: 'audio', meaning: '音频' },
      { word: 'auditorium', meaning: '礼堂' },
      { word: 'audible', meaning: '听得见' }
    ],
    relatedWords: ['audit', 'audition', 'audacity', 'inaudible']
  },
  {
    id: 'root-vis', kind: 'root', symbol: 'vis/vid', meaning: '看',
    origin: '拉丁语 videre',
    examples: [
      { word: 'visible', meaning: '可见的' },
      { word: 'vision', meaning: '视力' },
      { word: 'video', meaning: '视频' },
      { word: 'visit', meaning: '访问' }
    ],
    relatedWords: ['revise', 'evidence', 'visual', 'invisible']
  },
  {
    id: 'root-ped', kind: 'root', symbol: 'ped/pod', meaning: '脚；儿童',
    origin: '拉丁语/希腊语',
    examples: [
      { word: 'pedal', meaning: '踏板' },
      { word: 'pedestrian', meaning: '行人' },
      { word: 'podium', meaning: '讲台' },
      { word: 'pediatric', meaning: '儿科' }
    ],
    relatedWords: ['centipede', 'tripod', 'encyclopedia', 'pedagogue']
  },
  {
    id: 'root-manu', kind: 'root', symbol: 'man/manu', meaning: '手',
    origin: '拉丁语 manus',
    examples: [
      { word: 'manual', meaning: '手动的' },
      { word: 'manufacture', meaning: '制造' },
      { word: 'manuscript', meaning: '手稿' },
      { word: 'manage', meaning: '管理' }
    ],
    relatedWords: ['manipulate', 'manicure', 'manhandle', 'emancipate']
  },
  {
    id: 'root-graph', kind: 'root', symbol: 'graph/gram', meaning: '写，画，文字',
    origin: '希腊语 graphein',
    examples: [
      { word: 'photograph', meaning: '照片' },
      { word: 'program', meaning: '程序' },
      { word: 'telegram', meaning: '电报' },
      { word: 'geography', meaning: '地理' }
    ],
    relatedWords: ['biography', 'grammar', 'diagram', 'paragraph']
  },
  {
    id: 'root-phon', kind: 'root', symbol: 'phon', meaning: '声音',
    origin: '希腊语 phone',
    examples: [
      { word: 'telephone', meaning: '电话' },
      { word: 'microphone', meaning: '麦克风' },
      { word: 'phonetic', meaning: '语音的' },
      { word: 'symphony', meaning: '交响乐' }
    ],
    relatedWords: ['phonics', 'saxophone', 'cacophony', 'euphony']
  },
  {
    id: 'root-bio', kind: 'root', symbol: 'bio', meaning: '生命',
    origin: '希腊语 bios',
    examples: [
      { word: 'biology', meaning: '生物学' },
      { word: 'biography', meaning: '传记' },
      { word: 'antibiotic', meaning: '抗生素' },
      { word: 'biodiversity', meaning: '生物多样性' }
    ],
    relatedWords: ['biochemistry', 'biosphere', 'bionic', 'biopsy']
  },
  {
    id: 'root-geo', kind: 'root', symbol: 'geo', meaning: '地球，土地',
    origin: '希腊语 ge',
    examples: [
      { word: 'geography', meaning: '地理' },
      { word: 'geology', meaning: '地质学' },
      { word: 'geometry', meaning: '几何' },
      { word: 'geopolitics', meaning: '地缘政治' }
    ],
    relatedWords: ['geocentric', 'geothermal', 'geodesic', 'geocaching']
  },
  {
    id: 'root-aqua', kind: 'root', symbol: 'aqua/aqu', meaning: '水',
    origin: '拉丁语 aqua',
    examples: [
      { word: 'aquarium', meaning: '水族馆' },
      { word: 'aquatic', meaning: '水生的' },
      { word: 'aqueduct', meaning: '水道' },
      { word: 'aquamarine', meaning: '海蓝宝石' }
    ],
    relatedWords: ['aquaculture', 'aquanaut', 'aquarium', 'aquifer']
  },
  {
    id: 'root-chron', kind: 'root', symbol: 'chron', meaning: '时间',
    origin: '希腊语 chronos',
    examples: [
      { word: 'chronological', meaning: '按时间顺序' },
      { word: 'chronic', meaning: '慢性的' },
      { word: 'synchronize', meaning: '同步' },
      { word: 'chronicle', meaning: '编年史' }
    ],
    relatedWords: ['chronicle', 'anachronism', 'chronology', 'synchronous']
  },
  {
    id: 'root-therm', kind: 'root', symbol: 'therm', meaning: '热',
    origin: '希腊语 therme',
    examples: [
      { word: 'thermometer', meaning: '温度计' },
      { word: 'thermal', meaning: '热的' },
      { word: 'thermostat', meaning: '恒温器' },
      { word: 'geothermal', meaning: '地热的' }
    ],
    relatedWords: ['thermodynamics', 'thermoelectric', 'hyperthermia', 'hypothermia']
  },
  {
    id: 'root-cred', kind: 'root', symbol: 'cred', meaning: '相信',
    origin: '拉丁语 credere',
    examples: [
      { word: 'credit', meaning: '信用' },
      { word: 'incredible', meaning: '难以置信的' },
      { word: 'credible', meaning: '可信的' },
      { word: 'credential', meaning: '证书' }
    ],
    relatedWords: ['creed', 'discredit', 'credulous', 'accredit']
  },
  {
    id: 'root-fact', kind: 'root', symbol: 'fact/fect', meaning: '做，制造',
    origin: '拉丁语 facere',
    examples: [
      { word: 'factory', meaning: '工厂' },
      { word: 'fact', meaning: '事实' },
      { word: 'perfect', meaning: '完美的' },
      { word: 'effect', meaning: '效果' }
    ],
    relatedWords: ['effect', 'affect', 'infect', 'defect', 'manufacture']
  },
  {
    id: 'root-ject', kind: 'root', symbol: 'ject', meaning: '投，扔',
    origin: '拉丁语 jacere',
    examples: [
      { word: 'project', meaning: '项目；投射' },
      { word: 'reject', meaning: '拒绝' },
      { word: 'inject', meaning: '注射' },
      { word: 'subject', meaning: '主题' }
    ],
    relatedWords: ['object', 'eject', 'projection', 'rejection']
  },
  {
    id: 'root-rupt', kind: 'root', symbol: 'rupt', meaning: '破裂',
    origin: '拉丁语 rumpere',
    examples: [
      { word: 'interrupt', meaning: '打断' },
      { word: 'corrupt', meaning: '腐败' },
      { word: 'erupt', meaning: '爆发' },
      { word: 'disrupt', meaning: '扰乱' }
    ],
    relatedWords: ['rupture', 'bankrupt', 'abrupt', 'corruption']
  },
  {
    id: 'root-tract', kind: 'root', symbol: 'tract', meaning: '拉，拖',
    origin: '拉丁语 trahere',
    examples: [
      { word: 'attract', meaning: '吸引' },
      { word: 'extract', meaning: '提取' },
      { word: 'contract', meaning: '合同' },
      { word: 'distract', meaning: '分心' }
    ],
    relatedWords: ['subtract', 'tractor', 'attraction', 'traction']
  },
  {
    id: 'root-vent', kind: 'root', symbol: 'vent/ven', meaning: '来',
    origin: '拉丁语 venire',
    examples: [
      { word: 'event', meaning: '事件' },
      { word: 'invent', meaning: '发明' },
      { word: 'prevent', meaning: '防止' },
      { word: 'adventure', meaning: '冒险' }
    ],
    relatedWords: ['convention', 'avenue', 'revenue', 'advent']
  },
  {
    id: 'root-vert', kind: 'root', symbol: 'vert/vers', meaning: '转',
    origin: '拉丁语 vertere',
    examples: [
      { word: 'convert', meaning: '转换' },
      { word: 'reverse', meaning: '反向' },
      { word: 'universe', meaning: '宇宙' },
      { word: 'advertise', meaning: '广告' }
    ],
    relatedWords: ['diverse', 'version', 'conversation', 'vertical']
  },
  {
    id: 'root-form', kind: 'root', symbol: 'form', meaning: '形状，形式',
    origin: '拉丁语 forma',
    examples: [
      { word: 'information', meaning: '信息' },
      { word: 'transform', meaning: '转变' },
      { word: 'reform', meaning: '改革' },
      { word: 'perform', meaning: '执行' }
    ],
    relatedWords: ['uniform', 'format', 'formula', 'formal']
  },
  {
    id: 'root-duc', kind: 'root', symbol: 'duc/duct', meaning: '引导，带领',
    origin: '拉丁语 ducere',
    examples: [
      { word: 'conduct', meaning: '引导；行为' },
      { word: 'produce', meaning: '生产' },
      { word: 'reduce', meaning: '减少' },
      { word: 'introduce', meaning: '介绍' }
    ],
    relatedWords: ['educate', 'product', 'deduct', 'induct']
  },
  {
    id: 'root-mit', kind: 'root', symbol: 'mit/miss', meaning: '送，发',
    origin: '拉丁语 mittere',
    examples: [
      { word: 'submit', meaning: '提交' },
      { word: 'transmit', meaning: '传输' },
      { word: 'mission', meaning: '任务' },
      { word: 'admit', meaning: '承认' }
    ],
    relatedWords: ['permit', 'missile', 'emit', 'commission']
  },
  {
    id: 'root-pos', kind: 'root', symbol: 'pos/pon', meaning: '放置',
    origin: '拉丁语 ponere',
    examples: [
      { word: 'position', meaning: '位置' },
      { word: 'compose', meaning: '组成' },
      { word: 'expose', meaning: '暴露' },
      { word: 'propose', meaning: '提议' }
    ],
    relatedWords: ['oppose', 'deposit', 'postpone', 'purpose']
  },
  {
    id: 'root-tain', kind: 'root', symbol: 'tain/ten', meaning: '保持，握住',
    origin: '拉丁语 tenere',
    examples: [
      { word: 'maintain', meaning: '维持' },
      { word: 'contain', meaning: '包含' },
      { word: 'obtain', meaning: '获得' },
      { word: 'retain', meaning: '保留' }
    ],
    relatedWords: ['entertain', 'content', 'tenant', 'tenure']
  },
  {
    id: 'root-cap', kind: 'root', symbol: 'cap/cip/ceiv', meaning: '拿，抓；头',
    origin: '拉丁语 capere',
    examples: [
      { word: 'capture', meaning: '捕获' },
      { word: 'receive', meaning: '接收' },
      { word: 'captain', meaning: '队长' },
      { word: 'accept', meaning: '接受' }
    ],
    relatedWords: ['concept', 'deceive', 'perceive', 'capacity']
  },
  {
    id: 'root-sens', kind: 'root', symbol: 'sens/sent', meaning: '感觉',
    origin: '拉丁语 sentire',
    examples: [
      { word: 'sense', meaning: '感觉' },
      { word: 'sensitive', meaning: '敏感的' },
      { word: 'sentiment', meaning: '情感' },
      { word: 'consent', meaning: '同意' }
    ],
    relatedWords: ['sensible', 'sensor', 'consensus', 'resent']
  }
]

export const rootsAffixesByKind = (kind: RootAffixKind): RootAffixEntry[] => {
  if (kind === 'prefix') return prefixes
  if (kind === 'suffix') return suffixes
  return roots
}
