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

export const grammarMorphologyNouns: GrammarPoint[] = [
  {
    id: 'g3-grammar-01',
    title: '可数名词的复数形式（Plural Forms of Countable Nouns）',
    category: 'morphology',
    subcategory: 'noun-number',
    gradeLevel: 3,
    difficulty: 1,
    prerequisiteIds: [],
    rule:
      '大多数可数名词在词尾加 -s 变成复数。以 s / x / ch / sh 结尾的名词加 -es。以辅音字母 + y 结尾的名词，把 y 变成 i 再加 -es。以 f / fe 结尾的名词，通常把 f / fe 变为 v 再加 -es。一些名词有特殊复数形式（如 man → men, child → children, sheep → sheep）。',
    examples: examples([
      ['book → books', '书 → 书（复数）'],
      ['box → boxes', '盒子 → 盒子（复数）'],
      ['bus → buses', '公共汽车 → 公共汽车（复数）'],
      ['baby → babies', '婴儿 → 婴儿（复数）'],
      ['child → children', '孩子 → 孩子们'],
      ['man → men', '男人 → 男人们'],
      ['leaf → leaves', '叶子 → 叶子（复数）'],
      ['sheep → sheep', '绵羊 → 绵羊（单复同形）']
    ]),
    commonMistakes: mistakes([
      ['I have two book.', 'I have two books.', '数字 two 后面必须用复数形式 books。'],
      ['There are many boxs.', 'There are many boxes.', '以 -x 结尾的名词复数加 -es，不是 -s。'],
      ['I see three babys.', 'I see three babies.', '辅音字母 + y 结尾，要变 y 为 i，再加 -es。'],
      ['He has two childs.', 'He has two children.', 'child 是特殊变化，复数是 children。'],
      ['There are many leafs on the ground.', 'There are many leaves on the ground.', '以 -f 结尾通常变 f 为 v 加 -es。']
    ]),
    exercises: [
      fillExercise('g3-grammar-01-e1', 'I have three ___ (book).', 'books', '大多数名词直接加 -s。'),
      fillExercise('g3-grammar-01-e2', 'There are many ___ (box) in the room.', 'boxes', '以 -x 结尾，复数加 -es。'),
      fillExercise('g3-grammar-01-e3', 'She has two ___ (baby).', 'babies', '辅音字母 + y → 变 y 为 i，再加 -es。'),
      choiceExercise(
        'g3-grammar-01-e4',
        'The ___ are playing.',
        ['child', 'childs', 'children', 'childes'],
        'children',
        'child 是不规则变化，复数为 children。'
      ),
      choiceExercise(
        'g3-grammar-01-e5',
        'The ___ turn yellow in autumn.',
        ['leafs', 'leaves', 'leaf', 'leafes'],
        'leaves',
        '以 -f 结尾，变 f 为 v 再加 -es。'
      )
    ]
  },
  {
    id: 'g4-grammar-nouns-01',
    title: '不可数名词与量词（Uncountable Nouns & Quantifiers）',
    category: 'morphology',
    subcategory: 'noun-uncountable',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-01'],
    rule:
      '不可数名词没有复数形式，不能与 a/an 或具体数字直接连用。表示数量时要用"量词 + of"结构，如 a cup of tea、two pieces of bread。常见的不可数名词包括：water, milk, rice, bread, news, information, advice, furniture, money, time, homework。量词可以是 piece, cup, glass, bottle, loaf, slice, bar, bag 等。',
    examples: examples([
      ['I need some water.', '我需要一些水。'],
      ['There is a cup of tea on the table.', '桌上有一杯茶。'],
      ['He bought two bottles of milk.', '他买了两瓶牛奶。'],
      ['Can you give me a piece of advice?', '你能给我一条建议吗？'],
      ['I have much homework to do.', '我有很多作业要做。'],
      ['We need three loaves of bread.', '我们需要三条面包。'],
      ['She has a lot of money.', '她有很多钱。'],
      ['There is little time left.', '剩下的时间不多了。']
    ]),
    commonMistakes: mistakes([
      ['I need a water.', 'I need some water / a glass of water.', 'water 是不可数名词，不能用 a/an。'],
      ['He has two homeworks.', 'He has a lot of homework.', 'homework 是不可数名词，没有复数。'],
      ['I need two breads.', 'I need two pieces of bread.', 'bread 是不可数名词，需用量词表达数量。'],
      ['There are many news today.', 'There is much news today.', 'news 虽以 -s 结尾，实为不可数名词。'],
      ['Can you give me an advice?', 'Can you give me a piece of advice?', 'advice 是不可数名词，用 a piece of 表示数量。']
    ]),
    exercises: [
      fillExercise('g4-grammar-nouns-01-e1', 'I drink a ___ of milk every morning.', 'cup', '用量词表达不可数名词的数量。'),
      fillExercise('g4-grammar-nouns-01-e2', 'There are three ___ of bread on the plate.', 'pieces', 'piece 是表达面包的常用量词。'),
      choiceExercise(
        'g4-grammar-nouns-01-e3',
        'She has ___ homework to do.',
        ['many', 'a lot of', 'a few', 'several'],
        'a lot of',
        'homework 为不可数名词，用 a lot of / much，而不用 many。'
      ),
      choiceExercise(
        'g4-grammar-nouns-01-e4',
        'Can I have ___ water, please?',
        ['a', 'an', 'some', 'two'],
        'some',
        '不可数名词不能用 a/an 或具体数字，可用 some。'
      ),
      choiceExercise(
        'g4-grammar-nouns-01-e5',
        'I need two ___ of milk.',
        ['cup', 'cups', 'bottle', 'piece'],
        'cups',
        '量词本身是可数的，two 后面用复数 cups。'
      )
    ]
  },
  {
    id: 'g4-grammar-nouns-02',
    title: '名词所有格（Possessive Nouns）',
    category: 'morphology',
    subcategory: 'noun-possessive',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-01'],
    rule:
      '表示有生命事物的所属关系：单数名词加 \'s，复数名词以 -s 结尾只加 \'，不以 -s 结尾加 \'s。表示无生命事物的所属关系，常用"of + 名词"。表示两者共同所有，在最后一个名词后加 \'s；表示各自所有，每个名词后都加 \'s。',
    examples: examples([
      ["This is Tom's book.", '这是汤姆的书。'],
      ['The children\'s toys are in the box.', '孩子们的玩具在箱子里。'],
      ['The teachers\' office is on the second floor.', '老师们的办公室在二楼。'],
      ['The door of the room is open.', '房间的门是开着的。'],
      ["Lily and Lucy's room is very tidy.", '莉莉和露西共同的房间很整洁。'],
      ["Tom's and Mike's bikes are new.", '汤姆和迈克各自的自行车都是新的。'],
      ['My parents\' car is red.', '我父母的车是红色的。'],
      ["It's half an hour's walk from here.", '从这里步行半小时的路程。']
    ]),
    commonMistakes: mistakes([
      ['This is Toms book.', "This is Tom's book.", '单数名词所有格在词尾加 \'s。'],
      ['The boys room is small.', "The boys' room is small.", '以 -s 结尾的复数名词，只在词尾加 \'。'],
      ['The room of Tom is big.', "Tom's room is big.", '有生命的所有格优先用 \'s。'],
      ["Tom's and Mike's room is big.", "Tom and Mike's room is big.", '共同所有，只在最后一个名词后加 \'s。'],
      ["This is a hours work.", "This is an hour's work.", '单数名词即使以元音开头，所有格仍用 \'s。']
    ]),
    exercises: [
      fillExercise('g4-grammar-nouns-02-e1', 'This is ___ (Tom) book.', "Tom's", '单数名词加 \'s 表示所有。'),
      fillExercise('g4-grammar-nouns-02-e2', 'The ___ (teachers) office is big.', "teachers'", '以 -s 结尾的复数名词，只加 \'。'),
      choiceExercise(
        'g4-grammar-nouns-02-e3',
        'Today is ___ Day.',
        ['Mother', 'Mothers', "Mother's", "Mothers'"],
        "Mother's",
        "Mother's Day 是固定表达，表示母亲节。"
      ),
      choiceExercise(
        'g4-grammar-nouns-02-e4',
        'The ___ toys are red.',
        ['childrens', "children's", 'childrens\'', 'children'],
        "children's",
        'children 不以 -s 结尾，复数所有格加 \'s。'
      ),
      choiceExercise(
        'g4-grammar-nouns-02-e5',
        "Lily and Lucy's mother ___ a teacher.",
        ['is', 'are', 'am', 'be'],
        'is',
        'Lily and Lucy\'s 表示共同所有，指同一个人，用单数 is。'
      )
    ]
  },
  {
    id: 'g5-grammar-nouns-01',
    title: '集合名词（Collective Nouns）',
    category: 'morphology',
    subcategory: 'noun-collective',
    gradeLevel: 5,
    difficulty: 3,
    prerequisiteIds: ['g3-grammar-01'],
    rule:
      '集合名词表示由若干个体组成的集合体，如 family, class, team, group, police, people, audience, government。当把集合名词看作一个整体时，谓语动词用单数；当强调其个体成员时，谓语动词用复数。注意：police、people、cattle 在任何情况下谓语都用复数。',
    examples: examples([
      ['My family is a big one.', '我家是个大家庭。（看作整体）'],
      ['My family are watching TV now.', '我家人现在正在看电视。（强调个体）'],
      ['Our class is going on a trip.', '我们班要去旅行。（整体）'],
      ['The class are doing their homework.', '同学们在做作业。（个体）'],
      ['The team wins the game.', '这个队赢了比赛。（整体）'],
      ['The team are all great players.', '队员们都是很棒的选手。（个体）'],
      ['The police are looking for him.', '警察正在找他。'],
      ['People here are very friendly.', '这里的人很友好。']
    ]),
    commonMistakes: mistakes([
      ['The police is coming.', 'The police are coming.', 'police 永远作复数使用。'],
      ['People is very kind here.', 'People are very kind here.', 'people 表示"人们"时永远作复数。'],
      ['My family are very big.', 'My family is very big.', '把家庭看作整体用单数。'],
      ['The class is doing their homework.', 'The class are doing their homework.', '强调班级里每个成员时用复数。'],
      ['A group of students is coming.', 'A group of students are coming.', '强调个体成员时用复数谓语。']
    ]),
    exercises: [
      fillExercise('g5-grammar-nouns-01-e1', 'My family ___ (be) a big family.', 'is', 'family 作为整体时用单数谓语。'),
      fillExercise('g5-grammar-nouns-01-e2', 'The family ___ (be) having dinner.', 'are', '指每个家庭成员在做某事时用复数谓语。'),
      choiceExercise(
        'g5-grammar-nouns-01-e3',
        'The police ___ looking for the thief.',
        ['is', 'are', 'was', 'has'],
        'are',
        'police 永远作为复数使用，谓语动词用复数。'
      ),
      choiceExercise(
        'g5-grammar-nouns-01-e4',
        'People here ___ very kind.',
        ['is', 'are', 'was', 'has'],
        'are',
        'people 作"人们"讲时永远是复数。'
      ),
      choiceExercise(
        'g5-grammar-nouns-01-e5',
        'The class ___ the best in our school.',
        ['is', 'are', 'am', 'be'],
        'is',
        '把班级看作一个整体时，用单数谓语动词。'
      )
    ]
  },
  {
    id: 'g5-grammar-nouns-02',
    title: '复合名词（Compound Nouns）',
    category: 'morphology',
    subcategory: 'noun-compound',
    gradeLevel: 5,
    difficulty: 3,
    prerequisiteIds: ['g3-grammar-01'],
    rule:
      '复合名词由两个或多个词组合而成。变复数时：一般把最后一个词变成复数（如 classroom → classrooms）；由 man / woman 构成的复合名词，两个词都要变复数（如 man teacher → men teachers）；含连字符的复合名词通常把主体名词变复数（如 passer-by → passers-by）。常见类型：名词+名词、动名词+名词、动词+副词、副词+动词。',
    examples: examples([
      ['classroom → classrooms', '教室 → 教室（复数）'],
      ['bookshop → bookshops', '书店 → 书店（复数）'],
      ['man teacher → men teachers', '男老师 → 男老师（复数）'],
      ['woman doctor → women doctors', '女医生 → 女医生（复数）'],
      ['passer-by → passers-by', '过路人 → 过路人（复数）'],
      ['mother-in-law → mothers-in-law', '岳母 → 岳母们'],
      ['sunglasses → sunglasses', '太阳镜（单复同形）'],
      ['brush your teeth with a toothbrush', '用牙刷刷牙']
    ]),
    commonMistakes: mistakes([
      ['two man teachers', 'two men teachers', '含 man/woman 的复合名词两部分都要变复数。'],
      ['two womans doctors', 'two women doctors', 'woman 的复数是 women，不是 womans。'],
      ['three passer-bys', 'three passers-by', '有连字符的复合名词，主体名词变复数。'],
      ['two mothers-in-laws', 'two mothers-in-law', '主体名词 mother 变复数，其他部分不变。'],
      ['He has two toothbrushes. (错误示例：toothbrushe)', 'He has two toothbrushes.', '复合名词的复数通常体现在最后一个词上。']
    ]),
    exercises: [
      fillExercise('g5-grammar-nouns-02-e1', 'There are many ___ (classroom) in our school.', 'classrooms', '一般复合名词只把最后一个词变复数。'),
      fillExercise('g5-grammar-nouns-02-e2', 'There are two ___ (man teacher) in the office.', 'men teachers', 'man 和 teacher 两部分都要变复数。'),
      choiceExercise(
        'g5-grammar-nouns-02-e3',
        'Three ___ work in this hospital.',
        ['woman doctors', 'women doctors', 'woman doctor', 'women doctor'],
        'women doctors',
        'woman 和 doctor 两部分都要变成复数形式。'
      ),
      choiceExercise(
        'g5-grammar-nouns-02-e4',
        'The ___ (passer-by) stopped to help.',
        ['passer-bys', 'passers-by', 'passer-by', 'passers-bys'],
        'passers-by',
        '有连字符的复合名词把主体名词 passer 变复数。'
      ),
      choiceExercise(
        'g5-grammar-nouns-02-e5',
        'I bought three ___ yesterday.',
        ['bookshop', 'bookshops', 'books shop', 'bookshopes'],
        'bookshops',
        '一般复合名词直接在最后一个词上加 -s 即可。'
      )
    ]
  },
  {
    id: 'g6-grammar-nouns-01',
    title: '专有名词与普通名词（Proper & Common Nouns）',
    category: 'morphology',
    subcategory: 'noun-proper-common',
    gradeLevel: 6,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-01'],
    rule:
      '专有名词表示特定的人、地方、机构或事物，首字母通常大写，前面一般不加冠词（如 Tom, China, Beijing, the Great Wall 例外）。普通名词表示一类人或事物的共同名称，可分为可数与不可数。专有名词转为普通名词时可加 a/an，表示"像…那样的人/物"。月份、星期、节日为专有名词。',
    examples: examples([
      ['Tom is my best friend.', '汤姆是我最好的朋友。'],
      ['Beijing is the capital of China.', '北京是中国的首都。'],
      ['We go to school on Monday.', '我们星期一上学。'],
      ['Christmas is in December.', '圣诞节在十二月。'],
      ['He is a Lei Feng in our class.', '他是我们班的活雷锋。'],
      ['The sun rises in the east.', '太阳从东方升起。'],
      ['I visited the Great Wall last summer.', '去年夏天我参观了长城。'],
      ['Dr. Smith works at Harvard University.', '史密斯博士在哈佛大学工作。']
    ]),
    commonMistakes: mistakes([
      ['I live in beijing.', 'I live in Beijing.', '地名是专有名词，首字母必须大写。'],
      ['We have English class on monday.', 'We have English class on Monday.', '星期几首字母必须大写。'],
      ['He comes from china.', 'He comes from China.', '国名首字母必须大写。'],
      ['I like the Tom.', 'I like Tom.', '人名前不加定冠词 the。'],
      ['christmas is my favorite festival.', 'Christmas is my favorite festival.', '节日名首字母必须大写。']
    ]),
    exercises: [
      fillExercise('g6-grammar-nouns-01-e1', '___ (Beijing) is a beautiful city.', 'Beijing', '专有名词首字母必须大写。'),
      fillExercise('g6-grammar-nouns-01-e2', 'I was born in ___ (五月).', 'May', '月份是专有名词，首字母大写。'),
      choiceExercise(
        'g6-grammar-nouns-01-e3',
        'Which word should be capitalized?',
        ['boy', 'tom', 'dog', 'apple'],
        'tom',
        'Tom 是人名，为专有名词，首字母应大写。'
      ),
      choiceExercise(
        'g6-grammar-nouns-01-e4',
        '___ is in winter.',
        ['christmas', 'Christmas', 'a Christmas', 'the Christmas'],
        'Christmas',
        '节日是专有名词，首字母大写，通常不加 the。'
      ),
      choiceExercise(
        'g6-grammar-nouns-01-e5',
        'Which one is a proper noun?',
        ['book', 'boy', 'China', 'river'],
        'China',
        'China 是国名，属于专有名词；其他三项都是普通名词。'
      )
    ]
  }
]
