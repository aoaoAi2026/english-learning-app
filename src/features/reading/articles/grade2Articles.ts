import type { ReadingArticle } from '../articlesData';

// 2年级文章 - Easy难度 (20篇)
export const grade2Articles: ReadingArticle[] = [
  {
    id: 'art-g2-01',
    title: 'My Weekend',
    category: '活动',
    difficulty: 'easy',
    lexile: 380,
    recommendedGrade: 'G2',
    wordCount: 110,
    newWordRate: 0.07,
    keyNewWords: ['weekend', 'Saturday', 'Sunday', 'visit', 'movie', 'relax'],
    paragraphs: [
      "I love weekends. On Saturday morning, I sleep late. I don't need to go to school.",
      "After breakfast, I do my homework. Then I play computer games with my brother.",
      "On Saturday afternoon, I visit my friend Tom. We play soccer in the park.",
      "On Sunday, my family goes to the cinema. We watch a funny movie together.",
      "In the evening, we have a big dinner. Mom cooks my favorite food.",
      "Weekends are fun. I can relax and enjoy time with my family and friends."
    ],
    translation: [
      '我喜欢周末。周六早上，我睡得很晚，不需要去学校。',
      '早餐后，我做作业，然后和弟弟玩电脑游戏。',
      '周六下午，我去看望朋友Tom，我们在公园踢足球。',
      '周日，我们全家去电影院，一起看一部有趣的电影。',
      '晚上，我们吃大餐，妈妈做我最喜欢的食物。',
      '周末很有趣，我可以放松，和家人朋友一起享受时光。'
    ],
    questions: [
      { question: 'What does the writer do on Saturday morning?', options: ['Go to school', 'Sleep late', 'Visit friends', 'Watch movies'], correctIndex: 1, explanation: '第一段说"On Saturday morning, I sleep late"。', type: 'detail' },
      { question: 'Who does the writer visit?', options: ['Grandparents', 'Tom', 'Teacher', 'Cousin'], correctIndex: 1, explanation: '第三段说"I visit my friend Tom"。', type: 'detail' },
      { question: 'Where does the family go on Sunday?', options: ['Park', 'Cinema', 'Restaurant', 'School'], correctIndex: 1, explanation: '第四段说"my family goes to the cinema"。', type: 'detail' },
      { question: 'What does "relax" mean?', options: ['放松', '工作', '学习', '运动'], correctIndex: 0, explanation: '"relax"意思是"放松"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-02',
    title: 'A Trip to the Beach',
    category: '旅行',
    difficulty: 'easy',
    lexile: 400,
    recommendedGrade: 'G2',
    wordCount: 125,
    newWordRate: 0.08,
    keyNewWords: ['beach', 'sea', 'swim', 'sand', 'shell', 'sun'],
    paragraphs: [
      "Last summer, my family went to the beach. It was a sunny day.",
      "The sea was blue and beautiful. The sand was white and soft.",
      "We swam in the sea. The water was cool and refreshing.",
      "I collected shells on the beach. They were colorful and pretty.",
      "We had lunch under a big umbrella. We ate sandwiches and drank juice.",
      "In the afternoon, we built a sandcastle. It was tall and strong.",
      "We had a great time at the beach. I want to go again."
    ],
    translation: [
      '去年夏天，我们一家去海边。那是一个阳光明媚的日子。',
      '大海是蓝色的，很漂亮。沙滩是白色的，很软。',
      '我们在海里游泳。水很凉爽清新。',
      '我在沙滩上捡贝壳。它们五颜六色，很漂亮。',
      '我们在大伞下吃午餐。我们吃三明治，喝果汁。',
      '下午，我们建了一个沙堡。它很高很坚固。',
      '我们在海边玩得很开心。我想再去一次。'
    ],
    questions: [
      { question: 'When did they go to the beach?', options: ['Last winter', 'Last summer', 'Yesterday', 'Tomorrow'], correctIndex: 1, explanation: '第一段说"Last summer, my family went to the beach"。', type: 'detail' },
      { question: 'What did the writer collect?', options: ['Rocks', 'Shells', 'Fish', 'Birds'], correctIndex: 1, explanation: '第四段说"I collected shells on the beach"。', type: 'detail' },
      { question: 'What did they build?', options: ['House', 'Sandcastle', 'Boat', 'Bridge'], correctIndex: 1, explanation: '第六段说"we built a sandcastle"。', type: 'detail' },
      { question: 'What does "beach" mean?', options: ['海滩', '森林', '山脉', '城市'], correctIndex: 0, explanation: '"beach"意思是"海滩"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-03',
    title: 'My New Bike',
    category: '运动',
    difficulty: 'easy',
    lexile: 420,
    recommendedGrade: 'G2',
    wordCount: 100,
    newWordRate: 0.07,
    keyNewWords: ['bike', 'ride', 'wheel', 'fast', 'safe', 'helmet'],
    paragraphs: [
      "I got a new bike for my birthday. It is red and shiny.",
      "The bike has two wheels. It can go very fast.",
      "I learned to ride it. At first, I fell many times.",
      "My father helped me. He held the bike while I learned.",
      "Now I can ride well. I ride to school every day.",
      "I always wear a helmet. Safety is important.",
      "I love my new bike. It is my favorite gift."
    ],
    translation: [
      '我生日时得到了一辆新自行车。它是红色的，很闪亮。',
      '自行车有两个轮子。它可以跑得很快。',
      '我学会了骑它。起初，我摔倒了很多次。',
      '我爸爸帮助我。他在我学习时扶着自行车。',
      '现在我可以骑得很好。我每天骑车去学校。',
      '我总是戴头盔。安全很重要。',
      '我爱我的新自行车。它是我最喜欢的礼物。'
    ],
    questions: [
      { question: 'What color is the bike?', options: ['Blue', 'Green', 'Red', 'Yellow'], correctIndex: 2, explanation: '第一段说"It is red and shiny"。', type: 'detail' },
      { question: 'How many wheels does the bike have?', options: ['One', 'Two', 'Three', 'Four'], correctIndex: 1, explanation: '第二段说"The bike has two wheels"。', type: 'detail' },
      { question: 'What does the writer wear?', options: ['Hat', 'Helmet', 'Gloves', 'Shoes'], correctIndex: 1, explanation: '第六段说"I always wear a helmet"。', type: 'detail' },
      { question: 'What does "bike" mean?', options: ['自行车', '汽车', '火车', '飞机'], correctIndex: 0, explanation: '"bike"意思是"自行车"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-04',
    title: 'My Favorite Animal',
    category: '动物',
    difficulty: 'easy',
    lexile: 430,
    recommendedGrade: 'G2',
    wordCount: 105,
    newWordRate: 0.08,
    keyNewWords: ['animal', 'rabbit', 'cute', 'ear', 'hop', 'carrot'],
    paragraphs: [
      "My favorite animal is the rabbit. It is very cute.",
      "Rabbits have long ears. They can hear well.",
      "They have soft fur. It is white or brown.",
      "Rabbits like to hop. They move fast.",
      "They eat carrots and vegetables. They are healthy.",
      "I have a pet rabbit. His name is Bunny.",
      "I play with Bunny every day. He is my friend."
    ],
    translation: [
      '我最喜欢的动物是兔子。它非常可爱。',
      '兔子有长长的耳朵。它们听觉很好。',
      '它们有柔软的毛。它是白色或棕色的。',
      '兔子喜欢跳跃。它们移动很快。',
      '它们吃胡萝卜和蔬菜。它们很健康。',
      '我有一只宠物兔子。他的名字叫Bunny。',
      '我每天和Bunny玩。他是我的朋友。'
    ],
    questions: [
      { question: 'What is the favorite animal?', options: ['Dog', 'Cat', 'Rabbit', 'Bird'], correctIndex: 2, explanation: '第一段说"My favorite animal is the rabbit"。', type: 'detail' },
      { question: 'What do rabbits have?', options: ['Short ears', 'Long ears', 'No ears', 'Big ears'], correctIndex: 1, explanation: '第二段说"Rabbits have long ears"。', type: 'detail' },
      { question: 'What do rabbits eat?', options: ['Meat', 'Fish', 'Carrots and vegetables', 'Bread'], correctIndex: 2, explanation: '第五段说"They eat carrots and vegetables"。', type: 'detail' },
      { question: 'What does "cute" mean?', options: ['可爱的', '可怕的', '大的', '小的'], correctIndex: 0, explanation: '"cute"意思是"可爱的"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-05',
    title: 'My School Lunch',
    category: '学校',
    difficulty: 'easy',
    lexile: 440,
    recommendedGrade: 'G2',
    wordCount: 95,
    newWordRate: 0.07,
    keyNewWords: ['lunch', 'cafeteria', 'menu', 'healthy', 'fruit', 'drink'],
    paragraphs: [
      "I eat lunch at school every day. We eat in the cafeteria.",
      "The cafeteria is big. Many students eat there.",
      "There are many foods on the menu. I can choose what I like.",
      "I usually eat rice and chicken. They are tasty.",
      "I also eat vegetables. They are healthy.",
      "After lunch, I drink milk or juice.",
      "I like school lunch. It is good for me."
    ],
    translation: [
      '我每天在学校吃午餐。我们在食堂吃。',
      '食堂很大。很多学生在那里吃。',
      '菜单上有很多食物。我可以选择我喜欢的。',
      '我通常吃米饭和鸡肉。它们很美味。',
      '我也吃蔬菜。它们很健康。',
      '午餐后，我喝牛奶或果汁。',
      '我喜欢学校午餐。它对我很好。'
    ],
    questions: [
      { question: 'Where do students eat lunch?', options: ['Classroom', 'Cafeteria', 'Home', 'Outside'], correctIndex: 1, explanation: '第一段说"We eat in the cafeteria"。', type: 'detail' },
      { question: 'What does the writer usually eat?', options: ['Bread', 'Rice and chicken', 'Pizza', 'Soup'], correctIndex: 1, explanation: '第四段说"I usually eat rice and chicken"。', type: 'detail' },
      { question: 'What does the writer drink after lunch?', options: ['Water', 'Coffee', 'Milk or juice', 'Tea'], correctIndex: 2, explanation: '第六段说"After lunch, I drink milk or juice"。', type: 'detail' },
      { question: 'What does "cafeteria" mean?', options: ['食堂', '教室', '操场', '图书馆'], correctIndex: 0, explanation: '"cafeteria"意思是"食堂"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-06',
    title: 'My Best Friend',
    category: '社交',
    difficulty: 'easy',
    lexile: 450,
    recommendedGrade: 'G2',
    wordCount: 110,
    newWordRate: 0.08,
    keyNewWords: ['friend', 'best', 'share', 'help', 'play', 'kind'],
    paragraphs: [
      "I have a best friend. Her name is Lucy.",
      "Lucy is kind and funny. She makes me laugh.",
      "We play together every day. We share our toys.",
      "Lucy helps me with my homework. She is smart.",
      "When I am sad, Lucy makes me happy.",
      "We like the same things. We both love ice cream.",
      "Lucy is the best friend. I am lucky to have her."
    ],
    translation: [
      '我有一个最好的朋友。她的名字叫Lucy。',
      'Lucy很善良有趣。她让我笑。',
      '我们每天一起玩。我们分享我们的玩具。',
      'Lucy帮我做作业。她很聪明。',
      '当我难过时，Lucy让我开心。',
      '我们喜欢同样的东西。我们都爱冰淇淋。',
      'Lucy是最好的朋友。我很幸运有她。'
    ],
    questions: [
      { question: 'What is the friend\'s name?', options: ['Tom', 'Lucy', 'Jack', 'Mary'], correctIndex: 1, explanation: '第一段说"Her name is Lucy"。', type: 'detail' },
      { question: 'What does Lucy help with?', options: ['Games', 'Homework', 'Sports', 'Cooking'], correctIndex: 1, explanation: '第四段说"Lucy helps me with my homework"。', type: 'detail' },
      { question: 'What do they both love?', options: ['Cake', 'Pizza', 'Ice cream', 'Fruit'], correctIndex: 2, explanation: '第六段说"We both love ice cream"。', type: 'detail' },
      { question: 'What does "best" mean?', options: ['最好的', '最差的', '普通的', '新的'], correctIndex: 0, explanation: '"best"意思是"最好的"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-07',
    title: 'A Rainy Day',
    category: '天气',
    difficulty: 'easy',
    lexile: 460,
    recommendedGrade: 'G2',
    wordCount: 100,
    newWordRate: 0.07,
    keyNewWords: ['rain', 'wet', 'umbrella', 'cloud', 'thunder', 'indoors'],
    paragraphs: [
      "Today is a rainy day. The sky is gray.",
      "Rain falls from the clouds. It is wet outside.",
      "I cannot go out to play. I stay indoors.",
      "I hear thunder. It is loud and scary.",
      "I read books and play games inside.",
      "When the rain stops, I go outside.",
      "I see puddles on the ground. I jump in them."
    ],
    translation: [
      '今天是一个下雨天。天空是灰色的。',
      '雨从云中落下。外面很湿。',
      '我不能出去玩。我待在室内。',
      '我听到雷声。它很响很可怕。',
      '我在里面读书和玩游戏。',
      '当雨停时，我出去。',
      '我看到地上的水坑。我在里面跳。'
    ],
    questions: [
      { question: 'What color is the sky?', options: ['Blue', 'Gray', 'White', 'Yellow'], correctIndex: 1, explanation: '第一段说"The sky is gray"。', type: 'detail' },
      { question: 'Where does the writer stay?', options: ['Outside', 'Indoors', 'School', 'Park'], correctIndex: 1, explanation: '第三段说"I stay indoors"。', type: 'detail' },
      { question: 'What does the writer hear?', options: ['Music', 'Thunder', 'Birds', 'Cars'], correctIndex: 1, explanation: '第四段说"I hear thunder"。', type: 'detail' },
      { question: 'What does "rain" mean?', options: ['雨', '雪', '风', '太阳'], correctIndex: 0, explanation: '"rain"意思是"雨"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-08',
    title: 'My Garden',
    category: '自然',
    difficulty: 'easy',
    lexile: 470,
    recommendedGrade: 'G2',
    wordCount: 105,
    newWordRate: 0.08,
    keyNewWords: ['garden', 'plant', 'water', 'grow', 'bloom', 'flower'],
    paragraphs: [
      "I have a garden. It is small but beautiful.",
      "I plant many flowers. They are colorful.",
      "I water the plants every day. They need water.",
      "The flowers grow tall. They bloom in spring.",
      "I see bees and butterflies. They like the flowers.",
      "I also plant vegetables. We eat them.",
      "My garden is special. I love working in it."
    ],
    translation: [
      '我有一个花园。它很小但很漂亮。',
      '我种了很多花。它们五颜六色。',
      '我每天给植物浇水。它们需要水。',
      '花长得很高。它们在春天开花。',
      '我看到蜜蜂和蝴蝶。它们喜欢花。',
      '我也种蔬菜。我们吃它们。',
      '我的花园很特别。我爱在里面工作。'
    ],
    questions: [
      { question: 'How is the garden?', options: ['Big', 'Small but beautiful', 'Empty', 'Dirty'], correctIndex: 1, explanation: '第一段说"It is small but beautiful"。', type: 'detail' },
      { question: 'What does the writer do every day?', options: ['Sleep', 'Water the plants', 'Play', 'Cook'], correctIndex: 1, explanation: '第三段说"I water the plants every day"。', type: 'detail' },
      { question: 'When do flowers bloom?', options: ['Winter', 'Summer', 'Spring', 'Autumn'], correctIndex: 2, explanation: '第四段说"They bloom in spring"。', type: 'detail' },
      { question: 'What does "garden" mean?', options: ['花园', '公园', '学校', '家'], correctIndex: 0, explanation: '"garden"意思是"花园"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-09',
    title: 'My Art Class',
    category: '学习',
    difficulty: 'easy',
    lexile: 480,
    recommendedGrade: 'G2',
    wordCount: 100,
    newWordRate: 0.07,
    keyNewWords: ['art', 'draw', 'paint', 'color', 'picture', 'creative'],
    paragraphs: [
      "I have art class every week. I love art.",
      "We draw pictures with pencils. We use colors.",
      "We paint with brushes. It is fun.",
      "My teacher is nice. She helps us.",
      "I draw animals and flowers. They are pretty.",
      "Art makes me creative. I can make beautiful things.",
      "I show my pictures to my family. They like them."
    ],
    translation: [
      '我每周有美术课。我爱美术。',
      '我们用铅笔画画。我们用颜色。',
      '我们用刷子画画。这很有趣。',
      '我的老师很好。她帮助我们。',
      '我画动物和花。它们很漂亮。',
      '美术让我有创造力。我可以做漂亮的东西。',
      '我把我的画给家人看。他们喜欢它们。'
    ],
    questions: [
      { question: 'When does the writer have art class?', options: ['Every day', 'Every week', 'Every month', 'Never'], correctIndex: 1, explanation: '第一段说"I have art class every week"。', type: 'detail' },
      { question: 'What do they use to paint?', options: ['Pencils', 'Brushes', 'Computers', 'Fingers'], correctIndex: 1, explanation: '第三段说"We paint with brushes"。', type: 'detail' },
      { question: 'What does the writer draw?', options: ['Cars', 'Animals and flowers', 'Houses', 'People'], correctIndex: 1, explanation: '第五段说"I draw animals and flowers"。', type: 'detail' },
      { question: 'What does "art" mean?', options: ['美术', '音乐', '体育', '数学'], correctIndex: 0, explanation: '"art"意思是"美术"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-10',
    title: 'My Sports Day',
    category: '运动',
    difficulty: 'easy',
    lexile: 490,
    recommendedGrade: 'G2',
    wordCount: 110,
    newWordRate: 0.08,
    keyNewWords: ['sport', 'run', 'race', 'win', 'team', 'exercise'],
    paragraphs: [
      "Today is sports day at school. Everyone is excited.",
      "We have many sports. We run and jump.",
      "I am in a running race. I run fast.",
      "My friends cheer for me. They shout my name.",
      "I win the race! I am very happy.",
      "We also play team sports. We play soccer.",
      "Sports are good for health. I love sports day."
    ],
    translation: [
      '今天是学校的运动会。每个人都很兴奋。',
      '我们有很多运动。我们跑和跳。',
      '我在跑步比赛中。我跑得很快。',
      '我的朋友为我加油。他们喊我的名字。',
      '我赢得了比赛！我非常开心。',
      '我们也玩团队运动。我们踢足球。',
      '运动对健康有益。我爱运动会。'
    ],
    questions: [
      { question: 'What is today?', options: ['Birthday', 'Sports day', 'Holiday', 'Rainy day'], correctIndex: 1, explanation: '第一段说"Today is sports day at school"。', type: 'detail' },
      { question: 'What does the writer do in the race?', options: ['Walk', 'Run fast', 'Sleep', 'Eat'], correctIndex: 1, explanation: '第三段说"I run fast"。', type: 'detail' },
      { question: 'What does the writer win?', options: ['Game', 'Race', 'Prize', 'Money'], correctIndex: 1, explanation: '第五段说"I win the race"。', type: 'detail' },
      { question: 'What does "sport" mean?', options: ['运动', '学习', '睡觉', '吃饭'], correctIndex: 0, explanation: '"sport"意思是"运动"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-11',
    title: 'My Library Visit',
    category: '阅读',
    difficulty: 'easy',
    lexile: 500,
    recommendedGrade: 'G2',
    wordCount: 95,
    newWordRate: 0.07,
    keyNewWords: ['library', 'book', 'borrow', 'read', 'quiet', 'shelf'],
    paragraphs: [
      "I go to the library every Saturday. It is quiet.",
      "There are many books on the shelves. I can choose.",
      "I like story books. They have pictures.",
      "I borrow books to read at home.",
      "The librarian helps me find books. She is kind.",
      "I sit and read in the library. It is peaceful.",
      "Books teach me new things. I love reading."
    ],
    translation: [
      '我每个周六去图书馆。它很安静。',
      '书架上有很多书。我可以选择。',
      '我喜欢故事书。它们有图片。',
      '我借书回家读。',
      '图书管理员帮我找书。她很善良。',
      '我坐在图书馆里读书。它很宁静。',
      '书教我新东西。我爱读书。'
    ],
    questions: [
      { question: 'When does the writer go to the library?', options: ['Every day', 'Every Saturday', 'Every month', 'Never'], correctIndex: 1, explanation: '第一段说"I go to the library every Saturday"。', type: 'detail' },
      { question: 'What does the writer like?', options: ['Music books', 'Story books', 'Cook books', 'Sports books'], correctIndex: 1, explanation: '第三段说"I like story books"。', type: 'detail' },
      { question: 'What does the librarian do?', options: ['Sleep', 'Help find books', 'Play', 'Cook'], correctIndex: 1, explanation: '第五段说"The librarian helps me find books"。', type: 'detail' },
      { question: 'What does "library" mean?', options: ['图书馆', '学校', '商店', '公园'], correctIndex: 0, explanation: '"library"意思是"图书馆"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-12',
    title: 'My Music Lesson',
    category: '音乐',
    difficulty: 'easy',
    lexile: 510,
    recommendedGrade: 'G2',
    wordCount: 100,
    newWordRate: 0.08,
    keyNewWords: ['music', 'piano', 'sing', 'lesson', 'practice', 'song'],
    paragraphs: [
      "I have music lessons every week. I learn piano.",
      "My teacher shows me how to play. She is patient.",
      "I practice every day. I want to be good.",
      "I also learn to sing. I sing songs.",
      "Music makes me happy. It is beautiful.",
      "I play for my family. They clap for me.",
      "I will keep learning music. It is my dream."
    ],
    translation: [
      '我每周有音乐课。我学钢琴。',
      '我的老师教我如何弹奏。她很有耐心。',
      '我每天练习。我想变得很好。',
      '我也学唱歌。我唱歌曲。',
      '音乐让我开心。它很美。',
      '我为家人弹奏。他们为我鼓掌。',
      '我会继续学习音乐。这是我的梦想。'
    ],
    questions: [
      { question: 'What does the writer learn?', options: ['Guitar', 'Piano', 'Drum', 'Violin'], correctIndex: 1, explanation: '第一段说"I learn piano"。', type: 'detail' },
      { question: 'What does the writer do every day?', options: ['Sleep', 'Practice', 'Play', 'Eat'], correctIndex: 1, explanation: '第三段说"I practice every day"。', type: 'detail' },
      { question: 'What does the family do?', options: ['Sleep', 'Clap', 'Sing', 'Dance'], correctIndex: 1, explanation: '第六段说"They clap for me"。', type: 'detail' },
      { question: 'What does "music" mean?', options: ['音乐', '画画', '读书', '运动'], correctIndex: 0, explanation: '"music"意思是"音乐"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-13',
    title: 'My Holiday',
    category: '节日',
    difficulty: 'easy',
    lexile: 520,
    recommendedGrade: 'G2',
    wordCount: 105,
    newWordRate: 0.08,
    keyNewWords: ['holiday', 'travel', 'visit', 'fun', 'family', 'photo'],
    paragraphs: [
      "Last holiday, my family traveled. We went to a mountain.",
      "The mountain was high. We climbed it.",
      "We saw beautiful trees and flowers.",
      "We took many photos. They are nice.",
      "We stayed in a hotel. It was comfortable.",
      "We ate good food. It was delicious.",
      "The holiday was fun. I want to travel again."
    ],
    translation: [
      '上个假期，我们一家去旅行。我们去了山上。',
      '山很高。我们爬了它。',
      '我们看到了漂亮的树和花。',
      '我们拍了很多照片。它们很好。',
      '我们住在酒店。它很舒适。',
      '我们吃了好的食物。它很美味。',
      '假期很有趣。我想再旅行。'
    ],
    questions: [
      { question: 'Where did they go?', options: ['Beach', 'Mountain', 'City', 'Park'], correctIndex: 1, explanation: '第一段说"We went to a mountain"。', type: 'detail' },
      { question: 'What did they see?', options: ['Cars', 'Trees and flowers', 'Buildings', 'People'], correctIndex: 1, explanation: '第三段说"We saw beautiful trees and flowers"。', type: 'detail' },
      { question: 'Where did they stay?', options: ['Home', 'Hotel', 'School', 'Friend\'s house'], correctIndex: 1, explanation: '第五段说"We stayed in a hotel"。', type: 'detail' },
      { question: 'What does "holiday" mean?', options: ['假期', '学校', '工作', '周末'], correctIndex: 0, explanation: '"holiday"意思是"假期"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-14',
    title: 'My Pet Fish',
    category: '动物',
    difficulty: 'easy',
    lexile: 530,
    recommendedGrade: 'G2',
    wordCount: 90,
    newWordRate: 0.07,
    keyNewWords: ['fish', 'tank', 'swim', 'water', 'feed', 'gold'],
    paragraphs: [
      "I have pet fish. They live in a tank.",
      "The tank has water and plants. It is nice.",
      "My fish are gold. They are pretty.",
      "They swim all day. They are happy.",
      "I feed them every day. They eat fish food.",
      "I watch them swim. It is relaxing.",
      "I love my fish. They are my friends."
    ],
    translation: [
      '我有宠物鱼。它们住在鱼缸里。',
      '鱼缸里有水和植物。它很好。',
      '我的鱼是金色的。它们很漂亮。',
      '它们整天游泳。它们很开心。',
      '我每天喂它们。它们吃鱼食。',
      '我看它们游泳。这很放松。',
      '我爱我的鱼。它们是我的朋友。'
    ],
    questions: [
      { question: 'Where do fish live?', options: ['In a bowl', 'In a tank', 'In the sea', 'In a pond'], correctIndex: 1, explanation: '第一段说"They live in a tank"。', type: 'detail' },
      { question: 'What color are the fish?', options: ['Blue', 'Red', 'Gold', 'Green'], correctIndex: 2, explanation: '第三段说"My fish are gold"。', type: 'detail' },
      { question: 'What does the writer do every day?', options: ['Play', 'Feed them', 'Sleep', 'Work'], correctIndex: 1, explanation: '第五段说"I feed them every day"。', type: 'detail' },
      { question: 'What does "fish" mean?', options: ['鱼', '猫', '狗', '鸟'], correctIndex: 0, explanation: '"fish"意思是"鱼"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-15',
    title: 'My Homework',
    category: '学习',
    difficulty: 'easy',
    lexile: 540,
    recommendedGrade: 'G2',
    wordCount: 95,
    newWordRate: 0.07,
    keyNewWords: ['homework', 'study', 'finish', 'math', 'English', 'write'],
    paragraphs: [
      "I have homework every day. I do it after school.",
      "I study math and English. They are important.",
      "I write in my notebook. I write neatly.",
      "Sometimes homework is hard. I ask for help.",
      "My parents help me. They are patient.",
      "I finish my homework before dinner.",
      "Homework helps me learn. I work hard."
    ],
    translation: [
      '我每天都有作业。我在放学后做。',
      '我学数学和英语。它们很重要。',
      '我在笔记本上写字。我写得整洁。',
      '有时作业很难。我寻求帮助。',
      '我的父母帮助我。他们很有耐心。',
      '我在晚餐前完成作业。',
      '作业帮助我学习。我努力工作。'
    ],
    questions: [
      { question: 'When does the writer do homework?', options: ['Before school', 'After school', 'At night', 'Never'], correctIndex: 1, explanation: '第一段说"I do it after school"。', type: 'detail' },
      { question: 'What does the writer study?', options: ['Art and music', 'Math and English', 'Sports', 'Games'], correctIndex: 1, explanation: '第二段说"I study math and English"。', type: 'detail' },
      { question: 'When does the writer finish homework?', options: ['After dinner', 'Before dinner', 'At night', 'In the morning'], correctIndex: 1, explanation: '第六段说"I finish my homework before dinner"。', type: 'detail' },
      { question: 'What does "homework" mean?', options: ['作业', '游戏', '运动', '音乐'], correctIndex: 0, explanation: '"homework"意思是"作业"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-16',
    title: 'My Birthday Party',
    category: '节日',
    difficulty: 'easy',
    lexile: 550,
    recommendedGrade: 'G2',
    wordCount: 110,
    newWordRate: 0.08,
    keyNewWords: ['party', 'invite', 'game', 'cake', 'gift', 'celebrate'],
    paragraphs: [
      "I had a birthday party. I invited my friends.",
      "Many friends came. We played games.",
      "We played hide and seek. It was fun.",
      "My mom made a big cake. It had candles.",
      "I blew out the candles. Everyone sang.",
      "I got many gifts. I was happy.",
      "We celebrated together. It was a great day."
    ],
    translation: [
      '我有一个生日派对。我邀请了朋友。',
      '很多朋友来了。我们玩游戏。',
      '我们玩捉迷藏。这很有趣。',
      '我的妈妈做了一个大蛋糕。上面有蜡烛。',
      '我吹灭蜡烛。每个人都唱歌。',
      '我收到很多礼物。我很开心。',
      '我们一起庆祝。这是美好的一天。'
    ],
    questions: [
      { question: 'Who did the writer invite?', options: ['Teachers', 'Friends', 'Parents only', 'Nobody'], correctIndex: 1, explanation: '第一段说"I invited my friends"。', type: 'detail' },
      { question: 'What game did they play?', options: ['Soccer', 'Hide and seek', 'Chess', 'Cards'], correctIndex: 1, explanation: '第三段说"We played hide and seek"。', type: 'detail' },
      { question: 'What did the writer do with candles?', options: ['Light them', 'Blow them out', 'Eat them', 'Throw them'], correctIndex: 1, explanation: '第五段说"I blew out the candles"。', type: 'detail' },
      { question: 'What does "party" mean?', options: ['派对', '学校', '工作', '游戏'], correctIndex: 0, explanation: '"party"意思是"派对"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-17',
    title: 'My Morning Routine',
    category: '生活',
    difficulty: 'easy',
    lexile: 560,
    recommendedGrade: 'G2',
    wordCount: 100,
    newWordRate: 0.07,
    keyNewWords: ['morning', 'wake', 'brush', 'wash', 'dress', 'ready'],
    paragraphs: [
      "I wake up at 7 o'clock every morning.",
      "I brush my teeth. I keep them clean.",
      "I wash my face. I use water.",
      "I dress myself. I wear my school clothes.",
      "I eat breakfast with my family.",
      "I pack my bag. I am ready for school.",
      "My morning routine helps me start the day well."
    ],
    translation: [
      '我每天早上7点起床。',
      '我刷牙。我保持它们清洁。',
      '我洗脸。我用水。',
      '我自己穿衣服。我穿校服。',
      '我和家人吃早餐。',
      '我收拾书包。我为上学做好准备。',
      '我的早晨例行程序帮助我开始美好的一天。'
    ],
    questions: [
      { question: 'When does the writer wake up?', options: ['6 o\'clock', '7 o\'clock', '8 o\'clock', '9 o\'clock'], correctIndex: 1, explanation: '第一段说"I wake up at 7 o\'clock"。', type: 'detail' },
      { question: 'What does the writer brush?', options: ['Hair', 'Teeth', 'Shoes', 'Bag'], correctIndex: 1, explanation: '第二段说"I brush my teeth"。', type: 'detail' },
      { question: 'What does the writer pack?', options: ['Lunch', 'Bag', 'Clothes', 'Books'], correctIndex: 1, explanation: '第六段说"I pack my bag"。', type: 'detail' },
      { question: 'What does "morning" mean?', options: ['早上', '下午', '晚上', '夜晚'], correctIndex: 0, explanation: '"morning"意思是"早上"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-18',
    title: 'My Favorite Season',
    category: '自然',
    difficulty: 'easy',
    lexile: 570,
    recommendedGrade: 'G2',
    wordCount: 105,
    newWordRate: 0.08,
    keyNewWords: ['season', 'spring', 'summer', 'autumn', 'winter', 'warm'],
    paragraphs: [
      "There are four seasons. I like summer best.",
      "Summer is hot. The sun is bright.",
      "I can swim in summer. It is cool.",
      "I eat ice cream. It is sweet and cold.",
      "We go on vacation. We travel.",
      "Summer has long days. I play more.",
      "Summer is my favorite season. It is fun."
    ],
    translation: [
      '有四个季节。我最喜欢夏天。',
      '夏天很热。太阳很亮。',
      '我可以在夏天游泳。这很凉爽。',
      '我吃冰淇淋。它很甜很冷。',
      '我们去度假。我们旅行。',
      '夏天有长长的白天。我玩得更多。',
      '夏天是我最喜欢的季节。这很有趣。'
    ],
    questions: [
      { question: 'What is the favorite season?', options: ['Spring', 'Summer', 'Autumn', 'Winter'], correctIndex: 1, explanation: '第一段说"I like summer best"。', type: 'detail' },
      { question: 'What can the writer do in summer?', options: ['Ski', 'Swim', 'Ice skate', 'Build snowman'], correctIndex: 1, explanation: '第三段说"I can swim in summer"。', type: 'detail' },
      { question: 'What does the writer eat?', options: ['Hot soup', 'Ice cream', 'Warm bread', 'Hot tea'], correctIndex: 1, explanation: '第四段说"I eat ice cream"。', type: 'detail' },
      { question: 'What does "season" mean?', options: ['季节', '天气', '时间', '年份'], correctIndex: 0, explanation: '"season"意思是"季节"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-19',
    title: 'My School Trip',
    category: '学校',
    difficulty: 'easy',
    lexile: 580,
    recommendedGrade: 'G2',
    wordCount: 110,
    newWordRate: 0.08,
    keyNewWords: ['trip', 'museum', 'learn', 'bus', 'guide', 'exhibit'],
    paragraphs: [
      "We went on a school trip. We went to a museum.",
      "We rode a bus. It was a long ride.",
      "The museum was big. There were many exhibits.",
      "A guide showed us around. She explained things.",
      "We saw old things. They were interesting.",
      "We learned about history. It was educational.",
      "The trip was fun. I want to go again."
    ],
    translation: [
      '我们进行了学校旅行。我们去了博物馆。',
      '我们坐公交车。这是一段很长的旅程。',
      '博物馆很大。有很多展品。',
      '一个导游带我们参观。她解释东西。',
      '我们看到了古老的东西。它们很有趣。',
      '我们学习了历史。这很有教育意义。',
      '旅行很有趣。我想再去一次。'
    ],
    questions: [
      { question: 'Where did they go?', options: ['Park', 'Museum', 'Beach', 'Mountain'], correctIndex: 1, explanation: '第一段说"We went to a museum"。', type: 'detail' },
      { question: 'How did they travel?', options: ['Car', 'Bus', 'Train', 'Walk'], correctIndex: 1, explanation: '第二段说"We rode a bus"。', type: 'detail' },
      { question: 'What did they learn about?', options: ['Math', 'Science', 'History', 'Art'], correctIndex: 2, explanation: '第六段说"We learned about history"。', type: 'detail' },
      { question: 'What does "trip" mean?', options: ['旅行', '学校', '家', '公园'], correctIndex: 0, explanation: '"trip"意思是"旅行"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g2-20',
    title: 'My Healthy Habits',
    category: '健康',
    difficulty: 'easy',
    lexile: 590,
    recommendedGrade: 'G2',
    wordCount: 100,
    newWordRate: 0.07,
    keyNewWords: ['healthy', 'exercise', 'sleep', 'eat', 'fruit', 'vegetable'],
    paragraphs: [
      "I have healthy habits. They keep me strong.",
      "I exercise every day. I run and play.",
      "I eat good food. I eat fruits and vegetables.",
      "I drink water. It is healthy.",
      "I sleep early. I get enough rest.",
      "I brush my teeth. I keep them clean.",
      "Healthy habits are important. I follow them."
    ],
    translation: [
      '我有健康的习惯。它们让我强壮。',
      '我每天运动。我跑和玩。',
      '我吃好的食物。我吃水果和蔬菜。',
      '我喝水。这很健康。',
      '我早睡。我得到足够的休息。',
      '我刷牙。我保持它们清洁。',
      '健康的习惯很重要。我遵循它们。'
    ],
    questions: [
      { question: 'What does the writer do every day?', options: ['Sleep', 'Exercise', 'Watch TV', 'Play games'], correctIndex: 1, explanation: '第二段说"I exercise every day"。', type: 'detail' },
      { question: 'What does the writer eat?', options: ['Candy', 'Fruits and vegetables', 'Fast food', 'Only meat'], correctIndex: 1, explanation: '第三段说"I eat fruits and vegetables"。', type: 'detail' },
      { question: 'What does the writer drink?', options: ['Soda', 'Juice', 'Water', 'Coffee'], correctIndex: 2, explanation: '第四段说"I drink water"。', type: 'detail' },
      { question: 'What does "healthy" mean?', options: ['健康的', '生病的', '强壮的', '弱的'], correctIndex: 0, explanation: '"healthy"意思是"健康的"。', type: 'word-meaning' }
    ]
  }
];