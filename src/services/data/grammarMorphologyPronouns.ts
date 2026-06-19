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

export const grammarMorphologyPronouns: GrammarPoint[] = [
  {
    id: 'g3-grammar-pronouns-01',
    title: '人称代词主格与宾格（Personal Pronouns: Subject & Object）',
    category: 'morphology',
    subcategory: 'pronoun-personal',
    gradeLevel: 3,
    difficulty: 1,
    prerequisiteIds: [],
    rule:
      '人称代词分为主格（I, you, he, she, it, we, they）和宾格（me, you, him, her, it, us, them）。主格在句子中作主语，放在动词之前；宾格在句子中作宾语，放在动词或介词之后。it 可指代事物、动物或不确定性别/身份的人。',
    examples: examples([
      ['I am a student.', '我是一名学生。（主格作主语）'],
      ['She likes apples.', '她喜欢苹果。（主格作主语）'],
      ['Please help me.', '请帮助我。（宾格作动词宾语）'],
      ['I love him very much.', '我非常爱他。（宾格）'],
      ['Look at her!', '看她！（宾格作介词宾语）'],
      ['They are waiting for us.', '他们在等我们。'],
      ['Who is it? — It is me.', '是谁？——是我。'],
      ['We like them.', '我们喜欢他们。']
    ]),
    commonMistakes: mistakes([
      ['Me am a student.', 'I am a student.', '作主语必须用主格 I。'],
      ['Please help I.', 'Please help me.', '动词后作宾语必须用宾格 me。'],
      ['She like he.', 'She likes him.', '动词后作宾语用宾格 him；主语 she 为第三人称单数，动词加 -s。'],
      ['Look at he.', 'Look at him.', '介词后应用宾格 him。'],
      ['Him is my friend.', 'He is my friend.', '作主语必须用主格 He。']
    ]),
    exercises: [
      fillExercise('g3-grammar-pronouns-01-e1', '___ (我) am a teacher.', 'I', '作主语时使用主格 I。'),
      fillExercise('g3-grammar-pronouns-01-e2', 'Please help ___ (她).', 'her', '动词后面用宾格 her。'),
      choiceExercise(
        'g3-grammar-pronouns-01-e3',
        '___ is my best friend.',
        ['Him', 'His', 'He', 'He\'s'],
        'He',
        '作主语必须用主格 He。'
      ),
      choiceExercise(
        'g3-grammar-pronouns-01-e4',
        'I like ___ very much.',
        ['they', 'their', 'them', 'theirs'],
        'them',
        '动词 like 后面要用宾格 them。'
      ),
      choiceExercise(
        'g3-grammar-pronouns-01-e5',
        'Look at ___ !',
        ['we', 'us', 'our', 'ours'],
        'us',
        '介词 at 后面必须用宾格 us。'
      )
    ]
  },
  {
    id: 'g4-grammar-pronouns-01',
    title: '物主代词：形容词性与名词性（Possessive Pronouns）',
    category: 'morphology',
    subcategory: 'pronoun-possessive',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-pronouns-01'],
    rule:
      '形容词性物主代词（my, your, his, her, its, our, their）必须放在名词前起修饰作用。名词性物主代词（mine, yours, his, hers, ours, theirs）独立使用，相当于"形容词性物主代词+名词"，可作主语、宾语或表语。注意：its 与 it\'s（= it is/it has）完全不同。',
    examples: examples([
      ['This is my book.', '这是我的书。（形容词性，后接名词）'],
      ['This book is mine.', '这本书是我的。（名词性，独立使用）'],
      ['Is this your pen? — No, it is hers.', '这是你的笔吗？——不，是她的。'],
      ['Their classroom is big. Ours is small.', '他们的教室很大。我们的（教室）很小。'],
      ['The cat is licking its paw.', '那只猫在舔它的爪子。（its 为形容词性）'],
      ['My hair is longer than yours.', '我的头发比你的长。'],
      ['These shoes are his, not hers.', '这些鞋是他的，不是她的。'],
      ['The brown bag is theirs.', '那个棕色的包是他们的。']
    ]),
    commonMistakes: mistakes([
      ['This is mine book.', 'This is my book.', 'mine 是名词性物主代词，后不能再接名词。'],
      ['The book is my.', 'The book is mine.', '独立作表语时用名词性 mine。'],
      ["The cat licked it's paw.", 'The cat licked its paw.', "it's = it is/has，物主代词是 its，没有撇号。"],
      ['Our is big.', 'Ours is big.', '作主语时用名词性物主代词 Ours。'],
      ['This pen is your.', 'This pen is yours.', '独立作表语时用名词性 yours。']
    ]),
    exercises: [
      fillExercise('g4-grammar-pronouns-01-e1', 'This is ___ (我的) book.', 'my', '后面有名词 book，用形容词性物主代词。'),
      fillExercise('g4-grammar-pronouns-01-e2', 'This book is ___ (我的).', 'mine', '后面没有名词，用名词性物主代词。'),
      choiceExercise(
        'g4-grammar-pronouns-01-e3',
        'The dog licked ___ tail.',
        ["it's", 'its', 'it', 'hers'],
        'its',
        '物主代词是 its，没有撇号；it\'s = it is/it has。'
      ),
      choiceExercise(
        'g4-grammar-pronouns-01-e4',
        'This pen is ___ .',
        ['you', 'your', 'yours', 'you\'re'],
        'yours',
        '后面没有名词，应用名词性物主代词 yours。'
      ),
      choiceExercise(
        'g4-grammar-pronouns-01-e5',
        '___ classroom is big, but ___ is small.',
        ['Their; our', 'Theirs; ours', 'Their; ours', 'Them; our'],
        'Their; ours',
        '第一空后有名词 classroom，用形容词性 Their；第二空独立使用，用名词性 ours。'
      )
    ]
  },
  {
    id: 'g4-grammar-pronouns-02',
    title: '反身代词（Reflexive Pronouns）',
    category: 'morphology',
    subcategory: 'pronoun-reflexive',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-pronouns-01'],
    rule:
      '反身代词表示"自己"或"亲自"，构成：单数 -self（myself, yourself, himself, herself, itself），复数 -selves（ourselves, yourselves, themselves）。用法：① 作动词/介词的宾语，当主语和宾语为同一人/物时；② 作同位语，用于强调；③ 用于固定搭配，如 by oneself（独自）、enjoy oneself（玩得开心）、help oneself to（随便吃…）。',
    examples: examples([
      ['I can do it by myself.', '我能自己做这件事。'],
      ['She taught herself English.', '她自学英语。'],
      ['Please help yourselves to some fruit.', '请随便吃些水果。'],
      ['The children enjoyed themselves at the party.', '孩子们在聚会上玩得很开心。'],
      ['Tom himself made the cake.', '汤姆亲自做了这个蛋糕。'],
      ['The cat can wash itself.', '这只猫能自己清洗。'],
      ['You should be proud of yourselves.', '你们应当为自己感到骄傲。'],
      ['He cut himself while shaving.', '他刮胡子时割伤了自己。']
    ]),
    commonMistakes: mistakes([
      ['I do it by me.', 'I do it by myself.', '表示"独自、亲自"用 by oneself，而不是 by + 宾格。'],
      ['She enjoyed her at the party.', 'She enjoyed herself at the party.', 'enjoy oneself 为固定搭配，意为"玩得开心"。'],
      ['Please help you to some fish.', 'Please help yourself to some fish.', 'help oneself to 是固定搭配。'],
      ['Tom hisself made it.', 'Tom himself made it.', '反身代词 himself 用于强调主语。'],
      ['They enjoyed themself.', 'They enjoyed themselves.', '复数用 themselves，而不是 themself。']
    ]),
    exercises: [
      fillExercise('g4-grammar-pronouns-02-e1', 'I can do it by ___ (我自己).', 'myself', '第一人称单数反身代词为 myself。'),
      fillExercise('g4-grammar-pronouns-02-e2', 'The children enjoyed ___ (他们自己) at the party.', 'themselves', '复数反身代词用 themselves。'),
      choiceExercise(
        'g4-grammar-pronouns-02-e3',
        'She taught ___ French.',
        ['her', 'herself', 'she', 'hers'],
        'herself',
        '主语与宾语为同一人时，宾语用反身代词 herself。'
      ),
      choiceExercise(
        'g4-grammar-pronouns-02-e4',
        'Please help ___ to some cake.',
        ['you', 'your', 'yourself', 'yours'],
        'yourself',
        'help oneself to 是固定搭配。'
      ),
      choiceExercise(
        'g4-grammar-pronouns-02-e5',
        'We made the cake ___ .',
        ['our', 'ours', 'us', 'ourselves'],
        'ourselves',
        '作同位语表强调，用反身代词 ourselves。'
      )
    ]
  },
  {
    id: 'g5-grammar-pronouns-01',
    title: '指示代词（Demonstrative Pronouns）',
    category: 'morphology',
    subcategory: 'pronoun-demonstrative',
    gradeLevel: 5,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-pronouns-01'],
    rule:
      '指示代词表示"这个/那个/这些/那些"。this（这个）和 these（这些）指近处的人或物；that（那个）和 those（那些）指远处的人或物。this 和 that 后接单数名词或独立使用；these 和 those 后接复数名词或独立使用。电话用语中，this 指自己，that 指对方。such（这样的人/物）、same（同样的事物）也作指示代词使用。',
    examples: examples([
      ['This is my book. That is yours.', '这是我的书。那是你的。'],
      ['These books are mine. Those are yours.', '这些书是我的。那些是你的。'],
      ['This apple is red.', '这个苹果是红色的。'],
      ['Look at those birds in the tree!', '看树上的那些鸟！'],
      ['Hello, this is Tom speaking. Who is that?', '你好，我是汤姆。请问你是哪位？（电话用语）'],
      ['Such is life.', '生活就是这样。'],
      ['I think the same as you.', '我的想法和你一样。'],
      ['This is the best film I have ever seen.', '这是我看过的最好的电影。']
    ]),
    commonMistakes: mistakes([
      ['This are my books.', 'These are my books.', 'books 是复数，应用复数指示代词 These。'],
      ['That books are interesting.', 'Those books are interesting.', 'books 为复数，修饰时用 Those。'],
      ['These is my pen.', 'This is my pen.', 'pen 为单数，应用 This。'],
      ['Hello, that is Tom speaking.', 'Hello, this is Tom speaking.', '电话中介绍自己用 this，不用 that。'],
      ['I like this book better than that one.', '（正确）I like this book better than that one.', '注意 this 与 that 的距离对比用法，这里 that 指代更远的事物。']
    ]),
    exercises: [
      fillExercise('g5-grammar-pronouns-01-e1', '___ (这) is my pen.', 'This', '单数近指用 This，首字母大写。'),
      fillExercise('g5-grammar-pronouns-01-e2', '___ (那些) are my classmates.', 'Those', '复数远指用 Those，首字母大写。'),
      choiceExercise(
        'g5-grammar-pronouns-01-e3',
        'Look at ___ birds over there!',
        ['this', 'that', 'these', 'those'],
        'those',
        '远处的复数事物用 those。'
      ),
      choiceExercise(
        'g5-grammar-pronouns-01-e4',
        '___ book on the desk is mine.',
        ['This', 'These', 'Those', 'Such'],
        'This',
        'book 是单数，近处用 This。'
      ),
      choiceExercise(
        'g5-grammar-pronouns-01-e5',
        'On the phone: "Hello, ___ is Tom."',
        ['that', 'this', 'these', 'those'],
        'this',
        '电话中介绍自己用 this。'
      )
    ]
  },
  {
    id: 'g6-grammar-pronouns-01',
    title: '不定代词（Indefinite Pronouns）',
    category: 'morphology',
    subcategory: 'pronoun-indefinite',
    gradeLevel: 6,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-pronouns-01'],
    rule:
      '不定代词不明确指某一个具体的人或事物。常见的有：some, any, all, both, either, neither, none, each, every, few, a few, little, a little, many, much, one, ones, nobody, somebody, anybody, everyone, something, anything, nothing, everything。some 多用于肯定句，any 多用于否定句和疑问句，但表示请求或建议的疑问句中用 some。复合不定代词作主语时，谓语动词用单数。',
    examples: examples([
      ['There is something in the box.', '盒子里有东西。'],
      ['I don\'t have any money with me.', '我身上没有钱。'],
      ['Would you like some coffee?', '你想喝点咖啡吗？（请求/建议用 some）'],
      ['Both of them are good students.', '他们俩都是好学生。'],
      ['Neither of the answers is correct.', '两个答案都不对。'],
      ['Either of the two books is useful.', '两本书中随便哪一本都有用。'],
      ['Everyone likes her.', '每个人都喜欢她。'],
      ['There is nothing to eat in the kitchen.', '厨房里没什么可吃的。'],
      ['Few people know the secret.', '没几个人知道这个秘密。'],
      ['A few people know the secret.', '有几个人知道这个秘密。']
    ]),
    commonMistakes: mistakes([
      ['Everybody are here.', 'Everybody is here.', '复合不定代词作主语时谓语用单数。'],
      ['I have some money. I don\'t have some, either.', 'I don\'t have any, either.', '否定句中通常用 any 而不用 some。'],
      ['Would you like any tea?', 'Would you like some tea?', '表示建议或请求的疑问句中用 some。'],
      ['Neither of them are right.', 'Neither of them is right.', 'neither 作主语时谓语通常用单数。'],
      ['I have few time.', 'I have little time.', 'time 为不可数名词，用 little 而不是 few。']
    ]),
    exercises: [
      fillExercise('g6-grammar-pronouns-01-e1', 'There is ___ (某物) in the box.', 'something', '肯定句中用 something。'),
      fillExercise('g6-grammar-pronouns-01-e2', 'I don\'t have ___ (任何) time.', 'any', '否定句中用 any。'),
      choiceExercise(
        'g6-grammar-pronouns-01-e3',
        'Would you like ___ coffee?',
        ['any', 'some', 'many', 'few'],
        'some',
        '表示建议或请求的疑问句中用 some，不用 any。'
      ),
      choiceExercise(
        'g6-grammar-pronouns-01-e4',
        'Everyone ___ here.',
        ['is', 'are', 'am', 'be'],
        'is',
        '复合不定代词 everyone 作主语，谓语用单数 is。'
      ),
      choiceExercise(
        'g6-grammar-pronouns-01-e5',
        '___ of the two answers is right.',
        ['Both', 'Neither', 'All', 'Many'],
        'Neither',
        '指两者都不，谓语用单数，用 Neither。'
      )
    ]
  },
  {
    id: 'g6-grammar-pronouns-02',
    title: '疑问代词（Interrogative Pronouns）',
    category: 'morphology',
    subcategory: 'pronoun-interrogative',
    gradeLevel: 6,
    difficulty: 3,
    prerequisiteIds: ['g3-grammar-pronouns-01'],
    rule:
      '疑问代词用于构成特殊疑问句。who（谁，主格），whom（谁，宾格，正式），whose（谁的，所有格），what（什么），which（哪一个/些，用于选择）。who 作主语或表语；whom 作正式宾语，口语中常用 who 代替；whose 对物主提问；what 对事物提问；which 用于在特定范围内的选择，可指人或物。',
    examples: examples([
      ['Who is your best friend?', '谁是你最好的朋友？'],
      ['Whom did you meet yesterday? / Who did you meet?', '你昨天遇到了谁？'],
      ['Whose book is this?', '这是谁的书？'],
      ['What is your name?', '你叫什么名字？'],
      ['Which do you prefer, tea or coffee?', '茶和咖啡你更喜欢哪个？'],
      ['Which girl is your sister?', '哪个女孩是你妹妹？'],
      ['What do you do?', '你是做什么的？'],
      ['Who broke the window?', '谁打破了窗户？']
    ]),
    commonMistakes: mistakes([
      ['Whose is that man?', 'Who is that man?', '对身份提问用 Who，whose 意为"谁的"。'],
      ['Who book is this?', 'Whose book is this?', '对所属关系提问用 whose。'],
      ['What do you prefer, tea or coffee?', 'Which do you prefer, tea or coffee?', '在特定范围中选择用 which。'],
      ['Which is your name?', 'What is your name?', '对名字等一般性事物提问用 what。'],
      ['Whom is your teacher?', 'Who is your teacher?', '作主语提问用 who，不是 whom。']
    ]),
    exercises: [
      fillExercise('g6-grammar-pronouns-02-e1', '___ (谁) is your teacher?', 'Who', '对作主语的人提问用 Who，首字母大写。'),
      fillExercise('g6-grammar-pronouns-02-e2', '___ (谁的) pen is this?', 'Whose', '对物主关系提问用 Whose。'),
      choiceExercise(
        'g6-grammar-pronouns-02-e3',
        '___ do you prefer, the red one or the blue one?',
        ['What', 'Which', 'Who', 'Whose'],
        'Which',
        '在特定范围中选择用 which。'
      ),
      choiceExercise(
        'g6-grammar-pronouns-02-e4',
        '___ is your hobby?',
        ['Who', 'Whose', 'What', 'Which'],
        'What',
        '对一般性事物提问用 what。'
      ),
      choiceExercise(
        'g6-grammar-pronouns-02-e5',
        '___ umbrella is this?',
        ['Who', 'Whom', 'Whose', 'Which'],
        'Whose',
        '询问所属关系用 whose，意为"谁的"。'
      )
    ]
  },
  {
    id: 'g7-grammar-pronouns-01',
    title: '关系代词（Relative Pronouns）',
    category: 'morphology',
    subcategory: 'pronoun-relative',
    gradeLevel: 7,
    difficulty: 4,
    prerequisiteIds: ['g6-grammar-pronouns-01', 'g6-grammar-pronouns-02'],
    rule:
      '关系代词引导定语从句，在主句与从句之间起连接作用，并在从句中担当一定成分。指人用 who / whom / whose / that；指物用 which / that / whose。who 作从句主语，whom 作从句宾语（可用 that/who 代替或省略）；whose 表示所属，可指人或物；which 指物；that 可指人或物，但非限定性定语从句和介词后不能用 that。',
    examples: examples([
      ['The man who is standing there is my father.', '站在那里的那个人是我父亲。（who 指人，作主语）'],
      ['The girl (whom/that) you saw is my sister.', '你看见的那个女孩是我妹妹。（whom/that 作宾语，可省略）'],
      ['This is the book which/that I bought yesterday.', '这是我昨天买的那本书。（which/that 指物，作宾语）'],
      ['Do you know the boy whose father is a doctor?', '你认识那个父亲是医生的男孩吗？（whose 表所属）'],
      ['The house which stands on the hill is mine.', '坐落在山上的那所房子是我的。（which 指物，作主语）'],
      ['This is the best film that I have ever seen.', '这是我看过的最好的电影。（先行词被最高级修饰时用 that）'],
      ['She gave me a pen, which was blue.', '她给了我一支笔，那支笔是蓝色的。（非限定性定语从句用 which）'],
      ['The box in which I put my books is lost.', '我放书的那个盒子丢了。（介词后用 which）']
    ]),
    commonMistakes: mistakes([
      ['The man which is standing there is my father.', 'The man who/that is standing there is my father.', '指人不能用 which，应用 who 或 that。'],
      ['This is the book who I bought yesterday.', 'This is the book which/that I bought yesterday.', '指物应用 which 或 that，不用 who。'],
      ['This is the best film which I have ever seen.', 'This is the best film that I have ever seen.', '先行词被最高级修饰时常用 that。'],
      ['He gave me a book, that was interesting.', 'He gave me a book, which was interesting.', '非限定性定语从句不能用 that 引导。'],
      ['The man whose his hair is white is my grandpa.', 'The man whose hair is white is my grandpa.', 'whose 本身包含所属含义，不需要再加 his。']
    ]),
    exercises: [
      fillExercise('g7-grammar-pronouns-01-e1', 'The man ___ is wearing a blue shirt is my uncle.', 'who', '先行词 man 指人，在从句中作主语，用 who。'),
      fillExercise('g7-grammar-pronouns-01-e2', 'This is the book ___ I bought yesterday.', 'which', '先行词 book 指物，用 which 或 that。'),
      choiceExercise(
        'g7-grammar-pronouns-01-e3',
        'Do you know the boy ___ father is a teacher?',
        ['who', 'which', 'whose', 'that'],
        'whose',
        '表示"男孩的父亲"的所属关系，用 whose。'
      ),
      choiceExercise(
        'g7-grammar-pronouns-01-e4',
        'This is the most interesting story ___ I have ever read.',
        ['which', 'who', 'that', 'whose'],
        'that',
        '先行词被最高级修饰时，关系代词通常用 that。'
      ),
      choiceExercise(
        'g7-grammar-pronouns-01-e5',
        'He gave me a pencil, ___ was red. (非限定性定语从句)',
        ['that', 'which', 'who', 'what'],
        'which',
        '非限定性定语从句用逗号与主句分开，不能用 that，应用 which。'
      )
    ]
  }
]
