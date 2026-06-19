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

export const grammarSyntaxPart2: GrammarPoint[] = [
  {
    id: 'g7-grammar-syntax-02',
    title: '定语从句（The Attributive Clause）',
    category: 'syntax',
    subcategory: 'clause-attributive',
    gradeLevel: 7,
    difficulty: 5,
    prerequisiteIds: ['g6-grammar-syntax-01'],
    rule:
      '定语从句用来修饰主句中的某一名词或代词（即先行词），通常由关系代词或关系副词引导。关系代词：who（指人，作主语/宾语）、whom（指人，作宾语，正式）、whose（指人或物，作定语，表示所属）、which（指物，作主语/宾语）、that（指人或物，作主语/宾语，不能引导非限定性定语从句、不能放在介词后）。关系副词：when（指时间，先行词为时间名词，相当于"介词 + which"）、where（指地点，先行词为地点名词，相当于"介词 + which"）、why（指原因，先行词为 reason，相当于 for which）。关系代词在从句中作宾语时，可省略（that/who/whom/which）。限定性定语从句与主句之间不用逗号分开；非限定性定语从句用逗号与主句分开，不能用 that 引导。',
    examples: examples([
      ['The man who/that is standing there is my father.', '站在那里的那个人是我父亲。（who/that 指人，作主语）'],
      ['The girl (whom/who/that) we saw yesterday is my sister.', '我们昨天看见的那个女孩是我妹妹。（whom/who/that 指人，作宾语，可省略）'],
      ['Do you know the boy whose father is a doctor?', '你认识父亲是医生的那个男孩吗？（whose 作定语，表所属）'],
      ['This is the book which/that I bought yesterday.', '这是我昨天买的那本书。（which/that 指物，作宾语）'],
      ['The house which/that stands on the hill is mine.', '坐落在山上的那所房子是我的。（which/that 指物，作主语）'],
      ['This is the factory where my father works. (= in which)', '这就是我父亲工作的工厂。（where = in which）'],
      ['I remember the day when I first came to Beijing. (= on which)', '我记得我第一次来北京的那一天。（when = on which）'],
      ['This is the reason why he was late. (= for which)', '这就是他迟到的原因。（why = for which）'],
      ['He gave me a book, which was very interesting.', '他给了我一本书，那本书很有趣。（非限定性定语从句，用 which）'],
      ['As is known to all, the earth is round.', '众所周知，地球是圆的。（as 引导非限定性定语从句，可置于句首）']
    ]),
    commonMistakes: mistakes([
      ['The man which is standing there is my father.', 'The man who/that is standing there is my father.', '指人不能用 which，应用 who/that。'],
      ['This is the book who I bought yesterday.', 'This is the book which/that I bought yesterday.', '指物应用 which/that，不用 who。'],
      ['This is the factory which my father works.', 'This is the factory where my father works. / This is the factory in which my father works.', '先行词 factory 在从句中作地点状语，用 where 或 in which。'],
      ['He gave me a book, that was very interesting.', 'He gave me a book, which was very interesting.', '非限定性定语从句不能用 that 引导。'],
      ['This is the best film which I have ever seen.', 'This is the best film that I have ever seen.', '先行词被最高级修饰时，关系代词常用 that。']
    ]),
    exercises: [
      fillExercise('g7-grammar-syntax-02-e1', 'The man ___ is standing there is my father.', 'who', '先行词 man 指人，在从句中作主语，用 who/that。'),
      fillExercise('g7-grammar-syntax-02-e2', 'This is the factory ___ my father works.', 'where', '先行词 factory 是地点，从句中缺少地点状语，用 where = in which。'),
      choiceExercise(
        'g7-grammar-syntax-02-e3',
        'Do you know the boy ___ father is a doctor?',
        ['who', 'which', 'whose', 'whom'],
        'whose',
        '表示"男孩的父亲"的所属关系，用 whose。'
      ),
      choiceExercise(
        'g7-grammar-syntax-02-e4',
        'This is the most interesting story ___ I have ever read.',
        ['which', 'who', 'that', 'what'],
        'that',
        '先行词被最高级修饰时，关系代词常用 that。'
      ),
      choiceExercise(
        'g7-grammar-syntax-02-e5',
        'He gave me a pencil, ___ was red. (非限定性定语从句)',
        ['that', 'which', 'who', 'what'],
        'which',
        '非限定性定语从句用逗号与主句分开，不能用 that 引导，应用 which。'
      )
    ]
  },
  {
    id: 'g8-grammar-syntax-01',
    title: '强调句（Emphatic Sentences）',
    category: 'syntax',
    subcategory: 'sentence-emphasis',
    gradeLevel: 8,
    difficulty: 5,
    prerequisiteIds: ['g6-grammar-syntax-01'],
    rule:
      '英语中常用的强调结构为：It is/was + 被强调部分（通常是主语、宾语或状语）+ that/who + 其他部分。被强调的是人时，可用 that 或 who；被强调的是物或其他成分（如时间、地点、原因、方式等状语）时，一律用 that，不能用 which/when/where/why。判断是否是强调句的方法：去掉 It is/was 和 that/who 之后，句子结构完整、意思清楚即为强调句。注意：强调 not…until 句型时，要把 not 与 until 一起提前，即 It is/was not until… that…。对谓语动词强调时，在动词前加 do/does/did（仅限于一般现在时和一般过去时的肯定陈述句中）。',
    examples: examples([
      ['It is Tom who/that broke the window.', '是汤姆打破了窗户。（强调主语 Tom）'],
      ['It was a book that he gave me yesterday.', '他昨天给我的是一本书。（强调直接宾语 a book）'],
      ['It was yesterday that he came back.', '他是在昨天回来的。（强调时间状语 yesterday，用 that，不用 when）'],
      ['It was in Beijing that I met her for the first time.', '我第一次见到她是在北京。（强调地点状语，用 that，不用 where）'],
      ['It was not until midnight that he came back.', '直到半夜他才回来。（强调 not…until）'],
      ['It is not until you have finished your homework that you can go out.', '直到你做完作业你才能出去。（强调 not…until）'],
      ['It was because he was ill that he didn\'t go to school.', '是因为生病他才没去上学。（强调原因状语，用 that，不用 why）'],
      ['Do come to school on time tomorrow!', '明天务必按时到校！（do + 动词原形表强调）'],
      ['He does work hard.', '他确实工作努力。（does + 动词原形）'],
      ['She did come yesterday.', '她昨天确实来了。（did + 动词原形）']
    ]),
    commonMistakes: mistakes([
      ['It was yesterday when he came back.', 'It was yesterday that he came back.', '强调时间状语时，用 that，不用 when。'],
      ['It was in Beijing where I met her.', 'It was in Beijing that I met her.', '强调地点状语时，用 that，不用 where。'],
      ['It was why he was late that he missed the bus.', 'It was because he missed the bus that he was late.', '强调原因状语时用 because 引导，不用 why。'],
      ['He does works hard.', 'He does work hard.', 'do/does/did 强调谓语动词时，后面的动词用原形。'],
      ['It was Tom who broke the window is true.', 'It is true that Tom broke the window. / It was Tom that broke the window.', '强调句与主语从句不要混淆。']
    ]),
    exercises: [
      fillExercise('g8-grammar-syntax-01-e1', 'It ___ Tom who/that broke the window.', 'is/was', '强调句型用 It is/was 开头。'),
      fillExercise('g8-grammar-syntax-01-e2', 'It was yesterday ___ he came back.', 'that', '强调时间状语时用 that，不用 when。'),
      choiceExercise(
        'g8-grammar-syntax-01-e3',
        'It was not until midnight ___ he came back.',
        ['when', 'that', 'which', 'where'],
        'that',
        '强调 not…until 句型时仍用 that 连接。'
      ),
      choiceExercise(
        'g8-grammar-syntax-01-e4',
        'It was in the park ___ I met her.',
        ['where', 'that', 'which', 'when'],
        'that',
        '强调地点状语 in the park，用 that。若去掉 It was…that… 结构完整，说明是强调句。'
      ),
      choiceExercise(
        'g8-grammar-syntax-01-e5',
        'He ___ work hard. (强调谓语)',
        ['is', 'does', 'did', 'do'],
        'does',
        '对一般现在时第三人称单数的谓语动词强调时用 does + 动词原形。'
      )
    ]
  },
  {
    id: 'g8-grammar-syntax-02',
    title: '倒装（Inversion）',
    category: 'syntax',
    subcategory: 'sentence-inversion',
    gradeLevel: 8,
    difficulty: 5,
    prerequisiteIds: ['g5-grammar-syntax-02', 'g7-grammar-syntax-01'],
    rule:
      '倒装分全部倒装和部分倒装。全部倒装是把整个谓语放在主语之前，常用于：① 以 here/there/now/then/out/in/up/down/away/off 等副词开头的句子中（主语是代词时不倒装）；② 地点状语/方位介词短语置于句首，且主语为名词时（主语为代词时不倒装）。部分倒装是把助动词/情态动词/be 动词放在主语之前，谓语动词的其余部分保留在主语后，常用于：① 否定意义的词或短语（never, seldom, rarely, little, hardly, not only, not until, by no means, in no way, at no time）位于句首时；② only + 状语（副词/介词短语/状语从句）位于句首时；③ so/neither/nor 位于句首表示"也/也不"时；④ as 引导的让步状语从句中（形容词/副词/名词 + as + 主语 + 谓语，名词前不加冠词）；⑤ so/such…that 句型中，若"so/such + 形容词/副词/名词"置于句首时，主句要部分倒装；⑥ 虚拟条件句中省略 if 时（were/had/should 置于句首）。',
    examples: examples([
      ['Here comes the bus!', '公共汽车来了！（全部倒装，主语是名词）'],
      ['There he goes. (主语是代词 he，不倒装)', '他走了。'],
      ['Out rushed the children.', '孩子们冲了出去。（全部倒装，副词 out 开头）'],
      ['South of the city lies a big lake.', '城市的南边有一个大湖。（全部倒装，地点状语前置）'],
      ['Never have I seen such a beautiful place.', '我从未见过如此美丽的地方。（部分倒装，never 位于句首）'],
      ['Not only does he speak English, but also he speaks French.', '他不仅说英语，而且说法语。（部分倒装）'],
      ['Only in this way can you learn English well.', '只有用这种方式你才能学好英语。（only + 介词短语，句首倒装）'],
      ['Only when he came back did I know the truth.', '只有当他回来时，我才知道真相。（only + 从句，主句倒装）'],
      ['So fast does he run that no one can catch up with him.', '他跑得如此之快，没人能追上他。（so 提前，主句部分倒装）'],
      ['Child as he is, he knows a lot. (= Though he is a child)', '尽管他是个孩子，他却懂得很多。（as 引导让步状语从句倒装，child 前不加冠词）'],
      ['Were I you, I would study harder. (= If I were you)', '如果我是你，我会更努力学习。（虚拟条件句省略 if，were 提前）'],
      ['I like English. So does he.', '我喜欢英语，他也喜欢。（so 开头表示"也"，部分倒装）']
    ]),
    commonMistakes: mistakes([
      ['Here comes he!', 'Here he comes!', '以 here/there 开头，主语是代词时不倒装。'],
      ['Never I have seen such a thing.', 'Never have I seen such a thing.', '否定副词 never 位于句首，应用部分倒装，即把助动词 have 提前。'],
      ['Only you can do it well. (正确。only 修饰主语，不用倒装)', 'Only you can do it well.', 'only 修饰主语时不倒装；仅当 only + 状语位于句首时才倒装。'],
      ['Child as he is, but he knows a lot.', 'Child as he is, he knows a lot.', 'as 引导的让步状语从句与主句之间不用 but。'],
      ['Not only he speaks English, but also French.', 'Not only does he speak English, but also French.', 'not only 位于句首时，第一个分句要用部分倒装。'],
      ['I like English. So he does.', 'I like English. So does he.', '表示"（另一个人）也……"时用 so + 倒装结构。']
    ]),
    exercises: [
      fillExercise('g8-grammar-syntax-02-e1', 'Here ___ (come) the bus!', 'comes', '以 here 开头，主语 bus 是名词，需要全部倒装，动词用第三人称单数 comes。'),
      fillExercise('g8-grammar-syntax-02-e2', 'Never ___ I seen such a beautiful place.', 'have', 'never 位于句首时句子部分倒装，把助动词 have 放在主语 I 之前。'),
      choiceExercise(
        'g8-grammar-syntax-02-e3',
        'Only in this way ___ learn English well.',
        ['you can', 'can you', 'you will', 'you should'],
        'can you',
        '"only + 介词短语"位于句首时，主句用部分倒装：助动词/情态动词 + 主语 + 动词原形。'
      ),
      choiceExercise(
        'g8-grammar-syntax-02-e4',
        'I like English. ___ .',
        ['So does he.', 'So he does.', 'Neither does he.', 'So he likes.'],
        'So does he.',
        '表示前面提到的肯定情况也适合于另一个人，用 so + 倒装结构。'
      ),
      choiceExercise(
        'g8-grammar-syntax-02-e5',
        '___ as he is, he knows a lot.',
        ['A child', 'Child', 'The child', 'Children'],
        'Child',
        'as 引导的让步状语从句中，提到单数可数名词时前置，名词前不加冠词 a/an。'
      )
    ]
  },
  {
    id: 'g9-grammar-syntax-01',
    title: '虚拟语气（The Subjunctive Mood）',
    category: 'syntax',
    subcategory: 'sentence-subjunctive',
    gradeLevel: 9,
    difficulty: 5,
    prerequisiteIds: ['g7-grammar-syntax-01'],
    rule:
      '虚拟语气表示说话人的愿望、假设、猜测或建议，而不表示客观存在的事实。常见用法：① 虚拟条件句：与现在事实相反——if 从句用一般过去时（be 动词用 were），主句用 would/could/should/might + 动词原形；与过去事实相反——if 从句用过去完成时（had + 过去分词），主句用 would/could/should/might + have + 过去分词；与将来事实相反——if 从句用一般过去时/were to + 动词原形/should + 动词原形，主句用 would/could/should/might + 动词原形。if 从句中如有 were/had/should，可省略 if，并把 were/had/should 放在句首（倒装）。② wish 后的宾语从句：与现在事实相反用过去时；与过去事实相反用过去完成时（had done）或 would/could have done；与将来事实相反用 would/could/might + 动词原形。③ as if/as though 引导的方式状语从句：与 wish 用法类似。④ would rather (that)… 表示"宁愿"：指现在或将来用过去时；指过去用过去完成时。⑤ suggest/propose/advise/recommend/insist/order/command/demand/request/require 等表示建议、命令、要求、主张的动词后接宾语从句时，用"(should) + 动词原形"，should 可省略。⑥ It is (high/about) time (that)… 表示"（早）该做……了"，从句谓语用一般过去时或 should + 动词原形（should 不可省略）。⑦ If only…! 表示"要是……就好了"，用法同 wish。',
    examples: examples([
      ['If I were you, I would study harder. (与现在事实相反)', '如果我是你，我会更努力学习。'],
      ['If he had taken my advice, he would have succeeded. (与过去事实相反)', '如果他听了我的建议，他就会成功了。'],
      ['If it should rain tomorrow, the sports meeting would be put off. (与将来事实相反)', '如果明天下雨，运动会就会推迟。'],
      ['Were I you, I would go there. (= If I were you)', '如果我是你，我会去那里。（省略 if，were 提前）'],
      ['Had I known the news earlier, I would have told you. (= If I had known)', '要是我早一点知道这个消息，我早就告诉你了。（省略 if，had 提前）'],
      ['I wish I were a bird. (与现在事实相反)', '我希望我是一只鸟。'],
      ['I wish I had known the answer yesterday. (与过去事实相反)', '我要是昨天就知道答案就好了。'],
      ['I wish I could fly to the moon some day. (与将来事实相反)', '我希望有一天能飞往月球。'],
      ['He talks as if he knew everything. (与现在事实相反)', '他谈起话来好像什么都知道。'],
      ['I would rather you came tomorrow. (与将来相反)', '我宁愿你明天来。'],
      ['I would rather you had come yesterday. (与过去相反)', '我宁愿你昨天来过。'],
      ['The teacher suggested that we (should) read more books.', '老师建议我们多读书。（suggest 后从句用 should + 动词原形）'],
      ['It is high time (that) we went home.', '我们该回家了。（It is time 后用过去时）'],
      ['If only I had taken your advice!', '我要是听了你的建议就好了！']
    ]),
    commonMistakes: mistakes([
      ['If I am you, I will go.', 'If I were you, I would go.', '表示与现在事实相反的虚拟，be 动词用 were，主句用 would + 动词原形。'],
      ['If he had taken my advice, he would succeed.', 'If he had taken my advice, he would have succeeded.', '与过去事实相反的虚拟，主句用 would have + 过去分词。'],
      ['I wish I am a bird.', 'I wish I were a bird.', 'wish 引导的宾语从句用虚拟语气，与现在事实相反用一般过去时，be 动词用 were。'],
      ['I wish I knew the answer yesterday.', 'I wish I had known the answer yesterday.', '与过去事实相反用过去完成时 had + 过去分词。'],
      ['The teacher suggested that we would read more.', 'The teacher suggested that we (should) read more.', 'suggest 等动词后宾语从句用"(should) + 动词原形"。'],
      ['It is time that we go home.', 'It is time that we went home. / It is time that we should go home.', 'It is (high/about) time 后从句中用过去时或 should + 动词原形。']
    ]),
    exercises: [
      fillExercise('g9-grammar-syntax-01-e1', 'If I ___ (be) you, I would study harder.', 'were', '与现在事实相反的虚拟条件句中，be 动词一律用 were。'),
      fillExercise('g9-grammar-syntax-01-e2', 'If he had taken my advice, he would ___ (succeed).', 'have succeeded', '与过去事实相反的虚拟，主句用 would have + 过去分词。'),
      choiceExercise(
        'g9-grammar-syntax-01-e3',
        'I wish I ___ a bird.',
        ['am', 'is', 'were', 'be'],
        'were',
        'wish 后宾语从句表达与现在事实相反的愿望，be 动词用 were。'
      ),
      choiceExercise(
        'g9-grammar-syntax-01-e4',
        'The teacher suggested that we ___ more books.',
        ['read', 'would read', 'readed', 'reads'],
        'read',
        'suggest 等表建议的动词后宾语从句用"(should) + 动词原形"，should 可省略。'
      ),
      choiceExercise(
        'g9-grammar-syntax-01-e5',
        'It is high time that we ___ home.',
        ['go', 'went', 'will go', 'go to'],
        'went',
        'It is (high/about) time (that) 从句中通常用过去时（也可用 should + 动词原形，should 不可省略）。'
      )
    ]
  },
  {
    id: 'g4-grammar-syntax-04',
    title: '冠词（Articles）',
    category: 'syntax',
    subcategory: 'article-definite-indefinite',
    gradeLevel: 4,
    difficulty: 3,
    prerequisiteIds: ['g3-grammar-01'],
    rule:
      '英语冠词分三种：不定冠词 a/an（表示"一个"，表泛指），定冠词 the（表示"这个/那个"，表特指），零冠词（即不使用冠词）。a 用于以辅音音素（不是辅音字母）开头的词前；an 用于以元音音素开头的词前。定冠词 the 的基本用法：特指某（些）人或物；指谈话双方都知道的人或物；复述上文提过的人或物；用于世界上独一无二的事物前；用于序数词和最高级前；用于形容词前表示一类人（the old, the young, the rich, the poor）；用于由普通名词构成的专有名词前（the Great Wall, the United States）；用于某些固定词组中。零冠词的基本用法：复数名词泛指一类人或事物时；不可数名词表示一般概念时；在星期、月份、季节、节日前（特指时加 the）；在学科、语言、球类运动、三餐饭的名词前（有形容词修饰时可加冠词，如 have a big breakfast）；在某些固定词组中（at home, by bus, in bed, go to school 等）。',
    examples: examples([
      ['a book, a pen, a university, a European', '一本书，一支钢笔，一所大学，一个欧洲人（辅音音素开头）'],
      ['an apple, an egg, an hour, an honest man, an English boy', '一个苹果，一个鸡蛋，一小时，一个诚实的人，一个英国男孩（元音音素开头）'],
      ['The book on the desk is mine.', '桌上的那本书是我的。（特指）'],
      ['Pass me the salt, please.', '请把盐递给我。（双方皆知）'],
      ['I have a cat. The cat is white.', '我有一只猫。那只猫是白色的。（复述上文）'],
      ['The sun rises in the east.', '太阳从东方升起。（独一无二）'],
      ['He is the tallest boy in our class.', '他是我们班最高的男孩。（最高级前）'],
      ['The old should be taken good care of.', '老年人应得到好好照顾。（the + 形容词表一类人）'],
      ['I go to school every day.', '我每天上学。（固定词组，零冠词）'],
      ['We have lunch at school.', '我们在学校吃午饭。（三餐饭前零冠词）'],
      ['He can play football well.', '他足球踢得好。（球类运动前零冠词）'],
      ['English is easy to learn.', '英语容易学。（语言前零冠词）'],
      ['We have four seasons in a year: spring, summer, autumn and winter.', '一年有四季：春、夏、秋、冬。（季节前零冠词）']
    ]),
    commonMistakes: mistakes([
      ['a apple', 'an apple', 'apple 以元音音素开头，应用 an。'],
      ['an university', 'a university', 'university 虽以元音字母 u 开头，但发音为 /ˌjuːnɪˈvɜːsəti/，以辅音音素 /j/ 开头，应用 a。'],
      ['I go to the school every day.', 'I go to school every day.', 'go to school 是固定词组，表示"上学"，中间不加 the。'],
      ['He plays the football well.', 'He plays football well.', '球类运动前通常不加定冠词 the。'],
      ['He is an European.', 'He is a European.', 'European 以辅音音素 /j/ 开头，应用 a。'],
      ['I have the lunch at home.', 'I have lunch at home.', '三餐饭前一般不加冠词。']
    ]),
    exercises: [
      fillExercise('g4-grammar-syntax-04-e1', 'I have ___ apple. (用 a/an 填空)', 'an', 'apple 以元音音素开头用 an。'),
      fillExercise('g4-grammar-syntax-04-e2', 'I have ___ useful book. (用 a/an 填空)', 'a', 'useful 以辅音音素 /j/ 开头用 a。'),
      choiceExercise(
        'g4-grammar-syntax-04-e3',
        'He goes to ___ school every day.',
        ['a', 'an', 'the', '/'],
        '/',
        'go to school 是固定词组，表示"上学"，中间不加冠词。'
      ),
      choiceExercise(
        'g4-grammar-syntax-04-e4',
        '___ sun rises in ___ east.',
        ['A; the', 'The; the', 'The; an', 'A; an'],
        'The; the',
        '世界上独一无二的事物前和表示方位的名词前通常加 the。'
      ),
      choiceExercise(
        'g4-grammar-syntax-04-e5',
        'He is ___ honest man.',
        ['a', 'an', 'the', '/'],
        'an',
        'honest 的 h 不发音，以元音音素 /ɒ/ 开头，应用 an。'
      )
    ]
  },
  {
    id: 'g5-grammar-syntax-03',
    title: '介词与介词短语（Prepositions & Prepositional Phrases）',
    category: 'syntax',
    subcategory: 'preposition',
    gradeLevel: 5,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-syntax-01'],
    rule:
      '介词（preposition）表示名词/代词/动名词等与句中其他词之间的关系，不能单独作句子成分。介词后面的名词/代词/动名词等叫介词宾语。介词 + 介词宾语构成介词短语，在句中可作状语、定语、表语、宾补等。表示时间的介词：at 用于具体时刻、节假日（at 6 o\'clock, at Christmas）；on 用于具体某一天、星期、具体某一天的早中晚（on Sunday, on the morning of June 1st）；in 用于月份、季节、年份、世纪、一天的某段时间（in May, in summer, in 2025, in the morning）；for + 时间段；since + 时间点；by + 时间（到……为止）；until/till（直到）。表示地点的介词：in 在……里面/大地方；on 在……上面；at 在……处（小地方）；over 在……正上方；under 在……正下方；above 在……上方（不一定正上方）；below 在……下方（不一定正下方）；between 在两者之间；among 在三者或三者以上之间；beside 在……旁边；near 在……附近；behind 在……后面；in front of 在……（外部的）前面；in the front of 在……（内部的）前部。常见固定介词短语：on foot, by bike/bus/car/plane/ship/train/sea/air, at home, at school, in bed, in hospital, in trouble, on duty, on business, in time, on time, at last, at first, by the way, in a word, in fact, in public, in surprise, with a smile, without help 等。',
    examples: examples([
      ['I get up at 6:00 in the morning.', '我早上 6 点起床。（at + 时刻；in + 一天中的时间段）'],
      ['We have four classes in the morning.', '我们上午有四节课。'],
      ['He was born on June 1st, 2000.', '他出生于 2000 年 6 月 1 日。（on + 具体日期）'],
      ['We have lunch at noon.', '我们中午吃午饭。（at noon/at night）'],
      ['I have been in Beijing for three years.', '我在北京已经三年了。（for + 时间段）'],
      ['He has lived here since 2015.', '自 2015 年起他就住在这里。（since + 时间点）'],
      ['The book is on the desk.', '书在书桌上。'],
      ['The cat is under the chair.', '猫在椅子下面。'],
      ['The picture is above the blackboard.', '图片在黑板上方。'],
      ['Shanghai is in the east of China.', '上海位于中国东部。（在内部）'],
      ['Japan is to the east of China.', '日本在中国以东。（不接壤）'],
      ['He sits between Tom and me.', '他坐在汤姆和我之间。（两者之间）'],
      ['She is standing among the children.', '她站在孩子们中间。（三者及以上）'],
      ['I go to school by bike every day.', '我每天骑自行车上学。（by + 交通工具，零冠词）'],
      ['Please come here on time tomorrow.', '请明天准时来这儿。（on time 准时）']
    ]),
    commonMistakes: mistakes([
      ['I get up on 6 o\'clock.', 'I get up at 6 o\'clock.', '具体时刻前用介词 at，不用 on。'],
      ['He was born in June 1st.', 'He was born on June 1st.', '具体某一天前用介词 on。'],
      ['I have studied English since three years.', 'I have studied English for three years.', 'since 后接时间点；for 后接时间段。'],
      ['I go to school by the bike.', 'I go to school by bike.', 'by + 交通工具名词，不用冠词。'],
      ['He sits between you and I.', 'He sits between you and me.', 'between 是介词，后接宾格 me，不用主格 I。']
    ]),
    exercises: [
      fillExercise('g5-grammar-syntax-03-e1', 'I get up ___ 6 o\'clock.', 'at', '具体时刻前用介词 at。'),
      fillExercise('g5-grammar-syntax-03-e2', 'He was born ___ June 1st.', 'on', '具体的日期前用介词 on。'),
      choiceExercise(
        'g5-grammar-syntax-03-e3',
        'I have been in Beijing ___ three years.',
        ['since', 'for', 'in', 'at'],
        'for',
        'for + 时间段；since + 时间点。three years 是时间段，用 for。'
      ),
      choiceExercise(
        'g5-grammar-syntax-03-e4',
        'He sits ___ Tom and me.',
        ['among', 'between', 'beside', 'near'],
        'between',
        'between 用于两者之间，常与 and 连用。'
      ),
      choiceExercise(
        'g5-grammar-syntax-03-e5',
        'I go to school ___ bike every day.',
        ['on', 'in', 'by', 'with'],
        'by',
        'by + 交通工具名词（零冠词）表示方式。'
      )
    ]
  },
  {
    id: 'g6-grammar-syntax-02',
    title: '现在完成时（Present Perfect Tense）',
    category: 'syntax',
    subcategory: 'tense-present-perfect',
    gradeLevel: 6,
    difficulty: 4,
    prerequisiteIds: ['g5-grammar-verbs-01'],
    rule:
      '现在完成时表示过去发生的动作对现在造成的影响，或从过去持续到现在的动作或状态。结构：have/has + 过去分词。规则动词的过去分词与过去式相同（加-ed）；不规则动词需单独记忆（如 go→gone, see→seen, eat→eaten）。常用状语：already, yet, just, ever, never, before, so far, for + 时间段, since + 过去时间点。have been to 表示"去过（已回）"；have gone to 表示"去了（还没回）"。现在完成时不与具体的过去时间状语（yesterday, last week, in 2000 等）连用。',
    examples: examples([
      ['I have already finished my homework.', '我已经做完作业了。'],
      ['Have you ever been to Beijing?', '你曾经去过北京吗？'],
      ['He has never seen such a beautiful place.', '他从未见过如此美丽的地方。'],
      ['She has lived here for ten years.', '她在这里住了十年了。'],
      ['We have known each other since 2015.', '我们自 2015 年起就认识了。'],
      ['Have you finished your homework yet?', '你做完作业了吗？'],
      ['Tom has just come back.', '汤姆刚回来。'],
      ['He has gone to Paris. (He is not here now.)', '他去巴黎了。（现在不在这里）'],
      ['So far, we have learned 1000 English words.', '到目前为止，我们已经学了 1000 个英语单词。'],
      ['I have seen the film before.', '我以前看过这部电影。']
    ]),
    commonMistakes: mistakes([
      ['I have went to Beijing.', 'I have been to Beijing.', '现在完成时用过去分词，"去过某地"用 have been to。'],
      ['I have finished my homework yesterday.', 'I finished my homework yesterday.', '有明确的过去时间状语（yesterday）时用一般过去时，不用现在完成时。'],
      ['He has gone to Beijing three times.', 'He has been to Beijing three times.', '表示"去过多少次"用 have been to，不用 have gone to（后者表示去了未回）。'],
      ['I have lived here since ten years.', 'I have lived here for ten years.', 'since 后接过去时间点；for 后接时间段。'],
      ['Did you ever been to Beijing?', 'Have you ever been to Beijing?', '表示"曾经"用 ever + 现在完成时。']
    ]),
    exercises: [
      fillExercise('g6-grammar-syntax-02-e1', 'I have ___ (finish) my homework.', 'finished', 'finish 是规则动词，过去分词为 finished。'),
      fillExercise('g6-grammar-syntax-02-e2', 'She has ___ (live) here for ten years.', 'lived', 'live 以 e 结尾，过去分词直接加 d。'),
      choiceExercise(
        'g6-grammar-syntax-02-e3',
        'He ___ Beijing three times.',
        ['has been to', 'has gone to', 'went to', 'goes to'],
        'has been to',
        '表示"去过某地（已回来）多少次"用 have been to。'
      ),
      choiceExercise(
        'g6-grammar-syntax-02-e4',
        'I have lived here ___ 2015.',
        ['for', 'since', 'in', 'at'],
        'since',
        'since 后接具体的过去时间点（如年份）。'
      ),
      choiceExercise(
        'g6-grammar-syntax-02-e5',
        'He ___ just ___ back.',
        ['has; came', 'has; come', 'have; came', 'did; come'],
        'has; come',
        'just 常与现在完成时连用；come 的过去分词还是 come。'
      )
    ]
  }
]
