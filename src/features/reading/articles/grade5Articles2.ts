import type { ReadingArticle } from '../articlesData';

// 5年级文章 Part 2 - Medium难度 (10篇)
export const grade5Articles2: ReadingArticle[] = [
  {
    id: 'art-g5-11',
    title: 'Protecting the Environment',
    category: '环保',
    difficulty: 'medium',
    lexile: 615,
    recommendedGrade: 'G5',
    wordCount: 140,
    newWordRate: 0.11,
    keyNewWords: ['protect', 'environment', 'recycle', 'pollution', 'waste', 'nature'],
    paragraphs: [
      "Our environment needs protection. Pollution and waste harm nature.",
      "Air pollution comes from cars and factories. It makes the air dirty.",
      "Water pollution harms rivers and oceans. Fish and animals suffer.",
      "We can help protect the environment. Small actions make a difference.",
      "Recycling is important. We can recycle paper, plastic, and glass.",
      "We should use less plastic. Plastic waste is a big problem.",
      "We should save water and energy. Turn off lights and faucets.",
      "Planting trees helps the environment. Trees clean the air.",
      "We should not litter. Keep our surroundings clean.",
      "Protecting nature is protecting our future. Everyone should help."
    ],
    translation: [
      '我们的环境需要保护。污染和废物伤害自然。',
      '空气污染来自汽车和工厂。它让空气变脏。',
      '水污染伤害河流和海洋。鱼类和动物受苦。',
      '我们可以帮助保护环境。小行动带来改变。',
      '回收很重要。我们可以回收纸张、塑料和玻璃。',
      '我们应该少用塑料。塑料废物是一个大问题。',
      '我们应该节约水和能源。关灯和水龙头。',
      '种树帮助环境。树木净化空气。',
      '我们不应该乱扔垃圾。保持我们的环境清洁。',
      '保护自然就是保护我们的未来。每个人都应该帮助。'
    ],
    questions: [
      { question: 'Where does air pollution come from?', options: ['Trees', 'Cars and factories', 'Water', 'Animals'], correctIndex: 1, explanation: '第二段说"Air pollution comes from cars and factories"。', type: 'detail' },
      { question: 'What can we recycle?', options: ['Food', 'Paper, plastic, and glass', 'Water', 'Air'], correctIndex: 1, explanation: '第五段说"We can recycle paper, plastic, and glass"。', type: 'detail' },
      { question: 'What should we not do?', options: ['Plant trees', 'Save water', 'Litter', 'Recycle'], correctIndex: 2, explanation: '第九段说"We should not litter"。', type: 'detail' },
      { question: 'What does "pollution" mean?', options: ['污染', '保护', '回收', '节约'], correctIndex: 0, explanation: '"pollution"意思是"污染"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-12',
    title: 'The Internet and Us',
    category: '科技',
    difficulty: 'medium',
    lexile: 625,
    recommendedGrade: 'G5',
    wordCount: 145,
    newWordRate: 0.11,
    keyNewWords: ['internet', 'information', 'connect', 'website', 'search', 'online'],
    paragraphs: [
      "The internet has changed how we live. It connects people around the world.",
      "We can find information quickly. The internet is like a big library.",
      "We use search engines to find websites. Google is a popular search engine.",
      "We can communicate online. Email and messaging are fast.",
      "We can learn online. There are many educational websites.",
      "We can shop online. Buying things is convenient.",
      "But the internet has risks. We should be careful online.",
      "We should not share personal information. Privacy is important.",
      "We should avoid bad websites. Some websites are not safe.",
      "Using the internet wisely helps us learn and grow."
    ],
    translation: [
      '互联网改变了我们如何生活。它连接世界各地的人。',
      '我们可以快速找到信息。互联网就像一个大图书馆。',
      '我们使用搜索引擎找网站。谷歌是一个流行的搜索引擎。',
      '我们可以在线交流。电子邮件和消息传递很快。',
      '我们可以在线学习。有很多教育网站。',
      '我们可以在线购物。买东西很方便。',
      '但互联网有风险。我们应该在线小心。',
      '我们不应该分享个人信息。隐私很重要。',
      '我们应该避免不良网站。有些网站不安全。',
      '明智地使用互联网帮助我们学习和成长。'
    ],
    questions: [
      { question: 'What does the internet connect?', options: ['Only computers', 'People around the world', 'Only phones', 'Only schools'], correctIndex: 1, explanation: '第一段说"It connects people around the world"。', type: 'detail' },
      { question: 'What can we use to find websites?', options: ['Books', 'Search engines', 'Phones', 'Teachers'], correctIndex: 1, explanation: '第三段说"We use search engines to find websites"。', type: 'detail' },
      { question: 'What should we not share?', options: ['Books', 'Personal information', 'Food', 'Clothes'], correctIndex: 1, explanation: '第八段说"We should not share personal information"。', type: 'detail' },
      { question: 'What does "online" mean?', options: ['在线', '离线', '书店', '图书馆'], correctIndex: 0, explanation: '"online"意思是"在线"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-13',
    title: 'Traditional Festivals',
    category: '文化',
    difficulty: 'medium',
    lexile: 635,
    recommendedGrade: 'G5',
    wordCount: 150,
    newWordRate: 0.11,
    keyNewWords: ['festival', 'tradition', 'celebrate', 'culture', 'holiday', 'custom'],
    paragraphs: [
      "Traditional festivals are important in every culture. They connect us to our history.",
      "Each festival has special traditions. People celebrate in different ways.",
      "Chinese New Year is a big festival. Families gather and have big dinners.",
      "People wear red clothes. Red means good luck in Chinese culture.",
      "Children get red envelopes with money. It is a special gift.",
      "Dragon dances are exciting. People dance with colorful dragons.",
      "Thanksgiving is an American festival. Families eat turkey together.",
      "People thank for what they have. It is a time of gratitude.",
      "Festivals teach us about culture. They help us understand traditions.",
      "Celebrating festivals brings joy and togetherness."
    ],
    translation: [
      '传统节日在每种文化中都很重要。它们连接我们与历史。',
      '每个节日有特殊的传统。人们以不同方式庆祝。',
      '中国新年是一个大节日。家庭聚集并吃大餐。',
      '人们穿红衣服。红色在中国文化中意味着好运。',
      '孩子得到红包。这是一个特殊的礼物。',
      '舞龙很精彩。人们和彩龙一起跳舞。',
      '感恩节是美国节日。家庭一起吃火鸡。',
      '人们感谢他们拥有的。这是一个感恩的时刻。',
      '节日教我们关于文化。它们帮助我们理解传统。',
      '庆祝节日带来快乐和团聚。'
    ],
    questions: [
      { question: 'What color means good luck in Chinese culture?', options: ['Blue', 'Green', 'Red', 'Yellow'], correctIndex: 2, explanation: '第四段说"Red means good luck in Chinese culture"。', type: 'detail' },
      { question: 'What do children get during Chinese New Year?', options: ['Books', 'Red envelopes', 'Toys', 'Clothes'], correctIndex: 1, explanation: '第五段说"Children get red envelopes with money"。', type: 'detail' },
      { question: 'What do families eat during Thanksgiving?', options: ['Chicken', 'Fish', 'Turkey', 'Duck'], correctIndex: 2, explanation: '第七段说"Families eat turkey together"。', type: 'detail' },
      { question: 'What does "tradition" mean?', options: ['传统', '节日', '文化', '庆祝'], correctIndex: 0, explanation: '"tradition"意思是"传统"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-14',
    title: 'The Importance of Sleep',
    category: '健康',
    difficulty: 'medium',
    lexile: 645,
    recommendedGrade: 'G5',
    wordCount: 155,
    newWordRate: 0.11,
    keyNewWords: ['sleep', 'rest', 'energy', 'health', 'tired', 'habit'],
    paragraphs: [
      "Sleep is essential for our health. It helps our body and mind rest.",
      "Children need more sleep than adults. We should sleep 9-11 hours.",
      "Sleep gives us energy. After good sleep, we feel refreshed.",
      "Sleep helps our brain work better. We can think and learn better.",
      "Sleep helps our body grow. Growth happens during sleep.",
      "Not sleeping enough is bad. We feel tired and weak.",
      "We should have good sleep habits. Go to bed at the same time every night.",
      "We should not watch TV before bed. Screens can affect sleep.",
      "A quiet and dark room helps us sleep better.",
      "Good sleep leads to a healthy and happy life."
    ],
    translation: [
      '睡眠对我们的健康必不可少。它帮助我们的身体和大脑休息。',
      '孩子比成人需要更多睡眠。我们应该睡9-11小时。',
      '睡眠给我们能量。良好睡眠后，我们感到精神焕发。',
      '睡眠帮助我们的大脑更好地工作。我们可以更好地思考和学习。',
      '睡眠帮助我们的身体成长。成长发生在睡眠期间。',
      '睡眠不足不好。我们感到疲倦和虚弱。',
      '我们应该有良好的睡眠习惯。每晚在同一时间睡觉。',
      '我们不应该睡前看电视。屏幕会影响睡眠。',
      '安静和黑暗的房间帮助我们睡得更好。',
      '良好的睡眠带来健康和快乐的生活。'
    ],
    questions: [
      { question: 'How many hours should children sleep?', options: ['5-7 hours', '7-9 hours', '9-11 hours', '11-13 hours'], correctIndex: 2, explanation: '第二段说"We should sleep 9-11 hours"。', type: 'detail' },
      { question: 'What does sleep help?', options: ['Only body', 'Only brain', 'Body and brain', 'Only eyes'], correctIndex: 2, explanation: '第一段说"It helps our body and mind rest"，第四段说"Sleep helps our brain work better"。', type: 'detail' },
      { question: 'What should we not do before bed?', options: ['Read', 'Watch TV', 'Brush teeth', 'Drink water'], correctIndex: 1, explanation: '第八段说"We should not watch TV before bed"。', type: 'detail' },
      { question: 'What does "essential" mean?', options: ['重要的', '不必要的', '有趣的', '困难的'], correctIndex: 0, explanation: '"essential"意思是"必不可少的、重要的"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-15',
    title: 'Learning from Mistakes',
    category: '学习',
    difficulty: 'medium',
    lexile: 655,
    recommendedGrade: 'G5',
    wordCount: 160,
    newWordRate: 0.11,
    keyNewWords: ['mistake', 'learn', 'improve', 'experience', 'growth', 'success'],
    paragraphs: [
      "Everyone makes mistakes. Mistakes are part of learning.",
      "We should not be afraid of mistakes. They help us grow.",
      "When we make a mistake, we should think about it. Why did it happen?",
      "We should learn from mistakes. They teach us what not to do.",
      "Mistakes give us experience. Experience helps us improve.",
      "We should try again after mistakes. Practice makes us better.",
      "Many successful people made mistakes. They learned and succeeded.",
      "Thomas Edison failed many times. But he invented the light bulb.",
      "We should not give up after mistakes. Keep trying.",
      "Learning from mistakes leads to growth and success."
    ],
    translation: [
      '每个人都会犯错。错误是学习的一部分。',
      '我们不应该害怕错误。它们帮助我们成长。',
      '当我们犯错时，我们应该思考。为什么会发生？',
      '我们应该从错误中学习。它们教我们不要做什么。',
      '错误给我们经验。经验帮助我们改进。',
      '错误后我们应该再次尝试。练习让我们更好。',
      '许多成功的人犯过错误。他们学习并成功了。',
      '托马斯·爱迪生失败了很多次。但他发明了电灯泡。',
      '错误后我们不应该放弃。继续尝试。',
      '从错误中学习带来成长和成功。'
    ],
    questions: [
      { question: 'What should we do when we make a mistake?', options: ['Give up', 'Ignore it', 'Think about it', 'Hide it'], correctIndex: 2, explanation: '第三段说"When we make a mistake, we should think about it"。', type: 'detail' },
      { question: 'What do mistakes give us?', options: ['Money', 'Experience', 'Food', 'Clothes'], correctIndex: 1, explanation: '第五段说"Mistakes give us experience"。', type: 'detail' },
      { question: 'What did Thomas Edison invent?', options: ['Car', 'Phone', 'Light bulb', 'Computer'], correctIndex: 2, explanation: '第八段说"But he invented the light bulb"。', type: 'detail' },
      { question: 'What does "improve" mean?', options: ['放弃', '改进', '失败', '隐藏'], correctIndex: 1, explanation: '"improve"意思是"改进"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-16',
    title: 'The Value of Friendship',
    category: '友谊',
    difficulty: 'medium',
    lexile: 665,
    recommendedGrade: 'G5',
    wordCount: 165,
    newWordRate: 0.11,
    keyNewWords: ['friend', 'trust', 'loyal', 'support', 'understand', 'relationship'],
    paragraphs: [
      "Friendship is valuable. Good friends make our life better.",
      "Friends trust each other. Trust is the foundation of friendship.",
      "Friends are loyal. They stay with us in good and bad times.",
      "Friends support each other. They help when we need it.",
      "Friends understand each other. They listen and care.",
      "Making friends takes time. We should be patient.",
      "We should be honest with friends. Honesty builds strong friendships.",
      "We should spend time with friends. Shared experiences create bonds.",
      "Sometimes friends have disagreements. We should forgive and move on.",
      "Good friendships last a lifetime. They bring joy and meaning to life."
    ],
    translation: [
      '友谊很有价值。好朋友让我们的生活更好。',
      '朋友互相信任。信任是友谊的基础。',
      '朋友是忠诚的。他们在好时光和坏时光都陪伴我们。',
      '朋友互相支持。他们在我们需要时帮助。',
      '朋友互相理解。他们倾听和关心。',
      '交朋友需要时间。我们应该耐心。',
      '我们应该对朋友诚实。诚实建立牢固的友谊。',
      '我们应该和朋友花时间。共同的经历创造纽带。',
      '有时朋友有分歧。我们应该原谅并继续前进。',
      '良好的友谊持续一生。它们给生活带来快乐和意义。'
    ],
    questions: [
      { question: 'What is the foundation of friendship?', options: ['Money', 'Trust', 'Food', 'Games'], correctIndex: 1, explanation: '第二段说"Trust is the foundation of friendship"。', type: 'detail' },
      { question: 'What should we be with friends?', options: ['Angry', 'Honest', 'Secretive', 'Lazy'], correctIndex: 1, explanation: '第七段说"We should be honest with friends"。', type: 'detail' },
      { question: 'What should we do when friends have disagreements?', options: ['Fight', 'Leave', 'Forgive and move on', 'Ignore'], correctIndex: 2, explanation: '第九段说"We should forgive and move on"。', type: 'detail' },
      { question: 'What does "loyal" mean?', options: ['忠诚', '诚实', '友好', '有趣'], correctIndex: 0, explanation: '"loyal"意思是"忠诚"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-17',
    title: 'Exploring Geography',
    category: '地理',
    difficulty: 'medium',
    lexile: 675,
    recommendedGrade: 'G5',
    wordCount: 170,
    newWordRate: 0.12,
    keyNewWords: ['geography', 'continent', 'country', 'map', 'climate', 'landscape'],
    paragraphs: [
      "Geography teaches us about the world. It shows us different places.",
      "There are seven continents. Each continent has many countries.",
      "Asia is the biggest continent. China is in Asia.",
      "Africa has many animals. Lions and elephants live there.",
      "North America includes the USA and Canada.",
      "Europe has many old cities. Paris and London are famous.",
      "South America has the Amazon rainforest. It is full of plants.",
      "Australia is an island continent. Kangaroos live there.",
      "Antarctica is the coldest place. Ice covers the land.",
      "Maps help us understand geography. They show countries and cities.",
      "Learning geography helps us know the world better."
    ],
    translation: [
      '地理教我们关于世界。它向我们展示不同的地方。',
      '有七个大洲。每个大洲有很多国家。',
      '亚洲是最大的大洲。中国在亚洲。',
      '非洲有很多动物。狮子和象生活在那里。',
      '北美洲包括美国和加拿大。',
      '欧洲有很多古老的城市。巴黎和伦敦很著名。',
      '南美洲有亚马逊雨林。它充满了植物。',
      '澳大利亚是一个岛洲。袋鼠生活在那里。',
      '南极洲是最冷的地方。冰覆盖着土地。',
      '地图帮助我们理解地理。它们展示国家和城市。',
      '学习地理帮助我们更好地了解世界。'
    ],
    questions: [
      { question: 'How many continents are there?', options: ['Five', 'Six', 'Seven', 'Eight'], correctIndex: 2, explanation: '第二段说"There are seven continents"。', type: 'detail' },
      { question: 'Which continent is the biggest?', options: ['Africa', 'Asia', 'Europe', 'North America'], correctIndex: 1, explanation: '第三段说"Asia is the biggest continent"。', type: 'detail' },
      { question: 'What animal lives in Australia?', options: ['Lion', 'Elephant', 'Kangaroo', 'Penguin'], correctIndex: 2, explanation: '第八段说"Kangaroos live there"。', type: 'detail' },
      { question: 'What does "continent" mean?', options: ['国家', '城市', '大洲', '岛屿'], correctIndex: 2, explanation: '"continent"意思是"大洲"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-18',
    title: 'The Art of Music',
    category: '艺术',
    difficulty: 'medium',
    lexile: 685,
    recommendedGrade: 'G5',
    wordCount: 175,
    newWordRate: 0.12,
    keyNewWords: ['music', 'instrument', 'melody', 'rhythm', 'compose', 'perform'],
    paragraphs: [
      "Music is a beautiful art. It expresses feelings and emotions.",
      "There are many types of music. Classical, pop, and rock are popular.",
      "Musical instruments make music. Piano, guitar, and violin are common.",
      "Melody is the tune of music. It is what we hear and remember.",
      "Rhythm is the beat of music. It gives music its pattern.",
      "Composers write music. They create melodies and rhythms.",
      "Musicians perform music. They play instruments or sing.",
      "Listening to music is relaxing. It helps us feel calm.",
      "Playing music is creative. It lets us express ourselves.",
      "Music connects people. It is a universal language.",
      "Learning music enriches our life. It brings joy and beauty."
    ],
    translation: [
      '音乐是一门美丽的艺术。它表达感受和情感。',
      '有很多类型的音乐。古典、流行和摇滚很流行。',
      '乐器制作音乐。钢琴、吉他和小提琴很常见。',
      '旋律是音乐的曲调。它是我们听到和记住的。',
      '节奏是音乐的节拍。它给音乐它的模式。',
      '作曲家写音乐。他们创造旋律和节奏。',
      '音乐家表演音乐。他们演奏乐器或唱歌。',
      '听音乐是放松的。它帮助我们感到平静。',
      '演奏音乐是创造性的。它让我们表达自己。',
      '音乐连接人们。它是一种通用语言。',
      '学习音乐丰富我们的生活。它带来快乐和美丽。'
    ],
    questions: [
      { question: 'What do musical instruments make?', options: ['Food', 'Music', 'Clothes', 'Books'], correctIndex: 1, explanation: '第三段说"Musical instruments make music"。', type: 'detail' },
      { question: 'What is the tune of music?', options: ['Rhythm', 'Melody', 'Beat', 'Instrument'], correctIndex: 1, explanation: '第四段说"Melody is the tune of music"。', type: 'detail' },
      { question: 'What do composers do?', options: ['Perform music', 'Write music', 'Listen to music', 'Buy instruments'], correctIndex: 1, explanation: '第六段说"Composers write music"。', type: 'detail' },
      { question: 'What does "rhythm" mean?', options: ['旋律', '节奏', '乐器', '表演'], correctIndex: 1, explanation: '"rhythm"意思是"节奏"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-19',
    title: 'Being Responsible',
    category: '品格',
    difficulty: 'medium',
    lexile: 695,
    recommendedGrade: 'G5',
    wordCount: 180,
    newWordRate: 0.12,
    keyNewWords: ['responsible', 'duty', 'accountable', 'promise', 'commitment', 'mature'],
    paragraphs: [
      "Being responsible is important. It shows we are mature.",
      "Responsibility means doing what we should do. We fulfill our duties.",
      "At home, we have responsibilities. We should help our parents.",
      "At school, we have responsibilities. We should study and do homework.",
      "We should keep our promises. Breaking promises is irresponsible.",
      "We should be accountable for our actions. We accept consequences.",
      "We should finish tasks on time. Procrastination is irresponsible.",
      "We should take care of our things. Losing things shows irresponsibility.",
      "Being responsible builds trust. Others trust responsible people.",
      "Responsibility leads to success. Responsible people achieve more.",
      "Learning responsibility helps us grow. It makes us better people."
    ],
    translation: [
      '负责任很重要。它表明我们成熟。',
      '责任意味着做我们应该做的事。我们履行我们的职责。',
      '在家里，我们有责任。我们应该帮助我们的父母。',
      '在学校，我们有责任。我们应该学习和做作业。',
      '我们应该遵守承诺。违背承诺是不负责任的。',
      '我们应该对我们的行为负责。我们接受后果。',
      '我们应该按时完成任务。拖延是不负责任的。',
      '我们应该照顾我们的东西。丢失东西表明不负责任。',
      '负责任建立信任。其他人信任负责任的人。',
      '责任带来成功。负责任的人做得更多。',
      '学习责任帮助我们成长。它让我们成为更好的人。'
    ],
    questions: [
      { question: 'What does responsibility mean?', options: ['Being lazy', 'Doing what we should do', 'Breaking promises', 'Ignoring duties'], correctIndex: 1, explanation: '第二段说"Responsibility means doing what we should do"。', type: 'detail' },
      { question: 'What should we do with promises?', options: ['Break them', 'Keep them', 'Forget them', 'Ignore them'], correctIndex: 1, explanation: '第五段说"We should keep our promises"。', type: 'detail' },
      { question: 'What does being responsible build?', options: ['Money', 'Trust', 'Food', 'Games'], correctIndex: 1, explanation: '第九段说"Being responsible builds trust"。', type: 'detail' },
      { question: 'What does "accountable" mean?', options: ['不负责任', '负责', '懒惰', '成熟'], correctIndex: 1, explanation: '"accountable"意思是"负责的"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-20',
    title: 'The Wonder of Nature',
    category: '自然',
    difficulty: 'medium',
    lexile: 705,
    recommendedGrade: 'G5',
    wordCount: 185,
    newWordRate: 0.12,
    keyNewWords: ['nature', 'ecosystem', 'biodiversity', 'habitat', 'species', 'conservation'],
    paragraphs: [
      "Nature is full of wonders. It has plants, animals, and landscapes.",
      "Ecosystems are communities of living things. They work together.",
      "Forests are important ecosystems. They provide homes for many animals.",
      "Oceans are the largest ecosystems. They cover most of the Earth.",
      "Biodiversity means many different species. It makes nature rich.",
      "Each species has a habitat. A habitat is where it lives.",
      "Some animals are endangered. They need protection.",
      "Conservation helps protect nature. We should conserve forests and oceans.",
      "Nature gives us resources. Water, air, and food come from nature.",
      "Nature is beautiful. Mountains, rivers, and forests are amazing.",
      "Appreciating nature helps us protect it. We should care for our planet."
    ],
    translation: [
      '自然充满了奇迹。它有植物、动物和景观。',
      '生态系统是生物群落。它们一起工作。',
      '森林是重要的生态系统。它们为许多动物提供家园。',
      '海洋是最大的生态系统。它们覆盖地球的大部分。',
      '生物多样性意味着许多不同的物种。它让自然丰富。',
      '每个物种有栖息地。栖息地是它生活的地方。',
      '有些动物濒危。它们需要保护。',
      '保护帮助保护自然。我们应该保护森林和海洋。',
      '自然给我们资源。水、空气和食物来自自然。',
      '自然很美丽。山脉、河流和森林很神奇。',
      '欣赏自然帮助我们保护它。我们应该关心我们的星球。'
    ],
    questions: [
      { question: 'What are ecosystems?', options: ['Cities', 'Communities of living things', 'Buildings', 'Roads'], correctIndex: 1, explanation: '第二段说"Ecosystems are communities of living things"。', type: 'detail' },
      { question: 'What are the largest ecosystems?', options: ['Forests', 'Deserts', 'Oceans', 'Mountains'], correctIndex: 2, explanation: '第四段说"Oceans are the largest ecosystems"。', type: 'detail' },
      { question: 'What does biodiversity mean?', options: ['Many different species', 'One species', 'No species', 'Dead species'], correctIndex: 0, explanation: '第五段说"Biodiversity means many different species"。', type: 'detail' },
      { question: 'What does "conservation" mean?', options: ['保护', '破坏', '浪费', '使用'], correctIndex: 0, explanation: '"conservation"意思是"保护"。', type: 'word-meaning' }
    ]
  }
];