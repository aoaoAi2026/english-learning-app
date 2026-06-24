import type { ReadingArticle } from '../articlesData';

// 4年级文章 Part 2 - Easy-Medium难度 (10篇)
export const grade4Articles2: ReadingArticle[] = [
  {
    id: 'art-g4-11',
    title: 'My Bicycle',
    category: '运动',
    difficulty: 'medium',
    lexile: 525,
    recommendedGrade: 'G4',
    wordCount: 128,
    newWordRate: 0.09,
    keyNewWords: ['bicycle', 'ride', 'safety', 'helmet', 'balance', 'practice'],
    paragraphs: [
      "I got a new bicycle for my birthday. It is red and shiny.",
      "Learning to ride a bicycle takes practice. At first, I fell many times.",
      "My father helped me. He held the bicycle while I learned to balance.",
      "Safety is important. I always wear a helmet when I ride.",
      "Now I can ride well. I ride to school every day.",
      "I also ride with my friends on weekends. We race in the park.",
      "Riding a bicycle is fun and healthy. It is good exercise.",
      "I love my bicycle. It gives me freedom and joy."
    ],
    translation: [
      '我生日时得到了一辆新自行车。它是红色的，很闪亮。',
      '学骑自行车需要练习。起初，我摔倒了很多次。',
      '我爸爸帮助我。他在我学习平衡时扶着自行车。',
      '安全很重要。我骑车时总是戴头盔。',
      '现在我可以骑得很好。我每天骑车去学校。',
      '周末我也和朋友一起骑车。我们在公园里比赛。',
      '骑自行车既有趣又健康。它是很好的运动。',
      '我爱我的自行车。它给我自由和快乐。'
    ],
    questions: [
      { question: 'What color is the bicycle?', options: ['Blue', 'Red', 'Green', 'Yellow'], correctIndex: 1, explanation: '第一段说"It is red and shiny"。', type: 'detail' },
      { question: 'Who helped the writer learn?', options: ['Mother', 'Father', 'Teacher', 'Friend'], correctIndex: 1, explanation: '第三段说"My father helped me"。', type: 'detail' },
      { question: 'What does the writer always wear?', options: ['Gloves', 'Shoes', 'A helmet', 'A jacket'], correctIndex: 2, explanation: '第四段说"I always wear a helmet when I ride"。', type: 'detail' },
      { question: 'What does "balance" mean?', options: ['平衡', '速度', '方向', '安全'], correctIndex: 0, explanation: '"balance"意思是"平衡"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-12',
    title: 'The School Garden',
    category: '学校',
    difficulty: 'medium',
    lexile: 535,
    recommendedGrade: 'G4',
    wordCount: 132,
    newWordRate: 0.09,
    keyNewWords: ['garden', 'plant', 'vegetable', 'grow', 'harvest', 'nature'],
    paragraphs: [
      "Our school has a beautiful garden. Students work in the garden every week.",
      "We plant many vegetables. We have tomatoes, carrots, and lettuce.",
      "We also plant flowers. The garden looks colorful and pretty.",
      "Working in the garden teaches us about nature. We learn how plants grow.",
      "We water the plants every day. We also remove weeds.",
      "When the vegetables are ready, we harvest them. We cook them in the school kitchen.",
      "The food tastes fresh and delicious. We are proud of our garden.",
      "Gardening is fun and educational. We learn to care for living things."
    ],
    translation: [
      '我们学校有一个美丽的花园。学生每周在花园里工作。',
      '我们种了很多蔬菜。我们有番茄、胡萝卜和生菜。',
      '我们也种花。花园看起来色彩斑斓，很漂亮。',
      '在花园工作教会我们关于自然的知识。我们学习植物如何生长。',
      '我们每天给植物浇水。我们也除草。',
      '当蔬菜准备好时，我们收获它们。我们在学校厨房烹饪它们。',
      '食物尝起来新鲜美味。我们为我们的花园感到自豪。',
      '园艺既有趣又有教育意义。我们学会照顾生命。'
    ],
    questions: [
      { question: 'What do they plant?', options: ['Only flowers', 'Only vegetables', 'Vegetables and flowers', 'Only trees'], correctIndex: 2, explanation: '第二段说"We plant many vegetables"，第三段说"We also plant flowers"。', type: 'detail' },
      { question: 'What do they do every day?', options: ['Harvest', 'Water the plants', 'Cook', 'Build'], correctIndex: 1, explanation: '第五段说"We water the plants every day"。', type: 'detail' },
      { question: 'Where do they cook the vegetables?', options: ['At home', 'In a restaurant', 'In the school kitchen', 'Outside'], correctIndex: 2, explanation: '第六段说"We cook them in the school kitchen"。', type: 'detail' },
      { question: 'What does "harvest" mean?', options: ['种植', '收获', '浇水', '除草'], correctIndex: 1, explanation: '"harvest"意思是"收获"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-13',
    title: 'The Talent Show',
    category: '活动',
    difficulty: 'medium',
    lexile: 545,
    recommendedGrade: 'G4',
    wordCount: 138,
    newWordRate: 0.09,
    keyNewWords: ['talent', 'show', 'perform', 'sing', 'dance', 'audience'],
    paragraphs: [
      "Our school had a talent show last Friday. Many students performed.",
      "There were singers, dancers, and musicians. Everyone showed their talents.",
      "My friend Sarah sang a beautiful song. Her voice was amazing.",
      "Tom played the piano. He practiced for months. He played very well.",
      "A group of students danced together. Their dance was energetic and fun.",
      "I told a funny story. The audience laughed a lot.",
      "The show lasted for two hours. It was exciting and entertaining.",
      "We all enjoyed the talent show. It was a great way to share our skills."
    ],
    translation: [
      '上周五我们学校举办了才艺表演。很多学生表演了。',
      '有歌手、舞者和音乐家。每个人都展示了他们的才艺。',
      '我的朋友Sarah唱了一首美丽的歌。她的声音很棒。',
      'Tom弹钢琴。他练习了几个月。他弹得很好。',
      '一群学生一起跳舞。他们的舞蹈充满活力和乐趣。',
      '我讲了一个有趣的故事。观众笑了很多。',
      '表演持续了两个小时。它令人兴奋和娱乐。',
      '我们都喜欢才艺表演。这是分享我们技能的好方式。'
    ],
    questions: [
      { question: 'When was the talent show?', options: ['Last Monday', 'Last Friday', 'Last Saturday', 'Last Sunday'], correctIndex: 1, explanation: '第一段说"Our school had a talent show last Friday"。', type: 'detail' },
      { question: 'What did Sarah do?', options: ['Danced', 'Played piano', 'Sang a song', 'Told a story'], correctIndex: 2, explanation: '第三段说"My friend Sarah sang a beautiful song"。', type: 'detail' },
      { question: 'How long was the show?', options: ['One hour', 'Two hours', 'Three hours', 'Four hours'], correctIndex: 1, explanation: '第七段说"The show lasted for two hours"。', type: 'detail' },
      { question: 'What does "talent" mean?', options: ['才艺', '表演', '观众', '舞台'], correctIndex: 0, explanation: '"talent"意思是"才艺"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-14',
    title: 'My Favorite Season',
    category: '自然',
    difficulty: 'medium',
    lexile: 550,
    recommendedGrade: 'G4',
    wordCount: 140,
    newWordRate: 0.09,
    keyNewWords: ['season', 'spring', 'summer', 'autumn', 'winter', 'weather'],
    paragraphs: [
      "There are four seasons in a year. Each season is special.",
      "My favorite season is autumn. I love the cool weather.",
      "In autumn, leaves change color. They turn red, yellow, and orange.",
      "The trees look beautiful. It is like a painting.",
      "I also like autumn because of the fruits. Apples and pears are ready to eat.",
      "We can go hiking in autumn. The air is fresh and clean.",
      "Sometimes we fly kites. The wind is perfect for kite flying.",
      "Autumn is a wonderful season. I enjoy every day of it."
    ],
    translation: [
      '一年有四个季节。每个季节都很特别。',
      '我最喜欢的季节是秋天。我喜欢凉爽的天气。',
      '在秋天，叶子改变颜色。它们变成红色、黄色和橙色。',
      '树木看起来很漂亮。就像一幅画。',
      '我也喜欢秋天因为有水果。苹果和梨可以吃了。',
      '我们可以在秋天徒步旅行。空气清新干净。',
      '有时我们放风筝。风很适合放风筝。',
      '秋天是一个美好的季节。我享受它的每一天。'
    ],
    questions: [
      { question: 'What is the favorite season?', options: ['Spring', 'Summer', 'Autumn', 'Winter'], correctIndex: 2, explanation: '第二段说"My favorite season is autumn"。', type: 'detail' },
      { question: 'What happens to leaves in autumn?', options: ['They stay green', 'They fall immediately', 'They change color', 'They grow bigger'], correctIndex: 2, explanation: '第三段说"In autumn, leaves change color"。', type: 'detail' },
      { question: 'What fruits are ready in autumn?', options: ['Bananas', 'Apples and pears', 'Oranges', 'Watermelons'], correctIndex: 1, explanation: '第五段说"Apples and pears are ready to eat"。', type: 'detail' },
      { question: 'What does "season" mean?', options: ['季节', '天气', '月份', '时间'], correctIndex: 0, explanation: '"season"意思是"季节"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-15',
    title: 'The Library',
    category: '阅读',
    difficulty: 'medium',
    lexile: 555,
    recommendedGrade: 'G4',
    wordCount: 142,
    newWordRate: 0.09,
    keyNewWords: ['library', 'book', 'borrow', 'read', 'quiet', 'knowledge'],
    paragraphs: [
      "The library is my favorite place. It is quiet and peaceful.",
      "There are thousands of books in the library. Books on every subject.",
      "I can borrow books for free. I just need a library card.",
      "I usually borrow three books at a time. I read them at home.",
      "The library also has computers. I can use them for research.",
      "Librarians help us find books. They are kind and helpful.",
      "I go to the library every Saturday. I spend hours reading there.",
      "Reading books gives me knowledge. The library is a treasure house."
    ],
    translation: [
      '图书馆是我最喜欢的地方。它安静平和。',
      '图书馆里有成千上万本书。关于每个主题的书。',
      '我可以免费借书。我只需要一张图书馆卡。',
      '我通常一次借三本书。我在家里读它们。',
      '图书馆也有电脑。我可以用它们做研究。',
      '图书管理员帮助我们找书。他们善良乐于助人。',
      '我每个周六去图书馆。我在那里花几个小时阅读。',
      '读书给我知识。图书馆是一个宝库。'
    ],
    questions: [
      { question: 'How is the library?', options: ['Noisy', 'Quiet and peaceful', 'Crowded', 'Dirty'], correctIndex: 1, explanation: '第一段说"It is quiet and peaceful"。', type: 'detail' },
      { question: 'What do you need to borrow books?', options: ['Money', 'A library card', 'A ticket', 'A friend'], correctIndex: 1, explanation: '第三段说"I just need a library card"。', type: 'detail' },
      { question: 'How often does the writer go?', options: ['Every day', 'Every Saturday', 'Every month', 'Every year'], correctIndex: 1, explanation: '第七段说"I go to the library every Saturday"。', type: 'detail' },
      { question: 'What does "borrow" mean?', options: ['购买', '借阅', '阅读', '归还'], correctIndex: 1, explanation: '"borrow"意思是"借阅"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-16',
    title: 'My Best Friend',
    category: '友谊',
    difficulty: 'medium',
    lexile: 560,
    recommendedGrade: 'G4',
    wordCount: 145,
    newWordRate: 0.09,
    keyNewWords: ['friend', 'share', 'help', 'trust', 'honest', 'support'],
    paragraphs: [
      "I have a best friend named Lisa. We have been friends for five years.",
      "Lisa is kind and honest. She always tells the truth.",
      "We share everything. We share toys, books, and secrets.",
      "When I am sad, Lisa helps me. She listens to my problems.",
      "When Lisa needs help, I help her too. We support each other.",
      "We play together every day. We like to ride bikes and play games.",
      "Sometimes we argue, but we always forgive each other quickly.",
      "A good friend is like a treasure. I am lucky to have Lisa."
    ],
    translation: [
      '我有一个最好的朋友叫Lisa。我们已经是朋友五年了。',
      'Lisa善良诚实。她总是说实话。',
      '我们分享一切。我们分享玩具、书籍和秘密。',
      '当我难过时，Lisa帮助我。她倾听我的问题。',
      '当Lisa需要帮助时，我也帮助她。我们互相支持。',
      '我们每天一起玩。我们喜欢骑自行车和玩游戏。',
      '有时我们争吵，但我们总是很快原谅对方。',
      '好朋友就像宝藏。我很幸运有Lisa。'
    ],
    questions: [
      { question: 'How long have they been friends?', options: ['One year', 'Three years', 'Five years', 'Ten years'], correctIndex: 2, explanation: '第一段说"We have been friends for five years"。', type: 'detail' },
      { question: 'What does Lisa do when the writer is sad?', options: ['Ignores', 'Laughs', 'Helps', 'Runs away'], correctIndex: 2, explanation: '第四段说"When I am sad, Lisa helps me"。', type: 'detail' },
      { question: 'What do they do every day?', options: ['Study', 'Play together', 'Sleep', 'Eat'], correctIndex: 1, explanation: '第六段说"We play together every day"。', type: 'detail' },
      { question: 'What does "honest" mean?', options: ['诚实', '善良', '有趣', '聪明'], correctIndex: 0, explanation: '"honest"意思是"诚实"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-17',
    title: 'The Soccer Game',
    category: '运动',
    difficulty: 'medium',
    lexile: 565,
    recommendedGrade: 'G4',
    wordCount: 148,
    newWordRate: 0.09,
    keyNewWords: ['soccer', 'team', 'score', 'goal', 'win', 'practice'],
    paragraphs: [
      "Yesterday, our school had a soccer game. My team played against another school.",
      "We practiced hard for weeks. We wanted to win the game.",
      "The game started at 3 PM. Many students and parents came to watch.",
      "In the first half, the other team scored a goal. We were behind.",
      "But we didn't give up. We played harder in the second half.",
      "Finally, I scored a goal! The score was now 1-1.",
      "In the last minute, my friend Tom scored another goal. We won 2-1!",
      "We were so happy. We celebrated together.",
      "Teamwork and practice are important. We will keep practicing."
    ],
    translation: [
      '昨天，我们学校有一场足球比赛。我的队和另一个学校比赛。',
      '我们努力练习了几周。我们想赢得比赛。',
      '比赛在下午3点开始。很多学生和家长来观看。',
      '上半场，另一队进了一个球。我们落后了。',
      '但我们没有放弃。下半场我们踢得更努力。',
      '最后，我进了一个球！比分现在是1-1。',
      '最后一分钟，我的朋友Tom又进了一个球。我们赢了2-1！',
      '我们太高兴了。我们一起庆祝。',
      '团队合作和练习很重要。我们会继续练习。'
    ],
    questions: [
      { question: 'When did the game start?', options: ['2 PM', '3 PM', '4 PM', '5 PM'], correctIndex: 1, explanation: '第三段说"The game started at 3 PM"。', type: 'detail' },
      { question: 'What happened in the first half?', options: ['Our team scored', 'The other team scored', 'No one scored', 'Both scored'], correctIndex: 1, explanation: '第四段说"In the first half, the other team scored a goal"。', type: 'detail' },
      { question: 'What was the final score?', options: ['1-0', '1-1', '2-1', '3-2'], correctIndex: 2, explanation: '第七段说"We won 2-1"。', type: 'detail' },
      { question: 'What does "score" mean?', options: ['得分', '失败', '练习', '比赛'], correctIndex: 0, explanation: '"score"意思是"得分"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-18',
    title: 'Making New Friends',
    category: '友谊',
    difficulty: 'medium',
    lexile: 570,
    recommendedGrade: 'G4',
    wordCount: 150,
    newWordRate: 0.09,
    keyNewWords: ['friend', 'introduce', 'talk', 'share', 'kind', 'welcome'],
    paragraphs: [
      "Starting at a new school can be scary. I was nervous on my first day.",
      "But making new friends is easier than I thought.",
      "First, I introduced myself to my classmates. I smiled and said hello.",
      "I asked questions about them. People like to talk about themselves.",
      "I found students who liked the same things as me. We had common interests.",
      "I shared my toys and books. Sharing helps build friendships.",
      "I was kind and helpful. I helped a student who dropped his books.",
      "Soon, I had many new friends. They welcomed me warmly.",
      "Making friends takes courage and kindness. I am happy at my new school."
    ],
    translation: [
      '开始在新学校可能很可怕。第一天我很紧张。',
      '但交新朋友比我想的更容易。',
      '首先，我向同学介绍自己。我微笑并打招呼。',
      '我问关于他们的问题。人们喜欢谈论自己。',
      '我找到了喜欢和我相同东西的学生。我们有共同兴趣。',
      '我分享我的玩具和书。分享帮助建立友谊。',
      '我善良乐于助人。我帮助了一个掉书的学生。',
      '很快，我有了很多新朋友。他们热情地欢迎我。',
      '交朋友需要勇气和善良。我在新学校很开心。'
    ],
    questions: [
      { question: 'How did the writer feel on the first day?', options: ['Happy', 'Excited', 'Nervous', 'Angry'], correctIndex: 2, explanation: '第一段说"I was nervous on my first day"。', type: 'detail' },
      { question: 'What did the writer do first?', options: ['Played games', 'Introduced himself', 'Read books', 'Went home'], correctIndex: 1, explanation: '第三段说"First, I introduced myself to my classmates"。', type: 'detail' },
      { question: 'What helps build friendships?', options: ['Being quiet', 'Sharing', 'Being alone', 'Ignoring others'], correctIndex: 1, explanation: '第六段说"Sharing helps build friendships"。', type: 'detail' },
      { question: 'What does "introduce" mean?', options: ['介绍', '离开', '帮助', '分享'], correctIndex: 0, explanation: '"introduce"意思是"介绍"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-19',
    title: 'The Rainy Day',
    category: '天气',
    difficulty: 'medium',
    lexile: 575,
    recommendedGrade: 'G4',
    wordCount: 152,
    newWordRate: 0.09,
    keyNewWords: ['rain', 'storm', 'thunder', 'lightning', 'indoors', 'umbrella'],
    paragraphs: [
      "Yesterday was a rainy day. It rained heavily all day.",
      "In the morning, there was a storm. Thunder and lightning scared me.",
      "I stayed indoors. I couldn't go outside to play.",
      "But rainy days can be fun too. I read books and played games.",
      "My mother made hot soup. It warmed me up.",
      "I watched the rain from the window. The raindrops fell on the glass.",
      "In the afternoon, the rain stopped. The sun came out.",
      "I went outside with my umbrella. I saw puddles on the ground.",
      "I jumped in the puddles. It was fun!",
      "Rainy days are different, but they can be enjoyable."
    ],
    translation: [
      '昨天是一个下雨天。整天都在大雨。',
      '早上，有风暴。雷声和闪电吓到了我。',
      '我待在室内。我不能出去玩。',
      '但雨天也可以很有趣。我读书和玩游戏。',
      '我妈妈做了热汤。它让我暖和起来。',
      '我从窗户看雨。雨滴落在玻璃上。',
      '下午，雨停了。太阳出来了。',
      '我带着雨伞出去。我看到地上的水坑。',
      '我在水坑里跳。很有趣！',
      '雨天不同，但它们可以很愉快。'
    ],
    questions: [
      { question: 'What happened in the morning?', options: ['Sun came out', 'There was a storm', 'It was sunny', 'No rain'], correctIndex: 1, explanation: '第二段说"In the morning, there was a storm"。', type: 'detail' },
      { question: 'What did the writer do indoors?', options: ['Sleep', 'Read books and play games', 'Cook', 'Clean'], correctIndex: 1, explanation: '第四段说"I read books and played games"。', type: 'detail' },
      { question: 'What did the writer see outside?', options: ['Birds', 'Puddles', 'Trees', 'Cars'], correctIndex: 1, explanation: '第八段说"I saw puddles on the ground"。', type: 'detail' },
      { question: 'What does "thunder" mean?', options: ['闪电', '雷声', '雨', '风'], correctIndex: 1, explanation: '"thunder"意思是"雷声"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-20',
    title: 'My Dream',
    category: '梦想',
    difficulty: 'medium',
    lexile: 580,
    recommendedGrade: 'G4',
    wordCount: 155,
    newWordRate: 0.09,
    keyNewWords: ['dream', 'future', 'goal', 'study', 'achieve', 'hope'],
    paragraphs: [
      "Everyone has dreams. My dream is to become a teacher.",
      "I want to teach children. I love helping others learn.",
      "Teachers are important. They help students grow and succeed.",
      "To achieve my dream, I need to study hard. I must learn many things.",
      "I read books every day. I learn about different subjects.",
      "I also practice teaching. I help my younger sister with homework.",
      "My teachers encourage me. They say I can achieve my goal.",
      "I know it will take time and effort. But I will not give up.",
      "Dreams give us hope and motivation. I will work hard for my future.",
      "I believe I can make my dream come true."
    ],
    translation: [
      '每个人都有梦想。我的梦想是成为一名老师。',
      '我想教孩子。我喜欢帮助他人学习。',
      '老师很重要。他们帮助学生成长和成功。',
      '为了实现我的梦想，我需要努力学习。我必须学习很多东西。',
      '我每天读书。我学习不同的科目。',
      '我也练习教学。我帮助我的妹妹做作业。',
      '我的老师鼓励我。他们说我可以实现我的目标。',
      '我知道这需要时间和努力。但我不会放弃。',
      '梦想给我们希望和动力。我会为我的未来努力工作。',
      '我相信我可以让我的梦想成真。'
    ],
    questions: [
      { question: 'What is the writer\'s dream?', options: ['Doctor', 'Teacher', 'Engineer', 'Artist'], correctIndex: 1, explanation: '第一段说"My dream is to become a teacher"。', type: 'detail' },
      { question: 'Why does the writer want to be a teacher?', options: ['For money', 'To help others learn', 'To be famous', 'To travel'], correctIndex: 1, explanation: '第二段说"I love helping others learn"。', type: 'detail' },
      { question: 'What does the writer do to achieve the dream?', options: ['Play games', 'Study hard', 'Sleep', 'Watch TV'], correctIndex: 1, explanation: '第四段说"To achieve my dream, I need to study hard"。', type: 'detail' },
      { question: 'What does "achieve" mean?', options: ['放弃', '实现', '忘记', '希望'], correctIndex: 1, explanation: '"achieve"意思是"实现"。', type: 'word-meaning' }
    ]
  }
];