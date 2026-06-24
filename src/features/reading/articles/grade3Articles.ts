import type { ReadingArticle } from '../articlesData';

// 3年级文章 - Easy-Medium难度 (20篇)
export const grade3Articles: ReadingArticle[] = [
  {
    id: 'art-g3-01',
    title: 'My School Day',
    category: '学校生活',
    difficulty: 'easy',
    lexile: 450,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['schedule', 'subject', 'mathematics', 'science', 'library', 'homework'],
    paragraphs: [
      "I wake up at 6:30 every morning. After breakfast, I take the school bus to school.",
      "My school day starts at 8:00. We have different subjects every day. My favorite subject is science.",
      "At 12:00, we have lunch in the cafeteria. I usually eat sandwiches and drink milk.",
      "After lunch, we have a short break. I play with my friends on the playground.",
      "School finishes at 3:30. I go home and do my homework. Then I watch TV or read books.",
      "I like my school day because I can learn many new things and play with my friends."
    ],
    translation: [
      '我每天早上6:30起床。早餐后，我坐校车去学校。',
      '我的学校生活从8:00开始。我们每天有不同的科目。我最喜欢的科目是科学。',
      '12:00时，我们在食堂吃午餐。我通常吃三明治喝牛奶。',
      '午餐后，我们有短暂的休息。我和朋友们在操场上玩耍。',
      '学校3:30放学。我回家做作业，然后看电视或看书。',
      '我喜欢我的学校生活，因为我可以学到很多新东西，还能和朋友一起玩。'
    ],
    questions: [
      { question: 'What time does the writer wake up?', options: ['6:00', '6:30', '7:00', '7:30'], correctIndex: 1, explanation: '第一段说"I wake up at 6:30 every morning"。', type: 'detail' },
      { question: 'What is the writer\'s favorite subject?', options: ['Math', 'English', 'Science', 'Art'], correctIndex: 2, explanation: '第二段说"My favorite subject is science"。', type: 'detail' },
      { question: 'Where does the writer have lunch?', options: ['Classroom', 'Cafeteria', 'Home', 'Restaurant'], correctIndex: 1, explanation: '第三段说"we have lunch in the cafeteria"。', type: 'detail' },
      { question: 'What does "schedule" mean?', options: ['课程表', '作业', '考试', '活动'], correctIndex: 0, explanation: '"schedule"意思是"课程表、时间表"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-02',
    title: 'A Trip to the Zoo',
    category: '户外活动',
    difficulty: 'easy',
    lexile: 460,
    recommendedGrade: 'G3',
    wordCount: 130,
    newWordRate: 0.08,
    keyNewWords: ['zoo', 'animal', 'giraffe', 'elephant', 'monkey', 'exciting'],
    paragraphs: [
      "Last Saturday, my parents took me to the zoo. I was very excited because I love animals.",
      "We saw many animals. There were big elephants and tall giraffes.",
      "The monkeys were funny. They jumped from tree to tree.",
      "I also saw lions and tigers. They were strong but scary.",
      "We watched the penguins swim. They were cute and small.",
      "I learned about animals. The zoo keeper told us interesting facts.",
      "I had a great day at the zoo. I want to visit again."
    ],
    translation: [
      '上周六，我的父母带我去了动物园。我非常兴奋，因为我爱动物。',
      '我们看到了很多动物。有大象和高的长颈鹿。',
      '猴子很有趣。它们从一棵树跳到另一棵树。',
      '我也看到了狮子和老虎。它们很强壮但很可怕。',
      '我们看企鹅游泳。它们很可爱很小。',
      '我学习了关于动物的知识。动物园管理员告诉我们有趣的事实。',
      '我在动物园度过了一个美好的日子。我想再去一次。'
    ],
    questions: [
      { question: 'When did they go to the zoo?', options: ['Last Sunday', 'Last Saturday', 'Yesterday', 'Today'], correctIndex: 1, explanation: '第一段说"Last Saturday, my parents took me to the zoo"。', type: 'detail' },
      { question: 'What animals were funny?', options: ['Elephants', 'Giraffes', 'Monkeys', 'Lions'], correctIndex: 2, explanation: '第三段说"The monkeys were funny"。', type: 'detail' },
      { question: 'Who told them facts?', options: ['Parents', 'Teacher', 'Zoo keeper', 'Friends'], correctIndex: 2, explanation: '第六段说"The zoo keeper told us interesting facts"。', type: 'detail' },
      { question: 'What does "exciting" mean?', options: ['兴奋', '无聊', '害怕', '难过'], correctIndex: 0, explanation: '"exciting"意思是"兴奋"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-03',
    title: 'My Hobby',
    category: '兴趣爱好',
    difficulty: 'easy',
    lexile: 470,
    recommendedGrade: 'G3',
    wordCount: 115,
    newWordRate: 0.08,
    keyNewWords: ['hobby', 'collect', 'stamp', 'postcard', 'album', 'different'],
    paragraphs: [
      "I have a hobby. I collect stamps and postcards.",
      "I have many stamps from different countries. They are colorful.",
      "I keep them in an album. I organize them carefully.",
      "My grandfather gives me old stamps. They are valuable.",
      "I also collect postcards. They have beautiful pictures.",
      "My hobby teaches me about the world. I learn geography.",
      "Collecting is fun. I enjoy my hobby every day."
    ],
    translation: [
      '我有一个爱好。我收集邮票和明信片。',
      '我有来自不同国家的很多邮票。它们五颜六色。',
      '我把它们保存在一个专辑里。我仔细整理它们。',
      '我的祖父给我旧邮票。它们很有价值。',
      '我也收集明信片。它们有漂亮的图片。',
      '我的爱好教我了解世界。我学习地理。',
      '收集很有趣。我每天享受我的爱好。'
    ],
    questions: [
      { question: 'What does the writer collect?', options: ['Books', 'Stamps and postcards', 'Toys', 'Coins'], correctIndex: 1, explanation: '第一段说"I collect stamps and postcards"。', type: 'detail' },
      { question: 'Where does the writer keep stamps?', options: ['Box', 'Bag', 'Album', 'Drawer'], correctIndex: 2, explanation: '第三段说"I keep them in an album"。', type: 'detail' },
      { question: 'Who gives old stamps?', options: ['Father', 'Mother', 'Grandfather', 'Teacher'], correctIndex: 2, explanation: '第四段说"My grandfather gives me old stamps"。', type: 'detail' },
      { question: 'What does "hobby" mean?', options: ['爱好', '工作', '学校', '家庭'], correctIndex: 0, explanation: '"hobby"意思是"爱好"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-04',
    title: 'My Neighborhood',
    category: '社区',
    difficulty: 'easy',
    lexile: 480,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['neighborhood', 'neighbor', 'store', 'park', 'safe', 'community'],
    paragraphs: [
      "I live in a nice neighborhood. It is quiet and safe.",
      "There are many houses. My neighbors are friendly.",
      "There is a small store nearby. I buy snacks there.",
      "We have a park in the neighborhood. Children play there.",
      "There is also a library. I go there to read.",
      "My neighbors help each other. We are a community.",
      "I love my neighborhood. It is a good place to live."
    ],
    translation: [
      '我住在一个好的社区。它安静安全。',
      '有很多房子。我的邻居很友好。',
      '附近有一个小商店。我在那里买零食。',
      '我们社区有一个公园。孩子们在那里玩。',
      '还有一个图书馆。我去那里读书。',
      '我的邻居互相帮助。我们是一个社区。',
      '我爱我的社区。这是一个居住的好地方。'
    ],
    questions: [
      { question: 'How is the neighborhood?', options: ['Busy', 'Quiet and safe', 'Dangerous', 'Noisy'], correctIndex: 1, explanation: '第一段说"It is quiet and safe"。', type: 'detail' },
      { question: 'What does the writer buy at the store?', options: ['Books', 'Snacks', 'Clothes', 'Vegetables'], correctIndex: 1, explanation: '第三段说"I buy snacks there"。', type: 'detail' },
      { question: 'What do neighbors do?', options: ['Ignore each other', 'Help each other', 'Fight', 'Move away'], correctIndex: 1, explanation: '第六段说"My neighbors help each other"。', type: 'detail' },
      { question: 'What does "neighborhood" mean?', options: ['社区', '学校', '公园', '商店'], correctIndex: 0, explanation: '"neighborhood"意思是"社区"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-05',
    title: 'My Favorite Book',
    category: '阅读',
    difficulty: 'easy',
    lexile: 490,
    recommendedGrade: 'G3',
    wordCount: 125,
    newWordRate: 0.09,
    keyNewWords: ['book', 'story', 'character', 'adventure', 'imagine', 'author'],
    paragraphs: [
      "My favorite book is about adventure. It is very interesting.",
      "The main character is a brave boy. He travels to many places.",
      "He meets friends and enemies. He solves problems.",
      "The story is exciting. I can imagine the scenes.",
      "The author writes well. The words are beautiful.",
      "I read this book many times. I never get bored.",
      "Books open new worlds. Reading is wonderful."
    ],
    translation: [
      '我最喜欢的书是关于冒险的。它非常有趣。',
      '主角是一个勇敢的男孩。他去了很多地方。',
      '他遇到了朋友和敌人。他解决问题。',
      '故事很刺激。我可以想象场景。',
      '作者写得很好。文字很美。',
      '我读这本书很多次。我从不厌倦。',
      '书打开了新世界。阅读很美好。'
    ],
    questions: [
      { question: 'What is the book about?', options: ['School', 'Adventure', 'Family', 'Sports'], correctIndex: 1, explanation: '第一段说"My favorite book is about adventure"。', type: 'detail' },
      { question: 'Who is the main character?', options: ['A girl', 'A brave boy', 'A teacher', 'A dog'], correctIndex: 1, explanation: '第二段说"The main character is a brave boy"。', type: 'detail' },
      { question: 'What does the author do?', options: ['Draw', 'Write', 'Sing', 'Dance'], correctIndex: 1, explanation: '第五段说"The author writes well"。', type: 'detail' },
      { question: 'What does "author" mean?', options: ['作者', '读者', '角色', '故事'], correctIndex: 0, explanation: '"author"意思是"作者"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-06',
    title: 'My Science Project',
    category: '学习',
    difficulty: 'easy',
    lexile: 500,
    recommendedGrade: 'G3',
    wordCount: 130,
    newWordRate: 0.09,
    keyNewWords: ['project', 'experiment', 'science', 'result', 'discover', 'research'],
    paragraphs: [
      "I did a science project. It was about plants.",
      "I wanted to know how plants grow. I did an experiment.",
      "I planted seeds in pots. I put them in different places.",
      "Some had sunlight. Some had no sunlight.",
      "I watched them for two weeks. I wrote notes.",
      "The plants with sunlight grew tall. The others did not.",
      "I discovered that sunlight is important. Science is fun."
    ],
    translation: [
      '我做了一个科学项目。它是关于植物的。',
      '我想知道植物如何生长。我做了一个实验。',
      '我在盆里种种子。我把它们放在不同的地方。',
      '一些有阳光。一些没有阳光。',
      '我观察它们两周。我写笔记。',
      '有阳光的植物长得高。其他的没有。',
      '我发现阳光很重要。科学很有趣。'
    ],
    questions: [
      { question: 'What was the project about?', options: ['Animals', 'Plants', 'Weather', 'Space'], correctIndex: 1, explanation: '第一段说"It was about plants"。', type: 'detail' },
      { question: 'How long did the writer watch?', options: ['One week', 'Two weeks', 'One month', 'One day'], correctIndex: 1, explanation: '第五段说"I watched them for two weeks"。', type: 'detail' },
      { question: 'What did the writer discover?', options: ['Water is important', 'Sunlight is important', 'Air is important', 'Soil is important'], correctIndex: 1, explanation: '第七段说"I discovered that sunlight is important"。', type: 'detail' },
      { question: 'What does "experiment" mean?', options: ['实验', '项目', '结果', '发现'], correctIndex: 0, explanation: '"experiment"意思是"实验"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-07',
    title: 'My Sports Team',
    category: '运动',
    difficulty: 'easy',
    lexile: 510,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['team', 'soccer', 'practice', 'coach', 'player', 'goal'],
    paragraphs: [
      "I am in a soccer team. We practice every week.",
      "Our coach is good. He teaches us skills.",
      "We learn to pass the ball. We learn to shoot.",
      "I am a player. I play in the field.",
      "We have games on weekends. We try to win.",
      "My team works together. We help each other.",
      "Sports teach teamwork. I love my team."
    ],
    translation: [
      '我在一个足球队。我们每周练习。',
      '我们的教练很好。他教我们技能。',
      '我们学习传球。我们学习射门。',
      '我是一个球员。我在场上踢球。',
      '我们在周末有比赛。我们努力赢。',
      '我的团队一起工作。我们互相帮助。',
      '运动教团队合作。我爱我的团队。'
    ],
    questions: [
      { question: 'What team is the writer in?', options: ['Basketball', 'Soccer', 'Swimming', 'Running'], correctIndex: 1, explanation: '第一段说"I am in a soccer team"。', type: 'detail' },
      { question: 'Who teaches skills?', options: ['Teacher', 'Coach', 'Parent', 'Friend'], correctIndex: 1, explanation: '第二段说"Our coach is good. He teaches us skills"。', type: 'detail' },
      { question: 'When do they have games?', options: ['Every day', 'On weekdays', 'On weekends', 'Never'], correctIndex: 2, explanation: '第五段说"We have games on weekends"。', type: 'detail' },
      { question: 'What does "team" mean?', options: ['团队', '教练', '球员', '比赛'], correctIndex: 0, explanation: '"team"意思是"团队"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-08',
    title: 'My Family Dinner',
    category: '家庭',
    difficulty: 'easy',
    lexile: 520,
    recommendedGrade: 'G3',
    wordCount: 115,
    newWordRate: 0.08,
    keyNewWords: ['dinner', 'cook', 'recipe', 'ingredient', 'table', 'together'],
    paragraphs: [
      "We have family dinner every evening. It is special.",
      "My mother cooks dinner. She uses good recipes.",
      "She buys fresh ingredients. The food is healthy.",
      "We sit at the table. We eat together.",
      "We talk about our day. We share stories.",
      "I help set the table. I clear the dishes.",
      "Family dinner is important. We bond together."
    ],
    translation: [
      '我们每晚有家庭晚餐。这很特别。',
      '我的妈妈做晚餐。她用好的食谱。',
      '她买新鲜的食材。食物很健康。',
      '我们坐在桌子旁。我们一起吃。',
      '我们谈论我们的一天。我们分享故事。',
      '我帮忙摆桌子。我清理盘子。',
      '家庭晚餐很重要。我们在一起。'
    ],
    questions: [
      { question: 'When do they have dinner?', options: ['Morning', 'Afternoon', 'Every evening', 'Only weekends'], correctIndex: 2, explanation: '第一段说"We have family dinner every evening"。', type: 'detail' },
      { question: 'Who cooks dinner?', options: ['Father', 'Mother', 'Writer', 'Grandmother'], correctIndex: 1, explanation: '第二段说"My mother cooks dinner"。', type: 'detail' },
      { question: 'What do they do at dinner?', options: ['Watch TV', 'Talk and share stories', 'Play games', 'Sleep'], correctIndex: 1, explanation: '第五段说"We talk about our day. We share stories"。', type: 'detail' },
      { question: 'What does "recipe" mean?', options: ['食谱', '食材', '桌子', '盘子'], correctIndex: 0, explanation: '"recipe"意思是"食谱"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-09',
    title: 'My Holiday Plan',
    category: '节日',
    difficulty: 'easy',
    lexile: 530,
    recommendedGrade: 'G3',
    wordCount: 125,
    newWordRate: 0.09,
    keyNewWords: ['holiday', 'plan', 'visit', 'travel', 'activity', 'prepare'],
    paragraphs: [
      "The holiday is coming. I make a plan.",
      "I want to visit my grandparents. They live far.",
      "We will travel by train. It takes two hours.",
      "I prepare gifts for them. They will be happy.",
      "We will do many activities. We will hike and fish.",
      "I also want to read books. I will learn.",
      "My holiday plan is good. I am excited."
    ],
    translation: [
      '假期即将来临。我制定计划。',
      '我想去看望我的祖父母。他们住得很远。',
      '我们将坐火车旅行。需要两个小时。',
      '我为他们准备礼物。他们会很开心。',
      '我们将做很多活动。我们将徒步和钓鱼。',
      '我也想读书。我会学习。',
      '我的假期计划很好。我很兴奋。'
    ],
    questions: [
      { question: 'Who does the writer want to visit?', options: ['Friends', 'Grandparents', 'Teacher', 'Cousin'], correctIndex: 1, explanation: '第二段说"I want to visit my grandparents"。', type: 'detail' },
      { question: 'How will they travel?', options: ['By car', 'By train', 'By bus', 'By plane'], correctIndex: 1, explanation: '第三段说"We will travel by train"。', type: 'detail' },
      { question: 'What activities will they do?', options: ['Watch TV', 'Hike and fish', 'Sleep', 'Study'], correctIndex: 1, explanation: '第五段说"We will hike and fish"。', type: 'detail' },
      { question: 'What does "plan" mean?', options: ['计划', '假期', '旅行', '活动'], correctIndex: 0, explanation: '"plan"意思是"计划"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-10',
    title: 'My Music Concert',
    category: '音乐',
    difficulty: 'easy',
    lexile: 540,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['concert', 'perform', 'audience', 'stage', 'instrument', 'applause'],
    paragraphs: [
      "I performed in a music concert. It was at school.",
      "I played the piano. I practiced for weeks.",
      "Many students performed. We were on the stage.",
      "The audience watched. There were parents and teachers.",
      "I played my song. I was nervous but did well.",
      "After the performance, people applauded. I was happy.",
      "The concert was successful. I want to perform again."
    ],
    translation: [
      '我在音乐会上表演。它在学校。',
      '我弹钢琴。我练习了几周。',
      '很多学生表演。我们在舞台上。',
      '观众观看。有父母和老师。',
      '我弹我的歌。我紧张但做得很好。',
      '表演后，人们鼓掌。我很开心。',
      '音乐会很成功。我想再表演。'
    ],
    questions: [
      { question: 'What did the writer play?', options: ['Guitar', 'Violin', 'Piano', 'Drum'], correctIndex: 2, explanation: '第二段说"I played the piano"。', type: 'detail' },
      { question: 'Where did they perform?', options: ['At home', 'On the stage', 'In the classroom', 'Outside'], correctIndex: 1, explanation: '第三段说"We were on the stage"。', type: 'detail' },
      { question: 'What did people do after?', options: ['Left', 'Applauded', 'Slept', 'Talked'], correctIndex: 1, explanation: '第六段说"people applauded"。', type: 'detail' },
      { question: 'What does "concert" mean?', options: ['音乐会', '表演', '舞台', '观众'], correctIndex: 0, explanation: '"concert"意思是"音乐会"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-11',
    title: 'My Dream Job',
    category: '未来',
    difficulty: 'easy',
    lexile: 550,
    recommendedGrade: 'G3',
    wordCount: 115,
    newWordRate: 0.09,
    keyNewWords: ['dream', 'job', 'doctor', 'help', 'study', 'future'],
    paragraphs: [
      "I have a dream job. I want to be a doctor.",
      "Doctors help people. They make sick people healthy.",
      "I want to help others. It is meaningful.",
      "I need to study hard. I learn science and math.",
      "I will go to medical school. It takes many years.",
      "My parents support me. They believe I can do it.",
      "I will work for my dream. I look forward to the future."
    ],
    translation: [
      '我有一个梦想的工作。我想成为一名医生。',
      '医生帮助人们。他们让生病的人健康。',
      '我想帮助他人。这很有意义。',
      '我需要努力学习。我学科学和数学。',
      '我将去医学院。这需要很多年。',
      '我的父母支持我。他们相信我能做到。',
      '我将为我的梦想工作。我期待未来。'
    ],
    questions: [
      { question: 'What does the writer want to be?', options: ['Teacher', 'Doctor', 'Engineer', 'Artist'], correctIndex: 1, explanation: '第一段说"I want to be a doctor"。', type: 'detail' },
      { question: 'What do doctors do?', options: ['Teach', 'Help people', 'Build', 'Paint'], correctIndex: 1, explanation: '第二段说"Doctors help people"。', type: 'detail' },
      { question: 'What does the writer need to do?', options: ['Play', 'Study hard', 'Sleep', 'Travel'], correctIndex: 1, explanation: '第四段说"I need to study hard"。', type: 'detail' },
      { question: 'What does "dream" mean?', options: ['梦想', '工作', '医生', '未来'], correctIndex: 0, explanation: '"dream"意思是"梦想"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-12',
    title: 'My Art Exhibition',
    category: '艺术',
    difficulty: 'easy',
    lexile: 560,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['exhibition', 'painting', 'display', 'gallery', 'artist', 'create'],
    paragraphs: [
      "My school had an art exhibition. Many paintings were displayed.",
      "I created a painting. It was about nature.",
      "I painted trees and flowers. I used bright colors.",
      "The paintings were in the gallery. People came to see.",
      "I saw other students\' art. They were creative.",
      "My teacher praised my work. I was proud.",
      "Art exhibitions are fun. I want to create more."
    ],
    translation: [
      '我的学校有一个艺术展览。很多画作被展示。',
      '我创作了一幅画。它是关于自然的。',
      '我画了树和花。我用了鲜艳的颜色。',
      '画作在画廊里。人们来看。',
      '我看到其他学生的艺术。它们很有创意。',
      '我的老师表扬我的作品。我很自豪。',
      '艺术展览很有趣。我想创作更多。'
    ],
    questions: [
      { question: 'What was displayed?', options: ['Books', 'Paintings', 'Photos', 'Sculptures'], correctIndex: 1, explanation: '第一段说"Many paintings were displayed"。', type: 'detail' },
      { question: 'What did the writer paint?', options: ['Animals', 'People', 'Trees and flowers', 'Cars'], correctIndex: 2, explanation: '第三段说"I painted trees and flowers"。', type: 'detail' },
      { question: 'Where were the paintings?', options: ['Classroom', 'Gallery', 'Home', 'Park'], correctIndex: 1, explanation: '第四段说"The paintings were in the gallery"。', type: 'detail' },
      { question: 'What does "exhibition" mean?', options: ['展览', '画廊', '画作', '艺术家'], correctIndex: 0, explanation: '"exhibition"意思是"展览"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-13',
    title: 'My Cooking Lesson',
    category: '生活技能',
    difficulty: 'easy',
    lexile: 570,
    recommendedGrade: 'G3',
    wordCount: 115,
    newWordRate: 0.09,
    keyNewWords: ['cook', 'lesson', 'recipe', 'ingredient', 'mix', 'taste'],
    paragraphs: [
      "I had a cooking lesson. My mother taught me.",
      "We made cookies. It was fun.",
      "We followed a recipe. We needed ingredients.",
      "We mixed flour, sugar, and butter. We added eggs.",
      "I shaped the cookies. They were round.",
      "We baked them. They smelled good.",
      "The cookies tasted delicious. I was happy."
    ],
    translation: [
      '我有一个烹饪课。我的妈妈教我。',
      '我们做饼干。这很有趣。',
      '我们遵循食谱。我们需要食材。',
      '我们混合面粉、糖和黄油。我们加鸡蛋。',
      '我塑造饼干。它们是圆形的。',
      '我们烤它们。它们闻起来很好。',
      '饼干尝起来很美味。我很开心。'
    ],
    questions: [
      { question: 'Who taught the writer?', options: ['Teacher', 'Mother', 'Father', 'Friend'], correctIndex: 1, explanation: '第一段说"My mother taught me"。', type: 'detail' },
      { question: 'What did they make?', options: ['Cake', 'Cookies', 'Pizza', 'Bread'], correctIndex: 1, explanation: '第二段说"We made cookies"。', type: 'detail' },
      { question: 'What shape were the cookies?', options: ['Square', 'Triangle', 'Round', 'Star'], correctIndex: 2, explanation: '第五段说"They were round"。', type: 'detail' },
      { question: 'What does "cook" mean?', options: ['烹饪', '吃', '买', '洗'], correctIndex: 0, explanation: '"cook"意思是"烹饪"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-14',
    title: 'My Recycling Project',
    category: '环保',
    difficulty: 'easy',
    lexile: 580,
    recommendedGrade: 'G3',
    wordCount: 125,
    newWordRate: 0.09,
    keyNewWords: ['recycle', 'environment', 'waste', 'plastic', 'paper', 'protect'],
    paragraphs: [
      "I started a recycling project. It helps the environment.",
      "I collect plastic bottles. I collect paper too.",
      "I put them in recycling bins. They are separate.",
      "My friends help me. We work together.",
      "We reduce waste. We protect nature.",
      "Recycling is important. It saves resources.",
      "I tell others about recycling. We all should help."
    ],
    translation: [
      '我开始了回收项目。它帮助环境。',
      '我收集塑料瓶。我也收集纸张。',
      '我把它们放在回收箱里。它们是分开的。',
      '我的朋友帮助我。我们一起工作。',
      '我们减少废物。我们保护自然。',
      '回收很重要。它节约资源。',
      '我告诉其他人关于回收。我们都应该帮助。'
    ],
    questions: [
      { question: 'What does the writer collect?', options: ['Books', 'Plastic bottles and paper', 'Toys', 'Clothes'], correctIndex: 1, explanation: '第二段说"I collect plastic bottles. I collect paper too"。', type: 'detail' },
      { question: 'Where does the writer put them?', options: ['Trash', 'Recycling bins', 'Bag', 'Box'], correctIndex: 1, explanation: '第三段说"I put them in recycling bins"。', type: 'detail' },
      { question: 'What does recycling do?', options: ['Create waste', 'Save resources', 'Use more', 'Nothing'], correctIndex: 1, explanation: '第六段说"It saves resources"。', type: 'detail' },
      { question: 'What does "recycle" mean?', options: ['回收', '浪费', '保护', '节约'], correctIndex: 0, explanation: '"recycle"意思是"回收"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-15',
    title: 'My Pen Pal',
    category: '社交',
    difficulty: 'easy',
    lexile: 590,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['pen pal', 'letter', 'write', 'country', 'culture', 'friend'],
    paragraphs: [
      "I have a pen pal. She lives in another country.",
      "We write letters to each other. We share stories.",
      "She tells me about her culture. It is interesting.",
      "I tell her about my life. She learns about me.",
      "We send photos. We see each other\'s places.",
      "Writing letters is fun. We become friends.",
      "I hope to meet her someday. Pen pals are special."
    ],
    translation: [
      '我有一个笔友。她住在另一个国家。',
      '我们互相写信。我们分享故事。',
      '她告诉我关于她的文化。这很有趣。',
      '我告诉她关于我的生活。她了解我。',
      '我们发送照片。我们看到彼此的地方。',
      '写信很有趣。我们成为朋友。',
      '我希望有一天见到她。笔友很特别。'
    ],
    questions: [
      { question: 'Where does the pen pal live?', options: ['Same city', 'Another country', 'Same school', 'Next door'], correctIndex: 1, explanation: '第一段说"She lives in another country"。', type: 'detail' },
      { question: 'What do they do?', options: ['Call', 'Write letters', 'Meet', 'Email'], correctIndex: 1, explanation: '第二段说"We write letters to each other"。', type: 'detail' },
      { question: 'What does the pen pal share?', options: ['Food', 'Culture', 'Money', 'Toys'], correctIndex: 1, explanation: '第三段说"She tells me about her culture"。', type: 'detail' },
      { question: 'What does "pen pal" mean?', options: ['笔友', '朋友', '同学', '邻居'], correctIndex: 0, explanation: '"pen pal"意思是"笔友"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-16',
    title: 'My Camping Trip',
    category: '户外',
    difficulty: 'easy',
    lexile: 600,
    recommendedGrade: 'G3',
    wordCount: 130,
    newWordRate: 0.09,
    keyNewWords: ['camp', 'tent', 'fire', 'nature', 'forest', 'sleep'],
    paragraphs: [
      "I went camping with my family. We went to a forest.",
      "We set up a tent. It was our shelter.",
      "We made a fire. We cooked food.",
      "We saw trees and animals. Nature was beautiful.",
      "At night, we slept in the tent. It was quiet.",
      "We heard birds in the morning. They sang.",
      "Camping is fun. I love being in nature."
    ],
    translation: [
      '我和家人去露营。我们去了森林。',
      '我们搭建帐篷。它是我们的住所。',
      '我们生火。我们做饭。',
      '我们看到树和动物。自然很美。',
      '晚上，我们在帐篷里睡觉。它很安静。',
      '早上我们听到鸟儿。它们唱歌。',
      '露营很有趣。我爱在自然中。'
    ],
    questions: [
      { question: 'Where did they go camping?', options: ['Beach', 'Forest', 'Mountain', 'City'], correctIndex: 1, explanation: '第一段说"We went to a forest"。', type: 'detail' },
      { question: 'What did they set up?', options: ['House', 'Tent', 'Car', 'Fire'], correctIndex: 1, explanation: '第二段说"We set up a tent"。', type: 'detail' },
      { question: 'Where did they sleep?', options: ['House', 'Car', 'Tent', 'Ground'], correctIndex: 2, explanation: '第五段说"we slept in the tent"。', type: 'detail' },
      { question: 'What does "camp" mean?', options: ['露营', '帐篷', '森林', '火'], correctIndex: 0, explanation: '"camp"意思是"露营"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-17',
    title: 'My Volunteer Work',
    category: '社区服务',
    difficulty: 'easy',
    lexile: 610,
    recommendedGrade: 'G3',
    wordCount: 115,
    newWordRate: 0.08,
    keyNewWords: ['volunteer', 'help', 'community', 'service', 'elderly', 'kind'],
    paragraphs: [
      "I do volunteer work. I help my community.",
      "I visit elderly people. They live in a home.",
      "I talk to them. They tell me stories.",
      "I help them with tasks. I am kind.",
      "I also help at the library. I organize books.",
      "Volunteering makes me happy. I help others.",
      "Everyone should volunteer. It is meaningful."
    ],
    translation: [
      '我做志愿者工作。我帮助我的社区。',
      '我看望老人。他们住在家里。',
      '我和他们交谈。他们告诉我故事。',
      '我帮助他们做任务。我很善良。',
      '我也在图书馆帮忙。我整理书籍。',
      '志愿服务让我开心。我帮助他人。',
      '每个人都应该志愿服务。这很有意义。'
    ],
    questions: [
      { question: 'What does the writer do?', options: ['Work', 'Volunteer work', 'Study', 'Play'], correctIndex: 1, explanation: '第一段说"I do volunteer work"。', type: 'detail' },
      { question: 'Who does the writer visit?', options: ['Children', 'Teachers', 'Elderly people', 'Friends'], correctIndex: 2, explanation: '第二段说"I visit elderly people"。', type: 'detail' },
      { question: 'Where does the writer also help?', options: ['School', 'Library', 'Store', 'Park'], correctIndex: 1, explanation: '第五段说"I also help at the library"。', type: 'detail' },
      { question: 'What does "volunteer" mean?', options: ['志愿者', '工作', '帮助', '社区'], correctIndex: 0, explanation: '"volunteer"意思是"志愿者"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-18',
    title: 'My Swimming Class',
    category: '运动',
    difficulty: 'easy',
    lexile: 620,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.09,
    keyNewWords: ['swim', 'pool', 'lesson', 'float', 'stroke', 'practice'],
    paragraphs: [
      "I take swimming lessons. I go to the pool.",
      "My teacher teaches me. She shows me strokes.",
      "I learn to float. It is important.",
      "I practice swimming. I get better.",
      "I can swim fast now. I am proud.",
      "Swimming is good exercise. It keeps me healthy.",
      "I love swimming. It is my favorite sport."
    ],
    translation: [
      '我上游泳课。我去游泳池。',
      '我的老师教我。她教我泳姿。',
      '我学习漂浮。这很重要。',
      '我练习游泳。我变得更好。',
      '我现在可以游得很快。我很自豪。',
      '游泳是好的运动。它让我健康。',
      '我爱游泳。它是我最喜欢的运动。'
    ],
    questions: [
      { question: 'Where does the writer go?', options: ['School', 'Pool', 'Beach', 'Lake'], correctIndex: 1, explanation: '第一段说"I go to the pool"。', type: 'detail' },
      { question: 'What does the writer learn?', options: ['Run', 'Float', 'Jump', 'Dive'], correctIndex: 1, explanation: '第三段说"I learn to float"。', type: 'detail' },
      { question: 'What is swimming?', options: ['Game', 'Exercise', 'Study', 'Work'], correctIndex: 1, explanation: '第六段说"Swimming is good exercise"。', type: 'detail' },
      { question: 'What does "swim" mean?', options: ['游泳', '漂浮', '泳姿', '练习'], correctIndex: 0, explanation: '"swim"意思是"游泳"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-19',
    title: 'My Computer Class',
    category: '科技',
    difficulty: 'easy',
    lexile: 630,
    recommendedGrade: 'G3',
    wordCount: 125,
    newWordRate: 0.09,
    keyNewWords: ['computer', 'program', 'code', 'learn', 'technology', 'skill'],
    paragraphs: [
      "I have computer class. I learn technology.",
      "I learn to use programs. They are useful.",
      "I also learn coding. It is interesting.",
      "I write simple codes. I create games.",
      "Computers help us work. They are fast.",
      "I want to learn more. Technology is important.",
      "Computer skills are useful. I enjoy learning."
    ],
    translation: [
      '我有计算机课。我学习技术。',
      '我学习使用程序。它们很有用。',
      '我也学习编码。这很有趣。',
      '我写简单的代码。我创建游戏。',
      '计算机帮助我们工作。它们很快。',
      '我想学习更多。技术很重要。',
      '计算机技能很有用。我享受学习。'
    ],
    questions: [
      { question: 'What does the writer learn?', options: ['Art', 'Technology', 'Music', 'Sports'], correctIndex: 1, explanation: '第一段说"I learn technology"。', type: 'detail' },
      { question: 'What does the writer write?', options: ['Letters', 'Codes', 'Books', 'Songs'], correctIndex: 1, explanation: '第四段说"I write simple codes"。', type: 'detail' },
      { question: 'What do computers help?', options: ['Sleep', 'Work', 'Eat', 'Play only'], correctIndex: 1, explanation: '第五段说"Computers help us work"。', type: 'detail' },
      { question: 'What does "computer" mean?', options: ['计算机', '程序', '代码', '技术'], correctIndex: 0, explanation: '"computer"意思是"计算机"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g3-20',
    title: 'My Healthy Breakfast',
    category: '健康',
    difficulty: 'easy',
    lexile: 640,
    recommendedGrade: 'G3',
    wordCount: 120,
    newWordRate: 0.08,
    keyNewWords: ['breakfast', 'healthy', 'nutrition', 'energy', 'fruit', 'grain'],
    paragraphs: [
      "I eat a healthy breakfast every day. It is important.",
      "I have grains like bread and cereal. They give energy.",
      "I eat fruits like apples and bananas. They have vitamins.",
      "I drink milk. It is good for bones.",
      "I also have eggs. They have protein.",
      "A good breakfast helps me study. I have energy.",
      "Healthy food makes me strong. I eat well."
    ],
    translation: [
      '我每天吃健康的早餐。这很重要。',
      '我有像面包和谷物这样的谷物。它们给我能量。',
      '我吃像苹果和香蕉这样的水果。它们有维生素。',
      '我喝牛奶。它对骨头好。',
      '我也吃鸡蛋。它们有蛋白质。',
      '好的早餐帮助我学习。我有能量。',
      '健康的食物让我强壮。我吃得很好。'
    ],
    questions: [
      { question: 'What does the writer eat?', options: ['Junk food', 'Healthy breakfast', 'Nothing', 'Only candy'], correctIndex: 1, explanation: '第一段说"I eat a healthy breakfast every day"。', type: 'detail' },
      { question: 'What do grains give?', options: ['Vitamins', 'Energy', 'Protein', 'Water'], correctIndex: 1, explanation: '第二段说"They give energy"。', type: 'detail' },
      { question: 'What is good for bones?', options: ['Juice', 'Milk', 'Water', 'Soda'], correctIndex: 1, explanation: '第四段说"It is good for bones"。', type: 'detail' },
      { question: 'What does "healthy" mean?', options: ['健康的', '不健康的', '好吃的', '不好吃的'], correctIndex: 0, explanation: '"healthy"意思是"健康的"。', type: 'word-meaning' }
    ]
  }
];