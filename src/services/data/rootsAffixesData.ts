import type { RootAffixEntry } from '@/types'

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
    relatedWords: ['telecommunication', 'teleport', 'teleconference', 'telepathy']
  },
  {
    id: 'pre-sub', kind: 'prefix', symbol: 'sub-', meaning: '在...下面，次级',
    origin: '拉丁语',
    examples: [
      { word: 'subway', meaning: '地铁' },
      { word: 'submarine', meaning: '潜水艇' },
      { word: 'subtract', meaning: '减去' },
      { word: 'submit', meaning: '提交' }
    ],
    relatedWords: ['subscribe', 'substitute', 'submerge', 'subtitle']
  },
  {
    id: 'pre-trans', kind: 'prefix', symbol: 'trans-', meaning: '跨越，转移',
    origin: '拉丁语',
    examples: [
      { word: 'transport', meaning: '运输' },
      { word: 'transfer', meaning: '转移' },
      { word: 'translate', meaning: '翻译' },
      { word: 'transform', meaning: '转变' }
    ],
    relatedWords: ['transparent', 'transmission', 'transmit', 'transaction']
  },
  {
    id: 'pre-over', kind: 'prefix', symbol: 'over-', meaning: '过度，在上',
    origin: '古英语',
    examples: [
      { word: 'overcome', meaning: '克服' },
      { word: 'overlook', meaning: '忽视' },
      { word: 'overseas', meaning: '海外' },
      { word: 'overflow', meaning: '溢出' }
    ],
    relatedWords: ['overestimate', 'overseer', 'overthrow', 'overwhelm']
  },
  {
    id: 'pre-under', kind: 'prefix', symbol: 'under-', meaning: '在下，不足',
    origin: '古英语',
    examples: [
      { word: 'understand', meaning: '理解' },
      { word: 'underground', meaning: '地下' },
      { word: 'underline', meaning: '下划线' },
      { word: 'underestimate', meaning: '低估' }
    ],
    relatedWords: ['undertake', 'underwear', 'underground', 'undergo']
  },
  {
    id: 'pre-super', kind: 'prefix', symbol: 'super-', meaning: '超级，在上',
    origin: '拉丁语',
    examples: [
      { word: 'superman', meaning: '超人' },
      { word: 'supermarket', meaning: '超市' },
      { word: 'superior', meaning: '优越的' },
      { word: 'supervise', meaning: '监督' }
    ],
    relatedWords: ['supernatural', 'superstar', 'supervise', 'superfluous']
  },
  {
    id: 'pre-ex', kind: 'prefix', symbol: 'ex-', meaning: '前，出，外',
    origin: '拉丁语',
    examples: [
      { word: 'export', meaning: '出口' },
      { word: 'exclude', meaning: '排除' },
      { word: 'exit', meaning: '出口' },
      { word: 'express', meaning: '表达' }
    ],
    relatedWords: ['extend', 'expand', 'explore', 'export']
  },
  {
    id: 'pre-in', kind: 'prefix', symbol: 'in-/im-', meaning: '进入，向内',
    origin: '拉丁语',
    examples: [
      { word: 'include', meaning: '包括' },
      { word: 'inside', meaning: '里面' },
      { word: 'input', meaning: '输入' },
      { word: 'insert', meaning: '插入' }
    ],
    relatedWords: ['involve', 'invest', 'invite', 'install']
  },
  {
    id: 'pre-out', kind: 'prefix', symbol: 'out-', meaning: '外，超过',
    origin: '古英语',
    examples: [
      { word: 'outside', meaning: '外面' },
      { word: 'output', meaning: '输出' },
      { word: 'outdoor', meaning: '户外' },
      { word: 'outstanding', meaning: '杰出的' }
    ],
    relatedWords: ['outcome', 'outbreak', 'outperform', 'outlook']
  },
  {
    id: 'pre-de', kind: 'prefix', symbol: 'de-', meaning: '向下，去除',
    origin: '拉丁语',
    examples: [
      { word: 'decrease', meaning: '减少' },
      { word: 'describe', meaning: '描述' },
      { word: 'destroy', meaning: '破坏' },
      { word: 'develop', meaning: '发展' }
    ],
    relatedWords: ['declare', 'decline', 'decode', 'depart']
  },
  {
    id: 'pre-pro', kind: 'prefix', symbol: 'pro-', meaning: '向前，支持',
    origin: '拉丁语',
    examples: [
      { word: 'progress', meaning: '进步' },
      { word: 'produce', meaning: '生产' },
      { word: 'protect', meaning: '保护' },
      { word: 'promise', meaning: '承诺' }
    ],
    relatedWords: ['promote', 'propose', 'provide', 'profit']
  },
  {
    id: 'pre-auto', kind: 'prefix', symbol: 'auto-', meaning: '自己，自动',
    origin: '希腊语',
    examples: [
      { word: 'automatic', meaning: '自动的' },
      { word: 'automobile', meaning: '汽车' },
      { word: 'autobiography', meaning: '自传' },
      { word: 'automatic', meaning: '自动的' }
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
  },
  {
    id: 'pre-de', kind: 'prefix', symbol: 'de-', meaning: '向下，离开',
    origin: '拉丁语',
    examples: [
      { word: 'descend', meaning: '下降' },
      { word: 'depend', meaning: '依赖' },
      { word: 'deposit', meaning: '存款' },
      { word: 'derive', meaning: '派生' }
    ],
    relatedWords: ['describe', 'destroy', 'demonstrate', 'depress']
  },
  {
    id: 'pre-dis', kind: 'prefix', symbol: 'dis-', meaning: '分离，否定',
    origin: '拉丁语',
    examples: [
      { word: 'divide', meaning: '分开' },
      { word: 'differ', meaning: '不同' },
      { word: 'digest', meaning: '消化' },
      { word: 'disappear', meaning: '消失' }
    ],
    relatedWords: ['discovery', 'disconnect', 'disorder', 'dispute']
  },
  {
    id: 'pre-trans', kind: 'prefix', symbol: 'trans-', meaning: '穿过，转变',
    origin: '拉丁语',
    examples: [
      { word: 'travel', meaning: '旅行' },
      { word: 'transfer', meaning: '转移' },
      { word: 'transform', meaning: '转变' },
      { word: 'translate', meaning: '翻译' }
    ],
    relatedWords: ['transport', 'transparent', 'transmission', 'transmit']
  },
  {
    id: 'pre-multi', kind: 'prefix', symbol: 'multi-', meaning: '多',
    origin: '拉丁语',
    examples: [
      { word: 'multiply', meaning: '乘法' },
      { word: 'multiple', meaning: '多个的' },
      { word: 'multimedia', meaning: '多媒体' },
      { word: 'multicultural', meaning: '多元文化的' }
    ],
    relatedWords: ['multiply', 'multinational', 'multitask', 'multiply']
  },
  {
    id: 'pre-semi', kind: 'prefix', symbol: 'semi-', meaning: '半',
    origin: '拉丁语',
    examples: [
      { word: 'semicircle', meaning: '半圆' },
      { word: 'semiautomatic', meaning: '半自动的' },
      { word: 'semifinal', meaning: '半决赛' },
      { word: 'semiconductor', meaning: '半导体' }
    ],
    relatedWords: ['semicolon', 'semitransparent', 'semiannual', 'semiprecious']
  },
  {
    id: 'pre-mono', kind: 'prefix', symbol: 'mono-', meaning: '单一',
    origin: '希腊语',
    examples: [
      { word: 'monkey', meaning: '猴子' },
      { word: 'monologue', meaning: '独白' },
      { word: 'monopoly', meaning: '垄断' },
      { word: 'monotone', meaning: '单调' }
    ],
    relatedWords: ['monotone', 'monarch', 'monastery', 'monograph']
  },
  {
    id: 'pre-anti', kind: 'prefix', symbol: 'anti-', meaning: '反对，对抗',
    origin: '希腊语',
    examples: [
      { word: 'antiwar', meaning: '反战的' },
      { word: 'antibody', meaning: '抗体' },
      { word: 'antibiotic', meaning: '抗生素' },
      { word: 'antisocial', meaning: '反社会的' }
    ],
    relatedWords: ['antivirus', 'antihero', 'antidote', 'antipathy']
  },
  {
    id: 'pre-non', kind: 'prefix', symbol: 'non-', meaning: '非，不',
    origin: '拉丁语',
    examples: [
      { word: 'nonprofit', meaning: '非营利的' },
      { word: 'nonsense', meaning: '胡说' },
      { word: 'nonviolent', meaning: '非暴力的' },
      { word: 'nonfiction', meaning: '非虚构的' }
    ],
    relatedWords: ['nonstop', 'noncompliance', 'nonrefundable', 'nonverbal']
  },
  {
    id: 'pre-micro', kind: 'prefix', symbol: 'micro-', meaning: '微小',
    origin: '希腊语',
    examples: [
      { word: 'microscope', meaning: '显微镜' },
      { word: 'microphone', meaning: '麦克风' },
      { word: 'microbe', meaning: '微生物' },
      { word: 'microchip', meaning: '微芯片' }
    ],
    relatedWords: ['microwave', 'microeconomics', 'microorganism', 'microscopic']
  },
  {
    id: 'pre-macro', kind: 'prefix', symbol: 'macro-', meaning: '宏大',
    origin: '希腊语',
    examples: [
      { word: 'macroscopic', meaning: '宏观的' },
      { word: 'macroeconomics', meaning: '宏观经济学' },
      { word: 'macrocosm', meaning: '宏观世界' },
      { word: 'macroscopic', meaning: '宏观的' }
    ],
    relatedWords: ['macroscopic', 'macrocosm', 'macronutrient', 'macrostructure']
  },
  {
    id: 'pre-inter', kind: 'prefix', symbol: 'inter-', meaning: '相互，之间',
    origin: '拉丁语',
    examples: [
      { word: 'internet', meaning: '互联网' },
      { word: 'international', meaning: '国际的' },
      { word: 'interview', meaning: '面试' },
      { word: 'interact', meaning: '互动' }
    ],
    relatedWords: ['interrupt', 'intermediate', 'interior', 'interface']
  },
  {
    id: 'pre-ex', kind: 'prefix', symbol: 'ex-', meaning: '以前的',
    origin: '拉丁语',
    examples: [
      { word: 'excellent', meaning: '优秀的' },
      { word: 'example', meaning: '例子' },
      { word: 'exit', meaning: '出口' },
      { word: 'export', meaning: '出口' }
    ],
    relatedWords: ['exclude', 'expel', 'expire', 'explain']
  },
  {
    id: 'pre-anti', kind: 'prefix', symbol: 'anti-', meaning: '反对',
    origin: '希腊语',
    examples: [
      { word: 'antisocial', meaning: '反社会的' },
      { word: 'antivirus', meaning: '抗病毒' },
      { word: 'antibody', meaning: '抗体' },
      { word: 'antibiotic', meaning: '抗生素' }
    ],
    relatedWords: ['antidote', 'antipathy', 'antiwar', 'antihero']
  },
  {
    id: 'pre-auto', kind: 'prefix', symbol: 'auto-', meaning: '自己',
    origin: '希腊语',
    examples: [
      { word: 'automatic', meaning: '自动的' },
      { word: 'automobile', meaning: '汽车' },
      { word: 'autonomy', meaning: '自治' },
      { word: 'autograph', meaning: '亲笔签名' }
    ],
    relatedWords: ['autobiography', 'autonomous', 'autopilot', 'autotransform']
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
    id: 'suf-able', kind: 'suffix', symbol: '-able/-ible', meaning: '能够...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'comfortable', meaning: '舒适的' },
      { word: 'visible', meaning: '可见的' },
      { word: 'possible', meaning: '可能的' },
      { word: 'available', meaning: '可用的' }
    ],
    relatedWords: ['capable', 'reasonable', 'valuable', 'acceptable']
  },
  {
    id: 'suf-ful', kind: 'suffix', symbol: '-ful', meaning: '充满...的（形容词）',
    origin: '古英语',
    examples: [
      { word: 'beautiful', meaning: '美丽的' },
      { word: 'careful', meaning: '小心的' },
      { word: 'helpful', meaning: '有帮助的' },
      { word: 'wonderful', meaning: '精彩的' }
    ],
    relatedWords: ['powerful', 'grateful', 'peaceful', 'colorful']
  },
  {
    id: 'suf-less', kind: 'suffix', symbol: '-less', meaning: '没有...的（形容词）',
    origin: '古英语',
    examples: [
      { word: 'hopeless', meaning: '无望的' },
      { word: 'careless', meaning: '粗心的' },
      { word: 'homeless', meaning: '无家可归的' },
      { word: 'endless', meaning: '无尽的' }
    ],
    relatedWords: ['useless', 'helpless', 'fearless', 'motionless']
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
  },
  {
    id: 'suf-dom', kind: 'suffix', symbol: '-dom', meaning: '...状态、领域（名词）',
    origin: '古英语',
    examples: [
      { word: 'freedom', meaning: '自由' },
      { word: 'kingdom', meaning: '王国' },
      { word: 'wisdom', meaning: '智慧' },
      { word: 'boredom', meaning: '无聊' }
    ],
    relatedWords: ['random', 'kingdom', 'earldom', 'duchy']
  },
  {
    id: 'suf-hood', kind: 'suffix', symbol: '-hood', meaning: '...状态、时期（名词）',
    origin: '古英语',
    examples: [
      { word: 'childhood', meaning: '童年' },
      { word: 'neighborhood', meaning: '邻里' },
      { word: 'brotherhood', meaning: '兄弟情谊' },
      { word: 'motherhood', meaning: '母亲身份' }
    ],
    relatedWords: ['fatherhood', 'sisterhood', 'likelihood', 'falsehood']
  },
  {
    id: 'suf-ward', kind: 'suffix', symbol: '-ward(s)', meaning: '向...方向',
    origin: '古英语',
    examples: [
      { word: 'forward', meaning: '向前' },
      { word: 'backward', meaning: '向后' },
      { word: 'upward', meaning: '向上' },
      { word: 'downward', meaning: '向下' }
    ],
    relatedWords: ['inward', 'outward', 'toward', 'afterward']
  },
  {
    id: 'suf-ful', kind: 'suffix', symbol: '-ful', meaning: '充满...',
    origin: '古英语',
    examples: [
      { word: 'handful', meaning: '一把' },
      { word: 'mouthful', meaning: '一口' },
      { word: 'cupful', meaning: '一杯' },
      { word: 'bucketful', meaning: '一桶' }
    ],
    relatedWords: ['spoonful', 'bagful', 'boxful', 'basketful']
  },
  {
    id: 'suf-ive', kind: 'suffix', symbol: '-ive', meaning: '有...性质的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'active', meaning: '活跃的' },
      { word: 'creative', meaning: '有创造力的' },
      { word: 'attractive', meaning: '有吸引力的' },
      { word: 'effective', meaning: '有效的' }
    ],
    relatedWords: ['positive', 'negative', 'impressive', 'expensive']
  },
  {
    id: 'suf-al', kind: 'suffix', symbol: '-al', meaning: '...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'natural', meaning: '自然的' },
      { word: 'national', meaning: '国家的' },
      { word: 'personal', meaning: '个人的' },
      { word: 'musical', meaning: '音乐的' }
    ],
    relatedWords: ['special', 'general', 'central', 'formal']
  },
  {
    id: 'suf-ous', kind: 'suffix', symbol: '-ous/-ious', meaning: '充满...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'famous', meaning: '著名的' },
      { word: 'dangerous', meaning: '危险的' },
      { word: 'curious', meaning: '好奇的' },
      { word: 'serious', meaning: '严肃的' }
    ],
    relatedWords: ['various', 'obvious', 'previous', 'nervous']
  },
  {
    id: 'suf-y', kind: 'suffix', symbol: '-y', meaning: '有...特征的（形容词）',
    origin: '古英语',
    examples: [
      { word: 'happy', meaning: '快乐的' },
      { word: 'sunny', meaning: '阳光明媚的' },
      { word: 'funny', meaning: '有趣的' },
      { word: 'lucky', meaning: '幸运的' }
    ],
    relatedWords: ['rainy', 'windy', 'snowy', 'cloudy']
  },
  {
    id: 'suf-er', kind: 'suffix', symbol: '-er', meaning: '比较级',
    origin: '古英语',
    examples: [
      { word: 'bigger', meaning: '更大的' },
      { word: 'happier', meaning: '更快乐的' },
      { word: 'faster', meaning: '更快的' },
      { word: 'smarter', meaning: '更聪明的' }
    ],
    relatedWords: ['smaller', 'longer', 'shorter', 'older']
  },
  {
    id: 'suf-est', kind: 'suffix', symbol: '-est', meaning: '最高级',
    origin: '古英语',
    examples: [
      { word: 'biggest', meaning: '最大的' },
      { word: 'happiest', meaning: '最快乐的' },
      { word: 'fastest', meaning: '最快的' },
      { word: 'smartest', meaning: '最聪明的' }
    ],
    relatedWords: ['smallest', 'longest', 'shortest', 'oldest']
  },
  {
    id: 'suf-ing', kind: 'suffix', symbol: '-ing', meaning: '进行中（动词现在分词）',
    origin: '古英语',
    examples: [
      { word: 'running', meaning: '跑' },
      { word: 'reading', meaning: '读' },
      { word: 'writing', meaning: '写' },
      { word: 'playing', meaning: '玩' }
    ],
    relatedWords: ['working', 'studying', 'teaching', 'learning']
  },
  {
    id: 'suf-ed', kind: 'suffix', symbol: '-ed', meaning: '已完成（动词过去分词）',
    origin: '古英语',
    examples: [
      { word: 'worked', meaning: '工作过' },
      { word: 'studied', meaning: '学习过' },
      { word: 'taught', meaning: '教过' },
      { word: 'learned', meaning: '学习过' }
    ],
    relatedWords: ['finished', 'started', 'completed', 'achieved']
  },
  {
    id: 'suf-ure', kind: 'suffix', symbol: '-ure', meaning: '行为、结果（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'nature', meaning: '自然' },
      { word: 'culture', meaning: '文化' },
      { word: 'structure', meaning: '结构' },
      { word: 'picture', meaning: '图片' }
    ],
    relatedWords: ['future', 'capture', 'feature', 'measure']
  },
  {
    id: 'suf-age', kind: 'suffix', symbol: '-age', meaning: '集合、状态（名词）',
    origin: '法语',
    examples: [
      { word: 'storage', meaning: '存储' },
      { word: 'message', meaning: '消息' },
      { word: 'package', meaning: '包裹' },
      { word: 'percentage', meaning: '百分比' }
    ],
    relatedWords: ['village', 'cottage', 'heritage', 'breakage']
  },
  {
    id: 'suf-ity', kind: 'suffix', symbol: '-ity', meaning: '性质、状态（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'activity', meaning: '活动' },
      { word: 'quality', meaning: '质量' },
      { word: 'reality', meaning: '现实' },
      { word: 'ability', meaning: '能力' }
    ],
    relatedWords: ['possibility', 'university', 'society', 'security']
  },
  {
    id: 'suf-ion', kind: 'suffix', symbol: '-ion', meaning: '动作、状态（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'opinion', meaning: '意见' },
      { word: 'union', meaning: '联合' },
      { word: 'action', meaning: '行动' },
      { word: 'education', meaning: '教育' }
    ],
    relatedWords: ['attention', 'decision', 'information', 'solution']
  },
  {
    id: 'suf-ance', kind: 'suffix', symbol: '-ance/-ence', meaning: '状态、性质（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'importance', meaning: '重要性' },
      { word: 'difference', meaning: '差异' },
      { word: 'silence', meaning: '沉默' },
      { word: 'presence', meaning: '存在' }
    ],
    relatedWords: ['confidence', 'patience', 'experience', 'reference']
  },
  {
    id: 'suf-ment', kind: 'suffix', symbol: '-ment', meaning: '行为、结果（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'development', meaning: '发展' },
      { word: 'government', meaning: '政府' },
      { word: 'movement', meaning: '运动' },
      { word: 'agreement', meaning: '协议' }
    ],
    relatedWords: ['treatment', 'environment', 'management', 'achievement']
  },
  {
    id: 'suf-or', kind: 'suffix', symbol: '-or', meaning: '做...的人（名词）',
    origin: '拉丁语',
    examples: [
      { word: 'actor', meaning: '演员' },
      { word: 'doctor', meaning: '医生' },
      { word: 'professor', meaning: '教授' },
      { word: 'visitor', meaning: '访客' }
    ],
    relatedWords: ['inventor', 'conductor', 'director', 'instructor']
  },
  {
    id: 'suf-ess', kind: 'suffix', symbol: '-ess', meaning: '女性（名词）',
    origin: '拉丁语/法语',
    examples: [
      { word: 'actress', meaning: '女演员' },
      { word: 'princess', meaning: '公主' },
      { word: 'waitress', meaning: '女服务员' },
      { word: 'hostess', meaning: '女主人' }
    ],
    relatedWords: ['mistress', 'lioness', 'duchess', 'empress']
  },
  {
    id: 'suf-ism', kind: 'suffix', symbol: '-ism', meaning: '主义、学说（名词）',
    origin: '希腊语',
    examples: [
      { word: 'capitalism', meaning: '资本主义' },
      { word: 'socialism', meaning: '社会主义' },
      { word: 'tourism', meaning: '旅游业' },
      { word: 'journalism', meaning: '新闻业' }
    ],
    relatedWords: ['optimism', 'pessimism', 'criticism', 'realism']
  },
  {
    id: 'suf-ist', kind: 'suffix', symbol: '-ist', meaning: '从事...的人（名词）',
    origin: '希腊语',
    examples: [
      { word: 'scientist', meaning: '科学家' },
      { word: 'artist', meaning: '艺术家' },
      { word: 'pianist', meaning: '钢琴家' },
      { word: 'economist', meaning: '经济学家' }
    ],
    relatedWords: ['journalist', 'specialist', 'tourist', 'novelist']
  },
  {
    id: 'suf-ity', kind: 'suffix', symbol: '-ity', meaning: '...性（名词）',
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
    id: 'suf-ive', kind: 'suffix', symbol: '-ive', meaning: '有...性质的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'active', meaning: '活跃的' },
      { word: 'creative', meaning: '有创造力的' },
      { word: 'attractive', meaning: '有吸引力的' },
      { word: 'effective', meaning: '有效的' }
    ],
    relatedWords: ['positive', 'negative', 'impressive', 'expensive']
  },
  {
    id: 'suf-al', kind: 'suffix', symbol: '-al', meaning: '...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'natural', meaning: '自然的' },
      { word: 'national', meaning: '国家的' },
      { word: 'personal', meaning: '个人的' },
      { word: 'musical', meaning: '音乐的' }
    ],
    relatedWords: ['special', 'general', 'central', 'formal']
  },
  {
    id: 'suf-ous', kind: 'suffix', symbol: '-ous', meaning: '充满...的（形容词）',
    origin: '拉丁语',
    examples: [
      { word: 'famous', meaning: '著名的' },
      { word: 'dangerous', meaning: '危险的' },
      { word: 'curious', meaning: '好奇的' },
      { word: 'serious', meaning: '严肃的' }
    ],
    relatedWords: ['various', 'obvious', 'previous', 'nervous']
  },
  {
    id: 'suf-y', kind: 'suffix', symbol: '-y', meaning: '有...特征的（形容词）',
    origin: '古英语',
    examples: [
      { word: 'happy', meaning: '快乐的' },
      { word: 'sunny', meaning: '阳光明媚的' },
      { word: 'funny', meaning: '有趣的' },
      { word: 'lucky', meaning: '幸运的' }
    ],
    relatedWords: ['rainy', 'windy', 'snowy', 'cloudy']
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
      { word: 'credible', meaning: '可信的' },
      { word: 'incredible', meaning: '难以置信的' },
      { word: 'credential', meaning: '证书' }
    ],
    relatedWords: ['creditor', 'credulous', 'accredit', 'discredit']
  },
  {
    id: 'root-vert', kind: 'root', symbol: 'vert/vers', meaning: '转',
    origin: '拉丁语 vertere',
    examples: [
      { word: 'convert', meaning: '转换' },
      { word: 'revert', meaning: '恢复' },
      { word: 'divert', meaning: '转移' },
      { word: 'reverse', meaning: '相反' }
    ],
    relatedWords: ['invert', 'subvert', 'advertise', 'version']
  },
  {
    id: 'root-mit', kind: 'root', symbol: 'mit/miss', meaning: '送，发',
    origin: '拉丁语 mittere',
    examples: [
      { word: 'submit', meaning: '提交' },
      { word: 'permit', meaning: '允许' },
      { word: 'transmit', meaning: '传输' },
      { word: 'mission', meaning: '任务' }
    ],
    relatedWords: ['admit', 'commit', 'dismiss', 'permission']
  },
  {
    id: 'root-duct', kind: 'root', symbol: 'duct', meaning: '引导',
    origin: '拉丁语 ducere',
    examples: [
      { word: 'conduct', meaning: '行为' },
      { word: 'produce', meaning: '生产' },
      { word: 'introduce', meaning: '介绍' },
      { word: 'reduce', meaning: '减少' }
    ],
    relatedWords: ['deduct', 'educate', 'reproduce', 'product']
  },
  {
    id: 'root-form', kind: 'root', symbol: 'form', meaning: '形式，形状',
    origin: '拉丁语 forma',
    examples: [
      { word: 'inform', meaning: '通知' },
      { word: 'transform', meaning: '转变' },
      { word: 'perform', meaning: '表演' },
      { word: 'reform', meaning: '改革' }
    ],
    relatedWords: ['uniform', 'conform', 'reform', 'inform']
  },
  {
    id: 'root-ject', kind: 'root', symbol: 'ject', meaning: '投，掷',
    origin: '拉丁语 jacere',
    examples: [
      { word: 'project', meaning: '项目' },
      { word: 'inject', meaning: '注射' },
      { word: 'reject', meaning: '拒绝' },
      { word: 'object', meaning: '物体' }
    ],
    relatedWords: ['subject', 'conject', 'eject', 'inject']
  },
  {
    id: 'root-tract', kind: 'root', symbol: 'tract', meaning: '拉，拖',
    origin: '拉丁语 trahere',
    examples: [
      { word: 'attract', meaning: '吸引' },
      { word: 'extract', meaning: '提取' },
      { word: 'contract', meaning: '合同' },
      { word: 'abstract', meaning: '抽象的' }
    ],
    relatedWords: ['distract', 'subtract', 'tractor', 'traction']
  },
  {
    id: 'root-fer', kind: 'root', symbol: 'fer', meaning: '带来，携带',
    origin: '拉丁语 ferre',
    examples: [
      { word: 'transfer', meaning: '转移' },
      { word: 'refer', meaning: '参考' },
      { word: 'prefer', meaning: '更喜欢' },
      { word: 'infer', meaning: '推断' }
    ],
    relatedWords: ['offer', 'suffer', 'differ', 'refer']
  },
  {
    id: 'root-pos', kind: 'root', symbol: 'pos/pon', meaning: '放置',
    origin: '拉丁语 ponere',
    examples: [
      { word: 'position', meaning: '位置' },
      { word: 'compose', meaning: '组成' },
      { word: 'dispose', meaning: '处理' },
      { word: 'propose', meaning: '提议' }
    ],
    relatedWords: ['oppose', 'expose', 'impose', 'suppose']
  },
  {
    id: 'root-cept', kind: 'root', symbol: 'cept/ceiv', meaning: '拿，取',
    origin: '拉丁语 capere',
    examples: [
      { word: 'accept', meaning: '接受' },
      { word: 'except', meaning: '除了' },
      { word: 'receive', meaning: '接收' },
      { word: 'perceive', meaning: '感知' }
    ],
    relatedWords: ['concept', 'deceive', 'conceive', 'intercept']
  },
  {
    id: 'root-clud', kind: 'root', symbol: 'clud/clus', meaning: '关闭',
    origin: '拉丁语 claudere',
    examples: [
      { word: 'include', meaning: '包括' },
      { word: 'exclude', meaning: '排除' },
      { word: 'conclude', meaning: '结束' },
      { word: 'seclude', meaning: '隔离' }
    ],
    relatedWords: ['preclude', 'occlude', 'exclusive', 'conclusive']
  },
  {
    id: 'root-voc', kind: 'root', symbol: 'voc/vok', meaning: '声音，叫',
    origin: '拉丁语 vocare',
    examples: [
      { word: 'vocabulary', meaning: '词汇' },
      { word: 'vocal', meaning: '声音的' },
      { word: 'advocate', meaning: '倡导' },
      { word: 'provoke', meaning: '挑衅' }
    ],
    relatedWords: ['invoke', 'revoke', 'vociferous', 'equivocal']
  },
  {
    id: 'root-cap', kind: 'root', symbol: 'cap/cep/ceiv', meaning: '拿，取',
    origin: '拉丁语 capere',
    examples: [
      { word: 'capture', meaning: '捕获' },
      { word: 'capable', meaning: '有能力的' },
      { word: 'capacity', meaning: '容量' },
      { word: 'accept', meaning: '接受' }
    ],
    relatedWords: ['captivate', 'caption', 'concept', 'inception']
  },
  {
    id: 'root-mem', kind: 'root', symbol: 'mem', meaning: '记忆',
    origin: '拉丁语 memor',
    examples: [
      { word: 'memory', meaning: '记忆' },
      { word: 'remember', meaning: '记住' },
      { word: 'memorial', meaning: '纪念的' },
      { word: 'memorize', meaning: '记住' }
    ],
    relatedWords: ['memoir', 'memorabilia', 'memorandum', 'memorable']
  },
  {
    id: 'root-liber', kind: 'root', symbol: 'liber', meaning: '自由',
    origin: '拉丁语 liber',
    examples: [
      { word: 'liberty', meaning: '自由' },
      { word: 'liberal', meaning: '自由的' },
      { word: 'liberate', meaning: '解放' },
      { word: 'illiberal', meaning: '不自由的' }
    ],
    relatedWords: ['liberation', 'libertarian', 'libertine', 'liberality']
  },
  {
    id: 'root-press', kind: 'root', symbol: 'press', meaning: '压',
    origin: '拉丁语 pressare',
    examples: [
      { word: 'pressure', meaning: '压力' },
      { word: 'express', meaning: '表达' },
      { word: 'impress', meaning: '印象' },
      { word: 'compress', meaning: '压缩' }
    ],
    relatedWords: ['depress', 'suppress', 'oppress', 'repress']
  },
  {
    id: 'root-flu', kind: 'root', symbol: 'flu/flux', meaning: '流动',
    origin: '拉丁语 fluere',
    examples: [
      { word: 'influence', meaning: '影响' },
      { word: 'fluid', meaning: '流体' },
      { word: 'flux', meaning: '流动' },
      { word: 'influx', meaning: '流入' }
    ],
    relatedWords: ['effluent', 'confluence', 'reflux', 'superfluous']
  },
  {
    id: 'root-cid', kind: 'root', symbol: 'cid/cis', meaning: '落下，发生',
    origin: '拉丁语 cadere',
    examples: [
      { word: 'accident', meaning: '事故' },
      { word: 'incident', meaning: '事件' },
      { word: 'decide', meaning: '决定' },
      { word: 'concise', meaning: '简洁的' }
    ],
    relatedWords: ['precise', 'suicide', 'pesticide', 'coincide']
  },
  {
    id: 'root-leg', kind: 'root', symbol: 'leg/lex', meaning: '法律，读',
    origin: '拉丁语 lex',
    examples: [
      { word: 'legal', meaning: '法律的' },
      { word: 'legend', meaning: '传奇' },
      { word: 'legitimate', meaning: '合法的' },
      { word: 'lexical', meaning: '词汇的' }
    ],
    relatedWords: ['illegal', 'privilege', 'legislate', 'legible']
  },
  {
    id: 'root-rupt', kind: 'root', symbol: 'rupt', meaning: '破裂',
    origin: '拉丁语 rumpere',
    examples: [
      { word: 'interrupt', meaning: '打断' },
      { word: 'corrupt', meaning: '腐败的' },
      { word: 'erupt', meaning: '爆发' },
      { word: 'disrupt', meaning: '扰乱' }
    ],
    relatedWords: ['abrupt', 'bankrupt', 'rupture', 'incorruptible']
  },
  {
    id: 'root-scend', kind: 'root', symbol: 'scend/scens', meaning: '爬，攀',
    origin: '拉丁语 scandere',
    examples: [
      { word: 'ascend', meaning: '上升' },
      { word: 'descend', meaning: '下降' },
      { word: 'transcend', meaning: '超越' },
      { word: 'descendant', meaning: '后代' }
    ],
    relatedWords: ['ascendant', 'scenic', 'scandal', 'condescend']
  },
  {
    id: 'root-tend', kind: 'root', symbol: 'tend/tens', meaning: '伸展，趋向',
    origin: '拉丁语 tendere',
    examples: [
      { word: 'extend', meaning: '延伸' },
      { word: 'intend', meaning: '打算' },
      { word: 'attend', meaning: '出席' },
      { word: 'tension', meaning: '紧张' }
    ],
    relatedWords: ['contend', 'pretend', 'tender', 'extensive']
  },
  {
    id: 'root-ven', kind: 'root', symbol: 'ven/vent', meaning: '来',
    origin: '拉丁语 venire',
    examples: [
      { word: 'event', meaning: '事件' },
      { word: 'prevent', meaning: '防止' },
      { word: 'invent', meaning: '发明' },
      { word: 'convention', meaning: '会议' }
    ],
    relatedWords: ['adventure', 'avenue', 'revenue', 'intervention']
  },
  {
    id: 'root-grat', kind: 'root', symbol: 'grat', meaning: '感激，愉快',
    origin: '拉丁语 gratus',
    examples: [
      { word: 'grateful', meaning: '感激的' },
      { word: 'congratulate', meaning: '祝贺' },
      { word: 'gratitude', meaning: '感激' },
      { word: 'gratify', meaning: '使满意' }
    ],
    relatedWords: ['ingrate', 'ingratitude', 'gratuitous', 'gratification']
  },
  {
    id: 'root-am', kind: 'root', symbol: 'am/ami', meaning: '爱',
    origin: '拉丁语 amare',
    examples: [
      { word: 'love', meaning: '爱' },
      { word: 'amateur', meaning: '业余爱好者' },
      { word: 'amiable', meaning: '和蔼的' },
      { word: 'amorous', meaning: '多情的' }
    ],
    relatedWords: ['enamored', 'paramour', 'amity', 'enmity']
  },
  {
    id: 'root-fam', kind: 'root', symbol: 'fam', meaning: '家庭',
    origin: '拉丁语 familia',
    examples: [
      { word: 'family', meaning: '家庭' },
      { word: 'familiar', meaning: '熟悉的' },
      { word: 'fame', meaning: '名声' },
      { word: 'famous', meaning: '著名的' }
    ],
    relatedWords: ['infamous', 'familiarity', 'defame', 'disfame']
  },
  {
    id: 'root-mat', kind: 'root', symbol: 'mat/mater', meaning: '母亲',
    origin: '拉丁语 mater',
    examples: [
      { word: 'mother', meaning: '母亲' },
      { word: 'maternal', meaning: '母亲的' },
      { word: 'material', meaning: '材料' },
      { word: 'matter', meaning: '物质' }
    ],
    relatedWords: ['maternity', 'matriarch', 'matrimony', 'matrix']
  },
  {
    id: 'root-pat', kind: 'root', symbol: 'pat/pater', meaning: '父亲',
    origin: '拉丁语 pater',
    examples: [
      { word: 'father', meaning: '父亲' },
      { word: 'paternal', meaning: '父亲的' },
      { word: 'patriotic', meaning: '爱国的' },
      { word: 'patron', meaning: '赞助人' }
    ],
    relatedWords: ['patrimony', 'patriarch', 'patriot', 'patronize']
  },
  {
    id: 'root-frater', kind: 'root', symbol: 'frater/frat', meaning: '兄弟',
    origin: '拉丁语 frater',
    examples: [
      { word: 'brother', meaning: '兄弟' },
      { word: 'fraternal', meaning: '兄弟般的' },
      { word: 'fraternity', meaning: '兄弟会' },
      { word: 'frat', meaning: '兄弟会成员' }
    ],
    relatedWords: ['fratricide', 'fraternize', 'confraternity']
  },
  {
    id: 'root-sor', kind: 'root', symbol: 'sor/soror', meaning: '姐妹',
    origin: '拉丁语 soror',
    examples: [
      { word: 'sister', meaning: '姐妹' },
      { word: 'sororal', meaning: '姐妹的' },
      { word: 'sorority', meaning: '姐妹会' },
      { word: 'sibling', meaning: '兄弟姐妹' }
    ],
    relatedWords: ['sororicide', 'sororal', 'consort']
  },
  {
    id: 'root-nihil', kind: 'root', symbol: 'nihil', meaning: '无',
    origin: '拉丁语 nihil',
    examples: [
      { word: 'nothing', meaning: '没有' },
      { word: 'nihilism', meaning: '虚无主义' },
      { word: 'annihilate', meaning: '消灭' },
      { word: 'nil', meaning: '零' }
    ],
    relatedWords: ['annihilator', 'nihilist', 'annihilation']
  }
]