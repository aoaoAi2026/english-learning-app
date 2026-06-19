/// <reference types="vite/client" />

import type { GrammarPoint, CommonMistake, GrammarExercise, ExampleSentence } from '@/types'

function examples(list: Array<[string, string]>): ExampleSentence[] {
  return list.map(([en, zh]) => ({ en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }))
}

function mistakes(list: Array<[string, string, string]>): CommonMistake[] {
  return list.map(([wrong, correct, reason]) => ({
    wrong, correct, reason, errorLayer: 'L2' as const
  }))
}

function fill(id: string, q: string, a: string, hint: string): GrammarExercise {
  return { id, type: 'fill', question: q, answer: a, explanation: hint }
}

function choice(id: string, q: string, opts: string[], a: string, hint: string): GrammarExercise {
  return { id, type: 'choice', question: q, options: opts, answer: a, explanation: hint }
}

export const grammarSyntaxAdvanced: GrammarPoint[] = [
  // —— 高级语法点：强调句 ——
  {
    id: 'g8-advanced-01',
    title: '强调句（Emphatic Sentences / It is ... that ...）',
    category: 'syntax',
    subcategory: 'sentence-embellishment',
    gradeLevel: 8,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01'],
    rule: '强调句用于强调主语、宾语或状语，基本结构为"It is/was + 被强调部分 + that/who + 句子其他部分"。被强调部分指人时用 who 或 that，其他情况一律用 that。注意：被强调部分如果是时间（when）、地点（where）、原因（why）等状语时，引导词仍然是 that，而不是 when/where/why。原句时态为过去时用 was，现在时用 is。强调句的检验方法：去掉 It is/was ... that/who 后，句子应仍然完整。',
    examples: examples([
      ['It is Tom that/who told me the truth.', '是汤姆告诉了我真相。（强调主语 Tom）'],
      ['It was a book that he gave me.', '他给我的是一本书。（强调宾语 a book）'],
      ['It was at the party that I met her.', '是在聚会上我遇到了她。（强调地点状语）'],
      ['It was yesterday that he left.', '是昨天他离开了。（强调时间状语）'],
      ['It is because he was ill that he did not come.', '是因为生病他才没来。（强调原因状语）'],
      ['It is not until you study hard that you will succeed.', '直到你努力学习你才会成功。（强调 not until）']
    ]),
    commonMistakes: mistakes([
      ['It was yesterday when he left.', 'It was yesterday that he left.', '强调时间状语应用 that，不能用 when。'],
      ['It was at the station where I met him.', 'It was at the station that I met him.', '强调地点状语应用 that，不能用 where。'],
      ['It was Tom who he helped.', 'It was Tom that he helped.', '如果被强调的是宾语，应用 that 而非 who。'],
      ['It was because he was ill so he did not come.', 'It was because he was ill that he did not come.', '强调句型中不能出现 so，只能用 that 连接。']
    ]),
    exercises: [
      fill('g8-adv-01-e1', 'It ___ Tom that told me the truth.', 'is', '原句时态是现在时，用 is。'),
      fill('g8-adv-01-e2', 'It was at the party ___ I met her.', 'that', '强调地点状语用 that，不能用 where。'),
      choice('g8-adv-01-e3', 'It was yesterday ___ he left.',
        ['when', 'that', 'which', 'who'], 'that', '强调时间状语应用 that。'),
      choice('g8-adv-01-e4', '___ is because he was ill that he did not come.',
        ['It', 'He', 'This', 'That'], 'It', '强调句以 It 开头。'),
      fill('g8-adv-01-e5', 'It ___ not until you study hard that you will succeed.', 'is', '固定句式 It is not until ... that ...')
    ]
  },

  // —— 倒装 ——
  {
    id: 'g8-advanced-02',
    title: '倒装（Inversion）',
    category: 'syntax',
    subcategory: 'sentence-order',
    gradeLevel: 8,
    difficulty: 5,
    prerequisiteIds: ['g7-grammar-syntax-02', 'g8-grammar-syntax-01'],
    rule: '倒装是将谓语的全部或部分放在主语之前。完全倒装：将整个谓语动词放在主语之前，常用于 here, there, out, in, up, down, now, then 等置于句首时且主语为名词。部分倒装：将助动词、be动词或情态动词放在主语之前，用于：1）否定副词或短语置于句首（never, rarely, seldom, hardly, little, not only, in no way等）；2）only + 状语 置于句首；3）so ... that 句型中 so 置于句首；4）as/though 引导的让步状语从句；5）虚拟条件句中省略 if 时。注意：完全倒装时主语为代词时不倒装。',
    examples: examples([
      ['Here comes the bus.', '公交车来了。（here开头，完全倒装）'],
      ['Out rushed the children.', '孩子们冲了出去。（out开头，完全倒装）'],
      ['Never have I seen such a beautiful scene.', '我从未见过如此美丽的景色。（never开头，部分倒装）'],
      ['Rarely does she eat meat.', '她很少吃肉。（rarely开头，部分倒装）'],
      ['Not only did he pass the exam, but he also got the highest score.', '他不仅通过了考试，还得了最高分。（not only开头）'],
      ['Only in this way can you solve the problem.', '只有这样你才能解决这个问题。（only开头）'],
      ['So fast does he run that no one can catch him.', '他跑得如此之快，没人能追上他。（so ... that）'],
      ['Child as he is, he knows a lot.', '尽管他是个孩子，但他懂得很多。（as引导让步）'],
      ['Had I known the truth, I would have helped her.', '要是我知道真相，我会帮助她的。（虚拟省略if）']
    ]),
    commonMistakes: mistakes([
      ['Here comes he.', 'Here he comes.', '主语为代词时不倒装。'],
      ['Never I have seen such a thing.', 'Never have I seen such a thing.', 'never位于句首时要部分倒装。'],
      ['Only in this way you can solve it.', 'Only in this way can you solve it.', 'only + 状语位于句首时要部分倒装。'],
      ['Not only he passed the exam, but also...', 'Not only did he pass the exam, but also...', 'not only位于句首时要部分倒装。'],
      ['So fast he runs that...', 'So fast does he run that...', 'so ... that 句型中 so 位于句首时要部分倒装。']
    ]),
    exercises: [
      choice('g8-adv-02-e1', '___ comes the bus.',
        ['Here', 'There', 'Now', 'A或B'], 'Here', 'here位于句首且主语为名词时用完全倒装。'),
      choice('g8-adv-02-e2', 'Never ___ seen such a beautiful scene.',
        ['I have', 'have I', 'did I', 'I did'], 'have I', 'never位于句首时要部分倒装（have + 主语 + 过去分词）。'),
      choice('g8-adv-02-e3', 'Only in this way ___ solve the problem.',
        ['you can', 'can you', 'you will', 'you may'], 'can you', 'only + 状语位于句首时要部分倒装。'),
      fill('g8-adv-02-e4', 'So fast ___ he run that no one can catch him.', 'does', 'so ... that 句型中 so 位于句首时要部分倒装，借助 does。'),
      fill('g8-adv-02-e5', 'Child ___ he is, he knows a lot.', 'as', 'as 引导的让步状语从句用倒装。'),
      choice('g8-adv-02-e6', '___ I known the truth, I would have helped her.',
        ['Had', 'If had', 'If', 'Were'], 'Had', '虚拟语气中省略 if 时，had 要提前。')
    ]
  },

  // —— 虚拟语气 ——
  {
    id: 'g9-advanced-01',
    title: '虚拟语气（Subjunctive Mood）',
    category: 'syntax',
    subcategory: 'sentence-mood',
    gradeLevel: 9,
    difficulty: 5,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g8-advanced-02'],
    rule: '虚拟语气用于表达与事实相反的假设、愿望、建议、命令等。1）与现在事实相反：if + 主语 + 过去式（be 用 were），主语 + would/could/might + 动词原形；2）与过去事实相反：if + 主语 + had + 过去分词，主语 + would/could/might + have + 过去分词；3）与将来事实相反：if + 主语 + should/were to + 动词原形，主语 + would + 动词原形；4）wish 后的宾语从句：与现在相反用过去式，与过去相反用 had + 过去分词，将来用 would + 动词原形；5）suggest/insist/order/demand/require 后的 that 从句用 should + 动词原形（should 可省略）；6）as if/as though 用法与 wish 类似；7）If only ... 表达强烈愿望。',
    examples: examples([
      ['If I were you, I would study harder.', '如果我是你，我会更努力学习。（与现在事实相反）'],
      ['If I had known the truth, I would have helped her.', '要是我当时知道真相，我就会帮助她了。（与过去事实相反）'],
      ['If it should rain tomorrow, we would cancel the trip.', '万一明天下雨，我们就会取消旅行。（与将来事实相反）'],
      ['I wish I were a bird.', '我希望我是一只鸟。（与现在事实相反）'],
      ['I wish I had been there yesterday.', '我真希望昨天在那里。（与过去事实相反）'],
      ['She suggested that he (should) go to see a doctor.', '她建议他去看医生。（suggest 后接虚拟）'],
      ['The teacher insisted that we (should) finish the homework.', '老师坚持要求我们完成作业。（insist 后接虚拟）'],
      ['He talks as if he knew everything.', '他说话的样子好像什么都知道似的。（as if）'],
      ['If only I had taken your advice!', '要是我听从了你的建议就好了！（If only 感叹）'],
      ['It is important that we (should) learn English well.', '我们学好英语是很重要的。']
    ]),
    commonMistakes: mistakes([
      ['If I was you, I would go.', 'If I were you, I would go.', '虚拟条件句中 be 动词用 were，不用 was。'],
      ['If I had known, I would go.', 'If I had known, I would have gone.', '与过去事实相反的主句用 would have + 过去分词。'],
      ['I wish I am a bird.', 'I wish I were a bird.', 'wish 后接与现在事实相反的从句用过去式 were。'],
      ['She suggested that he goes to see a doctor.', 'She suggested that he (should) go to see a doctor.', 'suggest 后的 that 从句用 should + 动词原形。'],
      ['If it will rain tomorrow, we will cancel.', 'If it should rain tomorrow, we would cancel.', '与将来事实相反的条件句用 should/were to + 动词原形。']
    ]),
    exercises: [
      choice('g9-adv-01-e1', 'If I ___ you, I would study harder.',
        ['was', 'were', 'am', 'be'], 'were', '虚拟条件句中 be 动词一律用 were。'),
      choice('g9-adv-01-e2', 'If I ___ the truth, I would have helped her.',
        ['knew', 'had known', 'know', 'have known'], 'had known', '与过去事实相反的条件句用 had + 过去分词。'),
      fill('g9-adv-01-e3', 'If it should ___ tomorrow, we would cancel the trip.', 'rain', '与将来事实相反用 should + 动词原形。'),
      choice('g9-adv-01-e4', 'I wish I ___ a bird.',
        ['am', 'was', 'were', 'be'], 'were', 'wish 后接与现在事实相反的从句用过去式 were。'),
      choice('g9-adv-01-e5', 'She suggested that he ___ to see a doctor.',
        ['goes', 'go', 'went', 'has gone'], 'go', 'suggest 后的 that 从句用 (should) + 动词原形。'),
      choice('g9-adv-01-e6', 'If only I ___ your advice!',
        ['take', 'took', 'had taken', 'have taken'], 'had taken', 'If only 后接与过去事实相反的情况用 had + 过去分词。'),
      fill('g9-adv-01-e7', 'It is important that we ___ learn English well.', 'should', 'It is important that 后接虚拟语气用 should + 动词原形。')
    ]
  },

  // —— 直接引语变间接引语 ——
  {
    id: 'g9-advanced-02',
    title: '直接引语变间接引语（Direct Speech to Indirect Speech）',
    category: 'syntax',
    subcategory: 'reported-speech',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01'],
    rule: '直接引语变为间接引语时要注意以下变化：1）人称变化：根据说话者与听话者关系调整（一随主，二随宾，三不变）；2）时态变化：主句为过去时，宾语从句时态要相应前移——一般现在时变一般过去时，现在进行时变过去进行时，一般将来时变过去将来时，现在完成时变过去完成时，一般过去时变过去完成时；3）状语变化：now → then，today → that day，yesterday → the day before，tomorrow → the next day，here → there，ago → before；4）句型变化：陈述句用 that 引导（可省略），一般疑问句用 if/whether，特殊疑问句用 wh- 词引导，祈使句变为 tell/ask/order sb (not) to do sth。注意：客观真理在间接引语中仍用一般现在时。',
    examples: examples([
      ['"I like English," she said. → She said (that) she liked English.', '她说她喜欢英语。（陈述句）'],
      ['"I am reading a book," he said. → He said that he was reading a book.', '他说他在看书。（现在进行时变过去进行时）'],
      ['"I will go tomorrow," she said. → She said that she would go the next day.', '她说第二天会去。（tomorrow 变 the next day）'],
      ['"I have finished my homework," he said. → He said that he had finished his homework.', '他说完成了作业。（现在完成时变过去完成时）'],
      ['"Do you like music?" he asked me. → He asked me if/whether I liked music.', '他问我是否喜欢音乐。（一般疑问句用 if/whether）'],
      ['"Where do you live?" she asked. → She asked where I lived.', '她问我住在哪里。（特殊疑问句用 wh- 词引导）'],
      ['"Close the door," he said to her. → He told her to close the door.', '他让她关门。（祈使句：tell sb to do sth）'],
      ['"The earth goes around the sun," the teacher said. → The teacher said that the earth goes around the sun.', '老师说地球绕太阳转。（客观真理时态不变）']
    ]),
    commonMistakes: mistakes([
      ['He said that he is happy.', 'He said that he was happy.', '主句为过去时，从句时态应一致，用 was。'],
      ['She asked me if I like it.', 'She asked me if I liked it.', '主句为过去时，一般现在时要变一般过去时。'],
      ['He asked where do I live.', 'He asked where I lived.', '间接引语的宾语从句应用陈述语序。'],
      ['She said that she would go tomorrow.', 'She said that she would go the next day.', '间接引语中 tomorrow 应变为 the next day。'],
      ['He said the earth went around the sun.', 'He said the earth goes around the sun.', '客观真理在间接引语中仍用一般现在时。']
    ]),
    exercises: [
      fill('g9-adv-02-e1', '"I like English," she said. → She said that she ___ English.', 'liked', '主句为过去时，从句应变为一般过去时。'),
      choice('g9-adv-02-e2', 'He said that he ___ a book.',
        ['is reading', 'was reading', 'reads', 'read'], 'was reading', '现在进行时变过去进行时。'),
      choice('g9-adv-02-e3', 'She asked me ___ I liked music.',
        ['that', 'if', 'what', 'why'], 'if', '一般疑问句变为间接引语时用 if/whether。'),
      choice('g9-adv-02-e4', 'She asked where ___ .',
        ['do I live', 'I live', 'I lived', 'did I live'], 'I lived', '间接引语的宾语从句应用陈述语序，时态向前移。'),
      fill('g9-adv-02-e5', 'He told her ___ close the door.', 'to', '祈使句变为 tell sb to do sth。'),
      choice('g9-adv-02-e6', 'The teacher said that the earth ___ around the sun.',
        ['goes', 'went', 'go', 'going'], 'goes', '客观真理在间接引语中仍用一般现在时。')
    ]
  },

  // —— 省略 ——
  {
    id: 'g9-advanced-03',
    title: '省略（Ellipsis / Omission）',
    category: 'syntax',
    subcategory: 'sentence-ellipsis',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01'],
    rule: '省略是为了避免重复，使句子简洁。常见省略情况：1）省略主语：在祈使句中省略 you（Come here. = You come here.）；2）省略主语和谓语或部分谓语：在时间、条件、方式、让步等状语从句中，主语与主句主语一致且含有 be 动词，可省略主语和 be 动词；3）省略 that：在宾语从句中，that 常可省略；4）省略动词不定式符号 to 后面的动词：在 want, hope, would like, be going to 等之后，to 可单独代替之前出现的动词短语；5）省略比较级中的重复部分（She is taller than I am tall. → She is taller than I.）；6）so/not 用于简答时代替整个从句（I think so. / I hope not.）。',
    examples: examples([
      ['Come here, please. = (You) come here, please.', '请过来。（祈使句省略 you）'],
      ['When (he was) asked, he said nothing.', '当被问到的时候，他什么也没说。（状语从句省略主语+be）'],
      ['If (it is) necessary, I will go.', '如有必要我会去。（状语从句省略）'],
      ['Though (he is) young, he knows a lot.', '尽管年轻，他懂得很多。（though引导省略）'],
      ['I think (that) you are right.', '我认为你是对的。（宾语从句省略 that）'],
      ['Do you want to come? Yes, I\'d love to (come).', '你想来吗？是的，我想。（保留 to）'],
      ['Will it rain tomorrow? I think so.', '明天会下雨吗？我想会的。（so 代替整个从句）'],
      ['Is he coming? I hope not.', '他会来吗？我希望不会。（not 代替整个否定从句）']
    ]),
    commonMistakes: mistakes([
      ['When was asked, he said nothing.', 'When asked, he said nothing.', '省略主语和 be 动词时二者要一起省略。'],
      ['Do you want to come? Yes, I want.', 'Yes, I want to.', 'want/hope/would like 后需保留 to。'],
      ['Will it rain? I think yes.', 'Will it rain? I think so.', '简答时用 so 代替整个肯定从句。'],
      ['She is taller than me am.', 'She is taller than I am. / She is taller than me.', 'than 后接代词作主语时应用主格或省略动词用宾格。']
    ]),
    exercises: [
      choice('g9-adv-03-e1', 'When ___ , he said nothing.',
        ['asking', 'asked', 'was asked', 'he asked'], 'asked', '状语从句中主语与谓语为被动关系，省略主语和 be 动词。'),
      choice('g9-adv-03-e2', 'If ___ , I will go.',
        ['it necessary', 'necessary', 'is necessary', 'it is'], 'necessary', '省略 it is。'),
      choice('g9-adv-03-e3', 'Do you want to come? Yes, I\'d love ___ .',
        ['', 'come', 'to', 'to come'], 'to', 'want/hope/would like 后保留 to 代表前面的不定式。'),
      choice('g9-adv-03-e4', 'Will it rain tomorrow? I think ___ .',
        ['yes', 'so', 'not', 'it'], 'so', 'so 代替整个肯定从句。'),
      choice('g9-adv-03-e5', 'Is he coming? I hope ___ .',
        ['so', 'not', 'yes', 'no'], 'not', 'not 代替整个否定从句。'),
      choice('g9-adv-03-e6', 'Though ___ , he knows a lot.',
        ['young', 'is young', 'he young', 'he is young'], 'young', 'though 引导的状语从句，省略主语 he 和 be 动词 is。')
    ]
  },

  // —— 主谓一致 ——
  {
    id: 'g9-advanced-04',
    title: '主谓一致（Subject-Verb Agreement）',
    category: 'syntax',
    subcategory: 'agreement',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01'],
    rule: '主谓一致是指谓语动词在人称和数上要与主语保持一致。遵循三个原则：1）语法一致：单数主语用单数动词，复数主语用复数动词；2）意义一致：主语在形式上是复数但意义上是单数（news, mathematics, the United States），用单数动词；形式上单数但意义上复数（people, police, cattle）用复数动词；3）就近原则：either...or, neither...nor, not only...but also 以及 there be 句型中，谓语动词与最近的主语一致。主语后带有 with, along with, as well as, besides 等介词短语时，谓语动词与前面主语一致；every/each + 单数名词 用单数动词；集体名词（family, team）强调整体用单数，强调成员用复数。',
    examples: examples([
      ['Tom is a student.', '汤姆是一名学生。（单数主语用单数动词）'],
      ['They are my friends.', '他们是我的朋友。（复数主语用复数动词）'],
      ['The news is very exciting.', '这个消息非常令人兴奋。（news 形复实单）'],
      ['Mathematics is my favorite subject.', '数学是我最喜欢的学科。（学科名形复实单）'],
      ['People are talking about the news.', '人们在谈论这个消息。（people 形单实复）'],
      ['The police are searching for the thief.', '警察在搜寻小偷。（police 形单实复）'],
      ['Either you or he is right.', '不是你对就是他对。（就近原则）'],
      ['Neither the teacher nor the students were late.', '老师和学生都没有迟到。（就近原则）'],
      ['Tom, together with his friends, is coming.', '汤姆和他的朋友们要来。（与 Tom 一致）'],
      ['Every boy and every girl has a book.', '每个男孩和每个女孩都有一本书。（every + 单数）'],
      ['Each of them has a new pen.', '他们每个人都有一支新钢笔。（each of + 复数代词）'],
      ['My family is big. / My family are watching TV.', '我家很大。/ 我的家人在看电视。（集体名词整体/成员）'],
      ['There is a pen and some books on the desk.', '桌上有一支笔和一些书。（there be 就近）']
    ]),
    commonMistakes: mistakes([
      ['The news are very exciting.', 'The news is very exciting.', 'news 为不可数名词，应用 is。'],
      ['Either you or he are right.', 'Either you or he is right.', 'either...or 遵循就近原则，与 he 一致用 is。'],
      ['Tom, together with his friends, are coming.', 'Tom, together with his friends, is coming.', '主语后有 together with 时，谓语与前面的主语 Tom 一致，用单数。'],
      ['Every boy and every girl have a book.', 'Every boy and every girl has a book.', 'every...and every... 作主语时谓语用单数。'],
      ['Each of them have a new pen.', 'Each of them has a new pen.', 'each of + 复数代词作主语时谓语用单数。'],
      ['There are a pen and some books on the desk.', 'There is a pen and some books on the desk.', 'there be 句型遵循就近原则，与 a pen 近用 is。']
    ]),
    exercises: [
      choice('g9-adv-04-e1', 'Tom ___ a student.',
        ['is', 'are', 'am', 'be'], 'is', '单数主语 Tom 用 is。'),
      choice('g9-adv-04-e2', 'The news ___ very exciting.',
        ['is', 'are', 'was', 'were'], 'is', 'news 为不可数名词，用单数动词。'),
      choice('g9-adv-04-e3', 'People ___ talking about the news.',
        ['is', 'are', 'was', 'were'], 'are', 'people 为复数意义名词。'),
      choice('g9-adv-04-e4', 'Either you or he ___ right.',
        ['is', 'are', 'am', 'be'], 'is', 'either...or 遵循就近原则，与 he 一致。'),
      choice('g9-adv-04-e5', 'Tom, together with his friends, ___ coming.',
        ['is', 'are', 'am', 'be'], 'is', 'together with 不影响谓语，与 Tom 一致。'),
      choice('g9-adv-04-e6', 'Every boy and every girl ___ a book.',
        ['have', 'has', 'having', 'to have'], 'has', 'every...and every... 作主语时谓语用单数。'),
      choice('g9-adv-04-e7', 'Each of them ___ a new pen.',
        ['have', 'has', 'having', 'to have'], 'has', 'each of + 复数代词时谓语用单数。'),
      choice('g9-adv-04-e8', 'There ___ a pen and some books on the desk.',
        ['is', 'are', 'was', 'were'], 'is', 'there be 句型遵循就近原则，与 a pen 近。')
    ]
  },

  // —— There be 句型与 have 区别 ——
  {
    id: 'g9-advanced-05',
    title: 'There be 句型与 have 区别（There be vs. Have）',
    category: 'syntax',
    subcategory: 'existence-possession',
    gradeLevel: 9,
    difficulty: 3,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g9-advanced-04'],
    rule: 'There be 句型表示"某地有某物"或"存在"，强调的是存在关系，结构为 There be + 名词 + 地点/时间状语。have/has 表示"拥有"或"所有"，强调的是所属关系，主语为人或有生命的东西。There be 句型中 be 动词的单复数由后面最近的名词决定（就近原则）。have 也可用于无生命主语表示"有…特征"（The house has three rooms.），此时可与 there be 句型转换但表达角度不同——have 强调所属特征，there be 强调客观存在。There be 的一般将来时为 There will be / There is/are going to be；现在完成时为 There has/have been；与情态动词结合为 There must/may be。',
    examples: examples([
      ['There is a book on the desk.', '桌上有一本书。（存在关系）'],
      ['I have a book.', '我有一本书。（所属关系）'],
      ['There are 50 students in our class.', '我们班有50名学生。（存在）'],
      ['Our class has 50 students.', '我们班有50名学生。（所属特征）'],
      ['There is a pen and two books on the desk.', '桌上有一支笔和两本书。（就近用 is）'],
      ['There will be a meeting tomorrow.', '明天将有一个会议。（将来时）'],
      ['There have been great changes in my hometown.', '我的家乡发生了巨大变化。（现在完成时）'],
      ['There must be something wrong.', '一定有什么不对劲。（与情态动词 must 结合）']
    ]),
    commonMistakes: mistakes([
      ['There have a book on the desk.', 'There is a book on the desk.', 'there be 表示存在，不用 have。'],
      ['There is 50 students in our class.', 'There are 50 students in our class.', 'students 为复数，应用 are。'],
      ['There will have a meeting tomorrow.', 'There will be a meeting tomorrow.', 'there be 的将来时为 there will be。'],
      ['There will have been great changes.', 'There will have been great changes.（正确）/ There have been great changes.（正确）', '注意时态表达要正确。']
    ]),
    exercises: [
      choice('g9-adv-05-e1', 'There ___ a book on the desk.',
        ['is', 'are', 'have', 'has'], 'is', 'there be 表示存在，a book 单数用 is。'),
      choice('g9-adv-05-e2', 'I ___ a book.',
        ['have', 'has', 'there is', 'there are'], 'have', '表示拥有用 have。'),
      choice('g9-adv-05-e3', 'There ___ 50 students in our class.',
        ['is', 'are', 'have', 'has'], 'are', 'students 复数，用 are。'),
      choice('g9-adv-05-e4', 'There ___ a pen and two books on the desk.',
        ['is', 'are', 'have', 'has'], 'is', 'there be 遵循就近原则，与 a pen 近用 is。'),
      choice('g9-adv-05-e5', 'There ___ a meeting tomorrow.',
        ['is', 'will be', 'has', 'have'], 'will be', '将来时用 There will be。'),
      choice('g9-adv-05-e6', 'There ___ great changes in my hometown.',
        ['has been', 'have been', 'are', 'is'], 'have been', 'changes 为复数，用 have been。')
    ]
  },

  // —— 现在完成进行时 ——
  {
    id: 'g9-advanced-06',
    title: '现在完成进行时（Present Perfect Continuous）',
    category: 'syntax',
    subcategory: 'tense-aspect',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01'],
    rule: '现在完成进行时表示动作从过去某一时间开始一直持续到现在，或刚刚结束但强调其持续性和影响。构成：have/has + been + 动词-ing。常用时间状语：for + 时间段，since + 时间点，lately, recently, all day, all week, these days 等。与现在完成时的区别：现在完成时强调动作的完成和对现在造成的影响或结果（I have written three letters.）；现在完成进行时强调动作的持续性、未完成性或暂时性（I have been writing letters all morning.）。live, work, study, stay 等表示持续状态的动词在现在完成时和现在完成进行时中差别不大（I have lived here for 10 years. = I have been living here for 10 years.）。',
    examples: examples([
      ['I have been reading this book for three hours.', '我已经读这本书三个小时了。（强调持续）'],
      ['She has been studying English since 8 o\'clock.', '她从8点开始一直在学习英语。（since 表示起始点）'],
      ['It has been raining all day.', '一整天都在下雨。（all day 强调持续）'],
      ['I have been waiting for you for a long time.', '我等了你很长时间。（强调等待的过程）'],
      ['She is tired. She has been working all day.', '她很累。她一整天都在工作。（解释现在状态的原因）'],
      ['My hands are dirty. I have been painting the wall.', '我的手很脏。我一直在刷墙。（动作造成的现在状态）'],
      ['I have written three letters. / I have been writing letters all morning.', '我写了三封信。/ 我整个上午一直在写信。（对比：前者强调完成的数量，后者强调过程）']
    ]),
    commonMistakes: mistakes([
      ['I have been read this book.', 'I have been reading this book.', '现在完成进行时为 have been + doing。'],
      ['I have read this book all morning.', 'I have been reading this book all morning.', '强调持续性未完成的动作应用现在完成进行时。'],
      ['I have been finished my homework.', 'I have finished my homework.', 'finish 为瞬间动词，一般不用现在完成进行时。'],
      ['It have been raining all day.', 'It has been raining all day.', '主语 it 为第三人称单数，用 has。']
    ]),
    exercises: [
      fill('g9-adv-06-e1', 'I have been ___ this book for three hours.', 'reading', 'have been + 动词-ing。'),
      choice('g9-adv-06-e2', 'She ___ studying English since 8 o\'clock.',
        ['has been', 'have been', 'has', 'is'], 'has been', '主语 she 第三人称单数用 has been。'),
      choice('g9-adv-06-e3', 'It has been ___ all day.',
        ['rain', 'rained', 'raining', 'rains'], 'raining', '现在完成进行时：have been + doing。'),
      choice('g9-adv-06-e4', 'She is tired. She has been ___ all day.',
        ['worked', 'working', 'work', 'works'], 'working', '强调持续的动作用现在完成进行时。'),
      choice('g9-adv-06-e5', 'I have ___ three letters. (强调完成)',
        ['written', 'been writing', 'wrote', 'write'], 'written', '强调完成的数量用现在完成时 have + done。')
    ]
  },

  // —— 过去完成时 ——
  {
    id: 'g9-advanced-07',
    title: '过去完成时（Past Perfect）',
    category: 'syntax',
    subcategory: 'tense-aspect',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g9-advanced-06'],
    rule: '过去完成时表示在过去某一时间或动作之前已经发生或完成的动作，即"过去的过去"。构成：had + 动词过去分词。常与 by/before/until + 过去时间点、when/before 引导的时间状语从句连用，也常用于 told/said/asked/knew 等引导的宾语从句中。标志搭配：by the time + 一般过去时从句，主句用过去完成时；no sooner ... than, hardly/scarcely ... when 等固定搭配中主句用过去完成时，从句用一般过去时。与一般过去时的区别：过去完成时强调"过去的过去"，而一般过去时只强调过去某时间发生的动作。',
    examples: examples([
      ['By the time he came, I had finished my homework.', '当他来时，我已经完成了作业。（先完成后到来）'],
      ['He had left when I arrived.', '我到达时他已经离开了。（先离开后到达）'],
      ['She said that she had finished the work.', '她说她已经完成了工作。（宾语从句中）'],
      ['I had never seen such a beautiful place before I went to Guilin.', '去桂林之前我从未见过如此美丽的地方。'],
      ['No sooner had he arrived than the party began.', '他一到达聚会就开始了。（no sooner ... than）'],
      ['By 10 o\'clock last night, he had finished the work.', '到昨晚10点为止，他已经完成了工作。'],
      ['After he had finished his homework, he went out to play.', '他做完作业后出去玩了。'],
      ['She had studied Chinese for three years before she came to China.', '她来中国之前已经学了三年中文。']
    ]),
    commonMistakes: mistakes([
      ['By the time he came, I finished my homework.', 'By the time he came, I had finished my homework.', '"过去的过去"应用过去完成时。'],
      ['He said that he finished the work.', 'He said that he had finished the work.', '间接引语中完成于 said 之前的动作应用过去完成时。'],
      ['No sooner he had arrived than the party began.', 'No sooner had he arrived than the party began.', 'no sooner 位于句首时要进行部分倒装。'],
      ['By 10 o\'clock last night, he finished the work.', 'By 10 o\'clock last night, he had finished the work.', 'by + 过去时间点应用过去完成时。']
    ]),
    exercises: [
      choice('g9-adv-07-e1', 'By the time he came, I ___ my homework.',
        ['finished', 'have finished', 'had finished', 'finish'], 'had finished', '"过去的过去"的动作用过去完成时。'),
      choice('g9-adv-07-e2', 'He ___ when I arrived.',
        ['left', 'has left', 'had left', 'leaves'], 'had left', '先离开后到达，用过去完成时。'),
      fill('g9-adv-07-e3', 'She said that she had ___ the work.', 'finished', '宾语从句中用 had + 过去分词。'),
      choice('g9-adv-07-e4', 'No sooner ___ he arrived than the party began.',
        ['had', 'has', 'have', 'did'], 'had', 'no sooner 位于句首时要进行部分倒装（had 提前）。'),
      fill('g9-adv-07-e5', 'By 10 o\'clock last night, he ___ finished the work.', 'had', 'by + 过去时间点用过去完成时 had + 过去分词。'),
      choice('g9-adv-07-e6', 'After he ___ his homework, he went out to play.',
        ['finished', 'has finished', 'had finished', 'finishes'], 'had finished', 'after 引导的动作发生于主句动作之前用过去完成时。')
    ]
  },

  // —— 将来完成时 ——
  {
    id: 'g9-advanced-08',
    title: '将来完成时（Future Perfect）',
    category: 'syntax',
    subcategory: 'tense-aspect',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g9-advanced-06'],
    rule: '将来完成时表示在将来某一时间之前已经完成的动作。构成：shall/will + have + 过去分词。第一人称 I/we 用 shall have（英式）或 will have（美式/英式均可），第二、三人称用 will have。常用时间状语：by + 将来时间点（by then, by this time next year, by 2030, by the end of next month 等），before + 将来时间点。也可用于条件句中表示将来完成的动作（If you come at 8, I will have finished dinner.）。',
    examples: examples([
      ['By this time next year, he will have graduated.', '到明年这个时候，他将已经毕业了。'],
      ['By the end of next month, I will have finished this book.', '到下个月底，我将已经读完这本书。'],
      ['By then, he will have been away for 10 years.', '到那时，他将已经离开10年了。'],
      ['By 2030, the city will have changed a lot.', '到2030年，这座城市将已经大变样了。'],
      ['Before you arrive, I will have finished cooking.', '你到达之前，我将已经做好饭了。'],
      ['By the time he comes, we will have completed the work.', '当他来的时候，我们将已经完成工作了。'],
      ['He will have lived here for 20 years by next month.', '到下个月，他将已经在这里住了20年了。']
    ]),
    commonMistakes: mistakes([
      ['By next year, he will graduate.', 'By next year, he will have graduated.', 'by + 将来时间点表示"到…为止"的完成动作用将来完成时。'],
      ['By the end of next month, I will finish this book.', 'By the end of next month, I will have finished this book.', 'will finish 仅表示将来，未表达"完成"含义，应用 will have finished。'],
      ['By then, he will be away for 10 years.', 'By then, he will have been away for 10 years.', '到将来某时刻为止的状态应用将来完成时 will have been。'],
      ['By the time he comes, we will complete the work.', 'By the time he comes, we will have completed the work.', 'by the time 引导的从句为一般现在时，主句应用将来完成时。']
    ]),
    exercises: [
      choice('g9-adv-08-e1', 'By this time next year, he ___ graduated.',
        ['will', 'will have', 'has', 'have'], 'will have', '到将来某时间为止的动作用将来完成时 will have + done。'),
      choice('g9-adv-08-e2', 'By the end of next month, I will have ___ this book.',
        ['finish', 'finished', 'finishing', 'finishes'], 'finished', '将来完成时为 will have + 过去分词。'),
      choice('g9-adv-08-e3', 'By 2030, the city will have ___ a lot.',
        ['changed', 'change', 'changing', 'changes'], 'changed', '将来完成时 will have + done。'),
      fill('g9-adv-08-e4', 'Before you arrive, I will have ___ cooking.', 'finished', 'before 引导的将来时间，主句用将来完成时。'),
      choice('g9-adv-08-e5', 'By the time he comes, we ___ completed the work.',
        ['will', 'will have', 'have', 'has'], 'will have', 'by the time 引导的一般现在时从句，主句用将来完成时。'),
      choice('g9-adv-08-e6', 'He will have ___ here for 20 years by next month.',
        ['lived', 'been lived', 'living', 'been living'], 'lived', 'will have lived 表示到将来某时刻为止的居住状态。')
    ]
  },

  // —— 情态动词 + have done ——
  {
    id: 'g9-advanced-09',
    title: '情态动词 + have done（Modal Verbs + have done）',
    category: 'syntax',
    subcategory: 'modal-retrospective',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g9-advanced-07'],
    rule: '情态动词 + have + 过去分词表示对过去情况的推测、判断或责备。主要用法：1）must have done 表示对过去的肯定推测（一定已经做了某事），否定推测为 can\'t/couldn\'t have done（不可能做过）；2）may/might have done 表示对过去的可能性推测（可能/也许已经做过）；3）could have done 表示"本可以做而未做"；4）should have done 表示"本应该做而未做"；shouldn\'t have done 表示"本不应该做而做了"；5）ought to have done 与 should have done 同义；6）need have done 表示"本需要做而未做"，needn\'t have done 表示"本不必做而做了"。注意：must have done 的否定式不是 mustn\'t have done，而是 can\'t/couldn\'t have done。',
    examples: examples([
      ['The ground is wet. It must have rained last night.', '地面是湿的。昨晚一定下雨了。（肯定推测）'],
      ['He can\'t have finished the work so soon.', '他不可能这么快完成工作。（否定推测）'],
      ['He may have gone home.', '他可能已经回家了。（可能性推测）'],
      ['You could have helped me. Why didn\'t you?', '你本可以帮我。为什么不帮？（本可以而未做）'],
      ['You should have started earlier. You are late.', '你本应该早点出发。你迟到了。（本应该而未做）'],
      ['You shouldn\'t have made such a mistake.', '你本不应该犯这样的错误。（本不应该而做了）'],
      ['You needn\'t have come so early.', '你本不必来得这么早。（本不必而做了）'],
      ['She might have misunderstood you.', '她可能误解了你。（might 可能性推测）']
    ]),
    commonMistakes: mistakes([
      ['It must rain last night.', 'It must have rained last night.', '对过去的肯定推测应用 must have + done。'],
      ['He mustn\'t have finished the work.', 'He can\'t have finished the work.', 'must have done 的否定式为 can\'t have done，不用 mustn\'t。'],
      ['You should start earlier.', 'You should have started earlier.', '表示"本应该做而未做"应用 should have + done。'],
      ['You needn\'t come so early.', 'You needn\'t have come so early.', '表示"本不必做而已经做了"应用 needn\'t have + done。']
    ]),
    exercises: [
      choice('g9-adv-09-e1', 'The ground is wet. It must ___ last night.',
        ['rain', 'rained', 'have rained', 'been raining'], 'have rained', '对过去的肯定推测用 must have + done。'),
      choice('g9-adv-09-e2', 'He can\'t have ___ the work so soon.',
        ['finish', 'finished', 'finishing', 'been finishing'], 'finished', '对过去的否定推测用 can\'t have + done。'),
      choice('g9-adv-09-e3', 'He may have ___ home.',
        ['go', 'went', 'gone', 'going'], 'gone', '可能性推测 may have + done，go 的过去分词为 gone。'),
      choice('g9-adv-09-e4', 'You could have ___ me. Why didn\'t you?',
        ['help', 'helped', 'helping', 'been helped'], 'helped', '本可以而未做用 could have + done。'),
      choice('g9-adv-09-e5', 'You should have ___ earlier.',
        ['start', 'started', 'starting', 'been starting'], 'started', '本应该而未做用 should have + done。'),
      choice('g9-adv-09-e6', 'You needn\'t have ___ so early.',
        ['come', 'came', 'coming', 'comes'], 'come', '本不必而做了用 needn\'t have + done，come 的过去分词为 come。')
    ]
  },

  // —— 非谓语动词的完成式 ——
  {
    id: 'g9-advanced-10',
    title: '非谓语动词的完成式（Perfect Forms of Non-Finite Verbs）',
    category: 'syntax',
    subcategory: 'non-finite-perfect',
    gradeLevel: 9,
    difficulty: 5,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g9-advanced-07'],
    rule: '非谓语动词包括不定式（to do）、动名词（doing）和分词（doing/done）。当非谓语动词表示的动作发生在主句谓语动词之前时，要用其完成式：1）不定式的完成式：to have + 过去分词，表示动作发生在谓语动作之前，常用于 be said/reported/believed to have done, seem/appear to have done, happen to have done 等；2）动名词的完成式：having + 过去分词，表示动作发生在谓语动作之前，用于 remember/forget/regret having done（记得/忘记/后悔做过某事）；3）现在分词的完成式：having + 过去分词（作状语），表示动作发生在主句动作之前并已完成，与句子主语为主动关系；4）现在分词完成式的被动式：having been + 过去分词，表示动作发生在主句动作之前且与主语为被动关系。注意：having done 作状语时，其逻辑主语必须是句子主语。',
    examples: examples([
      ['He is said to have written a new book.', '据说他写了一本新书。（不定式完成式，写书在"据说"之前）'],
      ['She seems to have forgotten my name.', '她似乎已经忘记了我的名字。（seem to have done）'],
      ['I remember having met her before.', '我记得以前见过她。（动名词完成式：记得做过）'],
      ['Having finished his homework, he went out to play.', '做完作业后，他出去玩了。（现在分词完成式作时间状语）'],
      ['Having lived in Beijing for many years, he knows the city well.', '在北京住了多年，他非常了解这座城市。（现在分词完成式作原因状语）'],
      ['Having been shown around the lab, we were taken to see the library.', '被带着参观实验室后，我们被带去看图书馆。（现在分词完成式的被动式）'],
      ['Not having received a reply, he decided to write again.', '未收到回复，他决定再写一封。（现在分词完成式的否定式）'],
      ['He is reported to have won the gold medal.', '据报道他赢得了金牌。（be reported to have done）']
    ]),
    commonMistakes: mistakes([
      ['He is said to write a new book last year.', 'He is said to have written a new book.', '写书发生在"据说"之前，应用不定式完成式 to have written。'],
      ['Finishing his homework, he went out.', 'Having finished his homework, he went out.', '做完作业在"出去"之前，应用现在分词完成式 having done 强调先后。'],
      ['Having finished his homework, the teacher praised him.', 'Having finished his homework, he was praised by the teacher.', 'having done 的逻辑主语必须是句子主语，此处完成作业的是 he 而非 teacher。'],
      ['I remember to have met her before.', 'I remember having met her before. / I remember meeting her before.', '记得做过某事应用 remember doing / having done，不是 to have done。']
    ]),
    exercises: [
      choice('g9-adv-10-e1', 'He is said to have ___ a new book.',
        ['write', 'wrote', 'written', 'writing'], 'written', '不定式完成式 to have + 过去分词。'),
      choice('g9-adv-10-e2', 'She seems to have ___ my name.',
        ['forgot', 'forgotten', 'forget', 'forgetting'], 'forgotten', 'seem to have + 过去分词。'),
      choice('g9-adv-10-e3', 'I remember having ___ her before.',
        ['meet', 'met', 'meeting', 'been met'], 'met', '动名词完成式 having + 过去分词，meet 的过去分词为 met。'),
      choice('g9-adv-10-e4', 'Having ___ his homework, he went out to play.',
        ['finish', 'finished', 'finishing', 'been finished'], 'finished', '现在分词完成式 having done 作时间状语。'),
      choice('g9-adv-10-e5', 'Having been ___ around the lab, we were taken to see the library.',
        ['show', 'showed', 'shown', 'showing'], 'shown', '现在分词完成式的被动式 having been + 过去分词。'),
      choice('g9-adv-10-e6', 'Not having ___ a reply, he decided to write again.',
        ['receive', 'received', 'receiving', 'been received'], 'received', '现在分词完成式的否定式 not having + 过去分词。')
    ]
  },

  // —— with 复合结构 / as / than / 倍数表达 ——
  {
    id: 'g9-advanced-11',
    title: 'with 复合结构 / as / than / 倍数表达（with Complex / as / than / Multiples）',
    category: 'syntax',
    subcategory: 'complex-structures',
    gradeLevel: 9,
    difficulty: 4,
    prerequisiteIds: ['g7-grammar-syntax-01', 'g7-grammar-syntax-02'],
    rule: 'with 复合结构：with + 宾语 + 宾语补足语（doing/done/to do/adj/adv/prep短语），在句中作状语，表示伴随状况、时间、原因、方式、条件等。独立主格结构与之相似但不用 with（He came in, book in hand.）。as 的用法：作介词表示"作为"；作连词引导时间状语从句（当…时，一边…一边）、原因状语从句（既然/因为，语气较弱）、方式/比较状语从句（as...as 表示同级比较）、让步状语从句（though/as 倒装结构）；作关系代词引导定语从句（such...as, the same...as, as 引导非限定性定语从句）。than 用于比较级中，注意 than 前后比较对象要一致。倍数表达：1）A + be + 倍数 + as + 形容词原级 + as + B；2）A + be + 倍数 + 形容词比较级 + than + B；3）A + be + 倍数 + the + 名词（size/length/height/width/weight）+ of + B；4）A + 动词 + 倍数 + as + 副词原级 + as + B。',
    examples: examples([
      ['He stood there with his hand in his pockets.', '他站在那里，手插在口袋里。（with + 名词 + 介词短语）'],
      ['With the boy leading the way, they walked to the village.', '在男孩带路下，他们走向村庄。（with + 名词 + doing，主动关系）'],
      ['With the problem solved, we all felt very happy.', '问题解决了，我们都很高兴。（with + 名词 + done，被动完成）'],
      ['With so much work to do, he felt worried.', '有这么多工作要做，他很担心。（with + 名词 + to do，动作尚未发生）'],
      ['She works as a doctor.', '她是一名医生。（as 作介词：作为）'],
      ['As he was tired, he went to bed.', '因为累了，他去睡觉了。（as 引导原因状语从句）'],
      ['As time went by, we became good friends.', '随着时间推移，我们成了好朋友。（as 引导时间状语从句）'],
      ['He is as tall as his father.', '他和他父亲一样高。（as...as 同级比较）'],
      ['Child as he is, he knows a lot.', '尽管他是个孩子，但他懂得很多。（as 引导让步倒装）'],
      ['She is taller than her sister.', '她比她妹妹高。（比较级 than）'],
      ['This room is three times as big as that one.', '这个房间是那个房间的三倍大。（倍数+as+形容词原级+as）'],
      ['This room is twice bigger than that one.', '这个房间比那个房间大两倍。（倍数+比较级+than）'],
      ['This room is three times the size of that one.', '这个房间是那个房间的三倍大。（倍数+the+名词+of）'],
      ['He runs twice as fast as me.', '他跑得比我快一倍。（倍数+as+副词原级+as）'],
      ['As is known to all, the earth is round.', '众所周知，地球是圆的。（as 引导非限定性定语从句）']
    ]),
    commonMistakes: mistakes([
      ['He is as taller as his father.', 'He is as tall as his father.', 'as...as 之间应用形容词或副词原级。'],
      ['This room is three times as bigger as that one.', 'This room is three times as big as that one.', 'as...as 之间应用原级，不用比较级。'],
      ['She is taller than me am.', 'She is taller than I am. / She is taller than me.', 'than 后接代词如果作主语则用主格，或省略动词用宾格。'],
      ['As is he tired, he went to bed.', 'As he was tired, he went to bed.', 'as 引导原因状语从句应用陈述语序，不用倒装。'],
      ['With the boy led the way, they walked to the village.', 'With the boy leading the way, they walked to the village.', 'with + 名词 + doing 表示主动正在进行的动作。']
    ]),
    exercises: [
      choice('g9-adv-11-e1', 'He stood there with his hand ___ his pockets.',
        ['in', 'on', 'at', 'by'], 'in', '手在口袋里用介词 in。'),
      choice('g9-adv-11-e2', 'With the boy ___ the way, they walked to the village.',
        ['leading', 'led', 'leads', 'to lead'], 'leading', '与宾语 boy 为主动关系用 doing。'),
      choice('g9-adv-11-e3', 'With the problem ___, we all felt very happy.',
        ['solving', 'solved', 'solve', 'to solve'], 'solved', '与宾语 problem 为被动完成关系用 done。'),
      choice('g9-adv-11-e4', 'With so much work ___ do, he felt worried.',
        ['do', 'to do', 'doing', 'done'], 'to do', '动作尚未发生用 to do。'),
      choice('g9-adv-11-e5', 'She works ___ a doctor.',
        ['for', 'as', 'like', 'of'], 'as', 'as 作介词表示"作为"。'),
      choice('g9-adv-11-e6', 'He is as ___ as his father.',
        ['taller', 'tall', 'tallest', 'more tall'], 'tall', 'as...as 之间应用形容词原级。'),
      choice('g9-adv-11-e7', 'Child ___ he is, he knows a lot.',
        ['as', 'though', 'but', 'and'], 'as', 'as 引导让步状语从句用倒装结构（名词+as+主语+谓语）。'),
      choice('g9-adv-11-e8', 'She is taller ___ her sister.',
        ['as', 'than', 'then', 'like'], 'than', '比较级应用 than。'),
      choice('g9-adv-11-e9', 'This room is three times as big ___ that one.',
        ['as', 'than', 'like', 'of'], 'as', '倍数+as+形容词原级+as。'),
      choice('g9-adv-11-e10', 'This room is three times the size ___ that one.',
        ['as', 'than', 'of', 'like'], 'of', '倍数+the+名词+of 表示倍数关系。')
    ]
  }
]

