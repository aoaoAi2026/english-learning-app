小学初中英语知识宝典 - 完整项目文档 V3.0
项目名称：小学初中英语知识宝典
版本：V3.0（深度完善版）
状态：可立即启动开发
核心原则：沉浸式习得，五步递进，四会均衡，技术赋能，让语言在真实使用中自然生长
一、产品概述
1.1 产品定位
一个网页可访问、手机可安装（APK）、完全离线可用的沉浸式英语学习平台。内容100%覆盖小学三年级至初中九年级课标全部要求，涵盖词汇、语法、听力、口语、阅读、写作六大模块，并整合自然拼读（小学）、音标系统、词根词缀（初中）三大工具。每个知识点遵循"五步语言习得法"，配备多种互动学习卡片、智能语音评测、情景化游戏和自适应练习引擎。不仅让孩子"记住"，更要让孩子"能用"——在真实语境中自然输出。
1.2 目标用户
· 学生（小学3年级-初中9年级）：系统习得英语，从字母启蒙到中考冲刺
· 家长：获得亲子英语互动指南，零基础也能参与辅导
· 教师：获取备课素材、课堂活动方案、分层练习与学情数据
1.3 产品形态
| 形态 | 说明 | 使用场景 |
|------|------|----------|
| 网页版 | 纯静态站点，可部署到GitHub Pages或服务器 | 电脑浏览器访问，PWA可离线 |
| APK版 | Android WebView包装 | 手机安装，完全离线使用 |
| PWA | 网页版支持添加到主屏幕 | 类App体验，无需安装 |
1.4 核心设计理念
1.沉浸式习得：模拟真实语言环境，在情境中学、在用中学，让语言"长"在生活里
2.五步语言习得法：感知→理解→模仿→运用→创造，从输入到输出完整闭环
3.四会能力均衡：听说读写四项技能螺旋发展——以听带说、以读促写、交叉强化
4.语音技术赋能：利用Web Speech API实现语音识别、跟读评测与发音反馈；离线时降级为录音对比模式
5.游戏化词汇攻坚：将背单词转化为8种以上趣味游戏，基于间隔复习算法动态排程
6.分层内容支持：每知识点提供初/中/高三个难度梯度的学习材料
7.全流程可视化：词汇量增长曲线、发音评分趋势、阅读速度追踪、语法掌握度雷达图
8.文化浸润：融入英语国家文化背景知识，让语言学习成为文化探索之旅
二、完整知识体系
2.1 词汇体系（总计约4700词）
2.1.1 年级词汇分布
| 年级 | 词汇量 | 累计 | 话题数量 | 核心能力 |
|------|--------|------|----------|----------|
| 三年级 | 200词 | 200词 | 12个话题 | 日常物品、家庭成员、颜色数字 |
| 四年级 | 300词 | 500词 | 15个话题 | 学校生活、食物饮料、天气季节 |
| 五年级 | 400词 | 900词 | 18个话题 | 兴趣爱好、节日庆典、职业描述 |
| 六年级 | 500词 | 1400词 | 20个话题 | 旅行交通、健康运动、情感表达 |
| 七年级 | 800词 | 2200词 | 25个话题 | 科技媒体、环境保护、社会交往 |
| 八年级 | 1000词 | 3200词 | 28个话题 | 历史文化、经济法律、全球议题 |
| 九年级 | 1500词 | 4700词 | 30个话题 | 学术词汇、抽象概念、中考冲刺 |
2.1.2 话题分类体系（30个话题）
| 话题类别 | 具体话题 |
|----------|----------|
| 个人与家庭 | 个人信息、家庭成员、外貌性格、情感表达 |
| 日常生活 | 日常起居、饮食饮料、服装购物、家务劳动 |
| 学校生活 | 学科课程、校园设施、师生关系、学习用品 |
| 兴趣爱好 | 体育运动、音乐艺术、阅读写作、游戏娱乐 |
| 自然世界 | 动物植物、天气气候、地理地貌、环境保护 |
| 社会交往 | 问候介绍、邀请约会、建议请求、感谢道歉 |
| 健康安全 | 身体部位、疾病就医、安全规则、心理调适 |
| 交通旅行 | 交通工具、方向指路、旅行计划、住宿餐饮 |
| 科技媒体 | 电脑网络、手机应用、社交媒体、科技发展 |
| 文化历史 | 节日庆典、风俗习惯、名人传记、历史文化 |
| 职业经济 | 职业名称、工作场所、金钱管理、消费权益 |
| 全球议题 | 国际合作、和平发展、多元文化、可持续发展 |
2.1.3 词汇分级标签体系
每个单词标注以下属性：
· 难度等级：1-5级（1=最基础高频词，5=学术/抽象词）
· 考试频次：高频/中频/低频（基于中考真题统计）
· 学习阶段：识记/理解/运用/拓展
· 所属话题：30个话题标签
· 词性：名词(可数/不可数)、动词(及物/不及物/不规则)、形容词、副词、代词、介词、连词等
· 拼读特征：规则拼读/不规则/复合词/词根词缀
· 语音难点：特殊发音标注（如th, r, l, v等中国学生难点音）
2.2 语法体系（共88个语法点）
2.2.1 语法知识树
英语语法树
├── 词法 (Morphology) — 45个语法点
│   ├── 名词 — 6个点
│   │   ├── 可数名词单复数（规则变化）
│   │   ├── 可数名词单复数（不规则变化：child-children, foot-feet, mouse-mice）
│   │   ├── 不可数名词与量词（a piece of, a cup of, a bottle of）
│   │   ├── 名词所有格（'s / s' / of 结构）
│   │   ├── 名词修饰名词（复合名词）
│   │   └── 集合名词（family, team 单复数用法）
│   ├── 代词 — 7个点
│   │   ├── 人称代词主格与宾格（I/me, he/him, they/them）
│   │   ├── 物主代词（形容性my/名词性mine 对比）
│   │   ├── 反身代词（myself... 及固定搭配：enjoy oneself, by oneself）
│   │   ├── 指示代词（this/that/these/those 时空远近）
│   │   ├── 不定代词（some/any, many/much, few/little, both/either/neither）
│   │   ├── 疑问代词（who/whom/whose/what/which）
│   │   └── 关系代词（who/whom/which/that 定语从句引导）
│   ├── 动词 — 15个点
│   │   ├── 动词基本形式（原形/三单/现在分词/过去式/过去分词）
│   │   ├── 一般现在时（用法+三单变化规则）
│   │   ├── 现在进行时（用法+现在分词变化规则+非延续动词限制）
│   │   ├── 一般过去时（用法+规则/不规则变化）
│   │   ├── 过去进行时（用法+与一般过去时对比）
│   │   ├── 现在完成时（用法+时间状语：already/yet/ever/never/since/for）
│   │   ├── 过去完成时（用法+与现在完成时对比）
│   │   ├── 一般将来时（will/shall/be going to 区别）
│   │   ├── 将来进行时
│   │   ├── 被动语态（各时态被动语态结构+by短语使用条件）
│   │   ├── 情态动词（can/could/may/might/must/should/will/would/shall/ought to/have to）
│   │   ├── 不定式（to do 作主语/宾语/宾语补足语/定语/状语+疑问词+to do）
│   │   ├── 动名词（doing 作主语/宾语+常见后接动名词的动词：enjoy/finish/mind/suggest）
│   │   ├── 分词（现在分词/过去分词作定语/状语/宾语补足语）
│   │   └── 使役动词与感官动词（make/let/have + 宾 + do; see/hear/watch + 宾 + do/doing）
│   ├── 形容词 — 5个点
│   │   ├── 形容词比较级与最高级（规则变化：-er/-est, more/most）
│   │   ├── 形容词比较级与最高级（不规则变化：good-better-best, bad-worse-worst）
│   │   ├── 形容词顺序（限定词+数量+大小+形状+颜色+来源+材质+用途+名词）
│   │   ├── -ing与-ed形容词区别（interesting/interested, exciting/excited）
│   │   └── 形容词句型（It is + adj + for/of + sb + to do）
│   ├── 副词 — 4个点
│   │   ├── 副词分类（方式/地点/时间/频率/程度）
│   │   ├── 副词比较级与最高级
│   │   ├── 副词在句中的位置（频度副词在be后实义前等规则）
│   │   └── 易混副词辨析（hard/hardly, late/lately, near/nearly, high/highly）
│   ├── 数词 — 3个点
│   │   ├── 基数词与序数词
│   │   ├── 分数、小数、百分数表达
│   │   └── 时间、日期、编号表达
│   ├── 冠词 — 3个点
│   │   ├── 不定冠词（a/an 用法+区别）
│   │   ├── 定冠词（the 的用法：特指/独一无二/序数词前/乐器前等）
│   │   └── 零冠词（三餐/球类/学科/节假日/专有名词前不加冠词）
│   ├── 介词 — 5个点
│   │   ├── 时间介词（at/in/on/for/since/during/until/by）
│   │   ├── 地点介词（at/in/on/above/over/under/below/between/among）
│   │   ├── 方向介词（to/toward/into/onto/through/across/along）
│   │   ├── 方式介词（by/with/in/on 交通工具与工具表达）
│   │   └── 介词固定搭配（动词+介词/形容词+介词/名词+介词）
│   └── 连词 — 2个点
│       ├── 并列连词（and/but/or/so/for/nor/yet）
│       └── 从属连词（because/since/although/if/when/while/until/unless/as soon as）
└── 句法 (Syntax) — 43个语法点
    ├── 句子成分与基本句型 — 8个点
    │   ├── 主语与谓语
    │   ├── 宾语（直接宾语/间接宾语/介词宾语）
    │   ├── 表语与系动词（be/become/get/look/sound/smell/taste/feel/seem）
    │   ├── 定语（前置定语/后置定语/定语从句）
    │   ├── 状语（时间/地点/原因/目的/结果/条件/让步/方式/程度/伴随）
    │   ├── 宾语补足语
    │   ├── 五种基本句型（S+V, S+V+O, S+V+P, S+V+IO+DO, S+V+O+OC）
    │   └── There be 句型（各种时态+与have区别）
    ├── 疑问句 — 6个点
    │   ├── 一般疑问句（be/助动词/情态动词提前）
    │   ├── 特殊疑问句（wh-词+一般疑问句语序）
    │   ├── 选择疑问句
    │   ├── 反意疑问句（前肯后否/前否后肯+特殊规则：Let's用shall we, 祈使句用will you）
    │   ├── 否定疑问句（表惊讶/建议/邀请）
    │   └── 间接疑问句（I wonder what he is doing. 陈述语序）
    ├── 否定句 — 3个点
    │   ├── 基本否定（not/never/no）
    │   ├── 部分否定与全部否定（all...not / none）
    │   └── 双重否定（not...without, can't...but 表肯定强调）
    ├── 祈使句 — 2个点
    │   ├── 肯定祈使句（Do型/Be型/Let型）
    │   └── 否定祈使句与委婉祈使句（Don't... / No+doing / Would you please...）
    ├── 感叹句 — 2个点
    │   ├── What感叹句（What + a/an + 形+名+主+谓!）
    │   └── How感叹句（How + 形/副 + 主+谓!）
    ├── 并列句 — 2个点
    │   ├── 并列关系（and, both...and, not only...but also）
    │   └── 转折/选择/因果（but/yet/however, or/either...or, so/for/therefore）
    ├── 复合句 — 15个点
    │   ├── 宾语从句 — 4个点
    │   │   ├── that引导（that可省略的情况+否定转移：I don't think he is right.）
    │   │   ├── whether/if引导（区别：whether可与or not连用，if不能）
    │   │   ├── wh-词引导
    │   │   └── 宾语从句的时态呼应（主句过去时，从句用相应过去时态）
    │   ├── 状语从句 — 8个点
    │   │   ├── 时间状语从句（when/while/as/after/before/since/until/as soon as/by the time）
    │   │   ├── 条件状语从句（if/unless/as long as/once+主将从现规则）
    │   │   ├── 原因状语从句（because/since/as/now that）
    │   │   ├── 目的状语从句（so that/in order that）
    │   │   ├── 结果状语从句（so...that/such...that）
    │   │   ├── 让步状语从句（although/though/even though/even if/while）
    │   │   ├── 方式状语从句（as/like/as if/as though）
    │   │   └── 比较状语从句（as...as/not so...as/than/the more...the more）
    │   └── 定语从句 — 3个点
    │       ├── 关系代词引导（who/whom/whose/which/that+选择规则：人/物/限定/非限定）
    │       ├── 关系副词引导（when/where/why）
    │       └── 限定性与非限定性定语从句（逗号+which指代整个主句）
    ├── 特殊句型 — 5个点
    │   ├── 强调句（It is/was...that/who... 强调谓语用do/does/did）
    │   ├── 倒装句（完全倒装：here/there/out/in+谓语+主语；部分倒装：否定词放句首+助动词+主语+谓语）
    │   ├── 省略句（上下文省略/比较状语从句省略/不定式省略）
    │   ├── 虚拟语气（if虚拟条件句：与现在/过去/将来事实相反；wish/as if后的虚拟）
    │   └── 直接引语与间接引语（时态倒退规则+人称/时间状语/地点状语变化）

