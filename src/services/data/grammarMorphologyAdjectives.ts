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

export const grammarMorphologyAdjectives: GrammarPoint[] = [
  {
    id: 'g4-grammar-adjectives-01',
    title: '形容词与副词的基本用法（Adjectives & Adverbs Basics）',
    category: 'morphology',
    subcategory: 'adj-adv-basic',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: [],
    rule:
      '形容词用于修饰名词或代词，说明人或事物的性质、状态或特征，常放在名词前或 be/look/feel/smell/taste/sound/get/become 等系动词之后作表语。副词用于修饰动词、形容词、其他副词或整个句子，说明时间、地点、方式、程度等，常以 -ly 结尾（注意部分形容词也以 -ly 结尾，如 friendly, lovely, lonely, likely）。enough 修饰名词时放在名词前；修饰形容词或副词时放在其后。',
    examples: examples([
      ['This is a beautiful flower.', '这是一朵美丽的花。（形容词修饰名词）'],
      ['She is happy today.', '她今天很高兴。（形容词作表语）'],
      ['He runs fast.', '他跑得很快。（副词修饰动词）'],
      ['Tom is a careful driver. He drives carefully.', '汤姆是个细心的司机。他开车很小心。'],
      ['The food smells good.', '这食物闻起来很香。（系动词后用形容词）'],
      ['He is old enough to go to school.', '他到了上学的年龄了。（enough 置于形容词后）'],
      ['We have enough time.', '我们有足够的时间。（enough 置于名词前）'],
      ['She is a friendly girl.', '她是个友善的女孩。（friendly 是形容词，以-ly 结尾）']
    ]),
    commonMistakes: mistakes([
      ['He runs fastly.', 'He runs fast.', 'fast 既是形容词也是副词，不需要加 -ly。'],
      ['He is happily.', 'He is happy.', 'be 动词后用形容词作表语，不用副词。'],
      ['He is enough old to go to school.', 'He is old enough to go to school.', 'enough 修饰形容词/副词时放在其后。'],
      ['She friendly smiled.', 'She smiled in a friendly way. / She is friendly.', 'friendly 是形容词，不能直接修饰动词，需用介词短语或改写。'],
      ['The cake tastes well.', 'The cake tastes good.', 'taste 是系动词，后接形容词 good；well 作形容词时仅指身体好。']
    ]),
    exercises: [
      fillExercise('g4-grammar-adjectives-01-e1', 'This is a ___ (美丽的) flower.', 'beautiful', '形容词修饰名词用 beautiful。'),
      fillExercise('g4-grammar-adjectives-01-e2', 'He runs ___ (快).', 'fast', 'fast 既是形容词也是副词，直接修饰动词。'),
      choiceExercise(
        'g4-grammar-adjectives-01-e3',
        'The food smells ___ .',
        ['well', 'good', 'nicely', 'badly'],
        'good',
        'smell 是系动词，后接形容词作表语。'
      ),
      choiceExercise(
        'g4-grammar-adjectives-01-e4',
        'He is ___ to go to school.',
        ['enough old', 'old enough', 'older enough', 'enough older'],
        'old enough',
        'enough 修饰形容词/副词时，放在被修饰词之后。'
      ),
      choiceExercise(
        'g4-grammar-adjectives-01-e5',
        'Tom is a ___ driver. He drives ___ .',
        ['careful; careful', 'carefully; carefully', 'careful; carefully', 'carefully; careful'],
        'careful; carefully',
        '第一空修饰名词 driver 用形容词 careful，第二空修饰动词 drives 用副词 carefully。'
      )
    ]
  },
  {
    id: 'g5-grammar-adjectives-01',
    title: '比较级与最高级（Comparative & Superlative）',
    category: 'morphology',
    subcategory: 'adj-adv-comparison',
    gradeLevel: 5,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-adjectives-01'],
    rule:
      '形容词和副词有三个等级：原级、比较级、最高级。① 规则变化：单音节词和部分双音节词加 -er/-est；以 e 结尾加 -r/-st；以辅音字母+y 结尾变 y 为 i 加 -er/-est；以重读闭音节结尾双写辅音字母加 -er/-est；多音节词和部分双音节词在前面加 more/most。② 不规则变化：good/well→better→best，bad/badly→worse→worst，many/much→more→most，little→less→least，far→farther/further→farthest/furthest，old→older/elder→oldest/eldest。比较级用于两者之间的比较，常与 than 连用；最高级用于三者或三者以上的比较，最高级前一般加 the（副词最高级前 the 可省略），后可接 of/in 短语表示范围。',
    formula: 'A + be + 比较级 + than + B / A + 动词 + 副词比较级 + than + B; A + be + the + 最高级 + of/in...',
    examples: examples([
      ['Tom is taller than his brother.', '汤姆比他弟弟高。'],
      ['This book is more interesting than that one.', '这本书比那本书更有趣。'],
      ['He runs faster than me.', '他跑得比我快。'],
      ['This is the most beautiful flower in the garden.', '这是花园里最美丽的花。'],
      ['He is the best student in our class.', '他是我们班最好的学生。'],
      ['My apple is bigger than yours.', '我的苹果比你的大。'],
      ['She is much younger than I thought.', '她比我想象的年轻得多。（much 修饰比较级）'],
      ['Our city is becoming more and more beautiful.', '我们的城市变得越来越美丽。（比较级 and 比较级）'],
      ['The more, the better.', '越多越好。（the + 比较级, the + 比较级）'],
      ['He runs fastest of the three boys.', '三个男孩中他跑得最快。（副词最高级前 the 可省）']
    ]),
    commonMistakes: mistakes([
      ['Tom is more tall than his brother.', 'Tom is taller than his brother.', '单音节形容词直接加 -er，不用 more。'],
      ['This is most beautiful flower.', 'This is the most beautiful flower.', '形容词最高级前必须加 the。'],
      ['He is more better than me.', 'He is better than me.', 'better 本身已经是比较级，不能再加 more。'],
      ['She is tallest in our class.', 'She is the tallest in our class.', '形容词最高级前必须加 the。'],
      ['My apple is bigger than you.', 'My apple is bigger than yours.', '比较对象要一致，应使用名词性物主代词 yours。']
    ]),
    exercises: [
      fillExercise('g5-grammar-adjectives-01-e1', 'Tom is ___ (tall) than his brother.', 'taller', 'tall 的比较级直接加 -er。'),
      fillExercise('g5-grammar-adjectives-01-e2', 'This is the ___ (interesting) book I have ever read.', 'most interesting', 'interesting 为多音节词，最高级用 most interesting。'),
      choiceExercise(
        'g5-grammar-adjectives-01-e3',
        'He is ___ student in our class.',
        ['the good', 'the better', 'the best', 'best'],
        'the best',
        'in our class 为三者以上范围，用最高级 best，前加 the。'
      ),
      choiceExercise(
        'g5-grammar-adjectives-01-e4',
        'This apple is much ___ than that one.',
        ['big', 'bigger', 'biggest', 'more big'],
        'bigger',
        'than 提示用比较级；big 是重读闭音节，双写 g 加 -er。'
      ),
      choiceExercise(
        'g5-grammar-adjectives-01-e5',
        'The ___ you work, the ___ progress you\'ll make.',
        ['harder; more', 'more hard; most', 'harder; most', 'more; harder'],
        'harder; more',
        '"the + 比较级, the + 比较级"表示"越…，越…"。'
      )
    ]
  },
  {
    id: 'g6-grammar-adjectives-01',
    title: '-ing 与 -ed 形容词的区别（-ing vs -ed Adjectives）',
    category: 'morphology',
    subcategory: 'adj-ing-ed',
    gradeLevel: 6,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-adjectives-01'],
    rule:
      '部分动词可加 -ing 和 -ed 构成两个不同的形容词。-ing 形容词表示事物本身具有的性质，意思是"令人……的"，主语或所修饰的名词通常是事物。-ed 形容词表示人的主观感受，意思是"（某人）感到……的"，主语或所修饰的名词通常是人。常见的成对形容词：interesting/interested, exciting/excited, surprising/surprised, amazing/amazed, boring/bored, tiring/tired, pleasing/pleased, disappointing/disappointed, relaxing/relaxed, confusing/confused 等。',
    examples: examples([
      ['The book is very interesting. I am interested in it.', '这本书很有趣。我对它很感兴趣。'],
      ['The news is exciting. We are all excited.', '这个消息令人兴奋。我们都很激动。'],
      ['The movie was boring. I felt bored.', '那部电影很无聊。我觉得乏味。'],
      ['The result is surprising. We are surprised at it.', '结果令人惊讶。我们都感到吃惊。'],
      ['Travelling is tiring, but I am not tired of it.', '旅行是累人的，但我不厌倦它。'],
      ['It was an amazing performance. The audience was amazed.', '那是一场惊人的表演。观众都感到惊奇。'],
      ['The teacher\'s words were disappointing. I felt disappointed.', '老师的话令人失望。我感到失望。'],
      ['Listening to music is relaxing. I feel relaxed.', '听音乐让人放松。我感到很放松。']
    ]),
    commonMistakes: mistakes([
      ['I am interesting in the book.', 'I am interested in the book.', '表示"（人）感兴趣的"应该用 interested。'],
      ['The book is interested.', 'The book is interesting.', '事物是"令人感兴趣的"，应用 interesting。'],
      ['The news made us very exciting.', 'The news made us very excited.', '人是"感到兴奋的"，用 excited。'],
      ['I am boring with my job.', 'I am bored with my job.', '人感到无聊用 bored。'],
      ['The result was disappointed.', 'The result was disappointing.', '事物是"令人失望的"，用 disappointing。']
    ]),
    exercises: [
      fillExercise('g6-grammar-adjectives-01-e1', 'The book is very ___ (有趣的).', 'interesting', '事物本身有趣，用 interesting。'),
      fillExercise('g6-grammar-adjectives-01-e2', 'I am ___ (感兴趣的) in the book.', 'interested', '人对事物感兴趣，用 interested。'),
      choiceExercise(
        'g6-grammar-adjectives-01-e3',
        'The news is very ___ . We are all ___ .',
        ['excited; exciting', 'exciting; excited', 'excited; excited', 'exciting; exciting'],
        'exciting; excited',
        '事物（news）令人兴奋用 exciting；人（we）感到兴奋用 excited。'
      ),
      choiceExercise(
        'g6-grammar-adjectives-01-e4',
        'The movie was ___ . I felt ___ .',
        ['boring; bored', 'bored; boring', 'boring; boring', 'bored; bored'],
        'boring; bored',
        '事物是"令人无聊的"用 boring；人"感到无聊"用 bored。'
      ),
      choiceExercise(
        'g6-grammar-adjectives-01-e5',
        'The news was ___ . We were ___ at it.',
        ['surprised; surprising', 'surprising; surprising', 'surprising; surprised', 'surprised; surprised'],
        'surprising; surprised',
        '事物令人吃惊用 surprising；人感到吃惊用 surprised。'
      )
    ]
  },
  {
    id: 'g6-grammar-adjectives-02',
    title: '多个形容词修饰名词的顺序（Order of Adjectives）',
    category: 'morphology',
    subcategory: 'adj-order',
    gradeLevel: 6,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-adjectives-01'],
    rule:
      '当多个形容词同时修饰一个名词时，通常遵循以下顺序（由前到后）：① 冠词/指示代词/形容词性物主代词/数词（a/an, the, this, my, two…）→ ② 描绘性形容词（opinion：nice, beautiful, interesting…）→ ③ 大小/长短/高低（size：big, small, tall, short, long…）→ ④ 形状/年龄/新旧（shape/age/new-or-old：round, square, young, old, new…）→ ⑤ 颜色（color：red, blue, green…）→ ⑥ 国籍/产地/出处（origin：Chinese, American, Japanese…）→ ⑦ 材料/质地（material：wooden, cotton, glass…）→ ⑧ 用途/类别（purpose/type：writing, medical, sports…）→ 被修饰的名词。可用口诀记忆："限描大形龄颜国材途"。',
    examples: examples([
      ['a nice small round old brown French wooden writing desk', '一张漂亮的、小巧的、圆的、旧的、棕色的、法国产的、木制的写字台'],
      ['a beautiful long red silk dress', '一件漂亮的、长的红色丝绸连衣裙'],
      ['a famous old white American writer', '一位著名的年迈的美国白人作家'],
      ['a tall young Chinese basketball player', '一位年轻高个的中国篮球运动员'],
      ['the first three big round wooden tables', '前三张大的圆木桌'],
      ['a small round black plastic box', '一个小圆黑色塑料盒子'],
      ['an interesting old historical novel', '一本有趣的古老历史小说'],
      ['her lovely little white cat', '她那只可爱的小白猫']
    ]),
    commonMistakes: mistakes([
      ['a red beautiful dress', 'a beautiful red dress', '描绘性形容词（beautiful）应放在颜色形容词（red）之前。'],
      ['a wooden small table', 'a small wooden table', '大小（small）应放在材料（wooden）之前。'],
      ['a Chinese young girl', 'a young Chinese girl', '年龄/新旧（young）应放在国籍（Chinese）之前。'],
      ['the three first books', 'the first three books', '序数词（first）通常位于基数词（three）之前。'],
      ['a cotton nice shirt', 'a nice cotton shirt', '描绘性形容词应放在材料形容词之前。']
    ]),
    exercises: [
      fillExercise('g6-grammar-adjectives-02-e1', 'a ___ (beautiful/red) silk dress → a ___ silk dress', 'beautiful red', '描绘性形容词 beautiful 应放在颜色 red 之前。'),
      fillExercise('g6-grammar-adjectives-02-e2', 'a ___ (small/wooden) table → a ___ table', 'small wooden', '大小 small 位于材料 wooden 之前。'),
      choiceExercise(
        'g6-grammar-adjectives-02-e3',
        'There is a ___ table in the room.',
        ['wooden small round', 'small round wooden', 'round wooden small', 'wooden round small'],
        'small round wooden',
        '大小 small → 形状 round → 材料 wooden。'
      ),
      choiceExercise(
        'g6-grammar-adjectives-02-e4',
        'He bought a ___ car.',
        ['American black new', 'new black American', 'black new American', 'new American black'],
        'new black American',
        '新旧 new → 颜色 black → 国籍/产地 American。'
      ),
      choiceExercise(
        'g6-grammar-adjectives-02-e5',
        'She is wearing a ___ dress.',
        ['red silk beautiful', 'beautiful red silk', 'silk red beautiful', 'beautiful silk red'],
        'beautiful red silk',
        '描绘 beautiful → 颜色 red → 材料 silk。'
      )
    ]
  },
  {
    id: 'g7-grammar-adjectives-01',
    title: '副词的种类与位置（Types & Positions of Adverbs）',
    category: 'morphology',
    subcategory: 'adj-adv-types',
    gradeLevel: 7,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-adjectives-01'],
    rule:
      '副词按意义可分为：① 时间副词（now, then, today, yesterday, soon, already, yet, often, always, usually, sometimes, never, recently, lately…）；② 地点副词（here, there, home, out, in, up, down, away, everywhere, nowhere, upstairs, downstairs…）；③ 方式副词（well, fast, quickly, slowly, carefully, happily, suddenly, easily, quietly, loudly…，多以 -ly 结尾）；④ 程度副词（very, much, so, too, enough, quite, rather, fairly, extremely, almost, nearly, hardly, barely…）；⑤ 疑问副词（when, where, why, how…）；⑥ 关系副词（when, where, why，引导定语从句）；⑦ 连接副词（however, therefore, besides, otherwise, moreover, then…）。位置规律：① 时间副词和地点副词通常放在句末，强调时可放在句首；② 方式副词常放在行为动词之后或句末；③ 程度副词常放在被修饰词之前，但 enough 放在其后；④ 频度副词（always, usually, often, sometimes, seldom, never）常放在 be 动词、助动词、情态动词之后，行为动词之前。',
    examples: examples([
      ['He often goes to school by bike.', '他经常骑自行车上学。（often 放在行为动词前）'],
      ['She is always happy.', '她总是很快乐。（always 放在 be 动词后）'],
      ['He runs very fast.', '他跑得非常快。（程度副词 very 放在被修饰副词前）'],
      ['Tom is old enough to go to school.', '汤姆到了上学的年龄了。（enough 放在形容词之后）'],
      ['Yesterday I met him in the park.', '昨天我在公园遇到了他。（时间副词在句首表强调）'],
      ['The children are playing happily in the garden.', '孩子们在花园里开心地玩耍。（方式副词在行为动词后，地点副词在句末）'],
      ['He has already finished his homework.', '他已经做完作业了。（already 放在助动词之后、行为动词之前）'],
      ['Have you finished your homework yet?', '你做完作业了吗？（yet 用于疑问句和否定句，常放在句末）'],
      ['How carefully he works!', '他工作多么认真啊！（方式副词在动词前表强调）'],
      ['I have never been to Beijing.', '我从未去过北京。（never 放在助动词 have 与 been 之间）']
    ]),
    commonMistakes: mistakes([
      ['He often is late.', 'He is often late.', '频度副词应放在 be 动词之后。'],
      ['He goes sometimes to the cinema.', 'He sometimes goes to the cinema. / He goes to the cinema sometimes.', '频度副词应放在行为动词之前或句末。'],
      ['He very runs fast.', 'He runs very fast.', '程度副词 very 修饰副词 fast 时，应放在 fast 之前，不与动词分离。'],
      ['He is enough old to go to school.', 'He is old enough to go to school.', 'enough 修饰形容词/副词时要放在被修饰词之后。'],
      ['I have finished already my homework.', 'I have already finished my homework.', 'already 放在助动词与行为动词之间。'],
      ['He works careful.', 'He works carefully.', '修饰行为动词 work 用副词 carefully，不是形容词 careful。']
    ]),
    exercises: [
      fillExercise('g7-grammar-adjectives-01-e1', 'He ___ (经常) goes to school by bike.', 'often', 'often 是频度副词，放在行为动词之前。'),
      fillExercise('g7-grammar-adjectives-01-e2', 'She is ___ (总是) happy.', 'always', 'always 是频度副词，放在 be 动词之后。'),
      choiceExercise(
        'g7-grammar-adjectives-01-e3',
        'Which sentence is correct?',
        ['He often is late.', 'He is often late.', 'He often late is.', 'Often he is late.'],
        'He is often late.',
        '频度副词通常放在 be 动词之后、行为动词之前。'
      ),
      choiceExercise(
        'g7-grammar-adjectives-01-e4',
        'He is old ___ to go to school.',
        ['very', 'enough', 'too', 'so'],
        'enough',
        'enough 修饰形容词 old 时要放在 old 之后，表示"足够大"。'
      ),
      choiceExercise(
        'g7-grammar-adjectives-01-e5',
        'He works ___ .',
        ['careful', 'carefully', 'care', 'carefulness'],
        'carefully',
        '修饰行为动词 works 用副词 carefully。'
      )
    ]
  }
]
