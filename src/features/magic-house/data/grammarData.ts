import type { GrammarTopic } from '../types';

export const grade1Grammar: GrammarTopic[] = [
  {
    id: 'g1-1',
    name: '名词单复数',
    description: '学习名词的单数和复数形式',
    examples: ['a cat', 'two cats', 'a dog', 'three dogs'],
    rules: [
      '大多数名词直接加s',
      '以s, x, sh, ch结尾的名词加es',
      '以y结尾的名词，变y为i再加es',
      '特殊变化：child-children, foot-feet'
    ]
  },
  {
    id: 'g1-2',
    name: 'be动词用法',
    description: '学习am, is, are的正确使用',
    examples: ['I am a student.', 'He is happy.', 'They are friends.'],
    rules: [
      'I用am',
      'he/she/it用is',
      'we/you/they用are',
      '单数名词用is，复数名词用are'
    ]
  },
  {
    id: 'g1-3',
    name: '简单句型',
    description: '学习I am..., This is..., I have...句型',
    examples: ['I am happy.', 'This is a book.', 'I have a pen.'],
    rules: [
      'I am + 形容词/名词',
      'This is + 名词',
      'I have + 名词',
      'There is/are + 名词'
    ]
  },
  {
    id: 'g1-4',
    name: '不定冠词a/an',
    description: '学习不定冠词a和an的用法',
    examples: ['a book', 'an apple', 'a cat', 'an hour'],
    rules: [
      'a用于辅音音素开头的单词前',
      'an用于元音音素开头的单词前',
      '注意：不是看字母，而是看发音',
      'u开头的单词：a university, an umbrella'
    ]
  },
  {
    id: 'g1-5',
    name: '人称代词',
    description: '学习人称代词的主格和宾格',
    examples: ['I like him.', 'She helps us.', 'They saw me.'],
    rules: [
      '主格：I, you, he, she, it, we, they',
      '宾格：me, you, him, her, it, us, them',
      '主格作主语，宾格作宾语',
      'be动词后用主格'
    ]
  },
  {
    id: 'g1-6',
    name: '指示代词',
    description: '学习this, that, these, those',
    examples: ['This is a pen.', 'That is a book.', 'These are apples.'],
    rules: [
      'this/that指单数',
      'these/those指复数',
      'this/these指近处的事物',
      'that/those指远处的事物'
    ]
  }
];

export const grade2Grammar: GrammarTopic[] = [
  {
    id: 'g2-1',
    name: '一般现在时',
    description: '学习一般现在时的用法',
    examples: ['I eat breakfast.', 'She reads books.', 'They play games.'],
    rules: [
      '主语是I/you/we/they时，动词用原形',
      '主语是he/she/it时，动词加s/es',
      '表示经常性、习惯性的动作',
      '表示客观事实'
    ]
  },
  {
    id: 'g2-2',
    name: '现在进行时',
    description: '学习现在进行时的用法',
    examples: ['I am reading.', 'He is playing.', 'They are dancing.'],
    rules: [
      '结构：am/is/are + 动词-ing',
      '表示正在进行的动作',
      '动词-ing变化规则',
      '标志性时间词：now, Look!'
    ]
  },
  {
    id: 'g2-3',
    name: '形容词比较级',
    description: '学习形容词比较级',
    examples: ['tall-taller', 'happy-happier', 'big-bigger'],
    rules: [
      '一般形容词加er',
      '以e结尾加r',
      '重读闭音节双写结尾字母加er',
      '以y结尾变y为i加er'
    ]
  },
  {
    id: 'g2-4',
    name: '疑问词',
    description: '学习what, who, where, when, why',
    examples: ['What is your name?', 'Where are you from?', 'When do you go to school?'],
    rules: [
      'what问事物',
      'who问人',
      'where问地点',
      'when问时间',
      'why问原因'
    ]
  },
  {
    id: 'g2-5',
    name: '基数词和序数词',
    description: '学习基数词和序数词',
    examples: ['one-first', 'two-second', 'three-third', 'five-fifth'],
    rules: [
      '基数词表示数量',
      '序数词表示顺序',
      '一般加th',
      '特殊变化：first, second, third, fifth, eighth, ninth, twelfth'
    ]
  },
  {
    id: 'g2-6',
    name: '介词in/on/at',
    description: '学习介词in, on, at的用法',
    examples: ['in the morning', 'on Monday', 'at 7:00'],
    rules: [
      'in用于较长的时间（年、月、季节、上午/下午）',
      'on用于具体日期和星期',
      'at用于具体时刻',
      '固定搭配：at home, in school, on the weekend'
    ]
  }
];