2.3 语音体系
2.3.1 自然拼读体系（小学3-5年级，共30条规则）
| 阶段 | 内容 | 规则数 | 例词 |
|------|------|--------|------|
| Level 1 | 26个字母基本发音 | 26个 | a-apple, b-book, c-cat |
| Level 2 | 短元音 CVC结构 | 5组 | cat, bed, pig, dog, sun |
| Level 3 | 长元音 Magic E | 5组 | cake, bike, nose, tube, these |
| Level 4 | 辅音组合 | 8组 | sh, ch, th, wh, ph, bl, cr, st |
| Level 5 | 元音组合 | 8组 | ai, ea, oa, oo, ou, ow, oi, aw |
| Level 6 | 特殊规则 | 5组 | igh, dge, tch, ck, wr |
2.3.2 国际音标体系（小学6年级-初中）
| 类别 | 音标 | 数量 |
|------|------|------|
| 单元音（前） | /iː/ /ɪ/ /e/ /æ/ | 4个 |
| 单元音（中） | /ɜː/ /ə/ /ʌ/ | 3个 |
| 单元音（后） | /uː/ /ʊ/ /ɔː/ /ɒ/ /ɑː/ | 5个 |
| 双元音 | /eɪ/ /aɪ/ /ɔɪ/ /əʊ/ /aʊ/ /ɪə/ /eə/ /ʊə/ | 8个 |
| 清辅音 | /p/ /t/ /k/ /f/ /θ/ /s/ /ʃ/ /tʃ/ /tr/ /ts/ /h/ | 11个 |
| 浊辅音 | /b/ /d/ /g/ /v/ /ð/ /z/ /ʒ/ /dʒ/ /dr/ /dz/ /r/ | 11个 |
| 鼻音/半元音/边音 | /m/ /n/ /ŋ/ /w/ /j/ /l/ | 6个 |
2.3.3 中国学生语音难点专项训练
| 难点 | 涉及音标 | 专项训练方法 |
|------|----------|--------------|
| 长短元音混淆 | /iː/ vs /ɪ/, /uː/ vs /ʊ/, /ɔː/ vs /ɒ/ | 最小对立词对比（sheep/ship, pool/pull, sport/spot） |
| /θ/ /ð/ 舌齿音 | /θ/ /ð/ | 口型动画+舌位示意+例词反复对比（thin/this, thank/that） |
| /v/ vs /w/ | /v/ /w/ | 上齿接触下唇 vs 双唇圆拢对比（very/well, vest/west） |
| /r/ 卷舌音 | /r/ | 舌尖不触上颚，自然卷起（red, right, around） |
| /l/ 清晰/模糊 | /l/ | 词首清晰l（light）vs 词尾模糊l（pull, table, milk） |
| 鼻音结尾 | /m/ /n/ /ŋ/ | 三组对比（sum/sun/sung, rim/rin/ring） |
| 双元音滑动不足 | /eɪ/ /aɪ/ /əʊ/ | 滑动轨迹可视化+慢速到常速梯度练习 |
| 辅音群 | /str/ /spr/ /spl/ | 逐音拆分+合并加速（street, spring, splash） |
| 失去爆破 | /p/ /t/ /k/ + 辅音 | 不完全爆破规则+例句示范（a big cat, good time, stop talking） |
| 连读 | 辅音+元音, r音连读 | 规则讲解+逐句标注+跟读模仿（look at, there is, go out） |
2.4 词根词缀体系（初中7-9年级）
2.4.1 前缀（20个）
| 前缀 | 含义 | 例词 | 年级 |
|------|------|------|------|
| un- | 不，相反 | unhappy, unable, uncomfortable | 七上 |
| re- | 再，重新 | return, review, rebuild | 七上 |
| dis- | 不，相反 | disagree, dislike, disappear | 七上 |
| im-/in-/ir-/il- | 不，进入 | impossible, incorrect, irregular, illegal | 七下 |
| pre- | 在……之前 | preview, predict, prepare | 七下 |
| mis- | 错误 | mistake, misunderstand, mislead | 七下 |
| en-/em- | 使…… | enable, encourage, empower | 八上 |
| inter- | 在……之间 | internet, international, interview | 八上 |
| tele- | 远距离 | telephone, television, telescope | 八上 |
| trans- | 跨越，转变 | transport, translate, transform | 八下 |
| sub- | 在……下面 | subway, submarine, subtitle | 八下 |
| super- | 超级，在上 | supermarket, superstar, supervise | 八下 |
| multi- | 多个 | multimedia, multiply, multinational | 八下 |
| over- | 过度，在上 | overthink, overweight, overlook | 九上 |
| under- | 不足，在下 | underestimate, underground, underline | 九上 |
| semi- | 一半 | semicircle, semifinal, semiconductor | 九上 |
| anti- | 反对 | anti-war, antisocial, antibiotic | 九上 |
| auto- | 自己，自动 | automatic, automobile, autobiography | 九下 |
| bi- | 两个 | bicycle, bilingual, bimonthly | 九下 |
| co-/con-/com- | 共同 | cooperate, connect, combine | 九下 |
2.4.2 后缀（15个）
| 后缀 | 词性 | 含义 | 例词 |
|------|------|------|------|
| -er/-or | 名词 | 做……的人/物 | teacher, actor, computer |
| -tion/-sion | 名词 | 动作/状态 | education, decision, invention |
| -ness | 名词 | 性质/状态 | happiness, kindness, darkness |
| -ment | 名词 | 动作/结果 | development, agreement, movement |
| -ist | 名词 | ……家/主义者 | scientist, artist, tourist |
| -ful | 形容词 | 充满……的 | beautiful, helpful, colorful |
| -less | 形容词 | 没有……的 | careless, homeless, endless |
| -able/-ible | 形容词 | 可……的 | comfortable, possible, reasonable |
| -ous | 形容词 | 有……性质的 | dangerous, famous, nervous |
| -ive | 形容词 | 有……倾向的 | active, creative, expensive |
| -al | 形容词 | ……的 | personal, national, traditional |
| -ly | 副词 | ……地 | quickly, carefully, happily |
| -ize/-ise | 动词 | 使……化 | realize, organize, modernize |
| -en | 动词 | 使成为 | strengthen, shorten, widen |
| -ship | 名词 | 身份/关系/状态 | friendship, leadership, relationship |
2.4.3 词根（30个）
| 词根 | 含义 | 例词族 |
|------|------|--------|
| dict | 说 | dictate, predict, dictionary, contradict |
| spect | 看 | inspect, respect, spectacle, perspective |
| port | 搬运 | transport, import, export, portable |
| struct | 建造 | construct, structure, instruct, destruction |
| scrib/script | 写 | describe, prescribe, manuscript, description |
| audio/audit | 听 | audience, auditorium, audio, audition |
| vis/vid | 看见 | visible, vision, video, evidence |
| ped | 脚 | pedestrian, pedal, pedestal, expedition |
| manu/man | 手 | manual, manuscript, manipulate, manufacture |
| graph/gram | 写/画 | photograph, telegram, biography, grammar |
| phon | 声音 | telephone, microphone, symphony, phonics |
| bio | 生命 | biology, biography, antibiotic, biochemistry |
| geo | 土地 | geography, geology, geometry, geophysics |
| aqua/aqui | 水 | aquarium, aquatic, aqueduct, aquifer |
| chron | 时间 | chronic, chronicle, chronological, synchronize |
| therm | 热 | thermal, thermometer, thermostat, hypothermia |
| cred | 相信 | credit, incredible, credentials, credibility |
| fact/fect | 做/制造 | factory, manufacture, effect, perfect |
| ject | 投掷 | project, inject, reject, subject |
| rupt | 打破 | interrupt, erupt, bankrupt, corrupt |
| tract | 拉/拖 | tractor, attract, contract, extract |
| ven/vent | 来 | invent, prevent, adventure, convenient |
| vert/vers | 转 | convert, reverse, version, advertisement |
| form | 形状 | transform, reform, uniform, formula |
| duc/duct | 引导 | produce, introduce, conduct, educate |
| mit/miss | 发送 | transmit, mission, permit, dismiss |
| pos/posit | 放置 | position, compose, deposit, opposite |
| tain/ten | 持有 | contain, maintain, obtain, retain |
| cap/capt | 拿/抓 | capture, capacity, capable, capsule |
| sens/sent | 感觉 | sense, sensitive, consent, sentiment |
三、技术架构
3.1 技术栈
| 层次 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 前端框架 | Vue 3 | 3.4+ | Composition API + <script setup> |
| 语言 | TypeScript | 5.x | 类型安全 |
| 构建工具 | Vite | 5.x | 快速构建 |
| 路由 | Vue Router | 4.x | Hash模式 |
| 状态管理 | Pinia | 2.x | 按模块拆分Store |
| 语音识别 | Web Speech API | — | Chrome/Safari/Edge支持，离线时降级为波形对比 |
| 语音合成 | Web Speech API | — | TTS朗读单词/句子，可调语速与口音（英音/美音） |
| 音频播放 | Howler.js | 2.x | 跨平台音频控制，支持倍速（0.5x-2.0x），无缝循环 |
| 音频可视化 | Web Audio API | — | 录音波形绘制，AnalyserNode实时频谱分析，跟读对比显示 |
| 图表 | ECharts | 5.x | 学习报告雷达图、词汇量增长曲线、阅读速度趋势 |
| Markdown | marked | 12.x | 自定义渲染器支持Vue组件嵌入 |
| 本地搜索 | FlexSearch | 0.7+ | 全文搜索，支持中英文混合搜索 |
| 数据存储 | localStorage + IndexedDB | — | idb封装 |
| PWA | vite-plugin-pwa | 0.19+ | Service Worker离线，Workbox缓存策略 |
| APK | Android WebView | — | 极简壳，支持Web Speech API透传 |
3.2 语音评测技术方案
3.2.1 在线模式（Web Speech API可用时）
· 语音识别：SpeechRecognition 实时转写用户发音，interimResults: true 支持流式反馈
· 发音评分维度（5维度）：
· 完整性（Completeness）：是否读全每个目标单词，漏词扣分
· 准确度（Accuracy）：单词识别正确率，基于Levenshtein编辑距离计算
· 流利度（Fluency）：语速（WPM）与停顿自然度，结合静音段检测
· 重音（Stress）：基于 SpeechSynthesisUtterance 的基频曲线对比，检测重音位置偏差
· 语调（Intonation）：句子层面的语调升降对比，问句上升/陈述下降是否符合预期
· 评分映射：每个维度0-20分，总分0-100分
· 发音问题定位：逐词标注发音问题，区分"发音错误"、"遗漏"、"多余"、"重音错误"
3.2.2 离线模式（API不可用时）
· 播放标准音 → 用户录音（MediaRecorder API + Opus/AAC编码） → 生成录音波形与频谱
· 将用户波形与标准波形并列展示，支持缩放和局部对比
· 提供"慢速-中速-常速"三档示范音，每档可独立播放
· 录音可回放、可保存（IndexedDB，默认保留最近30条）、可导出WAV
3.3 存储方案
| 数据类型 | 存储方式 | 说明 |
|----------|----------|------|
| 用户设置 | localStorage | 主题、字体、发音偏好（英音/美音）、默认语速 |
| 学习进度 | IndexedDB | 各模块掌握度、打卡记录、学习时长统计 |
| 词汇本 | IndexedDB | 已学单词、熟练度星级、错误次数、发音评分历史（最近10次） |
| 练习记录 | IndexedDB | 答题历史、语音评测记录、用时统计 |
| 错题本 | IndexedDB | 错题分类+错误层级+间隔复习排程+同类题推荐 |
| 成就数据 | IndexedDB | 徽章、等级、经验值、里程碑记录 |
| 语音数据 | IndexedDB | 可选保存的跟读录音（存储上限100MB，超出自动清理最早记录） |
| 阅读记录 | IndexedDB | 已读篇目、阅读速度(WPM)、理解正确率、生词点击记录 |
3.4 架构原则
单文件≤300行，纯函数逻辑分离，内容与逻辑分离，功能模块独立，离线优先。详细规范同数学项目。
3.5 单词数据文件命名与加载规范
3.5.1 模块化文件结构（总计约105个文件）
所有单词数据文件位于 src/services/data/ 目录下，按年级拆分为多个 part 文件，确保每个文件行数可控，便于多人协作与增量扩展：
| 年级 | 命名模式 | 文件数量 | 每文件约单词数 | 示例 |
|------|---------|----------|--------------|------|
| 三年级 | grade3Words-part{n}.ts | 10个 | 约20词 | grade3Words-part1.ts |
| 四年级 | grade4Words-part{n}.ts | 10个 | 约30词 | grade4Words-part5.ts |
| 五年级 | grade5Words-part{n}.ts | 10个 | 约40词 | grade5Words-part8.ts |
| 六年级 | grade6Words-part{n}.ts | 10个 | 约50词 | grade6Words-part3.ts |
| 七年级 | grade7Words-part{n}.ts | 15个 | 约50词 | grade7Words-part10.ts |
| 八年级 | grade8Words-part{n}.ts | 15个 | 约65词 | grade8Words-part12.ts |
| 九年级 | grade9Words-part{n}.ts | 15个 | 约100词 | grade9Words-part15.ts |
3.5.2 文件内容格式
每个 part 文件需包含：
1. 顶部 helper 函数：a() —— 语音URL生成器
2. 顶部 helper 函数：mk() —— 单词工厂函数（接受 id/word/phoneticUK/phoneticUS/partOfSpeech/definitionCN/definitionEN/exampleSentences/gradeLevel/topicCategory/difficulty/examFrequency/learningStage/memoryTip/phoneticDifficulty/collocations 等参数）
3. 固定导出名：WORDS: WordEntry[]  —— 所有单词数据必须通过此名称导出，供 wordService.ts 自动发现
文件模板示例：
  import type { WordEntry, ExampleSentence } from '@/types'
  function a(accent: 'uk' | 'us', w: string): string { return `speech:${accent}:${w}` }
  function ex(en: string, zh: string): ExampleSentence { return { en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` } }
  function mk(
    id: string, word: string, phoneticUK: string, phoneticUS: string,
    pos: string, defCN: string, defEN: string,
    sentences: [string, string][], grade: number, topic: string, diff: 1|2|3|4|5,
    stage: 'recognition'|'understanding'|'application'|'extension',
    tip: string, phoneticDiff: string[] = [], examFreq: 'high'|'medium'|'low' = 'medium',
    collocations: string[] = []
  ): WordEntry { return { /* ...WordEntry 字段 */ } }
  export const WORDS: WordEntry[] = [
    mk('g9-academic-001', 'technology', '/tekˈnɒlədʒi/', '/tekˈnɑːlədʒi/', 'noun', '技术；科技', 'application of scientific knowledge', [['Technology changes our lives.', '科技改变我们的生活。'], ['New technology helps students learn.', '新技术帮助学生学习。']], 9, 'technology', 3, 'application', 'tech-no-lo-gy 四音节', ['t', 'kn', 'dʒ'], 'high', ['information technology', 'technology company']),
    /* 继续添加... */
  ]
3.5.3 ID 命名约定
格式：g{年级}-{话题}-{序号}
例如：g3-family-001, g7-environment-031, g9-academic-007
话题分类标签推荐使用英文（如 family, school, food, technology, environment, culture 等），便于程序化筛选。
3.5.4 自动加载机制（wordService.ts）
wordService.ts 使用 Vite 原生的 import.meta.glob 自动发现并加载所有 part 文件，无需手动 import：
  // 1. 动态发现所有符合命名规则的 part 文件
  const modules = import.meta.glob<DataModule>('./data/grade*Words-part*.ts', { eager: true })
  // 2. 同时兼容 legacy 话题文件（familyWords.ts, dailyWords.ts 等）
  const legacyModules = import.meta.glob<DataModule>([
    './data/familyWords.ts', './data/dailyWords.ts', /* ...其他话题文件... */
  ], { eager: true })
  // 3. 自动合并所有 WORDS 数组
  const ALL_WORDS: WordEntry[] = [...collectWords(modules), ...collectWords(legacyModules)]
  // 其中 collectWords() 遍历模块并读取 WORDS 字段（类型为 WordEntry[]）
优点：
· 新增/删除单词数据文件时，无需修改 wordService.ts
· 按文件名排序加载，加载顺序稳定可预测
· Vite 打包时做静态分析，tree-shake 有效，无运行时性能损失
· wordService.ts 行数精简，符合"单文件≤500行"的架构约束
3.5.5 扩展或新增单词时的工作流程
1. 确定单词对应的年级和话题分类
2. 在对应的 grade{n}Words-part{n}.ts 文件末尾追加 mk(...) 调用
3. 如果目标文件已有约50-80词，新建下一个 part 文件（例如 grade3Words-part11.ts）
4. 保存文件后，Vite 会自动发现并纳入 ALL_WORDS（无需额外配置）
5. 若为新的话题分类，在 wordService.ts 的 getWordsByTopic() 调用处自动生效（基于 WordEntry.topicCategory 字段筛选，不依赖文件名）
四、核心数据结构
4.1 单词数据模型
export interface WordEntry {
  id: string
  word: string
  phoneticUK: string
  phoneticUS: string
  audioUrlUK: string
  audioUrlUS: string
  partOfSpeech: string
  definitionCN: string
  definitionEN?: string
  exampleSentences: {
    en: string
    zh: string
    audioUrl?: string
  }[]
  imageUrl?: string
  gradeLevel: number
  topicCategory: string
  difficulty: 1 | 2 | 3 | 4 | 5
  examFrequency?: 'high' | 'medium' | 'low'
  learningStage: 'recognition' | 'understanding' | 'application' | 'extension'
  phonicsBreakdown?: string
  rootAffix?: { prefix?: string; root?: string; suffix?: string; meaning?: string }
  collocations?: string[]
  synonyms?: string[]
  antonyms?: string[]
  wordFamily?: string[]
  memoryTip?: string
  phoneticDifficulty?: string[]     // 语音难点标签：['th','r','v/w','long-short-vowel']
  examTags?: string[]
  culturalNote?: string            // 文化注释
}

4.2 语法点数据模型
export interface GrammarPoint {
  id: string
  title: string
  category: 'morphology' | 'syntax'
  subcategory: string
  gradeLevel: number
  difficulty: 1 | 2 | 3 | 4 | 5
  prerequisiteIds: string[]
  rule: string
  formula?: string
  examples: { en: string; zh: string; audioUrl?: string }[]
  commonMistakes: {
    wrong: string
    correct: string
    reason: string
    errorLayer: 'L1' | 'L2' | 'L3' | 'L4'
  }[]
  contrastWith?: { grammarId: string; difference: string }[]
  exercises: GrammarExercise[]
}

4.3 语音评测结果
export interface SpeechScore {
  overall: number
  completeness: number
  accuracy: number
  fluency: number
  stress?: number
  intonation?: number
  mispronouncedWords: {
    word: string
    expected: string
    actual: string
    errorType: 'pronunciation' | 'omission' | 'insertion' | 'stress'
  }[]
  waveformData?: number[]
  spectrogramData?: number[][]
}

4.4 学习记录
export interface WordMastery {
  wordId: string
  level: 0 | 1 | 2 | 3 | 4 | 5
  correctCount: number
  wrongCount: number
  lastReviewDate: number
  nextReviewDate: number
  easeFactor: number              // SM-2算法参数
  interval: number                // 当前复习间隔（天）
  pronunciationScoreHistory: { date: number; score: number }[]
  spellingAccuracy: number
  errorTypes: ('spelling' | 'pronunciation' | 'meaning' | 'usage')[]
}

export interface ReadingRecord {
  passageId: string
  title: string
  wordCount: number
  lexileLevel: number
  timeSpent: number
  wpm: number
  comprehensionScore: number
  newWordsClicked: string[]
  date: number
}

五、项目目录结构
english-app/
├── public/
│   ├── content/                   # Markdown教学内容
│   │   ├── grade-3/...grade-9/    # 各年级（vocabulary/grammar/listening/speaking/reading/writing）
│   │   ├── phonics/               # 自然拼读专题
│   │   ├── phonetics/             # 音标专题
│   │   ├── roots/                 # 词根词缀专题
│   │   ├── modules/               # 跨年级模块整合
│   │   ├── resources/             # 资源库
│   │   └── guide/                 # 使用指南
│   ├── audio/                     # 音频资源（words/sentences/dialogues/passages）
│   ├── images/                    # 图片资源
│   └── fonts/                     # 字体文件（含音标字体）
├── src/
│   ├── app/                       # 入口（App.vue, main.ts, env.d.ts）
│   ├── assets/                    # 样式、图标
│   ├── components/                # 全局组件
│   │   ├── ui/                    # 通用UI
│   │   ├── layout/                # 布局组件
│   │   ├── cards/                 # 学习卡片（WordCard, GrammarCard, DialogueCard, StoryCard, QuizCard, ParentChildCard）
│   │   └── practice/              # 练习组件（SpeechEvaluator, DictationEngine, SentenceBuilder, WritingHelper）
│   ├── features/                  # 功能模块
│   │   ├── home/                  # 首页
│   │   ├── vocabulary/            # 词汇中心（WordList, WordDetail, MyWordbook, games/）
│   │   ├── grammar/               # 语法中心（GrammarTree, GrammarPractice）
│   │   ├── listening/             # 听力中心（ListenAndChoose, DictationGame, ListenAndAnswer）
│   │   ├── speaking/              # 口语中心（RolePlay, ReadAloud, TopicTalk, DubbingStudio）
│   │   ├── reading/               # 阅读中心（GradedReader, ComprehensionQuiz）
│   │   ├── writing/               # 写作中心（SentenceBuilder, WritingGuide, EssayChecker）
│   │   ├── game-center/           # 综合游戏中心
│   │   ├── profile/               # 个人中心
│   │   ├── parent-academy/        # 家长学院
│   │   └── admin/                 # 家长控制
│   ├── composables/               # 组合函数
│   ├── router/                    # 路由
│   ├── stores/                    # 全局状态
│   ├── services/                  # 数据服务
│   ├── types/                     # 类型定义
│   └── utils/
├── android/                       # APK壳
├── scripts/                       # 构建脚本
└── vite.config.ts

六、核心功能模块
6.1 词汇中心
· 分级词库：按年级/话题/难度/词性/考试频次筛选，支持中英文混合搜索
· 单词详情页：图文音形义+跟读+拼写练习+文化注释，五位一体
· 我的词汇本：已学单词列表，熟练度星级，错误统计，发音评分历史曲线
· 每日词汇：基于间隔复习算法自动推送今日待复习词汇+新词（数量可自定义）
· 词汇量统计：实时统计已掌握词汇量，对比课标要求，展示增长曲线和预测趋势
· 单词收藏夹：自定义分组收藏（如"易错词"、"作文高级词"、"听力常考词"）
6.2 语音评测系统
· 跟读评测：播放标准音→用户录音→5维度评分→逐词发音问题标注
· 音标练习：逐个音标示范+口型动画（正面/侧面双视角）+录音对比+评分
· 句子朗读：整句流畅度、重音、语调评估，支持逐词回放对比
· 自由录音：任意内容录音，回听，自动保存历史
· 发音日历：每日发音评分记录，长期趋势图
6.3 听力中心
· 分级听力材料：单词→句子→对话→短文→篇章，逐级递进
· 题型多样：听音选图、听音选词、听写（逐词/逐句）、听答、信息填空、听记笔记
· 倍速播放：0.5x-2.0x无级变速，保持音调不变
· 盲听模式：隐藏文本，听后显示文本对照
· 精听模式：逐句播放，每句可重复，听完填写缺失内容
6.4 口语中心
· 情景角色扮演：20+场景（餐厅点餐、机场值机、看病就医……），AI扮演一方，用户语音扮演另一方，对话自动推进
· 话题陈述：给出话题和关键词，准备30秒，限时录音陈述，系统评估内容完整性+流利度+语法准确性
· 配音秀：为经典动画/电影片段配音，原声静音，用户录音，回放时与原画面同步
6.5 阅读中心
· 分级阅读：绘本（30词）→中考真题（300词+），每篇标注蓝思值、生词率、推荐年级
· 点击查词：阅读中点击任意单词，弹出释义+发音，自动加入"阅读生词本"
· 阅读理解题：主旨大意/细节理解/推理判断/词义猜测四大题型，自动批改+详细解析
· 阅读速度追踪：每篇记录WPM，生成阅读速度进步曲线，对比同龄平均水平
6.6 写作中心
· 造句工坊：拖拽单词卡片组成句子，自动检查语法和语序，即时反馈
· 写作指导：命题→头脑风暴（思维导图）→大纲→初稿→语法检查→修改→范文对比
· 作文批改：自动检测拼写错误、常见语法错误、中式英语表达，标注修改建议
· 写作模板库：书信/日记/议论文/说明文等模板，含常用句型和过渡词
6.7 语法中心
· 语法知识树：可视化完整语法体系，节点可点击进入学习
· 规则卡片：简洁规则+丰富例句+公式化呈现
· 语法闯关：每个语法点设置"基础-进阶-挑战"三级关卡
· 易混语法对比：时态对比、从句对比等常见混淆点并排展示
6.8 自然拼读/音标/词根词缀
· 自然拼读：动画口型+例词+拼读练习+录音对比，30条规则分6级解锁
· 音标学习：48音标逐个击破，音标拼读器输入音标序列自动合成发音
· 词根词缀：思维导图展示词族，20前缀+15后缀+30词根，点击展开派生词列表
七、游戏中心（9款游戏）
| 游戏 | 训练能力 | 玩法说明 | 适用年级 |
|------|----------|----------|----------|
| 单词闪卡 | 词汇记忆 | 快速闪卡，判断认识/不认识，基于间隔复习自适应调整频率 | 3-9年级 |
| 拼写蜜蜂 | 拼写能力 | 听音拼写，错误扣"蜂巢"生命值，连续正确触发combo加分 | 3-9年级 |
| 单词连连看 | 词义匹配 | 英文单词-图片/中文释义配对消除，限时挑战 | 3-6年级 |
| 语法矿工 | 语法判断 | 判断句子正误，正确挖到宝石（不同宝石对应不同语法点），错误矿道塌方 | 5-9年级 |
| 听力捕手 | 听力理解 | 听短文抓取关键信息填入信息网，完整度越高得分越高 | 4-9年级 |
| 情景对话王 | 口语表达 | 给出情景，选择/语音输入合适应答，AI评分+最佳答案对比 | 5-9年级 |
| 句子拼图 | 语序/语法 | 将打乱单词拖拽排列成正确句子，计时挑战，支持3人本地轮流 | 4-9年级 |
| 单词大作战 | 词汇量PK | 本地双人对战，看谁更快说出正确单词（音/形/义三维挑战） | 5-9年级 |
| 发音大冒险 | 发音准确性 | 跟读单词/句子，评分越高角色前进越快，连续高分触发加速冲刺 | 3-9年级 |
八、五步语言习得法
| 步骤 | 名称 | 核心问题 | 对应卡片 | 学生行为 | 语音技术应用 |
|------|------|----------|----------|----------|--------------|
| 1 | 感知 | "我听到/看到了什么？" | 情境故事卡 | 听/看真实语用场景，初步感知语言现象 | 自动播放情境音频/视频 |
| 2 | 理解 | "它是什么意思？" | 概念解释卡 | 通过图片/动画/中文解释理解含义与规则 | 点击任意例句播放发音 |
| 3 | 模仿 | "我能读/说对吗？" | 跟读模仿卡 | 听标准音→跟读→录音对比→改进 | 5维度语音评测+逐词反馈 |
| 4 | 运用 | "换场景我还会用吗？" | 挑战练习卡 | 填空/造句/回答问题，在控制环境中运用 | 语音输入作答+即时评分 |
| 5 | 创造 | "我能自己说出来吗？" | 自由表达卡 | 角色扮演/话题陈述/写作，自由创造语言 | 完整语音评测报告 |
8.1 年级适配策略
| 年级 | 步骤侧重 | 步骤1-2 | 步骤3 | 步骤4 | 步骤5 |
|------|----------|---------|------|------|------|
| 3-4年级 | 感知模仿为主 | 大量情境输入 | 单词/短句跟读 | 简单替换练习 | 简短角色扮演 |
| 5-6年级 | 模仿运用并重 | 多样化情境 | 句子/段落朗读 | 情景问答/造句 | 角色扮演+话题陈述 |
| 7-9年级 | 运用创造为主 | 真实语料输入 | 篇章朗读+配音 | 综合运用+语法填空 | 即兴演讲+写作+辩论 |
九、自适应学习引擎
9.1 词汇间隔复习（SM-2增强版）
· 基于SuperMemo SM-2算法，动态调整每个单词的复习间隔
· 多维复习触发：拼写错误→增加拼写练习；发音错误→增加跟读练习；词义混淆→增加选词填空
· 关联复习：复习一个单词时，自动调出同义词/反义词/同根词/同一话题词，打包复习
· 遗忘预警：预测即将遗忘的单词（掌握概率<70%），提前推送复习
9.2 语法错误分类与靶向练习
| 错误层级 | 类型 | 示例 | 干预策略 |
|----------|------|------|----------|
| L1 | 形态 | 词形变化错误 He go to school / She runned fast | 推送不规则动词表+三单专项 |
| L2 | 结构 | 结构缺失/多余 He is go / I enjoy to read | 回退语法卡片，重学规则+对比练习 |
| L3 | 语序 | 词序错误 I like very much it / She often is late | 句子拼图游戏强化语序 |
| L4 | 语用 | 语境不当 该用完成时用了过去时 | 情境对比+时间轴可视化+语境判断练习 |
9.3 听力难度自适应（三维度模型）
| 维度 | 初始值 | 调整规则 |
|------|---------|----------|
| 语速 | 1.0x | 连续3篇正确率≥80%→+0.1x；连续2篇<60%→-0.1x |
| 生词率 | ≤5% | 正确率≥80%→扩大至5-10%；<60%→缩小至≤3% |
| 音频时长 | 30秒（小学）/60秒（初中） | 正确率≥80%→+15秒；<60%→-15秒 |
9.4 阅读难度自适应（蓝思值匹配）
· 初始蓝思值基于年级估算（三年级=200L，六年级=800L，九年级=1100L）
· 每篇阅读后根据理解正确率调整：≥80%→+50L；60-79%→维持；<60%→-50L
· 阅读速度低于同龄平均→推送更短篇目+限时阅读训练
十、激励与成就系统
10.1 词汇量里程碑
| 里程碑 | 称号 | 奖励 |
|---------|------|------|
| 100词 | 单词小萌新 | 解锁"单词闪卡"游戏 |
| 300词 | 词汇小达人 | 宠物进化为"幼崽" |
| 500词 | 词汇小专家 | 解锁新主题皮肤 |
| 1000词 | 词汇大师 | 解锁"单词大作战"双人模式 |
| 1500词 | 词海畅游者 | 毕业证书+全部游戏解锁 |
| 2000词 | 中考预备役 | "词汇王者"徽章 |
| 3000词 | 中考冲刺者 | 解锁全部高级功能 |
| 4700词 | 中考词霸 | 学习伙伴"莎士比亚"精灵 |
10.2 发音进步奖
· 单次跟读评分≥90 → "完美发音"即时徽章
· 连续10次评分≥85 → "发音达人"成就
· 周均评分提升10分以上 → "进步之星"徽章
· 累计100次跟读 → "口语练习生"成就
10.3 阅读成就
· 累计阅读1000词 → "千词读者"
· 累计阅读10000词 → "万字俱乐部"
· 累计阅读50000词 → "阅读之星"
· WPM突破150 → "速读高手"
10.4 日常激励
· 每日一句英语谚语（配图+发音）
· 连续打卡7/21/50/100天徽章+称号
· 每周学习报告推送（学习时长、掌握词汇、发音趋势、阅读量）
十一、家长赋能体系
11.1 亲子英语模式
· 亲子英语卡：家庭场景对话脚本（早餐/睡前/购物），家长端显示提示词和中文翻译，孩子端看到图片/听到句子
· 完成后互相点赞，记录亲子共学时长
11.2 家长控制中心
· 每日学习时长上限、游戏时长/频次限制
· 学习报告查看（日报/周报/月报）
· 发音评分趋势图、词汇量增长曲线
· 薄弱环节预警（如"近两周发音评分持续下降"）
11.3 家长学院（20+篇文章）
· 零基础辅导指南、自然拼读科普、各年级重点
· "孩子不敢开口说英语怎么办"
· 亲子英语游戏指南、分级阅读书单推荐
十二、开发路径
第一阶段：MVP（第1-4周）
项目初始化+布局+单词卡片+音频播放器+录音功能+语音评测基础版（在线+离线）+三年级词汇（3话题60词）+单词闪卡+跟读评测+间隔复习算法
第二阶段：V1.5（第5-8周）
语法模块（3-6年级核心语法）+听力中心（听选/听写）+情景角色扮演+分级阅读器（基础版）+拼写蜜蜂+单词连连看+语法矿工+三年级剩余词汇（9话题140词）
第三阶段：V2.0（第9-14周）
全年级词汇覆盖（3-9年级4700词）+完整语法树88个点+听力全题型+写作中心+全部9款游戏+亲子英语模式+家长学院+自然拼读/音标/词根词缀三大工具+激励系统完善
第四阶段：V3.0（远期）
AI自由对话（本地轻量LLM）+教师控制台+学习圈+多语种扩展
十三、内容创作优先级
| 优先级 | 内容范围 | 预估工作量 |
|---------|----------|------------|
| P0 | 三年级词汇（3话题60词）+3年级语法（2个点）+配套音频+跟读素材50句 | 30词条+20条例句+音频录制 |
| P0 | 语音评测核心功能+自然拼读Level 1-2 | 26字母发音+5组短元音素材 |
| P1 | 3-6年级词汇（15话题约900词）+核心语法（15个点）+分级阅读30篇 | 约900词条+200条例句 |
| P1 | 听力素材（50场景对话+音频）+自然拼读Level 3-6 | 50段对话录制+18组拼读规则 |
| P2 | 7-9年级词汇（约3300词）+完整语法树（88个点全部）+阅读材料50篇 | 约3300词条+50篇阅读 |
| P2 | 口语情景素材（20+场景）+词根词缀思维导图（65个） | 20场景对话录制+65张导图 |
| P3 | 48音标逐项素材+20篇家长学院文章+配音秀素材库 | 48音标示范音+20篇文章 |
十四、构建与部署
同数学项目：Vite + PWA + Android WebView，一键构建脚本生成Web和APK双版本。Vite配置中增加音频文件较大的处理策略（>100KB的音频文件单独分包，利用CDN或本地按需加载）。
十五、总结
本文档定义了一个完整的小学初中英语学习平台，核心特点：
1.课标100%覆盖：词汇4700词+语法88点+听说读写六大模块+自然拼读/音标/词根词缀三大工具，3-9年级全覆盖
2.完整知识体系：30个话题分类、5级难度标签、考试频次标注、语音难点标注、文化注释
3.语音技术深度赋能：5维度在线语音评测+离线波形对比，10项中国学生语音难点专项训练
4.五步习得法：感知→理解→模仿→运用→创造，各年级有明确的步骤侧重
5.游戏化全面覆盖：9款英语特色游戏，涵盖词汇/语法/听力/口语/发音
6.四维自适应引擎：词汇SM-2间隔复习+语法错因靶向+听力三维度自适应+阅读蓝思值匹配
7.家长深度赋能：亲子英语模式+家长学院20+篇文章+控制中心+学情报告
8.双端离线运行：网页+APK，语音识别在线/离线双模式，无网络也能学
核心理念：语言不是"学得"的，而是在使用中"习得"的。本平台通过丰富的交互、真实的语境、及时的反馈和深度的语音技术，为孩子创造一个随身携带的、听得见说得出的英语习得环境。
