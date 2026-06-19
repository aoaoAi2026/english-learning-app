import type { GrammarPoint, CommonMistake, GrammarExercise, ExampleSentence } from '@/types'

function examples(list: Array<[string, string]>): ExampleSentence[] {
  return list.map(([en, zh]) => ({ en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }))
}

function mistakes(list: Array<[string, string, string]>): CommonMistake[] {
  return list.map(([wrong, correct, reason]) => ({
    wrong, correct, reason, errorLayer: 'L2' as const
  }))
}

function fillExercise(id: string, q: string, a: string, hint: string): GrammarExercise {
  return { id, type: 'fill', question: q, answer: a, explanation: hint }
}

function choiceExercise(id: string, q: string, opts: string[], a: string, hint: string): GrammarExercise {
  return { id, type: 'choice', question: q, options: opts, answer: a, explanation: hint }
}


export const grammarMorphologyVerbs: GrammarPoint[] = [
  {
    id: 'g3-grammar-02',
    title: '一般现在时（Simple Present Tense）',
    category: 'morphology',
    subcategory: 'verb-tense-present-simple',
    gradeLevel: 3,
    difficulty: 1,
    prerequisiteIds: [],
    rule:
      '一般现在时用来表示经常性、习惯性的动作、客观事实、科学真理或当前状态。主语为第三人称单数（he/she/it/单数名词）时，动词加 -s 或 -es：一般加 -s；以 s/x/ch/sh/o 结尾加 -es；以辅音字母+y 结尾，变 y 为 i 加 -es。be 动词根据人称变为 am/is/are。否定句和疑问句用助动词 do/does，后接动词原形。',
    formula: '主语 + 动词原形(第三人称单数加-s/-es) + 其他',
    examples: examples([
      ['I like apples.', '我喜欢苹果。'],
      ['She likes bananas.', '她喜欢香蕉。（三单）'],
      ['He goes to school every day.', '他每天去上学。（go → goes）'],
      ['The sun rises in the east.', '太阳从东方升起。（客观真理）'],
      ['We do not eat meat.', '我们不吃肉。'],
      ['Does he speak English?', '他说英语吗？'],
      ['Tom often plays football on weekends.', '汤姆周末经常踢足球。'],
      ['Water boils at 100℃.', '水在100摄氏度沸腾。']
    ]),
    commonMistakes: mistakes([
      ['She like apples.', 'She likes apples.', '主语 she 是第三人称单数，动词加 -s。'],
      ['He go to school.', 'He goes to school.', '以 o 结尾的动词第三人称单数加 -es。'],
      ['Tom do his homework.', 'Tom does his homework.', 'do 的第三人称单数是 does。'],
      ['Does he likes English?', 'Does he like English?', '助动词 does 后的动词恢复原形。'],
      ['I am not like it.', 'I do not like it.', '行为动词的否定用 do not，不用 be 动词。']
    ]),
    exercises: [
      fillExercise('g3-grammar-02-e1', 'She ___ (like) oranges.', 'likes', '主语是第三人称单数，like 加 -s。'),
      fillExercise('g3-grammar-02-e2', 'Tom ___ (go) to school by bus.', 'goes', '以 o 结尾，三单形式加 -es。'),
      choiceExercise(
        'g3-grammar-02-e3',
        'He ___ not eat meat.',
        ['do', 'does', 'doing', 'done'],
        'does',
        '主语 he 是第三人称单数，否定句用 does not。'
      ),
      choiceExercise(
        'g3-grammar-02-e4',
        'Does your father ___ in a hospital?',
        ['works', 'work', 'working', 'worked'],
        'work',
        '用了助动词 does 之后，行为动词恢复原形。'
      ),
      choiceExercise(
        'g3-grammar-02-e5',
        'The earth ___ around the sun.',
        ['move', 'moves', 'moved', 'moving'],
        'moves',
        '客观真理用一般现在时；the earth 为第三人称单数。'
      )
    ]
  },
  {
    id: 'g4-grammar-verbs-01',
    title: '现在进行时（Present Continuous Tense）',
    category: 'morphology',
    subcategory: 'verb-tense-present-continuous',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '现在进行时表示此时此刻或现阶段正在进行的动作。结构：am/is/are + 动词-ing。动词-ing 变化规则：① 一般直接加 -ing；② 以不发音的 e 结尾，去 e 加 -ing；③ 以重读闭音节结尾且末尾只有一个辅音字母，双写该字母加 -ing；④ 以 ie 结尾，变 ie 为 y 加 -ing。常用时间状语：now, right now, at the moment, Look!/Listen!',
    formula: 'be(am/is/are) + V-ing',
    examples: examples([
      ['I am reading a book now.', '我现在正在读书。'],
      ['She is watching TV.', '她正在看电视。'],
      ['Look! The children are playing football.', '看！孩子们正在踢足球。'],
      ['He is writing a letter.', '他正在写信。'],
      ['We are having dinner at the moment.', '我们此刻正在吃晚饭。'],
      ['Is it raining outside?', '外面正在下雨吗？'],
      ['They are not sleeping now.', '他们现在没在睡觉。'],
      ['The little boy is running fast.', '那个小男孩跑得很快。']
    ]),
    commonMistakes: mistakes([
      ['I am read a book.', 'I am reading a book.', 'be 动词后面要用动词-ing 形式。'],
      ['He writing a letter.', 'He is writing a letter.', '现在进行时必须有 be 动词 + 动词-ing，缺一不可。'],
      ['She is writeing a letter.', 'She is writing a letter.', 'write 以不发音的 e 结尾，去 e 加 -ing。'],
      ['Look! He run.', 'Look! He is running.', 'run 为重读闭音节，应双写 n 加 -ing。'],
      ['They are read books now.', 'They are reading books now.', '现在进行时用 be + V-ing。']
    ]),
    exercises: [
      fillExercise('g4-grammar-verbs-01-e1', 'She ___ (read) a book now.', 'is reading', '主语 she + be 动词 is + read 的-ing 形式。'),
      fillExercise('g4-grammar-verbs-01-e2', 'They ___ (play) football now.', 'are playing', '主语 they 用 are，play 直接加 -ing。'),
      choiceExercise(
        'g4-grammar-verbs-01-e3',
        'Look! The children ___ in the playground.',
        ['run', 'runs', 'are running', 'ran'],
        'are running',
        'Look! 提示用现在进行时；children 用 are。'
      ),
      choiceExercise(
        'g4-grammar-verbs-01-e4',
        'He ___ a letter now.',
        ['is write', 'writes', 'is writing', 'writing'],
        'is writing',
        'write 去 e 加 -ing，前加 be 动词 is。'
      ),
      choiceExercise(
        'g4-grammar-verbs-01-e5',
        'The boy ___ fast.',
        ['is runing', 'is running', 'running', 'runs'],
        'is running',
        'run 为重读闭音节（辅-元-辅），双写 n 加 -ing。'
      )
    ]
  },
  {
    id: 'g5-grammar-verbs-01',
    title: '一般过去时（Simple Past Tense）',
    category: 'morphology',
    subcategory: 'verb-tense-past-simple',
    gradeLevel: 5,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '一般过去时表示过去某个时间发生的动作或存在的状态。规则动词过去式：① 一般加 -ed；② 以 e 结尾加 -d；③ 以重读闭音节结尾双写辅音字母加 -ed；④ 辅音字母+y 结尾，变 y 为 i 加 -ed。不规则动词变化需单独记忆（如 go→went, do→did, see→saw, eat→ate）。否定句与疑问句借助助动词 did，谓语动词恢复原形。常用时间状语：yesterday, last week, two days ago, in 2020。',
    formula: '主语 + 动词过去式 + 过去时间状语',
    examples: examples([
      ['I went to Beijing last week.', '我上周去了北京。'],
      ['She watched TV yesterday evening.', '她昨天晚上看了电视。'],
      ['Tom did his homework two hours ago.', '汤姆两小时前做了作业。'],
      ['They visited the museum last Sunday.', '他们上周日参观了博物馆。'],
      ['I didn\'t go to school yesterday.', '我昨天没上学。'],
      ['Did you see him yesterday?', '你昨天见到他了吗？'],
      ['He studied English in 2020.', '他在2020年学习英语。'],
      ['We stopped talking when the teacher came in.', '老师进来时我们停止了谈话。']
    ]),
    commonMistakes: mistakes([
      ['I go to Beijing last week.', 'I went to Beijing last week.', 'last week 是过去时间，动词用过去式 went。'],
      ['I did not went to school.', 'I did not go to school.', '用了助动词 did，后面的行为动词恢复原形 go。'],
      ['Did you saw him?', 'Did you see him?', 'did 之后动词用原形 see。'],
      ['He studys English yesterday.', 'He studied English yesterday.', 'study 是辅音+y 结尾，变 y 为 i 加 -ed。'],
      ['They stoped talking.', 'They stopped talking.', 'stop 是重读闭音节，双写 p 加 -ed。']
    ]),
    exercises: [
      fillExercise('g5-grammar-verbs-01-e1', 'I ___ (go) to the park last Sunday.', 'went', 'go 的过去式是 went（不规则）。'),
      fillExercise('g5-grammar-verbs-01-e2', 'She ___ (watch) TV yesterday.', 'watched', 'watch 为规则动词，加 -ed。'),
      choiceExercise(
        'g5-grammar-verbs-01-e3',
        'He ___ to school yesterday.',
        ['didn\'t go', 'didn\'t went', 'don\'t go', 'doesn\'t go'],
        'didn\'t go',
        'yesterday 提示过去时，用 didn\'t + 动词原形 go。'
      ),
      choiceExercise(
        'g5-grammar-verbs-01-e4',
        'Did you ___ him yesterday?',
        ['saw', 'see', 'seeing', 'sees'],
        'see',
        'did 引导的疑问句中，谓语动词用原形 see。'
      ),
      choiceExercise(
        'g5-grammar-verbs-01-e5',
        'They ___ the bus and walked home.',
        ['stoped', 'stopped', 'stop', 'stops'],
        'stopped',
        'stop 是重读闭音节，双写 p 加 -ed。'
      )
    ]
  },
  {
    id: 'g5-grammar-verbs-02',
    title: '过去进行时（Past Continuous Tense）',
    category: 'morphology',
    subcategory: 'verb-tense-past-continuous',
    gradeLevel: 5,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-verbs-01', 'g5-grammar-verbs-01'],
    rule:
      '过去进行时表示过去某一时刻或某一段时间内正在进行的动作。结构：was/were + 动词-ing。常与 at 8 o\'clock yesterday, at this time yesterday, when/while 引导的时间状语从句连用。过去进行时常与一般过去时连用：过去进行时表示过去正在进行的动作（延续性），一般过去时表示过去发生的动作（短暂性，常由 when 引导）。',
    formula: 'was/were + V-ing',
    examples: examples([
      ['I was watching TV at 8 o\'clock yesterday evening.', '昨晚8点我正在看电视。'],
      ['They were playing football when it started to rain.', '开始下雨时他们正在踢足球。'],
      ['What were you doing at this time yesterday?', '昨天这个时候你在做什么？'],
      ['He was reading a book while I was writing a letter.', '他在读书时我在写信。'],
      ['She was cooking when I came in.', '我进来时她正在做饭。'],
      ['It was raining all day yesterday.', '昨天整天都在下雨。'],
      ['We were having dinner when the phone rang.', '电话响时我们正在吃晚饭。'],
      ['They were not sleeping when I arrived.', '我到达时他们没有在睡觉。']
    ]),
    commonMistakes: mistakes([
      ['I am watching TV at 8 yesterday.', 'I was watching TV at 8 yesterday.', '过去的时间状语应使用过去进行时 was/were。'],
      ['He were reading.', 'He was reading.', '单数主语用 was，复数主语用 were。'],
      ['I was watch TV.', 'I was watching TV.', 'be 动词之后用动词-ing 形式。'],
      ['When it was starting to rain, they played football.', 'When it started to rain, they were playing football.', 'when 后接短暂性动作（一般过去时），主句用延续性动作（过去进行时）。'],
      ['While I slept, he came in.', 'While I was sleeping, he came in.', 'while 引导的从句常用进行时，表示持续动作。']
    ]),
    exercises: [
      fillExercise('g5-grammar-verbs-02-e1', 'I ___ (watch) TV at 8 yesterday.', 'was watching', '第一人称单数主语用 was + V-ing。'),
      fillExercise('g5-grammar-verbs-02-e2', 'They ___ (play) football when it rained.', 'were playing', '主语复数用 were + V-ing。'),
      choiceExercise(
        'g5-grammar-verbs-02-e3',
        'He ___ when I came in.',
        ['is reading', 'was reading', 'reads', 'read'],
        'was reading',
        '过去某一时刻正在进行的动作，用过去进行时。'
      ),
      choiceExercise(
        'g5-grammar-verbs-02-e4',
        'They ___ football when it ___ to rain.',
        ['played; was starting', 'were playing; started', 'play; starts', 'are playing; starts'],
        'were playing',
        '持续动作（踢足球）用过去进行时；短暂动作（下雨）用一般过去时。'
      ),
      choiceExercise(
        'g5-grammar-verbs-02-e5',
        'While my mother ___ dinner, I ___ my homework.',
        ['cooks; do', 'cooked; did', 'was cooking; was doing', 'is cooking; am doing'],
        'was cooking; was doing',
        'while 引导的句子中两个延续性动作同时进行，都用过去进行时。'
      )
    ]
  },
  {
    id: 'g6-grammar-verbs-01',
    title: '现在完成时（Present Perfect Tense）',
    category: 'morphology',
    subcategory: 'verb-tense-present-perfect',
    gradeLevel: 6,
    difficulty: 4,
    prerequisiteIds: ['g5-grammar-verbs-01'],
    rule:
      '现在完成时表示过去发生的动作对现在造成的影响，或从过去持续到现在的动作或状态。结构：have/has + 过去分词。规则动词的过去分词与过去式相同（加-ed）；不规则动词需单独记忆（如 go→gone, see→seen, eat→eaten）。常用状语：already, yet, just, ever, never, before, so far, for + 时间段, since + 过去时间点。have been to 表示"去过（已回）"；have gone to 表示"去了（还没回）"。',
    formula: 'have/has + 过去分词',
    examples: examples([
      ['I have already finished my homework.', '我已经做完作业了。'],
      ['Have you ever been to Beijing?', '你曾经去过北京吗？'],
      ['He has never seen such a beautiful place.', '他从未见过如此美丽的地方。'],
      ['She has lived here for ten years.', '她在这里住了十年了。'],
      ['We have known each other since 2015.', '我们自2015年起就认识了。'],
      ['Have you finished your homework yet?', '你做完作业了吗？'],
      ['Tom has just come back.', '汤姆刚回来。'],
      ['He has gone to Paris. (He is not here now.)', '他去巴黎了。（现在不在这里）']
    ]),
    commonMistakes: mistakes([
      ['I have went to Beijing.', 'I have been to Beijing.', '现在完成时用过去分词，go 的过去分词是 gone，"去过某地"用 have been to。'],
      ['I have finished my homework yesterday.', 'I finished my homework yesterday.', '有明确的过去时间状语（yesterday）时用一般过去时，不用现在完成时。'],
      ['He has gone to Beijing three times.', 'He has been to Beijing three times.', '表示"去过多少次"用 have been to，不用 have gone to。'],
      ['I have lived here since ten years.', 'I have lived here for ten years.', 'since 后接过去时间点；for 后接时间段。'],
      ['Did you ever been to Beijing?', 'Have you ever been to Beijing?', '表示"曾经"用 ever + 现在完成时。']
    ]),
    exercises: [
      fillExercise('g6-grammar-verbs-01-e1', 'I have ___ (finish) my homework.', 'finished', 'finish 是规则动词，过去分词为 finished。'),
      fillExercise('g6-grammar-verbs-01-e2', 'She has ___ (live) here for ten years.', 'lived', 'live 以 e 结尾，过去分词直接加 d。'),
      choiceExercise(
        'g6-grammar-verbs-01-e3',
        'He ___ Beijing three times.',
        ['has been to', 'has gone to', 'went to', 'goes to'],
        'has been to',
        '表示"去过某地（已回来）多少次"用 have been to。'
      ),
      choiceExercise(
        'g6-grammar-verbs-01-e4',
        'I have lived here ___ 2015.',
        ['for', 'since', 'in', 'at'],
        'since',
        'since 后接具体的过去时间点（如年份）。'
      ),
      choiceExercise(
        'g6-grammar-verbs-01-e5',
        'He ___ just ___ back.',
        ['has; came', 'has; come', 'have; came', 'did; come'],
        'has; come',
        'just 常与现在完成时连用；come 的过去分词还是 come。'
      )
    ]
  },
  {
    id: 'g7-grammar-verbs-01',
    title: '一般将来时（Simple Future Tense）',
    category: 'morphology',
    subcategory: 'verb-tense-future-simple',
    gradeLevel: 7,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '一般将来时表示将来要发生的动作或存在的状态。结构：① will/shall + 动词原形（will 可用于所有人称，shall 用于 I/we）；② be going to + 动词原形（表示计划、打算做某事或有迹象表明将要发生）；③ be + doing（现在进行时表将来，用于 go/come/leave/start/arrive 等动词）。常用状语：tomorrow, next week, soon, in + 时间段, this afternoon, the day after tomorrow。',
    formula: 'will + V 原形 / be going to + V 原形',
    examples: examples([
      ['I will go to Shanghai tomorrow.', '我明天要去上海。'],
      ['She is going to visit her grandmother this Sunday.', '她这周日要去看望她的祖母。'],
      ['The train is arriving soon.', '火车马上就要到了。（现在进行时表将来）'],
      ['Will you come to my party?', '你会来我的聚会吗？'],
      ['I am going to be a doctor when I grow up.', '我长大后要当一名医生。'],
      ['Look at the dark clouds! It is going to rain.', '看那些乌云！要下雨了。（迹象）'],
      ['They will not come here tomorrow.', '他们明天不来这里。'],
      ['We shall leave next Monday.', '我们将于下周一离开。']
    ]),
    commonMistakes: mistakes([
      ['I will to go there.', 'I will go there.', 'will 后面直接接动词原形，不加 to。'],
      ['I am go to visit my grandma.', 'I am going to visit my grandma.', 'be going to 为固定结构，不能写为 be go to。'],
      ['I am going to home.', 'I am going home.', 'home 为副词，前面不加 to。'],
      ['It will rainy tomorrow.', 'It will rain tomorrow. / It is going to rain tomorrow.', 'will 后接动词原形 rain，不是形容词 rainy。'],
      ['I will happy tomorrow.', 'I will be happy tomorrow.', 'will 后接表语形容词时，中间需加 be 动词原形。']
    ]),
    exercises: [
      fillExercise('g7-grammar-verbs-01-e1', 'I ___ (visit) Shanghai tomorrow.', 'will visit', 'will + 动词原形表示将来。'),
      fillExercise('g7-grammar-verbs-01-e2', 'She is ___ to visit her grandma this Sunday.', 'going', 'be going to + 动词原形表计划、打算。'),
      choiceExercise(
        'g7-grammar-verbs-01-e3',
        'Look at the clouds! It ___ rain.',
        ['will', 'is going to', 'shall', 'is'],
        'is going to',
        '有迹象（乌云）表明即将发生的事，常用 be going to。'
      ),
      choiceExercise(
        'g7-grammar-verbs-01-e4',
        'I ___ a doctor when I grow up.',
        ['am', 'will be', 'will', 'am going to'],
        'will be',
        'will 之后要加 be 才能与名词 a doctor 连用。'
      ),
      choiceExercise(
        'g7-grammar-verbs-01-e5',
        'The bus ___ soon.',
        ['is arriving', 'arrive', 'arrived', 'arrives'],
        'is arriving',
        'arrive/come/go/leave 等动词可用现在进行时表即将发生的动作。'
      )
    ]
  },
  {
    id: 'g7-grammar-verbs-02',
    title: '被动语态（Passive Voice）',
    category: 'morphology',
    subcategory: 'verb-voice-passive',
    gradeLevel: 7,
    difficulty: 4,
    prerequisiteIds: ['g3-grammar-02', 'g4-grammar-verbs-01', 'g5-grammar-verbs-01', 'g6-grammar-verbs-01', 'g7-grammar-verbs-01'],
    rule:
      '被动语态强调动作的承受者。结构：be + 及物动词的过去分词。各种时态的被动：一般现在时 am/is/are + 过去分词；一般过去时 was/were + 过去分词；一般将来时 will be + 过去分词；现在进行时 am/is/are being + 过去分词；现在完成时 have/has been + 过去分词。动作的执行者用 by 引出，不需要或不明确时可以省略。不及物动词没有被动语态。',
    formula: 'be + 过去分词（+ by + 动作执行者）',
    examples: examples([
      ['English is spoken in many countries.', '许多国家都讲英语。（一般现在时被动）'],
      ['The bridge was built in 1990.', '这座桥建于1990年。（一般过去时被动）'],
      ['The letter will be sent tomorrow.', '这封信明天会被寄出。（一般将来时被动）'],
      ['The problem has been solved.', '问题已经解决了。（现在完成时被动）'],
      ['The new hospital is being built now.', '新医院现在正在修建中。（现在进行时被动）'],
      ['The book was written by Mark Twain.', '这本书是马克·吐温写的。'],
      ['Many trees are planted every spring.', '每年春天都种很多树。'],
      ['The baby was taken good care of by the nurse.', '婴儿被护士照顾得很好。']
    ]),
    commonMistakes: mistakes([
      ['English is speak in many countries.', 'English is spoken in many countries.', '被动语态用 be + 过去分词 spoken。'],
      ['The book written by him.', 'The book was written by him.', '被动语态必须含有 be 动词。'],
      ['The bridge is build in 1990.', 'The bridge was built in 1990.', '过去的时间状语用一般过去时被动 was/were + 过去分词。'],
      ['Great changes have been taken place.', 'Great changes have taken place.', 'take place 是不及物动词短语，没有被动语态。'],
      ['The letter will send tomorrow.', 'The letter will be sent tomorrow.', '将来时的被动为 will be + 过去分词。']
    ]),
    exercises: [
      fillExercise('g7-grammar-verbs-02-e1', 'English ___ (speak) in many countries.', 'is spoken', '一般现在时被动：is + 过去分词 spoken。'),
      fillExercise('g7-grammar-verbs-02-e2', 'The bridge ___ (build) in 1990.', 'was built', '一般过去时被动：was + 过去分词 built。'),
      choiceExercise(
        'g7-grammar-verbs-02-e3',
        'The problem ___ already ___.',
        ['has; solved', 'has been; solved', 'is; solve', 'was; solving'],
        'has been; solved',
        'already 提示用现在完成时被动 has been + 过去分词。'
      ),
      choiceExercise(
        'g7-grammar-verbs-02-e4',
        'The letter ___ tomorrow.',
        ['will send', 'will be sent', 'sends', 'sent'],
        'will be sent',
        '将来时被动结构为 will be + 过去分词。'
      ),
      choiceExercise(
        'g7-grammar-verbs-02-e5',
        'The book ___ by Mark Twain.',
        ['wrote', 'was written', 'is writing', 'writes'],
        'was written',
        '书是"被写的"，使用被动语态 was written by…。'
      )
    ]
  },
  {
    id: 'g7-grammar-verbs-03',
    title: '情态动词（Modal Verbs）',
    category: 'morphology',
    subcategory: 'verb-modal',
    gradeLevel: 7,
    difficulty: 3,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '情态动词表示说话人的语气、态度或推测，本身有词义但不完整，需与行为动词原形一起构成谓语。情态动词没有人称和数的变化（have to 除外）。常见情态动词：can/could（能，可以，可能），may/might（可以，可能），must（必须，肯定），have to（不得不），shall/should（应该），will/would（愿意，将要），need（需要，多用于否定与疑问句）。must 表推测时否定用 can\'t（不可能），而不是 mustn\'t（禁止）。',
    examples: examples([
      ['He can speak three languages.', '他能说三种语言。'],
      ['Could you help me?', '你能帮我吗？（委婉请求）'],
      ['May I come in?', '我可以进来吗？'],
      ['You must finish your homework first.', '你必须先完成作业。'],
      ['He must be at home now. (推测)', '他现在肯定在家。'],
      ['He can\'t be at home. (否定推测)', '他不可能在家。'],
      ['You should study hard.', '你应该努力学习。'],
      ['Would you like some tea?', '你想来点茶吗？'],
      ['He has to work on Sundays.', '他周日也得工作。（客观需要）'],
      ['You mustn\'t smoke here.', '你禁止在此吸烟。']
    ]),
    commonMistakes: mistakes([
      ['He can speaks English.', 'He can speak English.', '情态动词之后用动词原形。'],
      ['You must to go now.', 'You must go now.', 'must 后直接加动词原形，不加 to。'],
      ['He mustn\'t be at home.', 'He can\'t be at home.', '否定推测用 can\'t，而不是 mustn\'t（表禁止）。'],
      ['May I go now? — Yes, you may not.', 'May I go now? — Yes, you may.', '肯定回答不用 may not，直接用 may。'],
      ['I don\'t can swim.', 'I can\'t swim.', '情态动词的否定直接在情态动词后加 not，不用 don\'t。']
    ]),
    exercises: [
      fillExercise('g7-grammar-verbs-03-e1', 'He ___ (能) speak three languages.', 'can', 'can 表能力，后接动词原形。'),
      fillExercise('g7-grammar-verbs-03-e2', 'You ___ (必须) finish your homework first.', 'must', 'must 表必须、命令，后接动词原形。'),
      choiceExercise(
        'g7-grammar-verbs-03-e3',
        'He ___ be at home; the light is on.',
        ['must', 'can\'t', 'may not', 'need'],
        'must',
        '灯亮着，说明他"肯定"在家，用 must 表肯定推测。'
      ),
      choiceExercise(
        'g7-grammar-verbs-03-e4',
        'You ___ play with fire. It\'s dangerous.',
        ['must', 'mustn\'t', 'may', 'can'],
        'mustn\'t',
        '玩火是危险的，应用 mustn\'t 表示"禁止"。'
      ),
      choiceExercise(
        'g7-grammar-verbs-03-e5',
        '___ you help me, please?',
        ['May', 'Could', 'Must', 'Should'],
        'Could',
        'could 用于礼貌地提出请求，比 can 更委婉。'
      )
    ]
  },
  {
    id: 'g8-grammar-verbs-01',
    title: '动词不定式（The Infinitive）',
    category: 'morphology',
    subcategory: 'verb-infinitive',
    gradeLevel: 8,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-verbs-03'],
    rule:
      '动词不定式的基本形式是"to + 动词原形"，否定形式为"not to + 动词原形"。不定式在句子中可作主语、宾语、表语、定语、状语、宾语补足语。常接不定式作宾语的动词：want, hope, wish, decide, plan, agree, promise, would like, choose, expect, learn, prepare, refuse, offer, afford, forget, remember, try, stop 等。常接不定式作宾补的动词：ask, tell, want, would like, advise, allow, encourage, invite, teach, expect, warn 等（结构：v + sb + to do）。使役动词（make, let, have）和感官动词（see, hear, watch, notice, feel, listen to, look at）后接不定式作宾补时省略 to（被动语态中要还原 to）。疑问词 + 不定式结构可作主语或宾语。',
    examples: examples([
      ['To see is to believe.', '眼见为实。（作主语、表语）'],
      ['I want to go home.', '我想回家。（want to do 作宾语）'],
      ['He decided to study abroad.', '他决定出国留学。'],
      ['She asked me to help her.', '她要我帮她。（ask sb to do）'],
      ['The teacher told us not to be late.', '老师让我们不要迟到。（tell sb not to do）'],
      ['I saw him enter the room. (省略 to)', '我看见他进了房间。'],
      ['He was made to work all day. (被动还原 to)', '他被迫整天工作。'],
      ['I don\'t know what to do next.', '我不知道接下来该做什么。（疑问词 + 不定式）'],
      ['It\'s important to learn English well.', '学好英语很重要。（it 作形式主语）'],
      ['I have something to tell you.', '我有些事要告诉你。（不定式作定语）']
    ]),
    commonMistakes: mistakes([
      ['I want go home.', 'I want to go home.', 'want 后接不定式，必须有 to。'],
      ['He decided study abroad.', 'He decided to study abroad.', 'decide 后接 to do。'],
      ['The teacher told me to not be late.', 'The teacher told me not to be late.', '不定式否定形式是 not to do，not 应放在 to 之前。'],
      ['He made me to work all day.', 'He made me work all day.', '使役动词 make 后接不定式作宾补时要省略 to。'],
      ['I don\'t know to do what.', 'I don\'t know what to do.', '"疑问词 + 不定式"结构中疑问词在前。']
    ]),
    exercises: [
      fillExercise('g8-grammar-verbs-01-e1', 'I want ___ (go) home.', 'to go', 'want 后接不定式 to do。'),
      fillExercise('g8-grammar-verbs-01-e2', 'The teacher told us ___ (not be) late.', 'not to be', 'tell sb not to do sth 否定形式 not to do。'),
      choiceExercise(
        'g8-grammar-verbs-01-e3',
        'He made me ___ all day.',
        ['to work', 'work', 'working', 'worked'],
        'work',
        'make sb do sth 中不定式作宾补省略 to。'
      ),
      choiceExercise(
        'g8-grammar-verbs-01-e4',
        'I don\'t know ___ next.',
        ['to do what', 'what to do', 'what do', 'do what'],
        'what to do',
        '"疑问词 + 不定式"是固定结构，作 know 的宾语。'
      ),
      choiceExercise(
        'g8-grammar-verbs-01-e5',
        'It\'s important ___ English well.',
        ['learn', 'to learn', 'learning', 'learned'],
        'to learn',
        'It is + adj + to do sth，不定式为真正主语。'
      )
    ]
  },
  {
    id: 'g8-grammar-verbs-02',
    title: '动名词（The Gerund）',
    category: 'morphology',
    subcategory: 'verb-gerund',
    gradeLevel: 8,
    difficulty: 4,
    prerequisiteIds: ['g4-grammar-verbs-01'],
    rule:
      '动名词由"动词原形 + -ing"构成，在句子中起名词作用，可作主语、宾语、表语、定语。常接动名词作宾语的动词：enjoy, finish, mind, practice, keep, suggest, avoid, miss, risk, imagine, consider, admit, deny, dislike, escape, pardon, resist, understand 等。一些短语动词（be good at, be interested in, be busy, be used to, look forward to, give up, put off, feel like, have fun/difficulty/trouble/problem (in) doing）也后接动名词。注意：stop doing（停止做某事）≠ stop to do（停下来去做另一件事）；remember/forget doing（记得/忘记做过）≠ remember/forget to do（记得/忘记要做）；try doing（尝试做）≠ try to do（努力做）；mean doing（意味着）≠ mean to do（打算做）。',
    examples: examples([
      ['Swimming is my favorite sport.', '游泳是我最喜欢的运动。（作主语）'],
      ['I enjoy reading novels.', '我喜欢读小说。（enjoy doing）'],
      ['He finished writing the report.', '他写完了报告。'],
      ['Would you mind opening the window?', '你介意打开窗户吗？'],
      ['She is good at singing.', '她擅长唱歌。（be good at doing）'],
      ['I am looking forward to seeing you again.', '我期待再次见到你。（look forward to doing）'],
      ['Stop talking, please! The teacher is coming.', '请别说话了！老师来了。（停止做）'],
      ['He stopped to have a rest.', '他停下来休息了一会儿。（停下一件事去做另一件）'],
      ['Remember to lock the door when you leave.', '离开时记得锁门。（记得要做）'],
      ['I remember locking the door.', '我记得锁了门。（记得做过）']
    ]),
    commonMistakes: mistakes([
      ['I enjoy to read novels.', 'I enjoy reading novels.', 'enjoy 后接动名词，不接不定式。'],
      ['Please stop to talk.', 'Please stop talking.', '表示"停止正在做的事"用 stop doing。'],
      ['I am looking forward to see you.', 'I am looking forward to seeing you.', 'look forward to 中的 to 是介词，后接动名词。'],
      ['He is good at swim.', 'He is good at swimming.', '介词 at 后接动名词 swimming。'],
      ['Would you mind to open the door?', 'Would you mind opening the door?', 'mind 后接动名词 doing。']
    ]),
    exercises: [
      fillExercise('g8-grammar-verbs-02-e1', 'I enjoy ___ (read) novels.', 'reading', 'enjoy 后接动名词 doing。'),
      fillExercise('g8-grammar-verbs-02-e2', 'He is good at ___ (swim).', 'swimming', '介词 at 后接动名词。'),
      choiceExercise(
        'g8-grammar-verbs-02-e3',
        'Would you mind ___ the window?',
        ['open', 'to open', 'opening', 'opened'],
        'opening',
        'mind 后接动名词 doing，意为"介意做某事"。'
      ),
      choiceExercise(
        'g8-grammar-verbs-02-e4',
        'I am looking forward to ___ you again.',
        ['see', 'to see', 'seeing', 'saw'],
        'seeing',
        'look forward to 中 to 是介词，后接动名词。'
      ),
      choiceExercise(
        'g8-grammar-verbs-02-e5',
        'Please stop ___ ! The teacher is coming.',
        ['to talk', 'talking', 'talk', 'talks'],
        'talking',
        '表示"停止正在做的事"用 stop doing。'
      )
    ]
  }
]