export const grade3Grammar: GrammarTopic[] = [
  {
    id: 'g3-1',
    name: '一般过去时',
    description: '学习一般过去时',
    examples: ['I played football.', 'She ate breakfast.', 'They went to school.'],
    rules: [
      '规则动词加ed',
      '不规则动词需要记忆',
      '表示过去发生的动作',
      '标志性时间词：yesterday, last week'
    ]
  },
  {
    id: 'g3-2',
    name: '情态动词can',
    description: '学习情态动词can的用法',
    examples: ['I can swim.', 'She can sing.', 'Can you dance?'],
    rules: [
      'can + 动词原形',
      '表示能力',
      '否定形式：can not/cannot/can\'t',
      '疑问句：Can + 主语 + 动词原形?'
    ]
  },
  {
    id: 'g3-3',
    name: '形容词最高级',
    description: '学习形容词最高级',
    examples: ['tall-tallest', 'happy-happiest', 'big-biggest'],
    rules: [
      '一般形容词加est',
      '以e结尾加st',
      '重读闭音节双写结尾字母加est',
      '以y结尾变y为i加est',
      '使用the + 最高级'
    ]
  },
  {
    id: 'g3-4',
    name: '情态动词must/should',
    description: '学习情态动词must和should',
    examples: ['You must study hard.', 'You should help others.', 'I must go now.'],
    rules: [
      'must表示必须、义务',
      'should表示建议、应该',
      '两者都加动词原形',
      'must语气比should强'
    ]
  },
  {
    id: 'g3-5',
    name: '名词所有格',
    description: '学习名词所有格的用法',
    examples: ['Tom\'s book', 'the teacher\'s desk', "children's toys"],
    rules: [
      '单数名词加\'s',
      '以s结尾的复数名词只加\'',
      '不规则复数名词加\'s',
      '表示所属关系'
    ]
  },
  {
    id: 'g3-6',
    name: '连词and/or/but',
    description: '学习并列连词的用法',
    examples: ['I like apples and oranges.', 'You can stay or go.', 'He is short but strong.'],
    rules: [
      'and表示并列',
      'or表示选择',
      'but表示转折',
      '连接两个相同的成分'
    ]
  },
  {
    id: 'g3-7',
    name: '数词表达',
    description: '学习百、千、万的表达',
    examples: ['one hundred', 'two thousand', 'thirty-five thousand'],
    rules: [
      '百：hundred',
      '千：thousand',
      '万：ten thousand',
      '千和百之间加and（英式英语）'
    ]
  }
];

