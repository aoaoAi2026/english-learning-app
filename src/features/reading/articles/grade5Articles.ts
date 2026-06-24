import type { ReadingArticle } from '../articlesData';

// 5年级文章 Part 1 - Medium难度 (10篇)
export const grade5Articles1: ReadingArticle[] = [
  {
    id: 'art-g5-01',
    title: 'The Importance of Time Management',
    category: '学习',
    difficulty: 'medium',
    lexile: 650,
    recommendedGrade: 'G5',
    wordCount: 180,
    newWordRate: 0.12,
    keyNewWords: ['manage', 'schedule', 'priority', 'efficient', 'deadline', 'balance'],
    paragraphs: [
      "Time management is an important skill for students. It helps us balance schoolwork, hobbies, and rest.",
      "Many students feel stressed because they have too much to do. Good time management can solve this problem.",
      "First, make a schedule. Write down all your tasks and when you need to finish them. This helps you see what needs to be done.",
      "Second, set priorities. Some tasks are more important than others. Do the most important tasks first.",
      "Third, avoid distractions. When you study, turn off your phone and focus. This makes you more efficient.",
      "Fourth, take breaks. Working for a long time without rest is not good. Short breaks help you stay fresh.",
      "Finally, don't procrastinate. Start tasks early so you won't be rushed at the deadline.",
      "With good time management, you can achieve more and feel less stressed. It's a skill that will help you forever!"
    ],
    translation: [
      '时间管理对学生来说是一项重要技能。它帮助我们平衡学业、爱好和休息。',
      '许多学生感到压力，因为他们有太多事情要做。良好的时间管理可以解决这个问题。',
      '首先，制定计划。写下所有任务和完成时间。这帮助你看到需要做什么。',
      '其次，设定优先级。有些任务比其他更重要。先做最重要的任务。',
      '第三，避免干扰。学习时，关掉手机，集中注意力。这让你更高效。',
      '第四，休息。长时间工作不休息不好。短暂休息帮助你保持清醒。',
      '最后，不要拖延。早点开始任务，这样截止日期前不会匆忙。',
      '有了良好的时间管理，你可以做得更多，压力更小。这是一项永远帮助你的技能！'
    ],
    questions: [
      { question: 'Why do many students feel stressed?', options: ['They have too much free time', 'They have too much to do', 'They don\'t like school', 'They have no hobbies'], correctIndex: 1, explanation: '第二段说"Many students feel stressed because they have too much to do"。', type: 'detail' },
      { question: 'What should you do first in time management?', options: ['Take breaks', 'Avoid distractions', 'Make a schedule', 'Set priorities'], correctIndex: 2, explanation: '第三段说"First, make a schedule"。', type: 'detail' },
      { question: 'What does "procrastinate" mean?', options: ['拖延', '提前', '专注', '休息'], correctIndex: 0, explanation: '"procrastinate"意思是"拖延"。', type: 'word-meaning' },
      { question: 'What is the main idea of this passage?', options: ['How to play games', 'How to manage time', 'How to make friends', 'How to do homework'], correctIndex: 1, explanation: '整篇文章都在讲述时间管理的重要性和方法。', type: 'main-idea' }
    ]
  },
  {
    id: 'art-g5-02',
    title: 'Exploring the Solar System',
    category: '科学',
    difficulty: 'medium',
    lexile: 670,
    recommendedGrade: 'G5',
    wordCount: 175,
    newWordRate: 0.12,
    keyNewWords: ['planet', 'orbit', 'sun', 'moon', 'galaxy', 'astronaut'],
    paragraphs: [
      "Our solar system is amazing. It has eight planets that orbit around the sun.",
      "The sun is a star. It gives us light and heat. Without the sun, there would be no life on Earth.",
      "Mercury is the closest planet to the sun. It is very hot there.",
      "Venus is the second planet. It is covered with clouds.",
      "Earth is our home. It has water and air. It is perfect for life.",
      "Mars is called the red planet. Scientists want to explore it.",
      "Jupiter is the biggest planet. It has many moons.",
      "Saturn is famous for its rings. They are made of ice and rocks.",
      "Astronauts travel to space in rockets. They study planets and stars.",
      "The solar system is full of wonders. Learning about it is exciting!"
    ],
    translation: [
      '我们的太阳系很神奇。它有八颗行星围绕太阳运行。',
      '太阳是一颗恒星。它给我们光和热。没有太阳，地球上就没有生命。',
      '水星是离太阳最近的行星。那里非常热。',
      '金星是第二颗行星。它被云层覆盖。',
      '地球是我们的家。它有水和空气。它非常适合生命。',
      '火星被称为红色星球。科学家想探索它。',
      '木星是最大的行星。它有很多卫星。',
      '土星以其环而闻名。它们由冰和岩石组成。',
      '宇航员乘坐火箭进入太空。他们研究行星和恒星。',
      '太阳系充满了奇迹。学习它很令人兴奋！'
    ],
    questions: [
      { question: 'How many planets are in the solar system?', options: ['Seven', 'Eight', 'Nine', 'Ten'], correctIndex: 1, explanation: '第一段说"It has eight planets"。', type: 'detail' },
      { question: 'Which planet is our home?', options: ['Mercury', 'Venus', 'Earth', 'Mars'], correctIndex: 2, explanation: '第五段说"Earth is our home"。', type: 'detail' },
      { question: 'What is Saturn famous for?', options: ['Its size', 'Its moons', 'Its rings', 'Its color'], correctIndex: 2, explanation: '第八段说"Saturn is famous for its rings"。', type: 'detail' },
      { question: 'What does "orbit" mean?', options: ['轨道', '行星', '太阳', '卫星'], correctIndex: 0, explanation: '"orbit"意思是"轨道、围绕运行"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-03',
    title: 'The History of Computers',
    category: '科技',
    difficulty: 'medium',
    lexile: 680,
    recommendedGrade: 'G5',
    wordCount: 185,
    newWordRate: 0.12,
    keyNewWords: ['computer', 'technology', 'invent', 'program', 'software', 'hardware'],
    paragraphs: [
      "Computers have changed our world. They are everywhere today.",
      "The first computers were very big. They filled whole rooms.",
      "In the 1940s, scientists invented the first electronic computer. It was called ENIAC.",
      "Computers became smaller and faster over time. Now we have laptops and smartphones.",
      "Computers use programs to work. Programs are called software.",
      "The physical parts of a computer are called hardware. This includes the screen, keyboard, and mouse.",
      "We use computers for many things. We write documents, play games, and watch videos.",
      "The internet connects computers around the world. We can send messages and find information.",
      "Computer technology keeps improving. New inventions make our lives easier.",
      "Learning about computers is important in the modern world."
    ],
    translation: [
      '计算机改变了我们的世界。今天它们无处不在。',
      '第一台计算机非常大。它们占据了整个房间。',
      '在1940年代，科学家发明了第一台电子计算机。它叫ENIAC。',
      '计算机随着时间变得更小更快。现在我们有笔记本电脑和智能手机。',
      '计算机使用程序工作。程序被称为软件。',
      '计算机的物理部分被称为硬件。这包括屏幕、键盘和鼠标。',
      '我们用计算机做很多事情。我们写文档、玩游戏和看视频。',
      '互联网连接世界各地的计算机。我们可以发送消息和查找信息。',
      '计算机技术不断改进。新发明让我们的生活更轻松。',
      '在现代社会学习计算机很重要。'
    ],
    questions: [
      { question: 'When was the first electronic computer invented?', options: ['1930s', '1940s', '1950s', '1960s'], correctIndex: 1, explanation: '第三段说"In the 1940s, scientists invented the first electronic computer"。', type: 'detail' },
      { question: 'What are programs called?', options: ['Hardware', 'Software', 'Screen', 'Keyboard'], correctIndex: 1, explanation: '第五段说"Programs are called software"。', type: 'detail' },
      { question: 'What connects computers around the world?', options: ['Telephone', 'Radio', 'Internet', 'Television'], correctIndex: 2, explanation: '第八段说"The internet connects computers around the world"。', type: 'detail' },
      { question: 'What does "invent" mean?', options: ['发明', '使用', '购买', '修理'], correctIndex: 0, explanation: '"invent"意思是"发明"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-04',
    title: 'Healthy Eating Habits',
    category: '健康',
    difficulty: 'medium',
    lexile: 660,
    recommendedGrade: 'G5',
    wordCount: 170,
    newWordRate: 0.11,
    keyNewWords: ['nutrition', 'vitamin', 'protein', 'vegetable', 'balanced', 'healthy'],
    paragraphs: [
      "Eating healthy food is important for our body. Good nutrition keeps us strong and energetic.",
      "We need different kinds of food. A balanced diet includes vegetables, fruits, grains, and protein.",
      "Vegetables and fruits give us vitamins. They help us stay healthy.",
      "Protein is important too. We can get protein from meat, fish, eggs, and beans.",
      "Grains like rice and bread give us energy. We need energy for daily activities.",
      "We should eat three meals a day. Breakfast is especially important.",
      "Avoid eating too much junk food. Junk food has too much sugar and fat.",
      "Drink water every day. Water is essential for our body.",
      "Healthy eating habits help us grow well. They also prevent diseases.",
      "Taking care of what we eat is taking care of our health."
    ],
    translation: [
      '吃健康的食物对我们的身体很重要。良好的营养让我们强壮和充满活力。',
      '我们需要不同种类的食物。均衡的饮食包括蔬菜、水果、谷物和蛋白质。',
      '蔬菜和水果给我们维生素。它们帮助我们保持健康。',
      '蛋白质也很重要。我们可以从肉、鱼、蛋和豆类获得蛋白质。',
      '像米饭和面包这样的谷物给我们能量。我们需要能量进行日常活动。',
      '我们应该每天吃三餐。早餐尤其重要。',
      '避免吃太多垃圾食品。垃圾食品有太多的糖和脂肪。',
      '每天喝水。水对我们的身体必不可少。',
      '健康的饮食习惯帮助我们良好成长。它们也预防疾病。',
      '关心我们吃什么就是关心我们的健康。'
    ],
    questions: [
      { question: 'What does a balanced diet include?', options: ['Only meat', 'Only vegetables', 'Vegetables, fruits, grains, and protein', 'Only bread'], correctIndex: 2, explanation: '第二段说"A balanced diet includes vegetables, fruits, grains, and protein"。', type: 'detail' },
      { question: 'What gives us vitamins?', options: ['Meat', 'Fish', 'Vegetables and fruits', 'Bread'], correctIndex: 2, explanation: '第三段说"Vegetables and fruits give us vitamins"。', type: 'detail' },
      { question: 'What should we avoid?', options: ['Water', 'Vegetables', 'Junk food', 'Fruits'], correctIndex: 2, explanation: '第七段说"Avoid eating too much junk food"。', type: 'detail' },
      { question: 'What does "nutrition" mean?', options: ['营养', '食物', '饮料', '健康'], correctIndex: 0, explanation: '"nutrition"意思是"营养"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-05',
    title: 'The Water Cycle',
    category: '科学',
    difficulty: 'medium',
    lexile: 690,
    recommendedGrade: 'G5',
    wordCount: 190,
    newWordRate: 0.12,
    keyNewWords: ['cycle', 'evaporate', 'condense', 'precipitation', 'rain', 'water'],
    paragraphs: [
      "Water is essential for life. The water cycle shows how water moves around the Earth.",
      "The water cycle has three main steps: evaporation, condensation, and precipitation.",
      "Evaporation happens when the sun heats water. Water turns into vapor and goes up into the sky.",
      "Condensation happens when water vapor cools down. It turns back into liquid and forms clouds.",
      "Precipitation happens when clouds become heavy. Water falls down as rain, snow, or hail.",
      "Rainwater flows into rivers and lakes. Some water goes into the ground.",
      "Plants also release water vapor. This is called transpiration.",
      "The water cycle never stops. It keeps water moving around the Earth.",
      "This cycle is important for all living things. It provides fresh water for us.",
      "Understanding the water cycle helps us appreciate nature."
    ],
    translation: [
      '水对生命必不可少。水循环展示了水如何在地球周围移动。',
      '水循环有三个主要步骤：蒸发、凝结和降水。',
      '蒸发发生在太阳加热水时。水变成蒸汽并升到天空。',
      '凝结发生在水蒸气冷却时。它变回液体并形成云。',
      '降水发生在云变重时。水以雨、雪或冰雹的形式落下。',
      '雨水流入河流和湖泊。一些水进入地下。',
      '植物也释放水蒸气。这被称为蒸腾。',
      '水循环永不停止。它让水在地球周围移动。',
      '这个循环对所有生命都很重要。它为我们提供淡水。',
      '理解水循环帮助我们欣赏自然。'
    ],
    questions: [
      { question: 'What are the three main steps of the water cycle?', options: ['Rain, snow, hail', 'Evaporation, condensation, precipitation', 'Sun, clouds, rain', 'Water, vapor, liquid'], correctIndex: 1, explanation: '第二段说"The water cycle has three main steps: evaporation, condensation, and precipitation"。', type: 'detail' },
      { question: 'What happens during evaporation?', options: ['Water falls down', 'Water turns into vapor', 'Clouds form', 'Rain happens'], correctIndex: 1, explanation: '第三段说"Water turns into vapor and goes up into the sky"。', type: 'detail' },
      { question: 'What is precipitation?', options: ['Water turning into vapor', 'Water cooling down', 'Water falling as rain, snow, or hail', 'Water going into ground'], correctIndex: 2, explanation: '第五段说"Water falls down as rain, snow, or hail"。', type: 'detail' },
      { question: 'What does "evaporate" mean?', options: ['蒸发', '凝结', '降水', '流动'], correctIndex: 0, explanation: '"evaporate"意思是"蒸发"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-06',
    title: 'Learning a New Language',
    category: '学习',
    difficulty: 'medium',
    lexile: 640,
    recommendedGrade: 'G5',
    wordCount: 165,
    newWordRate: 0.11,
    keyNewWords: ['language', 'communicate', 'practice', 'grammar', 'vocabulary', 'culture'],
    paragraphs: [
      "Learning a new language is exciting. It opens new doors for us.",
      "Language helps us communicate with people from different countries.",
      "To learn a language, we need to practice regularly. Practice makes perfect.",
      "We should learn vocabulary first. Words are the building blocks of language.",
      "Grammar is also important. It tells us how to put words together correctly.",
      "Listening and speaking are key skills. We should listen to native speakers.",
      "Reading helps us learn more words. We can read books and articles.",
      "Writing helps us practice what we learn. We can write essays and stories.",
      "Learning about culture is part of learning a language. Culture and language are connected.",
      "With patience and effort, we can master a new language."
    ],
    translation: [
      '学习一门新语言很令人兴奋。它为我们打开新的大门。',
      '语言帮助我们与来自不同国家的人交流。',
      '要学习一门语言，我们需要定期练习。熟能生巧。',
      '我们应该先学习词汇。单词是语言的基石。',
      '语法也很重要。它告诉我们如何正确地把单词组合在一起。',
      '听和说是关键技能。我们应该听母语者说话。',
      '阅读帮助我们学习更多单词。我们可以读书和文章。',
      '写作帮助我们练习所学内容。我们可以写文章和故事。',
      '学习文化是学习语言的一部分。文化和语言是相连的。',
      '有了耐心和努力，我们可以掌握一门新语言。'
    ],
    questions: [
      { question: 'Why is learning a language exciting?', options: ['It is easy', 'It opens new doors', 'It is short', 'It is free'], correctIndex: 1, explanation: '第一段说"It opens new doors for us"。', type: 'detail' },
      { question: 'What should we learn first?', options: ['Grammar', 'Vocabulary', 'Writing', 'Culture'], correctIndex: 1, explanation: '第四段说"We should learn vocabulary first"。', type: 'detail' },
      { question: 'What helps us learn more words?', options: ['Speaking', 'Listening', 'Reading', 'Sleeping'], correctIndex: 2, explanation: '第七段说"Reading helps us learn more words"。', type: 'detail' },
      { question: 'What does "communicate" mean?', options: ['交流', '学习', '阅读', '写作'], correctIndex: 0, explanation: '"communicate"意思是"交流"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-07',
    title: 'The Importance of Exercise',
    category: '健康',
    difficulty: 'medium',
    lexile: 630,
    recommendedGrade: 'G5',
    wordCount: 160,
    newWordRate: 0.11,
    keyNewWords: ['exercise', 'fitness', 'strength', 'flexibility', 'endurance', 'healthy'],
    paragraphs: [
      "Exercise is important for our health. It keeps our body strong and fit.",
      "There are different types of exercise. Each type helps us in different ways.",
      "Strength exercises build muscles. We can lift weights or do push-ups.",
      "Flexibility exercises make our body more flexible. Yoga is a good example.",
      "Endurance exercises improve our stamina. Running and swimming are endurance exercises.",
      "Exercise helps us control our weight. It burns calories and fat.",
      "Exercise also improves our mood. It makes us feel happy and relaxed.",
      "We should exercise regularly. Thirty minutes a day is good.",
      "Exercise can be fun. We can play sports or dance with friends.",
      "A healthy body leads to a happy life. Exercise is the key."
    ],
    translation: [
      '运动对我们的健康很重要。它让我们的身体强壮健康。',
      '有不同类型的运动。每种类型以不同方式帮助我们。',
      '力量运动锻炼肌肉。我们可以举重或做俯卧撑。',
      '柔韧性运动让我们的身体更灵活。瑜伽是一个好例子。',
      '耐力运动提高我们的耐力。跑步和游泳是耐力运动。',
      '运动帮助我们控制体重。它燃烧卡路里和脂肪。',
      '运动也改善我们的情绪。它让我们感到快乐和放松。',
      '我们应该定期运动。每天三十分钟很好。',
      '运动可以很有趣。我们可以和朋友一起运动或跳舞。',
      '健康的身体带来快乐的生活。运动是关键。'
    ],
    questions: [
      { question: 'What do strength exercises build?', options: ['Flexibility', 'Muscles', 'Endurance', 'Height'], correctIndex: 1, explanation: '第三段说"Strength exercises build muscles"。', type: 'detail' },
      { question: 'What is a good example of flexibility exercise?', options: ['Running', 'Swimming', 'Yoga', 'Weight lifting'], correctIndex: 2, explanation: '第四段说"Yoga is a good example"。', type: 'detail' },
      { question: 'How long should we exercise daily?', options: ['10 minutes', '20 minutes', '30 minutes', '60 minutes'], correctIndex: 2, explanation: '第八段说"Thirty minutes a day is good"。', type: 'detail' },
      { question: 'What does "fitness" mean?', options: ['健康', '运动', '力量', '柔韧'], correctIndex: 0, explanation: '"fitness"意思是"健康、体能"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-08',
    title: 'Understanding Money',
    category: '生活',
    difficulty: 'medium',
    lexile: 620,
    recommendedGrade: 'G5',
    wordCount: 155,
    newWordRate: 0.11,
    keyNewWords: ['money', 'save', 'budget', 'spend', 'earn', 'value'],
    paragraphs: [
      "Money is important in our daily life. We use it to buy things we need.",
      "We earn money by working. Parents work to earn money for the family.",
      "It is important to save money. Saving helps us prepare for the future.",
      "We should make a budget. A budget tells us how to spend money wisely.",
      "We should spend money on important things first. Food, clothes, and education are important.",
      "We should avoid wasting money. Wasting money on unnecessary things is not good.",
      "We can also donate money. Helping others is a good use of money.",
      "Money has value, but it is not everything. Health and family are more important.",
      "Learning about money helps us become responsible. We should learn to manage money well.",
      "Good money habits lead to a better life."
    ],
    translation: [
      '钱在我们的日常生活中很重要。我们用它买我们需要的东西。',
      '我们通过工作赚钱。父母工作为家庭赚钱。',
      '存钱很重要。储蓄帮助我们为未来做准备。',
      '我们应该制定预算。预算告诉我们如何明智地花钱。',
      '我们应该先花钱在重要的事情上。食物、衣服和教育很重要。',
      '我们应该避免浪费钱。在不必要的事情上浪费钱不好。',
      '我们也可以捐款。帮助他人是钱的良好用途。',
      '钱有价值，但它不是一切。健康和家庭更重要。',
      '学习关于钱的知识帮助我们变得负责任。我们应该学会好好管理钱。',
      '良好的金钱习惯带来更好的生活。'
    ],
    questions: [
      { question: 'How do we earn money?', options: ['By sleeping', 'By working', 'By playing', 'By eating'], correctIndex: 1, explanation: '第二段说"We earn money by working"。', type: 'detail' },
      { question: 'What does a budget tell us?', options: ['How to earn money', 'How to spend money wisely', 'How to waste money', 'How to find money'], correctIndex: 1, explanation: '第四段说"A budget tells us how to spend money wisely"。', type: 'detail' },
      { question: 'What is more important than money?', options: ['Cars', 'Houses', 'Health and family', 'Clothes'], correctIndex: 2, explanation: '第八段说"Health and family are more important"。', type: 'detail' },
      { question: 'What does "budget" mean?', options: ['预算', '收入', '支出', '存款'], correctIndex: 0, explanation: '"budget"意思是"预算"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-09',
    title: 'The Power of Reading',
    category: '阅读',
    difficulty: 'medium',
    lexile: 610,
    recommendedGrade: 'G5',
    wordCount: 150,
    newWordRate: 0.11,
    keyNewWords: ['read', 'knowledge', 'imagination', 'story', 'learn', 'book'],
    paragraphs: [
      "Reading is a powerful habit. It gives us knowledge and opens our mind.",
      "Books contain stories and information. They teach us about the world.",
      "Reading improves our vocabulary. We learn new words every time we read.",
      "Reading also improves our imagination. We can imagine the scenes in stories.",
      "Reading helps us think better. It develops our critical thinking skills.",
      "We can read different types of books. Fiction books tell stories. Non-fiction books give facts.",
      "Reading is relaxing. It helps us calm down after a busy day.",
      "We should read every day. Even twenty minutes is helpful.",
      "Reading creates a habit of learning. It makes us lifelong learners.",
      "The power of reading changes our life. It makes us smarter and wiser."
    ],
    translation: [
      '阅读是一个强大的习惯。它给我们知识并打开我们的思维。',
      '书籍包含故事和信息。它们教我们关于世界。',
      '阅读改善我们的词汇。我们每次阅读都学到新单词。',
      '阅读也改善我们的想象力。我们可以想象故事中的场景。',
      '阅读帮助我们更好地思考。它发展我们的批判性思维技能。',
      '我们可以读不同类型的书。虚构书讲故事。非虚构书提供事实。',
      '阅读是放松的。它帮助我们在忙碌的一天后平静下来。',
      '我们应该每天阅读。即使二十分钟也有帮助。',
      '阅读创造学习的习惯。它让我们成为终身学习者。',
      '阅读的力量改变我们的生活。它让我们更聪明更智慧。'
    ],
    questions: [
      { question: 'What does reading give us?', options: ['Money', 'Knowledge', 'Food', 'Clothes'], correctIndex: 1, explanation: '第一段说"It gives us knowledge"。', type: 'detail' },
      { question: 'What does reading improve?', options: ['Only vocabulary', 'Only imagination', 'Vocabulary and imagination', 'Only thinking'], correctIndex: 2, explanation: '第三段说"Reading improves our vocabulary"，第四段说"Reading also improves our imagination"。', type: 'detail' },
      { question: 'How long should we read daily?', options: ['5 minutes', '10 minutes', '20 minutes', '60 minutes'], correctIndex: 2, explanation: '第八段说"Even twenty minutes is helpful"。', type: 'detail' },
      { question: 'What does "imagination" mean?', options: ['想象力', '知识', '词汇', '思考'], correctIndex: 0, explanation: '"imagination"意思是"想象力"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g5-10',
    title: 'Working Together',
    category: '团队合作',
    difficulty: 'medium',
    lexile: 600,
    recommendedGrade: 'G5',
    wordCount: 145,
    newWordRate: 0.11,
    keyNewWords: ['teamwork', 'cooperate', 'share', 'responsibility', 'support', 'success'],
    paragraphs: [
      "Teamwork is important in many situations. We often need to work with others.",
      "In school, we work on group projects. Each person has a role.",
      "In sports, teams play together. Players cooperate to win games.",
      "Good teamwork requires communication. We should talk and listen to each other.",
      "We should share ideas. Different ideas can lead to better solutions.",
      "We should share responsibilities. Everyone should do their part.",
      "We should support each other. Helping teammates makes the team stronger.",
      "Sometimes there are disagreements. We should solve them peacefully.",
      "Teamwork leads to success. Together we can achieve more than alone.",
      "Learning to work together is a valuable skill for life."
    ],
    translation: [
      '团队合作在很多情况下很重要。我们经常需要与他人一起工作。',
      '在学校，我们做小组项目。每个人都有一个角色。',
      '在体育运动中，团队一起比赛。球员合作赢得比赛。',
      '良好的团队合作需要沟通。我们应该互相交谈和倾听。',
      '我们应该分享想法。不同的想法可以带来更好的解决方案。',
      '我们应该分担责任。每个人都应该做自己的部分。',
      '我们应该互相支持。帮助队友让团队更强。',
      '有时会有分歧。我们应该和平地解决它们。',
      '团队合作带来成功。一起我们可以比独自做得更多。',
      '学会一起工作是一项宝贵的生活技能。'
    ],
    questions: [
      { question: 'What does good teamwork require?', options: ['Sleeping', 'Communication', 'Eating', 'Playing'], correctIndex: 1, explanation: '第四段说"Good teamwork requires communication"。', type: 'detail' },
      { question: 'What should we share?', options: ['Food', 'Money', 'Ideas and responsibilities', 'Clothes'], correctIndex: 2, explanation: '第五段说"We should share ideas"，第六段说"We should share responsibilities"。', type: 'detail' },
      { question: 'What does teamwork lead to?', options: ['Failure', 'Arguments', 'Success', 'Problems'], correctIndex: 2, explanation: '第九段说"Teamwork leads to success"。', type: 'detail' },
      { question: 'What does "cooperate" mean?', options: ['合作', '竞争', '争吵', '放弃'], correctIndex: 0, explanation: '"cooperate"意思是"合作"。', type: 'word-meaning' }
    ]
  }
];