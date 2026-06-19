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

export const grammarSyntax: GrammarPoint[] = [
  {
    id: 'g4-grammar-syntax-01',
    title: '句子成分与五种基本句型（Sentence Components & Five Basic Sentence Patterns）',
    category: 'syntax',
    subcategory: 'sentence-basic-patterns',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '英语句子的基本成分有：主语（S：动作的发出者）、谓语动词（V：动作或状态）、宾语（O：动作的承受者）、表语（P：系动词后表示主语性质/身份/状态的成分）、宾语补足语（OC：补充说明宾语）。间接宾语（IO）通常指人，直接宾语（DO）通常指物。五种基本句型：① S + V（主语 + 不及物动词）；② S + V + P（主语 + 系动词 + 表语）；③ S + V + O（主语 + 及物动词 + 宾语）；④ S + V + IO + DO（主语 + 及物动词 + 间接宾语 + 直接宾语）；⑤ S + V + O + OC（主语 + 及物动词 + 宾语 + 宾语补足语）。常见系动词：be, look, feel, sound, smell, taste, become, get, turn, seem, appear 等。常接双宾语的动词：give, show, send, bring, lend, teach, tell, write, buy, make, get, sing, play 等。',
    examples: examples([
      ['The sun rises. (S+V)', '太阳升起。'],
      ['He is a teacher. (S+V+P)', '他是一名教师。'],
      ['She feels happy. (S+V+P)', '她感到高兴。'],
      ['Tom plays football. (S+V+O)', '汤姆踢足球。'],
      ['She gave me a book. (S+V+IO+DO)', '她给了我一本书。'],
      ['I bought him a present. (S+V+IO+DO)', '我给他买了一份礼物。'],
      ['They call him Tom. (S+V+O+OC)', '他们叫他汤姆。'],
      ['We made him our monitor. (S+V+O+OC)', '我们选他当班长。'],
      ['He found the door open. (S+V+O+OC)', '他发现门开着。'],
      ['The baby is sleeping. (S+V)', '婴儿正在睡觉。']
    ]),
    commonMistakes: mistakes([
      ['He is agree with me.', 'He agrees with me.', 'agree 是实义动词，不能与 be 动词同时使用。'],
      ['He gave a book me.', 'He gave a book to me. / He gave me a book.', '双宾语结构中人（间接宾语）在前，物（直接宾语）在后；否则用介词 to/for。'],
      ['She feels happily.', 'She feels happy.', 'feel 是系动词，后接形容词作表语，不用副词。'],
      ['He arrived Beijing.', 'He arrived in Beijing.', 'arrive 是不及物动词，不能直接跟宾语，要加介词 in/at。'],
      ['They made him to be monitor.', 'They made him monitor.', 'make sb + 名词（宾补）不需要 to be。']
    ]),
    exercises: [
      fillExercise('g4-grammar-syntax-01-e1', 'She ___ (feel) happy.', 'feels', 'feel 是系动词，第三人称单数加 -s，后接形容词作表语。'),
      fillExercise('g4-grammar-syntax-01-e2', 'He gave ___ a book.', 'me', '间接宾语（人）放在直接宾语（物）之前用宾格。'),
      choiceExercise(
        'g4-grammar-syntax-01-e3',
        'Which is the correct pattern for "He is a teacher."?',
        ['S+V', 'S+V+P', 'S+V+O', 'S+V+IO+DO'],
        'S+V+P',
        'is 是系动词，a teacher 是表语，属于主系表结构。'
      ),
      choiceExercise(
        'g4-grammar-syntax-01-e4',
        'They call ___ Tom.',
        ['he', 'him', 'his', 'himself'],
        'him',
        'call 后面跟宾格作宾语，Tom 是宾语补足语。'
      ),
      choiceExercise(
        'g4-grammar-syntax-01-e5',
        'Which sentence is correct?',
        ['He arrived Shanghai.', 'He arrived in Shanghai.', 'He arrived to Shanghai.', 'He arrived at to Shanghai.'],
        'He arrived in Shanghai.',
        'arrive 是不及物动词，大地方用介词 in，小地方用 at。'
      )
    ]
  },
  {
    id: 'g4-grammar-syntax-02',
    title: '疑问句（Questions）',
    category: 'syntax',
    subcategory: 'sentence-questions',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '疑问句分为四种：① 一般疑问句（用 yes/no 回答，把 be 动词/助动词/情态动词放在主语前）；② 特殊疑问句（以 what/who/whose/which/where/when/why/how 开头，后接一般疑问句语序，但当疑问词作主语时用陈述句语序）；③ 选择疑问句（提出两种或多种选择供对方选择，用 or 连接，不能用 yes/no 回答）；④ 反意疑问句（附在陈述句之后，对陈述内容提出反问，结构为"陈述句 + 简短问句"，遵循"前肯后否，前否后肯"原则，前后时态、人称要一致）。当陈述句中含有 never, hardly, seldom, rarely, few, little, nobody, nothing 等否定或半否定词时，附加疑问部分用肯定形式。',
    examples: examples([
      ['Are you a student? — Yes, I am. / No, I am not.', '你是学生吗？—— 是，我是。/ 不，我不是。'],
      ['Does he like English? — Yes, he does. / No, he doesn\'t.', '他喜欢英语吗？—— 是，他喜欢。/ 不，他不喜欢。'],
      ['What is your name?', '你叫什么名字？'],
      ['Where do you come from?', '你来自哪里？'],
      ['Who is speaking? (疑问词作主语)', '是谁在讲话？'],
      ['Do you want tea or coffee?', '你要茶还是咖啡？'],
      ['You are a student, aren\'t you?', '你是学生，对吧？'],
      ['He doesn\'t like English, does he?', '他不喜欢英语，对吗？'],
      ['You have never been to Beijing, have you?', '你从未去过北京，对吗？'],
      ['Let\'s go for a walk, shall we?', '我们去散步吧，好吗？']
    ]),
    commonMistakes: mistakes([
      ['Are you like English?', 'Do you like English?', 'like 是实义动词，疑问句用助动词 do，而不是 be 动词 are。'],
      ['What you are doing?', 'What are you doing?', '特殊疑问句的语序应为"疑问词 + 一般疑问句语序"。'],
      ['You are a student, are you?', 'You are a student, aren\'t you?', '反意疑问句遵循"前肯后否"原则。'],
      ['He never goes there, doesn\'t he?', 'He never goes there, does he?', 'never 是否定词，附加疑问部分用肯定形式。'],
      ['Let\'s go, will you?', 'Let\'s go, shall we?', 'Let\'s 开头的祈使句，反意疑问句用 shall we。']
    ]),
    exercises: [
      fillExercise('g4-grammar-syntax-02-e1', '___ you a student?', 'Are', '有 be 动词的疑问句直接把 be 动词提前。'),
      fillExercise('g4-grammar-syntax-02-e2', 'You are a student, ___ you?', 'aren\'t', '反意疑问句遵循"前肯后否"，用 aren\'t。'),
      choiceExercise(
        'g4-grammar-syntax-02-e3',
        '___ you like English?',
        ['Are', 'Do', 'Does', 'Is'],
        'Do',
        'like 是实义动词，主语 you 用助动词 do 构成疑问句。'
      ),
      choiceExercise(
        'g4-grammar-syntax-02-e4',
        'He never gets up early, ___ ?',
        ['doesn\'t he', 'does he', 'is he', 'isn\'t he'],
        'does he',
        'never 是否定词，反意疑问部分用肯定形式 does he。'
      ),
      choiceExercise(
        'g4-grammar-syntax-02-e5',
        'Let\'s go swimming, ___ ?',
        ['will you', 'shall we', 'do we', 'don\'t we'],
        'shall we',
        'Let\'s 表示"让我们"，包含听话人在内，反意疑问句用 shall we。'
      )
    ]
  },
  {
    id: 'g4-grammar-syntax-03',
    title: '否定句（Negative Sentences）',
    category: 'syntax',
    subcategory: 'sentence-negative',
    gradeLevel: 4,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '否定句的构成：① 谓语为 be 动词时，直接在 be 动词后加 not；② 谓语含有情态动词（can, may, must…）或助动词（will, shall, have, has…）时，在其后加 not；③ 谓语是实义动词且无助动词/情态动词时，在动词前加 don\'t/doesn\'t/didn\'t，后面动词恢复原形；④ think/believe/suppose/expect 等动词的否定通常在主句中否定（即否定转移）；⑤ 部分否定用 not + all/both/every…；全部否定用 no, none, neither, nobody, nothing, never 等；⑥ too/also 变为 either，already 变为 yet，some 通常变为 any。',
    examples: examples([
      ['I am not a teacher.', '我不是老师。'],
      ['He is not at home.', '他不在家。'],
      ['He can\'t swim.', '他不会游泳。'],
      ['I don\'t like apples.', '我不喜欢苹果。'],
      ['She doesn\'t get up early.', '她不起早。'],
      ['They didn\'t go there yesterday.', '他们昨天没去那里。'],
      ['I don\'t think he will come.', '我认为他不会来。（否定转移）'],
      ['Not all students are here.', '并非所有学生都在这里。（部分否定）'],
      ['Nobody knows the answer.', '没有人知道答案。（全部否定）'],
      ['I haven\'t finished it yet.', '我还没有完成。（yet 用于否定句）']
    ]),
    commonMistakes: mistakes([
      ['I am not agree with you.', 'I don\'t agree with you.', 'agree 是实义动词，用 don\'t 否定，不用 am not。'],
      ['He not likes apples.', 'He doesn\'t like apples.', '实义动词的否定用 doesn\'t + 动词原形。'],
      ['He didn\'t went there.', 'He didn\'t go there.', 'didn\'t 之后用动词原形 go。'],
      ['I think he won\'t come.', 'I don\'t think he will come.', 'think 等的否定通常在主句（否定转移）。'],
      ['I haven\'t finished it already.', 'I haven\'t finished it yet.', 'already 用于肯定句，否定句或疑问句中用 yet。']
    ]),
    exercises: [
      fillExercise('g4-grammar-syntax-03-e1', 'I ___ not a teacher.', 'am', 'be 动词的否定直接在 be 动词后加 not。'),
      fillExercise('g4-grammar-syntax-03-e2', 'He ___ (not like) apples.', 'doesn\'t like', '第三人称单数实义动词用 doesn\'t + 动词原形。'),
      choiceExercise(
        'g4-grammar-syntax-03-e3',
        'He ___ go there yesterday.',
        ['didn\'t', 'doesn\'t', 'don\'t', 'isn\'t'],
        'didn\'t',
        'yesterday 提示过去时，一般过去时的否定用 didn\'t + 动词原形。'
      ),
      choiceExercise(
        'g4-grammar-syntax-03-e4',
        'I ___ think he will come.',
        ['am not', 'not', 'don\'t', 'doesn\'t'],
        'don\'t',
        'think 的否定通常在主句进行否定（否定转移），用 don\'t。'
      ),
      choiceExercise(
        'g4-grammar-syntax-03-e5',
        'I haven\'t finished my homework ___ .',
        ['already', 'yet', 'still', 'also'],
        'yet',
        'yet 常用于否定句和疑问句中，表示"尚、还"。'
      )
    ]
  },
  {
    id: 'g5-grammar-syntax-01',
    title: '祈使句（Imperative Sentences）',
    category: 'syntax',
    subcategory: 'sentence-imperative',
    gradeLevel: 5,
    difficulty: 2,
    prerequisiteIds: ['g3-grammar-02'],
    rule:
      '祈使句用来表示命令、请求、建议、劝告、警告或号召等。主语 you 通常省略。肯定祈使句以动词原形开头；否定祈使句以 Don\'t + 动词原形（或 Never + 动词原形）开头。为了表示委婉客气，可在句首或句末加上 please。let 引导的祈使句：Let + 宾语 + 动词原形。Let\'s = Let us（包括听话人），反意疑问用 shall we；Let us（不包括听话人），反意疑问用 will you；Let me… 意为"让我……吧"。',
    examples: examples([
      ['Open the door, please.', '请开门。'],
      ['Please sit down.', '请坐。'],
      ['Don\'t smoke here.', '不要在这里吸烟。'],
      ['Don\'t be late for school.', '上学不要迟到。'],
      ['Never play with fire.', '绝不要玩火。'],
      ['Let\'s go for a walk, shall we?', '我们去散步吧，好吗？'],
      ['Let us know your decision, will you?', '请让我们知道你的决定，好吗？'],
      ['Let me try.', '让我试试。'],
      ['Be careful, boys!', '孩子们，小心点！（Be + 形容词）'],
      ['Don\'t let him go.', '别让他走。']
    ]),
    commonMistakes: mistakes([
      ['Please you sit down.', 'Please sit down.', '祈使句省略主语 you，不需要再加 you。'],
      ['Don\'t late.', 'Don\'t be late.', 'late 是形容词，祈使句的否定需用 Don\'t + be + 形容词。'],
      ['Opens the door, please.', 'Open the door, please.', '祈使句用动词原形开头，不加 -s。'],
      ['Let\'s go, will you?', 'Let\'s go, shall we?', 'Let\'s 包括听话人，反意疑问用 shall we。'],
      ['Don\'t to open the window.', 'Don\'t open the window.', 'Don\'t 后面直接接动词原形，不加 to。']
    ]),
    exercises: [
      fillExercise('g5-grammar-syntax-01-e1', '___ (打开) the door, please.', 'Open', '祈使句用动词原形开头。'),
      fillExercise('g5-grammar-syntax-01-e2', '___ be late for school.', 'Don\'t', '祈使句的否定用 Don\'t + 动词原形。'),
      choiceExercise(
        'g5-grammar-syntax-01-e3',
        'Let\'s go swimming, ___ ?',
        ['will you', 'shall we', 'do we', 'won\'t we'],
        'shall we',
        'Let\'s 引导的祈使句，反意疑问用 shall we。'
      ),
      choiceExercise(
        'g5-grammar-syntax-01-e4',
        '___ careful! The floor is wet.',
        ['Are', 'Be', 'Is', 'Being'],
        'Be',
        '祈使句中系动词用原形 Be。'
      ),
      choiceExercise(
        'g5-grammar-syntax-01-e5',
        'Which is correct?',
        ['Don\'t to play here.', 'Don\'t play here.', 'Don\'t playing here.', 'Not play here.'],
        'Don\'t play here.',
        '祈使句的否定形式是 Don\'t + 动词原形。'
      )
    ]
  },
  {
    id: 'g5-grammar-syntax-02',
    title: '感叹句（Exclamatory Sentences）',
    category: 'syntax',
    subcategory: 'sentence-exclamation',
    gradeLevel: 5,
    difficulty: 3,
    prerequisiteIds: ['g4-grammar-syntax-01'],
    rule:
      '感叹句用来表达强烈的喜、怒、哀、乐等感情。常用 what 或 how 引导。what 修饰名词，结构为：① What + a/an + 形容词 + 可数名词单数（+ 主语 + 谓语）！② What + 形容词 + 可数名词复数/不可数名词（+ 主语 + 谓语）！how 修饰形容词、副词或整个句子，结构为：① How + 形容词/副词（+ 主语 + 谓语）！② How + 形容词 + a/an + 可数名词单数（+ 主语 + 谓语）！③ How + 主语 + 谓语！在口语中主语和谓语常省略。',
    examples: examples([
      ['What a beautiful flower (it is)!', '多么美丽的花啊！'],
      ['What an interesting book (it is)!', '多么有趣的书啊！'],
      ['What nice weather (it is)!', '多么好的天气啊！'],
      ['What beautiful flowers (they are)!', '多么漂亮的花啊！'],
      ['How beautiful (the flower is)!', '（这花）多么美啊！'],
      ['How fast he runs!', '他跑得多快啊！'],
      ['How time flies!', '时间过得真快！'],
      ['How clever a boy he is!', '他是多么聪明的男孩啊！'],
      ['What a good idea!', '多好的主意啊！'],
      ['How I miss you!', '我多么想念你啊！']
    ]),
    commonMistakes: mistakes([
      ['What beautiful the flower is!', 'How beautiful the flower is! / What a beautiful flower (it is)!', '修饰形容词 beautiful 应用 how；what 后接名词词组。'],
      ['How beautiful flower it is!', 'What a beautiful flower it is! / How beautiful a flower it is!', 'what 后接"a/an + 形容词 + 名词"。'],
      ['What a nice weather!', 'What nice weather!', 'weather 是不可数名词，前面不能加 a/an。'],
      ['How fast does he run!', 'How fast he runs!', '感叹句用陈述句语序，不用倒装疑问语序。'],
      ['What a beautiful is flower!', 'What a beautiful flower it is!', '感叹句应用"what/how + 被修饰部分 + 陈述句语序"。']
    ]),
    exercises: [
      fillExercise('g5-grammar-syntax-02-e1', '___ a beautiful flower it is!', 'What', '修饰带冠词的名词词组用 What。'),
      fillExercise('g5-grammar-syntax-02-e2', '___ fast he runs!', 'How', '修饰副词 fast 用 How。'),
      choiceExercise(
        'g5-grammar-syntax-02-e3',
        '___ nice weather!',
        ['What', 'What a', 'How', 'How a'],
        'What',
        'weather 是不可数名词，不加 a/an，用 What + 形容词 + 不可数名词。'
      ),
      choiceExercise(
        'g5-grammar-syntax-02-e4',
        '___ beautiful the flower is!',
        ['What', 'What a', 'How', 'How a'],
        'How',
        '修饰形容词 beautiful 用 How。'
      ),
      choiceExercise(
        'g5-grammar-syntax-02-e5',
        '___ interesting books they are!',
        ['What', 'What an', 'How', 'How an'],
        'What',
        '修饰复数名词短语 interesting books 用 What。'
      )
    ]
  },
  {
    id: 'g6-grammar-syntax-01',
    title: '宾语从句（The Object Clause）',
    category: 'syntax',
    subcategory: 'clause-object',
    gradeLevel: 6,
    difficulty: 4,
    prerequisiteIds: ['g4-grammar-syntax-02'],
    rule:
      '宾语从句在主从复合句中作主句谓语动词、介词或某些形容词（sure, certain, glad, afraid, surprised 等）的宾语。注意三要素：① 连接词：that（引导陈述句，口语中常省略），if/whether（引导一般疑问句，意为"是否"，or not 连用时只用 whether，介词后也只用 whether），what/who/whose/which/where/when/why/how 等（引导特殊疑问句）。② 语序：宾语从句必须用陈述句语序（即"连接词 + 主语 + 谓语"）。③ 时态：主句为现在时或将来时，从句可根据需要用任何时态；主句为过去时，从句要用相应的过去时态（但如果从句表达客观真理、科学事实或永恒现象，仍用一般现在时）。',
    examples: examples([
      ['I think (that) you are right.', '我认为你是对的。（that 可省略）'],
      ['He said (that) he would come the next day.', '他说他第二天会来。'],
      ['I want to know if/whether he will come.', '我想知道他是否会来。'],
      ['I wonder whether he will come or not.', '我想知道他是否会来。（有 or not 用 whether）'],
      ['Can you tell me where he lives?', '你能告诉我他住哪里吗？'],
      ['Do you know what time it is?', '你知道现在几点了吗？'],
      ['I am sure (that) you will succeed.', '我确信你会成功。'],
      ['Could you tell me how I can get to the station?', '你能告诉我怎么去车站吗？（从句用陈述句语序）'],
      ['The teacher told us that the earth goes around the sun.', '老师告诉我们地球绕着太阳转。（客观真理用一般现在时）'],
      ['He asked me whether I had finished my homework.', '他问我是否已经完成作业。']
    ]),
    commonMistakes: mistakes([
      ['Can you tell me where does he live?', 'Can you tell me where he lives?', '宾语从句要用陈述句语序，不能用疑问语序。'],
      ['I wonder if he will come or not.', 'I wonder whether he will come or not.', '有 or not 时连接词用 whether，不用 if。'],
      ['He said that he will come.', 'He said that he would come.', '主句是一般过去时，宾语从句要用过去将来时。'],
      ['The teacher told us that the earth went around the sun.', 'The teacher told us that the earth goes around the sun.', '从句表达客观真理时，用一般现在时，不受主句影响。'],
      ['I don\'t know that what he said.', 'I don\'t know what he said.', 'what 本身就是连接词，不能与 that 同时使用。']
    ]),
    exercises: [
      fillExercise('g6-grammar-syntax-01-e1', 'I think ___ you are right.', 'that', '引导陈述句的宾语从句用 that，口语中也可省略。'),
      fillExercise('g6-grammar-syntax-01-e2', 'I want to know ___ he will come or not.', 'whether', '与 or not 连用时只用 whether，不用 if。'),
      choiceExercise(
        'g6-grammar-syntax-01-e3',
        'Can you tell me ___ ?',
        ['where does he live', 'where he lives', 'where he does live', 'where lives he'],
        'where he lives',
        '宾语从句必须用陈述句语序：连接词 + 主语 + 谓语。'
      ),
      choiceExercise(
        'g6-grammar-syntax-01-e4',
        'He said that he ___ to Shanghai the next day.',
        ['will go', 'would go', 'goes', 'is going'],
        'would go',
        '主句是一般过去时 said，宾语从句用过去将来时 would go。'
      ),
      choiceExercise(
        'g6-grammar-syntax-01-e5',
        'The teacher told us that the earth ___ around the sun.',
        ['goes', 'went', 'will go', 'is going'],
        'goes',
        '从句表达客观真理时，不受主句时态限制，用一般现在时。'
      )
    ]
  },
  {
    id: 'g7-grammar-syntax-01',
    title: '状语从句（Adverbial Clauses）',
    category: 'syntax',
    subcategory: 'clause-adverbial',
    gradeLevel: 7,
    difficulty: 4,
    prerequisiteIds: ['g5-grammar-verbs-01'],
    rule:
      '状语从句在主从复合句中作状语，可表示时间、原因、条件、结果、目的、让步、比较、方式、地点等。常见类型：① 时间状语从句：when, while, as, before, after, since, as soon as, until/till（主将从现：主句为一般将来时，时间/条件从句用一般现在时）；② 原因状语从句：because, as, since, now that（because 语气最强，回答 why；since/as 语气较弱，表示已知或明显的原因）；③ 条件状语从句：if, unless, as long as, in case（主将从现）；④ 结果状语从句：so + 形容词/副词 + that…, such + 名词 + that…；⑤ 目的状语从句：so that, in order that；⑥ 让步状语从句：though/although, even though/if, however, no matter (what/when/where/how)（although 不与 but 连用，可与 yet/still 连用）；⑦ 比较状语从句：as…as, not as/so…as, than。',
    examples: examples([
      ['When he came back, I was doing my homework.', '当他回来时，我正在做作业。（时间）'],
      ['I will call you as soon as I arrive.', '我一到就给你打电话。（时间，主将从现）'],
      ['He didn\'t go to bed until his mother came back.', '他直到妈妈回来才睡觉。（时间 not…until）'],
      ['Because he was ill, he didn\'t go to school.', '因为他病了，所以没去上学。（原因）'],
      ['Since you are busy, I will go alone.', '既然你忙，我就一个人去。（原因）'],
      ['If it rains tomorrow, we will stay at home.', '如果明天下雨，我们就待在家里。（条件，主将从现）'],
      ['You will be late unless you hurry up.', '除非你快点，否则你会迟到的。（条件）'],
      ['He is so young that he can\'t go to school.', '他太小了，还不能上学。（结果 so…that）'],
      ['It is such an interesting book that I want to read it again.', '这本书如此有趣，我想再读一遍。（结果 such…that）'],
      ['Although/Though he is tired, he still goes on working.', '虽然他累了，他仍继续工作。（让步）'],
      ['He runs as fast as his brother.', '他和他哥哥跑得一样快。（比较）'],
      ['She studies harder than anyone else in her class.', '她学习比班里其他任何人都努力。（比较）']
    ]),
    commonMistakes: mistakes([
      ['If it will rain tomorrow, I will stay at home.', 'If it rains tomorrow, I will stay at home.', '条件状语从句中用一般现在时代替一般将来时（主将从现）。'],
      ['Although he is tired, but he still works.', 'Although he is tired, he still works.', 'although/though 不与 but 连用。'],
      ['Because he was ill, so he didn\'t go to school.', 'Because he was ill, he didn\'t go to school. / He was ill, so he didn\'t go to school.', 'because 与 so 不能连用。'],
      ['He is such tall that he can reach the apple.', 'He is so tall that he can reach the apple.', 'tall 是形容词，用 so 修饰，不用 such。'],
      ['He runs as faster as his brother.', 'He runs as fast as his brother.', '"as…as"之间用形容词或副词的原级。']
    ]),
    exercises: [
      fillExercise('g7-grammar-syntax-01-e1', 'I will call you as ___ as I arrive.', 'soon', 'as soon as 引导时间状语从句。'),
      fillExercise('g7-grammar-syntax-01-e2', 'If it ___ (rain) tomorrow, we will stay at home.', 'rains', 'if 引导条件状语从句，用一般现在时代替一般将来时。'),
      choiceExercise(
        'g7-grammar-syntax-01-e3',
        '___ he is tired, ___ he still works.',
        ['Although; but', 'Although; /', 'Because; so', '/; though'],
        'Although; /',
        'although/though 不与 but 同时使用。'
      ),
      choiceExercise(
        'g7-grammar-syntax-01-e4',
        'He is ___ young that he can\'t go to school.',
        ['such', 'so', 'too', 'very'],
        'so',
        '"so + 形容词/副词 + that 从句"表示"如此……以至于"。'
      ),
      choiceExercise(
        'g7-grammar-syntax-01-e5',
        'You will be late ___ you hurry up.',
        ['if', 'unless', 'when', 'since'],
        'unless',
        'unless 意为"除非……否则"，相当于 if…not。'
      )
    ]
  }
]