export const grade4Grammar: GrammarTopic[] = [
  {
    id: 'g4-1',
    name: '一般将来时',
    description: '学习一般将来时',
    examples: ['I will go to school.', 'She is going to dance.', 'We will play games.'],
    rules: [
      'will + 动词原形',
      'be going to + 动词原形',
      '表示将要发生的动作',
      '标志性时间词：tomorrow, next week'
    ]
  },
  {
    id: 'g4-2',
    name: '现在完成时',
    description: '学习现在完成时',
    examples: ['I have finished my homework.', 'She has read the book.', 'They have arrived.'],
    rules: [
      'have/has + 动词过去分词',
      '表示过去发生的动作对现在的影响',
      '标志性时间词：already, yet, ever, never'
    ]
  },
  {
    id: 'g4-3',
    name: '祈使句',
    description: '学习祈使句的用法',
    examples: ['Sit down.', 'Be quiet.', 'Don\'t run.'],
    rules: [
      '动词原形开头',
      '表示命令、请求、建议',
      '否定形式：Don\'t + 动词原形',
      '可以加please表示礼貌'
    ]
  },
  {
    id: 'g4-4',
    name: '情态动词may/might',
    description: '学习情态动词may和might',
    examples: ['May I come in?', 'It might rain tomorrow.', 'You may go now.'],
    rules: [
      'may表示许可或可能性',
      'might表示可能性更小',
      '两者都加动词原形',
      'May I...?表示请求许可'
    ]
  },
  {
    id: 'g4-5',
    name: '反身代词',
    description: '学习反身代词',
    examples: ['I can do it myself.', 'She hurt herself.', 'They enjoyed themselves.'],
    rules: [
      'myself, yourself, himself, herself, itself',
      'ourselves, yourselves, themselves',
      '表示动作回到主语本身',
      '常见搭配：by oneself, enjoy oneself'
    ]
  },
  {
    id: 'g4-6',
    name: '时间状语从句',
    description: '学习时间状语从句',
    examples: ['When I get up, I wash my face.', 'After he finished, he left.', 'Before you go, say goodbye.'],
    rules: [
      'when引导的时间从句',
      'after/before引导的时间从句',
      'as soon as引导的时间从句',
      '主从句时态要呼应'
    ]
  },
  {
    id: 'g4-7',
    name: '副词的用法',
    description: '学习副词的用法',
    examples: ['He runs fast.', 'She sings beautifully.', 'I often read books.'],
    rules: [
      '副词修饰动词、形容词或其他副词',
      '大多数副词由形容词加ly构成',
      '副词位置：实义动词前，be动词后',
      '有些副词和形容词同形：fast, hard, late'
    ]
  },
  {
    id: 'g4-8',
    name: '并列句',
    description: '学习并列句的构成',
    examples: ['I like tea, but my sister likes coffee.', 'He studied hard, so he passed the exam.'],
    rules: [
      '由两个或多个简单句构成',
      '用并列连词连接：and, but, or, so, yet',
      '各分句独立完整',
      '分号也可以连接并列句'
    ]
  }
];

export const grade5Grammar: GrammarTopic[] = [
  {
    id: 'g5-1',
    name: '过去进行时',
    description: '学习过去进行时',
    examples: ['I was reading.', 'She was playing.', 'They were dancing.'],
    rules: [
      'was/were + 动词-ing',
      '表示过去某时刻正在进行的动作',
      '常与when/while连用'
    ]
  },
  {
    id: 'g5-2',
    name: '宾语从句',
    description: '学习宾语从句',
    examples: ['I know that he is happy.', 'She said she would come.', 'They think it is interesting.'],
    rules: [
      'that引导的宾语从句',
      'if/whether引导的宾语从句',
      '特殊疑问词引导的宾语从句',
      '从句用陈述语序'
    ]
  },
  {
    id: 'g5-3',
    name: '定语从句',
    description: '学习定语从句',
    examples: ['The book that I bought is interesting.', 'The girl who is singing is my sister.'],
    rules: [
      'who指人',
      'which/that指物',
      'whose表示所属关系',
      '定语从句修饰前面的名词'
    ]
  },
  {
    id: 'g5-4',
    name: '过去完成时',
    description: '学习过去完成时',
    examples: ['I had finished my homework before he came.', 'She had left when I arrived.'],
    rules: [
      'had + 动词过去分词',
      '表示过去某时间之前已经完成的动作',
      '常与before, after, by等连用',
      '表示过去的过去'
    ]
  },
  {
    id: 'g5-5',
    name: '原因状语从句',
    description: '学习原因状语从句',
    examples: ['Because it was raining, we stayed at home.', 'Since you are tired, take a rest.'],
    rules: [
      'because引导原因从句',
      'since/as引导原因从句',
      'because语气最强',
      '不能同时用because和so'
    ]
  },
  {
    id: 'g5-6',
    name: '结果状语从句',
    description: '学习结果状语从句',
    examples: ['He is so tall that he can reach the shelf.', 'It was such a good book that I read it twice.'],
    rules: [
      'so + 形容词/副词 + that',
      'such + 名词短语 + that',
      '表示结果',
      'so that也可表示目的'
    ]
  },
  {
    id: 'g5-7',
    name: '直接引语和间接引语',
    description: '学习直接引语变间接引语',
    examples: ['She said, "I am happy." → She said that she was happy.', 'He asked, "Where are you going?" → He asked where I was going.'],
    rules: [
      '人称变化',
      '时态变化（主过从过）',
      '指示代词变化',
      '语序变化（疑问句变陈述句）'
    ]
  },
  {
    id: 'g5-8',
    name: '情态动词的完成式',
    description: '学习情态动词的完成式',
    examples: ['You should have studied harder.', 'He may have forgotten.', 'They must have arrived.'],
    rules: [
      '情态动词 + have + 过去分词',
      '表示对过去的推测或评价',
      'should have done表示本应该做',
      'must have done表示肯定推测'
    ]
  }
];

