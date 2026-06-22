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
