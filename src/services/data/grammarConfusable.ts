import type { GrammarConfusablePair, ExampleSentence, GrammarExercise } from '@/types'

function examples(list: Array<[string, string]>): ExampleSentence[] {
  return list.map(([en, zh]) => ({ en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }))
}

function choiceExercise(id: string, q: string, opts: string[], a: string, hint: string): GrammarExercise {
  return { id, type: 'choice', question: q, options: opts, answer: a, explanation: hint }
}

function fillExercise(id: string, q: string, a: string, hint: string, accepted?: string[]): GrammarExercise {
  return { id, type: 'fill', question: q, answer: a, explanation: hint, acceptedAnswers: accepted }
}

export const grammarConfusablePairs: GrammarConfusablePair[] = [
  {
    id: 'cf-simple-present-vs-present-continuous',
    title: '一般现在时 vs 现在进行时',
    left: {
      grammarId: 'g3-grammar-02',
      title: '一般现在时（Simple Present）',
      rule: '表示经常性、习惯性的动作；客观事实、科学真理；当前状态或能力。动词根据人称变化（三单加 -s/-es），否定/疑问用 do/does 加动词原形。',
      examples: examples([
        ['I go to school every day.', '我每天去上学。（习惯）'],
        ['The earth moves around the sun.', '地球绕着太阳转。（客观事实）'],
        ['She speaks three languages.', '她会说三种语言。（能力）'],
        ['Tom usually gets up at 7 am.', '汤姆通常七点起床。（习惯）']
      ])
    },
    right: {
      grammarId: 'g4-grammar-present-continuous',
      title: '现在进行时（Present Continuous）',
      rule: '表示此时此刻正在进行的动作；或当前一段时间内持续进行的动作。结构为 be(am/is/are) + 动词-ing。标志词：now, at the moment, look!, listen!。',
      examples: examples([
        ['Look! The children are playing in the park.', '看！孩子们正在公园里玩。（此刻）'],
        ['I am reading a book now.', '我现在正在读书。'],
        ['She is cooking dinner at the moment.', '她此刻正在做晚饭。'],
        ['We are learning English this term.', '这学期我们正在学英语。（当前阶段）']
      ])
    },
    keyDifference: [
      '一般现在时：习惯 / 事实 / 常态；动词用原形或三单形式。',
      '现在进行时：此刻 / 当前阶段正在进行；结构为 be + V-ing。',
      '常见标志词：usually/often/every day（一般现在）；now/look!/listen!（现在进行）。'
    ],
    exercises: [
      choiceExercise('cf-1-1', 'She ___ to school every day.', ['go', 'goes', 'is going', 'going'], 'goes', 'every day 表示习惯性动作，用一般现在时；主语 she 是三单，动词加 -es。'),
      choiceExercise('cf-1-2', 'Listen! Someone ___ in the next room.', ['sing', 'sings', 'is singing', 'singing'], 'is singing', 'Listen! 提示此刻正在进行的动作，用现在进行时 is + singing。'),
      choiceExercise('cf-1-3', 'Tom usually ___ football on Sundays, but today he ___ basketball.', ['plays; plays', 'is playing; plays', 'plays; is playing', 'is playing; is playing'], 'plays; is playing', '前半句 usually/Sundays 用一般现在时；后半句 today 表示今天此刻不一样，用现在进行时。'),
      choiceExercise('cf-1-4', 'The sun ___ in the east.', ['rise', 'rises', 'is rising', 'rose'], 'rises', '客观事实/科学真理用一般现在时。'),
      fillExercise('cf-1-5', 'Look! The birds ___ (fly) in the sky.', 'are flying', 'Look! 提示此刻正在进行，主语复数用 are + V-ing。')
    ]
  },
  {
    id: 'cf-can-vs-be-able-to',
    title: 'can vs be able to',
    left: {
      grammarId: 'g5-grammar-can',
      title: 'can / could',
      rule: '表示"能够/会"，侧重天生的能力或当前的一般能力。can 只有现在和过去（could）两种时态，没有将来时和完成时。后直接接动词原形。',
      examples: examples([
        ['I can swim.', '我会游泳。（一般能力）'],
        ['She can speak Japanese.', '她会说日语。'],
        ['He could play the piano when he was five.', '他五岁时就能弹钢琴。（过去能力）'],
        ['Can you help me?', '你能帮我吗？（请求）']
      ])
    },
    right: {
      grammarId: 'g5-grammar-be-able-to',
      title: 'be able to',
      rule: '表示"能够"，更侧重"通过努力做到"的能力；可用于各种时态（将来时 will be able to、现在完成时 have been able to 等），这一点是 can 无法做到的。',
      examples: examples([
        ['He is able to run 10 km.', '他能跑10公里。（努力后获得的能力）'],
        ['I will be able to finish it tomorrow.', '我明天就能完成它。（将来能力，不能用 can）'],
        ['She has been able to drive since last year.', '从去年起她就会开车了。（完成时）'],
        ['They were able to escape the fire.', '他们成功逃出了火场。（成功做到）']
      ])
    },
    keyDifference: [
      'can：只有现在/过去两种形式；更口语化；侧重一般能力。',
      'be able to：可用于各种时态（将来、完成时等）；更书面正式；常暗示"通过努力做到"。',
      '表示过去具体某一次"成功做到了"用 was/were able to，不用 could。'
    ],
    exercises: [
      choiceExercise('cf-2-1', 'I ___ swim when I was five years old.', ['can', 'could', 'am able to', 'will be able to'], 'could', '描述过去的能力用 could。'),
      choiceExercise('cf-2-2', 'If you study hard, you ___ pass the exam next month.', ['can', 'could', 'will be able to', 'are able to'], 'will be able to', '将来时的"能够"要用 will be able to，不能用 can。'),
      choiceExercise('cf-2-3', 'After hours of climbing, they ___ reach the top.', ['can', 'could', 'were able to', 'are able to'], 'were able to', '过去某次具体"成功做到"用 was/were able to。'),
      choiceExercise('cf-2-4', 'She ___ play the piano very well. She learned it for 10 years.', ['can', 'is able to', 'was able to', 'could'], 'can', '描述当前的一般能力，用 can 更自然。'),
      fillExercise('cf-2-5', 'He has ___ (able) to speak three languages since childhood.', 'been able', '在完成时 has/have 后，必须用 been able to 结构。')
    ]
  },
  {
    id: 'cf-must-vs-have-to',
    title: 'must vs have to',
    left: {
      grammarId: 'g5-grammar-must',
      title: 'must',
      rule: '表示"必须"，侧重说话人主观的看法或强烈建议；没有时态变化，只有现在时形式。否定 must not/mustn\'t 表示"禁止，绝对不可以"。',
      examples: examples([
        ['You must finish your homework first.', '你必须先完成作业。（说话人要求）'],
        ['We must obey the rules.', '我们必须遵守规则。（强烈建议）'],
        ['You mustn\'t play with fire.', '你不准玩火。（禁止）'],
        ['I must see a doctor.', '我得去看医生。（自己认为有必要）']
      ])
    },
    right: {
      grammarId: 'g5-grammar-have-to',
      title: 'have to',
      rule: '表示"必须，不得不"，侧重客观情况或外部规定迫使做某事；有多种时态（has to / had to / will have to）。否定 don\'t/doesn\'t have to 表示"不必"（= needn\'t）。',
      examples: examples([
        ['I have to get up early tomorrow.', '我明天不得不早起。（客观需要）'],
        ['She has to work on weekends.', '她周末不得不上班。（工作要求）'],
        ['They had to walk home because the bus stopped.', '公交车停了，他们不得不走回家。（过去被迫）'],
        ['You don\'t have to pay — it\'s free.', '你不必付钱——这是免费的。']
      ])
    },
    keyDifference: [
      'must：主观（说话人认为必须）；只有现在时；否定表"禁止"。',
      'have to：客观（外部规定/情况迫使）；有各种时态；否定表"不必"。',
      '疑问句：必须用 Do/Does/Did + sb + have to...? 而不是用 must 开头表示客观规定。'
    ],
    exercises: [
      choiceExercise('cf-3-1', 'You ___ park your car here — it\'s a no-parking zone.', ['mustn\'t', 'don\'t have to', 'haven\'t to', 'must'], 'mustn\'t', '表示"禁止，绝对不可以"用 mustn\'t。'),
      choiceExercise('cf-3-2', 'I ___ wear a uniform at school. It\'s the school rule.', ['must', 'have to', 'has to', 'mustn\'t'], 'have to', '学校的规定是客观外部要求，用 have to 更合适。'),
      choiceExercise('cf-3-3', 'You ___ come if you are busy. It\'s optional.', ['mustn\'t', 'don\'t have to', 'doesn\'t have to', 'haven\'t to'], 'don\'t have to', '表示"不必，可选"用 don\'t have to。'),
      choiceExercise('cf-3-4', 'He really ___ study harder if he wants to pass.', ['must', 'have to', 'has to', 'mustn\'t'], 'must', '说话人给的强烈建议/主观看法用 must。'),
      fillExercise('cf-3-5', 'Yesterday I ___ (have) to stay late at work.', 'had', '描述过去客观被迫做某事，用 had to。')
    ]
  },
  {
    id: 'cf-few-a-few-vs-little-a-little',
    title: 'few/a few vs little/a little',
    left: {
      grammarId: 'g6-grammar-few',
      title: 'few / a few（修饰可数名词）',
      rule: 'few 和 a few 都修饰可数名词复数。a few 表示"有一些，几个"（肯定含义，= some）；few 表示"几乎没有，很少"（否定含义，= not many）。',
      examples: examples([
        ['I have a few friends in this city.', '我在这个城市有几个朋友。（有一些，肯定）'],
        ['Few people know the truth.', '几乎没有人知道真相。（几乎没有，否定）'],
        ['There are a few apples in the basket.', '篮子里有几个苹果。'],
        ['He has very few books.', '他几乎没什么书。']
      ])
    },
    right: {
      grammarId: 'g6-grammar-little',
      title: 'little / a little（修饰不可数名词）',
      rule: 'little 和 a little 都修饰不可数名词。a little 表示"有一点"（肯定含义，= a small amount）；little 表示"几乎没有"（否定含义，= not much）。',
      examples: examples([
        ['There is a little milk in the bottle.', '瓶子里还有一点牛奶。（有一些，肯定）'],
        ['There is little time left. Hurry up!', '几乎没剩多少时间了。快点！（几乎没有，否定）'],
        ['I know a little Japanese.', '我会一点日语。'],
        ['She has little patience with rude people.', '她对粗鲁的人几乎没有耐心。']
      ])
    },
    keyDifference: [
      'few/a few → 可数名词复数；little/a little → 不可数名词。',
      '带 a：肯定含义（有一些/一点）；不带 a：否定含义（几乎没有）。',
      '可加强语气：very few / very little / only a few / only a little。'
    ],
    exercises: [
      choiceExercise('cf-4-1', 'There are ___ people on the street today — it\'s almost empty.', ['a few', 'few', 'a little', 'little'], 'few', 'people 是可数复数；根据"几乎空了"可知是否定含义，用 few。'),
      choiceExercise('cf-4-2', 'Don\'t worry. We still have ___ time left.', ['a few', 'few', 'a little', 'little'], 'a little', 'time 是不可数名词；"别担心还有时间"是肯定含义，用 a little。'),
      choiceExercise('cf-4-3', 'I have ___ coins in my pocket. Let me buy you a drink.', ['a few', 'few', 'a little', 'little'], 'a few', 'coins 是可数复数；"有一些可以买东西"是肯定含义，用 a few。'),
      choiceExercise('cf-4-4', 'He knows very ___ about this topic. He can\'t help you.', ['a few', 'few', 'a little', 'little'], 'little', '关于某个话题知道的"内容"是不可数；且表示否定含义"几乎不懂"，用 little。'),
      fillExercise('cf-4-5', 'Only ___ (few/little) students passed the difficult exam.', 'a few', 'students 是可数名词，且 only 后表示"只有一些"用 a few。')
    ]
  },
  {
    id: 'cf-bring-vs-take-vs-fetch',
    title: 'bring vs take vs fetch',
    left: {
      grammarId: 'g6-grammar-bring',
      title: 'bring（带来）',
      rule: '表示"把某物从别处带到说话人所在的地方或将要去的地方"。方向是"朝向说话人/目的地"。bring sb sth / bring sth for sb。',
      examples: examples([
        ['Please bring your homework tomorrow.', '请明天把你的作业带来。（到我这里）'],
        ['Don\'t forget to bring an umbrella.', '别忘了带把伞来。'],
        ['She brought me a present from Japan.', '她从日本给我带了一份礼物。'],
        ['Bring your friend to the party.', '把你的朋友带来聚会。']
      ])
    },
    right: {
      grammarId: 'g6-grammar-take',
      title: 'take / fetch（带走/取来）',
      rule: 'take："把某物从说话人处带到别处"（方向：离开说话人）。fetch："去某处拿某物然后回到原处"（双程：去 + 拿 + 回）。',
      examples: examples([
        ['Take this letter to the post office, please.', '请把这封信带到邮局。（从这里带走）'],
        ['Don\'t take my pen.', '不要拿我的笔。'],
        ['Can you fetch my glasses from the bedroom?', '你能从卧室把我的眼镜取来吗？（双程）'],
        ['The dog fetched the ball and brought it back.', '狗把球叼回来了。']
      ])
    },
    keyDifference: [
      'bring：朝向说话人 → 带来。',
      'take：离开说话人 → 带走、带去。',
      'fetch：去 + 取 + 回（双程动作）→ 去取来。'
    ],
    exercises: [
      choiceExercise('cf-5-1', 'Please ___ the book to me when you come next time.', ['bring', 'take', 'fetch', 'get'], 'bring', '"到我这里来"的方向是朝向说话人，用 bring。'),
      choiceExercise('cf-5-2', 'When you leave, please ___ these empty bottles away.', ['bring', 'take', 'fetch', 'carry'], 'take', '"离开时带走"方向是离开说话人，用 take。'),
      choiceExercise('cf-5-3', 'My mother asked me to ___ her purse from the car.', ['bring', 'take', 'fetch', 'send'], 'fetch', '从车里去拿回来（双程）用 fetch。'),
      choiceExercise('cf-5-4', 'Don\'t forget to ___ your passport with you when you travel.', ['bring', 'take', 'fetch', 'pick'], 'take', '出门时"随身带着/带走"用 take sth with sb。'),
      fillExercise('cf-5-5', 'The teacher told us to ___ (bring/take) our textbooks to class tomorrow.', 'bring', '上课是老师所在的地方，方向"朝向老师"，用 bring。')
    ]
  },
  {
    id: 'cf-say-vs-tell-vs-speak-vs-talk',
    title: 'say vs tell vs speak vs talk',
    left: {
      grammarId: 'g6-grammar-say',
      title: 'say / tell',
      rule: 'say："说（某句话/内容）"，强调说话内容；常用 say sth / say to sb / say that... （不直接加人）。tell："告诉"，强调告知某人信息；常用 tell sb sth / tell sb about sth / tell sb to do / tell a story/joke/lie/truth。',
      examples: examples([
        ['He said, "I am tired."', '他说："我累了。"（say + 具体内容）'],
        ['She said to me that she would come.', '她跟我说她会来。'],
        ['Please tell me the truth.', '请告诉我真相。（tell + 人 + 内容）'],
        ['Don\'t tell lies.', '别撒谎。'],
        ['He told me to wait here.', '他让我在这里等。']
      ])
    },
    right: {
      grammarId: 'g6-grammar-speak',
      title: 'speak / talk',
      rule: 'speak："说话、发言、说某种语言"；较正式；常用 speak + 语言 / speak to sb / speak at a meeting。talk："交谈、聊天"；较口语；常用 talk to/with sb / talk about sth。两者常可互换，但 speak 更正式。',
      examples: examples([
        ['She speaks three languages.', '她会说三种语言。'],
        ['The professor will speak at the meeting.', '教授将在会议上发言。（正式）'],
        ['Can I talk to you for a minute?', '我能和你谈一会儿吗？（口语）'],
        ['They are talking about the weather.', '他们在聊天气。'],
        ['Stop talking in class!', '别在课堂上讲话！']
      ])
    },
    keyDifference: [
      'say：强调内容；say sth / say to sb；不直接跟人（say sb 错误）。',
      'tell：强调告知信息；tell sb sth / tell sb to do；tell a story/lie/truth。',
      'speak：较正式；+ 语言；+ to sb（通话）。',
      'talk：较口语；交谈，强调双向交流。'
    ],
    exercises: [
      choiceExercise('cf-6-1', 'She ___ me that she was ill.', ['said', 'told', 'spoke', 'talked'], 'told', 'tell sb + that 从句：告知某人某事。'),
      choiceExercise('cf-6-2', 'He ___ "Good morning" and left.', ['said', 'told', 'spoke', 'talked'], 'said', '后直接接具体说话内容用 say。'),
      choiceExercise('cf-6-3', 'My grandmother can ___ three languages fluently.', ['say', 'tell', 'speak', 'talk'], 'speak', '"说某种语言"固定用 speak。'),
      choiceExercise('cf-6-4', 'Stop ___ about it — let\'s do something!', ['saying', 'telling', 'speaking', 'talking'], 'talking', '"谈论、聊天"用 talk about sth。'),
      fillExercise('cf-6-5', 'Please don\'t ___ (tell/say) lies to your parents.', 'tell', '"撒谎"固定搭配 tell lies / tell a lie。')
    ]
  },
  {
    id: 'cf-too-vs-also-vs-either',
    title: 'too vs also vs either',
    left: {
      grammarId: 'g6-grammar-too',
      title: 'too / also（肯定句）',
      rule: 'too 和 also 都用于肯定句中表示"也"。too 通常放在句末（前面可加逗号），口语最常用。also 通常放在句中（行为动词前，be 动词/助动词后），较正式。',
      examples: examples([
        ['I like apples, too.', '我也喜欢苹果。（肯定句末）'],
        ['She is a teacher, too.', '她也是老师。'],
        ['He also plays the guitar.', '他也弹吉他。（also 放句中行为动词前）'],
        ['She is also coming to the party.', '她也会来聚会。（also 放 be 动词后）']
      ])
    },
    right: {
      grammarId: 'g6-grammar-either',
      title: 'either（否定句）',
      rule: 'either 用于否定句中表示"也"，放在句末。肯定句用 too/also，否定句"也不..."用 either...not... / ...not...either。',
      examples: examples([
        ['I don\'t like coffee either.', '我也不喜欢咖啡。（否定句末）'],
        ['She isn\'t coming, either.', '她也不来。'],
        ['He can\'t swim, and I can\'t either.', '他不会游泳，我也不会。'],
        ['I haven\'t seen that movie either.', '我也没看过那部电影。']
      ])
    },
    keyDifference: [
      'too：肯定句末，口语最常见：..., too。',
      'also：肯定句中，较正式；be 动词后/行为动词前。',
      'either：否定句末；... not ... either = 也不。',
      '典型错误：I don\'t like it too. ❌ → I don\'t like it either. ✅'
    ],
    exercises: [
      choiceExercise('cf-7-1', 'I like bananas, and my sister likes bananas, ___.', ['too', 'also', 'either', 'neither'], 'too', '肯定句末用 too。'),
      choiceExercise('cf-7-2', 'She doesn\'t like coffee, and I don\'t, ___.', ['too', 'also', 'either', 'neither'], 'either', '否定句末"也不"用 either。'),
      choiceExercise('cf-7-3', 'Tom ___ enjoys playing basketball.', ['too', 'also', 'either', 'as well'], 'also', '肯定句中的"也"，放在行为动词 enjoys 前用 also。'),
      choiceExercise('cf-7-4', '— I have never been to Beijing. — I haven\'t, ___.', ['too', 'also', 'either', 'neither'], 'either', '否定句"也没去过"用 either。'),
      fillExercise('cf-7-5', 'He is a doctor. She is ___ (too/also) a doctor.', 'also', 'also 放在 be 动词 is 后表示"也是"；too 用于句末。')
    ]
  },
  {
    id: 'cf-although-vs-though-vs-however',
    title: 'although vs though vs however',
    left: {
      grammarId: 'g7-grammar-although',
      title: 'although / though（连词，引导让步从句）',
      rule: 'although 与 though 都是连词"虽然/尽管"，含义基本相同；although 较正式，though 较口语化。都引导让步状语从句，不能与 but 连用（但可与 yet 连用）。though 还可作副词放在句末表"不过"。',
      examples: examples([
        ['Although it was raining, he went out.', '虽然在下雨，他还是出去了。'],
        ['Though he is young, he is very smart.', '他虽然年轻，但很聪明。'],
        ['She didn\'t pass the exam, although she studied hard.', '她没通过考试，尽管她努力学习。'],
        ['It was a good movie, though.', '不过那是部好电影。（though 作副词，句末）']
      ])
    },
    right: {
      grammarId: 'g7-grammar-however',
      title: 'however（副词/连接副词）',
      rule: 'however 是副词"然而、但是"，表示转折对比；不是连词，不能直接连接两个独立分句（不能用 however 取代 although）。常位于句首（后接逗号）、句中（前后加逗号）或句末。',
      examples: examples([
        ['It was raining. However, he went out.', '天在下雨。然而，他还是出去了。（两句分开）'],
        ['He is young; however, he is very smart.', '他很年轻，然而很聪明。（用分号连接）'],
        ['The book is expensive. It is, however, worth it.', '这本书很贵。不过，值这个价。（句中）'],
        ['I think she is right; however, I\'m not sure.', '我想她是对的，但我不确定。']
      ])
    },
    keyDifference: [
      'although/though：连词；引导从句；一整句；不能与 but 连用。',
      'however：副词；不引导从句；连接两个独立句，需用句号/分号隔开，再加 however。',
      'though 还可作副词放句末（= however, ... though = 不过）。'
    ],
    exercises: [
      choiceExercise('cf-8-1', '___ he was tired, he continued working.', ['Although', 'However', 'But', 'Even'], 'Although', '引导让步从句用 although/though，不能用 however 或 but。'),
      choiceExercise('cf-8-2', 'He was tired. ___, he didn\'t stop working.', ['Although', 'However', 'Though', 'But'], 'However', '两句分开表转折用 However（句首，大写+逗号）。'),
      choiceExercise('cf-8-3', 'It was a difficult match, but we won, ___.', ['although', 'however', 'though', 'but'], 'though', 'though 作副词放句末表示"不过"。'),
      choiceExercise('cf-8-4', 'She is rich; ___, she is not happy.', ['although', 'though', 'however', 'but'], 'however', '分号后接 however 连接两个独立句表转折。'),
      fillExercise('cf-8-5', '___ (Although/However) she studied hard, she failed the exam.', 'Although', '引导从句用 although，however 不能直接引导从句。')
    ]
  },
  {
    id: 'cf-because-vs-because-of',
    title: 'because vs because of',
    left: {
      grammarId: 'g5-grammar-because',
      title: 'because（连词 + 从句）',
      rule: 'because 是连词"因为"，后接完整的从句（主语 + 谓语）。引导原因状语从句，回答 why 的问题。',
      examples: examples([
        ['He was late because he missed the bus.', '他迟到了，因为他错过了公交车。（because + 完整从句）'],
        ['I can\'t go out because it is raining.', '我不能出去，因为正在下雨。'],
        ['She was happy because she passed the exam.', '她很高兴，因为她通过了考试。'],
        ['Because he was ill, he didn\'t go to school.', '因为他病了，所以没去上学。']
      ])
    },
    right: {
      grammarId: 'g5-grammar-because-of',
      title: 'because of（介词短语 + 名词）',
      rule: 'because of 是介词短语"因为/由于"，后接名词、代词、动名词（V-ing）或 what 引导的名词性从句。不能接完整句子。= due to / owing to。',
      examples: examples([
        ['He was late because of the heavy rain.', '因为大雨他迟到了。（because of + 名词）'],
        ['She can\'t go out because of the rain.', '因为下雨她不能出去。'],
        ['He failed because of his carelessness.', '由于粗心他失败了。'],
        ['Because of what you said, she was angry.', '因为你说的话，她很生气。']
      ])
    },
    keyDifference: [
      'because：连词；后跟从句（S + V）。',
      'because of：介词短语；后跟名词/代词/动名词(V-ing)。',
      '改写技巧：because + S + V = because of + 名词/V-ing。'
    ],
    exercises: [
      choiceExercise('cf-9-1', 'He didn\'t come to school ___ he was ill.', ['because', 'because of', 'due to', 'owing to'], 'because', '后接完整从句 he was ill，用 because。'),
      choiceExercise('cf-9-2', 'He didn\'t come to school ___ his illness.', ['because', 'because of', 'so', 'for'], 'because of', '后接名词 his illness，用 because of。'),
      choiceExercise('cf-9-3', 'They had to cancel the match ___ the bad weather.', ['because', 'because of', 'so', 'as'], 'because of', '后接名词短语 the bad weather，用 because of。'),
      choiceExercise('cf-9-4', 'I was late ___ I overslept.', ['because', 'because of', 'due to', 'for'], 'because', '后接完整从句 I overslept，用 because。'),
      fillExercise('cf-9-5', 'She was happy ___ (because/because of) the good news.', 'because of', '后接名词短语 the good news，用 because of。')
    ]
  },
  {
    id: 'cf-if-vs-whether',
    title: 'if vs whether',
    left: {
      grammarId: 'g8-grammar-if',
      title: 'if（连词：如果 / 是否）',
      rule: 'if 有两个主要意思：①"如果"（引导条件状语从句，时态主将从现）；②"是否"（引导名词性从句，常可与 whether 互换，但在介词后、to 不定式前、与 or not 连用等情况只用 whether）。',
      examples: examples([
        ['If it rains tomorrow, we will stay home.', '如果明天下雨，我们就待在家里。（条件）'],
        ['I don\'t know if he will come.', '我不知道他是否会来。（是否，= whether）'],
        ['If you study hard, you will pass.', '如果你努力学习，你就会通过。（条件）'],
        ['She asked me if I liked coffee.', '她问我是否喜欢咖啡。（间接引语）']
      ])
    },
    right: {
      grammarId: 'g8-grammar-whether',
      title: 'whether（连词：是否）',
      rule: 'whether 表示"是否"，引导名词性从句。在以下情况通常只用 whether 而不用 if：① 介词后（depend on whether...）；② 后接 to 不定式（whether to do）；③ 与 or not 连用（whether...or not）；④ 主语从句、表语从句中；⑤ 从句位于句首。',
      examples: examples([
        ['Whether he will come is still unknown.', '他是否会来还不知道。（主语从句放句首，不用 if）'],
        ['I haven\'t decided whether to go or not.', '我还没决定去不去。（whether to do）'],
        ['It depends on whether we have enough money.', '这取决于我们是否有足够的钱。（介词后）'],
        ['The question is whether we can finish on time.', '问题是我们能否按时完成。（表语从句）'],
        ['Ask him whether he can help us.', '问问他能不能帮我们。']
      ])
    },
    keyDifference: [
      'if：可表"如果"（条件）或"是否"（宾语从句）；有歧义时 prefer whether。',
      'whether：仅表"是否"；在介词后、to 不定式前、or not 连用、主语从句/表语从句中必须用 whether。',
      '简洁规则：引导宾语从句表"是否"两者常可互换；其他位置 / 正式场合优先用 whether。'
    ],
    exercises: [
      choiceExercise('cf-10-1', '___ he comes or not doesn\'t matter to me.', ['If', 'Whether', 'That', 'What'], 'Whether', '引导主语从句放句首，且与 or not 连用，用 whether。'),
      choiceExercise('cf-10-2', 'I don\'t know ___ to accept the offer or refuse it.', ['if', 'whether', 'that', 'what'], 'whether', '后接 to 不定式 (whether to do) 只用 whether。'),
      choiceExercise('cf-10-3', '___ it rains tomorrow, we won\'t go camping.', ['If', 'Whether', 'That', 'Unless'], 'If', '表示"如果"（条件状语从句），不能用 whether；unless 也可但句意变反。'),
      choiceExercise('cf-10-4', 'Success depends on ___ you work hard and never give up.', ['if', 'whether', 'that', 'what'], 'whether', '介词 on 后只用 whether。'),
      fillExercise('cf-10-5', 'She asked me ___ (if/whether) I would go to the party with her.', 'if', '在 ask sb + 宾语从句中表"是否"，if 和 whether 均可。日常口语用 if 也可。')
    ]
  }
]