export const grade6Grammar: GrammarTopic[] = [
  {
    id: 'g6-1',
    name: '条件状语从句',
    description: '学习条件状语从句',
    examples: ['If it rains, we will stay at home.', 'If I have time, I will help you.'],
    rules: [
      'if引导条件状语从句',
      '主将从现原则',
      'unless引导的条件从句',
      '条件从句可以放在句首或句末'
    ]
  },
  {
    id: 'g6-2',
    name: '被动语态',
    description: '学习被动语态',
    examples: ['The book was written by him.', 'The cake is made by my mom.', 'The letter has been sent.'],
    rules: [
      'be + 动词过去分词',
      '一般现在时被动：am/is/are + 过去分词',
      '一般过去时被动：was/were + 过去分词',
      '现在完成时被动：have/has been + 过去分词'
    ]
  },
  {
    id: 'g6-3',
    name: '非谓语动词',
    description: '学习非谓语动词',
    examples: ['I like reading.', 'She wants to go.', 'The boy running is my brother.'],
    rules: [
      '动词-ing形式',
      '动词不定式to do',
      '过去分词作定语',
      '非谓语动词不能作谓语'
    ]
  },
  {
    id: 'g6-4',
    name: '让步状语从句',
    description: '学习让步状语从句',
    examples: ['Although it rained, we went out.', 'Even though he is rich, he is not happy.', 'Though she is young, she is wise.'],
    rules: [
      'although/though引导让步从句',
      'even though语气更强',
      '不能同时用although和but',
      '可放在句首或句末'
    ]
  },
  {
    id: 'g6-5',
    name: '将来完成时',
    description: '学习将来完成时',
    examples: ['By next year, I will have graduated.', 'By the time you arrive, I will have finished.'],
    rules: [
      'will have + 过去分词',
      '表示将来某时间之前完成的动作',
      '常与by + 将来时间连用',
      '强调完成'
    ]
  },
  {
    id: 'g6-6',
    name: '现在完成进行时',
    description: '学习现在完成进行时',
    examples: ['I have been studying for two hours.', 'She has been working here since 2020.'],
    rules: [
      'have/has been + 动词-ing',
      '表示从过去开始一直持续到现在的动作',
      '强调动作的持续性',
      '常与for/since连用'
    ]
  },
  {
    id: 'g6-7',
    name: '主谓一致',
    description: '学习主谓一致原则',
    examples: ['The book is on the table.', 'The books are on the table.', 'Neither he nor I am wrong.'],
    rules: [
      '单数主语用单数动词',
      '复数主语用复数动词',
      '就近原则：either...or, neither...nor',
      '集合名词根据意义判断单复数'
    ]
  },
  {
    id: 'g6-8',
    name: '省略结构',
    description: '学习句子中的省略现象',
    examples: ['He is taller than I (am).', 'If (it is) necessary, call me.', 'I will go if (you) want (me) to (go).'],
    rules: [
      '比较句中的省略',
      '条件句中的省略',
      '不定式中的省略',
      '避免重复'
    ]
  },
  {
    id: 'g6-9',
    name: '倒装句',
    description: '学习倒装句',
    examples: ['Never have I seen such a beautiful place.', 'Only then did I realize my mistake.', 'Here comes the bus.'],
    rules: [
      '否定副词开头的倒装',
      'only + 状语开头的倒装',
      'here/there开头的倒装',
      'so/nor/neither开头的倒装'
    ]
  }
];

export function getGrammarByGrade(grade: number): GrammarTopic[] {
  switch (grade) {
    case 1:
      return grade1Grammar;
    case 2:
      return grade2Grammar;
    case 3:
      return grade3Grammar;
    case 4:
      return grade4Grammar;
    case 5:
      return grade5Grammar;
    case 6:
      return grade6Grammar;
    default:
      return [];
  }
}

export function getGrammarById(grade: number, id: string): GrammarTopic | undefined {
  return getGrammarByGrade(grade).find(g => g.id === id);
}