import type { ReadingArticle } from '../articlesData';

// 1年级文章 - Easy难度 (20篇)
export const grade1Articles: ReadingArticle[] = [
  {
    id: 'art-g1-01',
    title: 'My Family',
    category: '家庭',
    difficulty: 'easy',
    lexile: 280,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.05,
    keyNewWords: ['family', 'father', 'mother', 'sister', 'brother', 'love'],
    paragraphs: [
      "I have a happy family. There are four people in my family.",
      "My father is tall. He works in an office. He is very kind.",
      "My mother is beautiful. She cooks delicious food for us.",
      "I have a little sister. She is three years old. She likes to play with dolls.",
      "We love each other very much. I love my family!"
    ],
    translation: [
      '我有一个幸福的家庭，家里有四口人。',
      '我的爸爸很高，他在办公室工作，他很善良。',
      '我的妈妈很漂亮，她给我们做美味的食物。',
      '我有一个小妹妹，她三岁了，她喜欢玩娃娃。',
      '我们非常相爱，我爱我的家庭！'
    ],
    questions: [
      { question: 'How many people are in the family?', options: ['Three', 'Four', 'Five', 'Six'], correctIndex: 1, explanation: '第一段说"There are four people in my family"。', type: 'detail' },
      { question: 'What does the father do?', options: ['Teacher', 'Doctor', 'Works in an office', 'Cook'], correctIndex: 2, explanation: '第二段说"He works in an office"。', type: 'detail' },
      { question: 'How old is the sister?', options: ['Two', 'Three', 'Four', 'Five'], correctIndex: 1, explanation: '第四段说"She is three years old"。', type: 'detail' },
      { question: 'What does "delicious" mean?', options: ['难吃的', '美味的', '便宜的', '昂贵的'], correctIndex: 1, explanation: '"delicious"意思是"美味的、好吃的"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-02',
    title: 'My Dog',
    category: '动物',
    difficulty: 'easy',
    lexile: 290,
    recommendedGrade: 'G1',
    wordCount: 78,
    newWordRate: 0.06,
    keyNewWords: ['dog', 'pet', 'run', 'play', 'ball', 'friend'],
    paragraphs: [
      "I have a dog. His name is Spot. He is white with black spots.",
      "Spot likes to run and play. He plays with a red ball every day.",
      "When I come home, Spot runs to me. He is very happy.",
      "Spot is my best friend. I love him very much."
    ],
    translation: [
      '我有一只狗，他的名字叫Spot，他是白色的，有黑色的斑点。',
      'Spot喜欢跑和玩，他每天玩红色的球。',
      '当我回家时，Spot跑向我，他非常开心。',
      'Spot是我最好的朋友，我非常爱他。'
    ],
    questions: [
      { question: 'What is the dog\'s name?', options: ['Black', 'White', 'Spot', 'Ball'], correctIndex: 2, explanation: '第一段说"His name is Spot"。', type: 'detail' },
      { question: 'What color is the ball?', options: ['White', 'Black', 'Red', 'Blue'], correctIndex: 2, explanation: '第二段说"He plays with a red ball"。', type: 'detail' },
      { question: 'What does Spot do when I come home?', options: ['Sleeps', 'Runs to me', 'Eats', 'Hides'], correctIndex: 1, explanation: '第三段说"Spot runs to me"。', type: 'detail' },
      { question: 'What does "pet" mean?', options: ['宠物', '朋友', '球', '斑点'], correctIndex: 0, explanation: '"pet"意思是"宠物"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-03',
    title: 'My School',
    category: '学校',
    difficulty: 'easy',
    lexile: 300,
    recommendedGrade: 'G1',
    wordCount: 90,
    newWordRate: 0.07,
    keyNewWords: ['school', 'teacher', 'class', 'friend', 'learn', 'book'],
    paragraphs: [
      "I go to school every day. My school is big and nice.",
      "I have many friends at school. We play together.",
      "My teacher is kind. She teaches us many things.",
      "We learn to read and write. I like reading books.",
      "School is fun. I love my school."
    ],
    translation: [
      '我每天去学校，我的学校很大很漂亮。',
      '我在学校有很多朋友，我们一起玩。',
      '我的老师很善良，她教我们很多东西。',
      '我们学习读书和写字，我喜欢读书。',
      '学校很有趣，我爱我的学校。'
    ],
    questions: [
      { question: 'How is the school?', options: ['Small', 'Big and nice', 'Old', 'Far'], correctIndex: 1, explanation: '第一段说"My school is big and nice"。', type: 'detail' },
      { question: 'What do we do at school?', options: ['Sleep', 'Play together', 'Watch TV', 'Cook'], correctIndex: 1, explanation: '第二段说"We play together"。', type: 'detail' },
      { question: 'What does the teacher teach?', options: ['Nothing', 'Many things', 'Games', 'Sports'], correctIndex: 1, explanation: '第三段说"She teaches us many things"。', type: 'detail' },
      { question: 'What does "learn" mean?', options: ['学习', '玩耍', '睡觉', '吃饭'], correctIndex: 0, explanation: '"learn"意思是"学习"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-04',
    title: 'My Favorite Food',
    category: '食物',
    difficulty: 'easy',
    lexile: 310,
    recommendedGrade: 'G1',
    wordCount: 82,
    newWordRate: 0.06,
    keyNewWords: ['food', 'apple', 'banana', 'cake', 'sweet', 'eat'],
    paragraphs: [
      "I like many kinds of food. Apples are my favorite fruit.",
      "Bananas are sweet and good. I eat them every day.",
      "My mother makes cakes. They are very delicious.",
      "I also like noodles and rice. They make me strong.",
      "Good food helps me grow. I eat healthy food."
    ],
    translation: [
      '我喜欢很多种食物，苹果是我最喜欢的水果。',
      '香蕉很甜很好，我每天都吃。',
      '我的妈妈做蛋糕，它们非常美味。',
      '我也喜欢面条和米饭，它们让我强壮。',
      '好的食物帮助我成长，我吃健康的食物。'
    ],
    questions: [
      { question: 'What is the favorite fruit?', options: ['Banana', 'Apple', 'Cake', 'Rice'], correctIndex: 1, explanation: '第一段说"Apples are my favorite fruit"。', type: 'detail' },
      { question: 'Who makes cakes?', options: ['Father', 'Teacher', 'Mother', 'Friend'], correctIndex: 2, explanation: '第三段说"My mother makes cakes"。', type: 'detail' },
      { question: 'What makes me strong?', options: ['Cakes', 'Apples', 'Noodles and rice', 'Bananas'], correctIndex: 2, explanation: '第四段说"They make me strong"。', type: 'detail' },
      { question: 'What does "sweet" mean?', options: ['甜的', '酸的', '苦的', '咸的'], correctIndex: 0, explanation: '"sweet"意思是"甜的"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-05',
    title: 'My Birthday',
    category: '节日',
    difficulty: 'easy',
    lexile: 320,
    recommendedGrade: 'G1',
    wordCount: 88,
    newWordRate: 0.07,
    keyNewWords: ['birthday', 'party', 'gift', 'cake', 'happy', 'celebrate'],
    paragraphs: [
      "Today is my birthday. I am six years old now.",
      "My parents have a party for me. Many friends come.",
      "We play games and sing songs. Everyone is happy.",
      "My mother makes a big cake. It has candles on it.",
      "I get many gifts. I love my birthday party!"
    ],
    translation: [
      '今天是我的生日，我现在六岁了。',
      '我的父母为我举办派对，很多朋友来了。',
      '我们玩游戏和唱歌，每个人都很开心。',
      '我的妈妈做了一个大蛋糕，上面有蜡烛。',
      '我收到很多礼物，我爱我的生日派对！'
    ],
    questions: [
      { question: 'How old is the writer?', options: ['Five', 'Six', 'Seven', 'Eight'], correctIndex: 1, explanation: '第一段说"I am six years old now"。', type: 'detail' },
      { question: 'What do they do at the party?', options: ['Sleep', 'Play games and sing', 'Study', 'Work'], correctIndex: 1, explanation: '第三段说"We play games and sing songs"。', type: 'detail' },
      { question: 'What is on the cake?', options: ['Fruit', 'Candles', 'Pictures', 'Money'], correctIndex: 1, explanation: '第四段说"It has candles on it"。', type: 'detail' },
      { question: 'What does "gift" mean?', options: ['礼物', '蛋糕', '蜡烛', '派对'], correctIndex: 0, explanation: '"gift"意思是"礼物"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-06',
    title: 'My Garden',
    category: '自然',
    difficulty: 'easy',
    lexile: 330,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.06,
    keyNewWords: ['garden', 'flower', 'tree', 'bird', 'grow', 'plant'],
    paragraphs: [
      "I have a small garden. It is behind my house.",
      "There are many flowers in my garden. They are colorful.",
      "I also have trees. Birds come to the trees.",
      "I plant seeds and watch them grow. It is fun.",
      "I water the plants every day. My garden is beautiful."
    ],
    translation: [
      '我有一个小花园，它在我的房子后面。',
      '我的花园里有很多花，它们五颜六色。',
      '我也有树，鸟儿来到树上。',
      '我种种子并看着它们生长，这很有趣。',
      '我每天给植物浇水，我的花园很漂亮。'
    ],
    questions: [
      { question: 'Where is the garden?', options: ['In front of the house', 'Behind the house', 'Inside the house', 'Far away'], correctIndex: 1, explanation: '第一段说"It is behind my house"。', type: 'detail' },
      { question: 'What are in the garden?', options: ['Only trees', 'Many flowers', 'Only birds', 'Nothing'], correctIndex: 1, explanation: '第二段说"There are many flowers in my garden"。', type: 'detail' },
      { question: 'What comes to the trees?', options: ['Cats', 'Dogs', 'Birds', 'Fish'], correctIndex: 2, explanation: '第三段说"Birds come to the trees"。', type: 'detail' },
      { question: 'What does "plant" mean?', options: ['植物', '浇水', '生长', '种子'], correctIndex: 0, explanation: '"plant"意思是"植物"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-07',
    title: 'My Room',
    category: '家庭',
    difficulty: 'easy',
    lexile: 340,
    recommendedGrade: 'G1',
    wordCount: 90,
    newWordRate: 0.07,
    keyNewWords: ['room', 'bed', 'desk', 'toy', 'clean', 'sleep'],
    paragraphs: [
      "I have my own room. It is small but nice.",
      "There is a bed in my room. I sleep on it every night.",
      "I have a desk. I do my homework there.",
      "My toys are on the shelf. I play with them.",
      "I keep my room clean. I love my room."
    ],
    translation: [
      '我有自己的房间，它很小但很漂亮。',
      '我的房间里有一张床，我每晚睡在上面。',
      '我有一张桌子，我在那里做作业。',
      '我的玩具在架子上，我和它们玩。',
      '我保持我的房间清洁，我爱我的房间。'
    ],
    questions: [
      { question: 'How is the room?', options: ['Big', 'Small but nice', 'Dirty', 'Empty'], correctIndex: 1, explanation: '第一段说"It is small but nice"。', type: 'detail' },
      { question: 'What does the writer do on the bed?', options: ['Play', 'Study', 'Sleep', 'Eat'], correctIndex: 2, explanation: '第二段说"I sleep on it every night"。', type: 'detail' },
      { question: 'Where are the toys?', options: ['On the bed', 'On the desk', 'On the shelf', 'On the floor'], correctIndex: 2, explanation: '第四段说"My toys are on the shelf"。', type: 'detail' },
      { question: 'What does "clean" mean?', options: ['清洁', '脏', '大', '小'], correctIndex: 0, explanation: '"clean"意思是"清洁、干净"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-08',
    title: 'My Friends',
    category: '社交',
    difficulty: 'easy',
    lexile: 350,
    recommendedGrade: 'G1',
    wordCount: 88,
    newWordRate: 0.07,
    keyNewWords: ['friend', 'play', 'share', 'help', 'kind', 'happy'],
    paragraphs: [
      "I have many friends. They are kind and nice.",
      "We play together every day. We share toys.",
      "When I am sad, my friends help me.",
      "We laugh and smile. We are always happy.",
      "Friends are important. I love my friends."
    ],
    translation: [
      '我有很多朋友，他们很善良很好。',
      '我们每天一起玩，我们分享玩具。',
      '当我难过时，我的朋友帮助我。',
      '我们笑和微笑，我们总是很开心。',
      '朋友很重要，我爱我的朋友。'
    ],
    questions: [
      { question: 'How are the friends?', options: ['Mean', 'Kind and nice', 'Sad', 'Angry'], correctIndex: 1, explanation: '第一段说"They are kind and nice"。', type: 'detail' },
      { question: 'What do friends do together?', options: ['Sleep', 'Play', 'Work', 'Study alone'], correctIndex: 1, explanation: '第二段说"We play together every day"。', type: 'detail' },
      { question: 'What do friends do when I am sad?', options: ['Leave', 'Help me', 'Laugh', 'Play'], correctIndex: 1, explanation: '第三段说"my friends help me"。', type: 'detail' },
      { question: 'What does "share" mean?', options: ['分享', '玩耍', '帮助', '笑'], correctIndex: 0, explanation: '"share"意思是"分享"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-09',
    title: 'The Weather',
    category: '自然',
    difficulty: 'easy',
    lexile: 360,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.06,
    keyNewWords: ['weather', 'sun', 'rain', 'cloud', 'wind', 'warm'],
    paragraphs: [
      "The weather changes every day. Sometimes it is sunny.",
      "When it is sunny, the sky is blue. The sun is bright.",
      "Sometimes it rains. We need umbrellas.",
      "Clouds can be white or gray. They float in the sky.",
      "Wind blows the trees. I like warm weather."
    ],
    translation: [
      '天气每天都在变化，有时是晴天。',
      '当晴天时，天空是蓝色的，太阳很亮。',
      '有时下雨，我们需要雨伞。',
      '云可以是白色或灰色的，它们在天空中漂浮。',
      '风吹动树木，我喜欢温暖的天气。'
    ],
    questions: [
      { question: 'What is the sky when sunny?', options: ['Gray', 'Black', 'Blue', 'Green'], correctIndex: 2, explanation: '第二段说"the sky is blue"。', type: 'detail' },
      { question: 'What do we need when it rains?', options: ['Sunglasses', 'Umbrellas', 'Coats', 'Hats'], correctIndex: 1, explanation: '第三段说"We need umbrellas"。', type: 'detail' },
      { question: 'Where do clouds float?', options: ['On the ground', 'In the water', 'In the sky', 'On trees'], correctIndex: 2, explanation: '第四段说"They float in the sky"。', type: 'detail' },
      { question: 'What does "weather" mean?', options: ['天气', '太阳', '雨', '风'], correctIndex: 0, explanation: '"weather"意思是"天气"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-10',
    title: 'My Toys',
    category: '娱乐',
    difficulty: 'easy',
    lexile: 370,
    recommendedGrade: 'G1',
    wordCount: 82,
    newWordRate: 0.06,
    keyNewWords: ['toy', 'doll', 'car', 'ball', 'play', 'fun'],
    paragraphs: [
      "I have many toys. They are fun to play with.",
      "I have dolls. They are pretty and soft.",
      "I have toy cars. They can move fast.",
      "My favorite toy is a ball. I play with it outside.",
      "Toys make me happy. I love my toys."
    ],
    translation: [
      '我有很多玩具，玩它们很有趣。',
      '我有娃娃，它们很漂亮很软。',
      '我有玩具车，它们可以快速移动。',
      '我最喜欢的玩具是球，我在外面玩它。',
      '玩具让我开心，我爱我的玩具。'
    ],
    questions: [
      { question: 'How are the dolls?', options: ['Hard', 'Pretty and soft', 'Fast', 'Big'], correctIndex: 1, explanation: '第二段说"They are pretty and soft"。', type: 'detail' },
      { question: 'What can toy cars do?', options: ['Fly', 'Move fast', 'Sing', 'Sleep'], correctIndex: 1, explanation: '第三段说"They can move fast"。', type: 'detail' },
      { question: 'Where does the writer play with the ball?', options: ['Inside', 'Outside', 'At school', 'In bed'], correctIndex: 1, explanation: '第四段说"I play with it outside"。', type: 'detail' },
      { question: 'What does "fun" mean?', options: ['有趣', '难过', '生气', '害怕'], correctIndex: 0, explanation: '"fun"意思是"有趣"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-11',
    title: 'My Cat',
    category: '动物',
    difficulty: 'easy',
    lexile: 380,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.07,
    keyNewWords: ['cat', 'kitten', 'fur', 'meow', 'soft', 'sleep'],
    paragraphs: [
      "I have a cat. Her name is Mimi. She is small.",
      "Mimi has soft fur. It is white and orange.",
      "She says meow when she wants food.",
      "Mimi likes to sleep. She sleeps on my bed.",
      "I love my cat. She is my good friend."
    ],
    translation: [
      '我有一只猫，她的名字叫Mimi，她很小。',
      'Mimi有柔软的毛，它是白色和橙色的。',
      '当她想要食物时，她说喵。',
      'Mimi喜欢睡觉，她睡在我的床上。',
      '我爱我的猫，她是我的好朋友。'
    ],
    questions: [
      { question: 'What is the cat\'s name?', options: ['Spot', 'Mimi', 'Tom', 'Jack'], correctIndex: 1, explanation: '第一段说"Her name is Mimi"。', type: 'detail' },
      { question: 'What color is the fur?', options: ['Black', 'White and orange', 'Brown', 'Gray'], correctIndex: 1, explanation: '第二段说"It is white and orange"。', type: 'detail' },
      { question: 'Where does Mimi sleep?', options: ['On the floor', 'On the sofa', 'On my bed', 'Outside'], correctIndex: 2, explanation: '第四段说"She sleeps on my bed"。', type: 'detail' },
      { question: 'What does "fur" mean?', options: ['毛', '尾巴', '耳朵', '眼睛'], correctIndex: 0, explanation: '"fur"意思是"毛"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-12',
    title: 'My Breakfast',
    category: '食物',
    difficulty: 'easy',
    lexile: 390,
    recommendedGrade: 'G1',
    wordCount: 80,
    newWordRate: 0.06,
    keyNewWords: ['breakfast', 'egg', 'milk', 'bread', 'eat', 'morning'],
    paragraphs: [
      "I eat breakfast every morning. It is important.",
      "My mother makes eggs for me. They are tasty.",
      "I drink milk. It is white and good.",
      "I also eat bread with butter. It is yummy.",
      "Breakfast gives me energy. I am ready for school."
    ],
    translation: [
      '我每天早上吃早餐，这很重要。',
      '我的妈妈为我做鸡蛋，它们很美味。',
      '我喝牛奶，它是白色的很好。',
      '我也吃带黄油的面包，它很好吃。',
      '早餐给我能量，我为上学做好准备。'
    ],
    questions: [
      { question: 'When does the writer eat breakfast?', options: ['At night', 'Every morning', 'At lunch', 'In the evening'], correctIndex: 1, explanation: '第一段说"I eat breakfast every morning"。', type: 'detail' },
      { question: 'What does the mother make?', options: ['Bread', 'Milk', 'Eggs', 'Cake'], correctIndex: 2, explanation: '第二段说"My mother makes eggs for me"。', type: 'detail' },
      { question: 'What does breakfast give?', options: ['Sleep', 'Energy', 'Dreams', 'Games'], correctIndex: 1, explanation: '第五段说"Breakfast gives me energy"。', type: 'detail' },
      { question: 'What does "breakfast" mean?', options: ['早餐', '午餐', '晚餐', '零食'], correctIndex: 0, explanation: '"breakfast"意思是"早餐"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-13',
    title: 'My Grandparents',
    category: '家庭',
    difficulty: 'easy',
    lexile: 400,
    recommendedGrade: 'G1',
    wordCount: 88,
    newWordRate: 0.07,
    keyNewWords: ['grandparent', 'grandma', 'grandpa', 'visit', 'love', 'story'],
    paragraphs: [
      "I have grandparents. They are kind and loving.",
      "My grandma cooks good food. She tells me stories.",
      "My grandpa plays with me. He is funny.",
      "I visit them on weekends. We have fun together.",
      "I love my grandparents. They love me too."
    ],
    translation: [
      '我有祖父母，他们很善良很爱我。',
      '我的奶奶做好的食物，她给我讲故事。',
      '我的爷爷和我玩，他很有趣。',
      '我在周末看望他们，我们一起玩得很开心。',
      '我爱我的祖父母，他们也爱我。'
    ],
    questions: [
      { question: 'How are the grandparents?', options: ['Mean', 'Kind and loving', 'Sad', 'Busy'], correctIndex: 1, explanation: '第一段说"They are kind and loving"。', type: 'detail' },
      { question: 'What does grandma do?', options: ['Plays games', 'Cooks food and tells stories', 'Sleeps', 'Works'], correctIndex: 1, explanation: '第二段说"She cooks good food. She tells me stories"。', type: 'detail' },
      { question: 'When does the writer visit them?', options: ['Every day', 'On weekdays', 'On weekends', 'Never'], correctIndex: 2, explanation: '第四段说"I visit them on weekends"。', type: 'detail' },
      { question: 'What does "grandparent" mean?', options: ['祖父母', '父母', '朋友', '老师'], correctIndex: 0, explanation: '"grandparent"意思是"祖父母"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-14',
    title: 'My Books',
    category: '学习',
    difficulty: 'easy',
    lexile: 410,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.06,
    keyNewWords: ['book', 'read', 'story', 'picture', 'learn', 'library'],
    paragraphs: [
      "I love books. I have many books at home.",
      "I read books every day. They have good stories.",
      "Books have pictures too. The pictures are colorful.",
      "I learn new words from books. Reading is fun.",
      "I go to the library to get more books."
    ],
    translation: [
      '我爱书，我在家里有很多书。',
      '我每天读书，它们有好的故事。',
      '书也有图片，图片五颜六色。',
      '我从书中学新词，读书很有趣。',
      '我去图书馆拿更多的书。'
    ],
    questions: [
      { question: 'Where does the writer have books?', options: ['At school', 'At home', 'In the library', 'At friends\' houses'], correctIndex: 1, explanation: '第一段说"I have many books at home"。', type: 'detail' },
      { question: 'What do books have?', options: ['Only words', 'Good stories and pictures', 'Only games', 'Nothing'], correctIndex: 1, explanation: '第二段和第三段说"They have good stories"和"Books have pictures too"。', type: 'detail' },
      { question: 'Where does the writer go to get more books?', options: ['Store', 'School', 'Library', 'Friend\'s house'], correctIndex: 2, explanation: '第五段说"I go to the library to get more books"。', type: 'detail' },
      { question: 'What does "read" mean?', options: ['读书', '写字', '画画', '玩耍'], correctIndex: 0, explanation: '"read"意思是"读书"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-15',
    title: 'My Park',
    category: '户外',
    difficulty: 'easy',
    lexile: 420,
    recommendedGrade: 'G1',
    wordCount: 90,
    newWordRate: 0.07,
    keyNewWords: ['park', 'play', 'slide', 'swing', 'grass', 'tree'],
    paragraphs: [
      "I like to go to the park. It is near my home.",
      "There are slides and swings. I play on them.",
      "The park has green grass. It is soft.",
      "Big trees are in the park. Birds sing in the trees.",
      "I run and jump. The park is fun."
    ],
    translation: [
      '我喜欢去公园，它在我的家附近。',
      '有滑梯和秋千，我在上面玩。',
      '公园有绿色的草地，它很软。',
      '公园里有大树，鸟儿在树上唱歌。',
      '我跑和跳，公园很有趣。'
    ],
    questions: [
      { question: 'Where is the park?', options: ['Far away', 'Near my home', 'At school', 'In another city'], correctIndex: 1, explanation: '第一段说"It is near my home"。', type: 'detail' },
      { question: 'What does the writer play on?', options: ['Trees', 'Slides and swings', 'Birds', 'Cars'], correctIndex: 1, explanation: '第二段说"I play on them"。', type: 'detail' },
      { question: 'What color is the grass?', options: ['Blue', 'Yellow', 'Green', 'Red'], correctIndex: 2, explanation: '第三段说"The park has green grass"。', type: 'detail' },
      { question: 'What does "park" mean?', options: ['公园', '学校', '家', '商店'], correctIndex: 0, explanation: '"park"意思是"公园"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-16',
    title: 'My Colors',
    category: '学习',
    difficulty: 'easy',
    lexile: 430,
    recommendedGrade: 'G1',
    wordCount: 82,
    newWordRate: 0.06,
    keyNewWords: ['color', 'red', 'blue', 'yellow', 'green', 'bright'],
    paragraphs: [
      "I know many colors. Colors are beautiful.",
      "Red is like an apple. It is bright.",
      "Blue is like the sky. It is calm.",
      "Yellow is like the sun. It is warm.",
      "Green is like grass. I love all colors."
    ],
    translation: [
      '我知道很多颜色，颜色很漂亮。',
      '红色像苹果，它很亮。',
      '蓝色像天空，它很平静。',
      '黄色像太阳，它很温暖。',
      '绿色像草地，我爱所有的颜色。'
    ],
    questions: [
      { question: 'What is red like?', options: ['Sky', 'Sun', 'Apple', 'Grass'], correctIndex: 2, explanation: '第二段说"Red is like an apple"。', type: 'detail' },
      { question: 'What is blue like?', options: ['Apple', 'Sky', 'Sun', 'Grass'], correctIndex: 1, explanation: '第三段说"Blue is like the sky"。', type: 'detail' },
      { question: 'What is yellow like?', options: ['Apple', 'Sky', 'Sun', 'Grass'], correctIndex: 2, explanation: '第四段说"Yellow is like the sun"。', type: 'detail' },
      { question: 'What does "color" mean?', options: ['颜色', '形状', '大小', '声音'], correctIndex: 0, explanation: '"color"意思是"颜色"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-17',
    title: 'My Clothes',
    category: '生活',
    difficulty: 'easy',
    lexile: 440,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.07,
    keyNewWords: ['clothes', 'shirt', 'pants', 'dress', 'wear', 'clean'],
    paragraphs: [
      "I have many clothes. I wear them every day.",
      "I have shirts. They are comfortable.",
      "I have pants. I wear them to school.",
      "I have a dress for parties. It is pretty.",
      "I keep my clothes clean. I like nice clothes."
    ],
    translation: [
      '我有很多衣服，我每天都穿。',
      '我有衬衫，它们很舒适。',
      '我有裤子，我穿它们去学校。',
      '我有一件派对穿的裙子，它很漂亮。',
      '我保持我的衣服清洁，我喜欢好的衣服。'
    ],
    questions: [
      { question: 'When does the writer wear clothes?', options: ['Never', 'Every day', 'Only on weekends', 'Only at school'], correctIndex: 1, explanation: '第一段说"I wear them every day"。', type: 'detail' },
      { question: 'How are the shirts?', options: ['Tight', 'Comfortable', 'Dirty', 'Old'], correctIndex: 1, explanation: '第二段说"They are comfortable"。', type: 'detail' },
      { question: 'Where does the writer wear pants?', options: ['At home', 'To school', 'At parties', 'In bed'], correctIndex: 1, explanation: '第三段说"I wear them to school"。', type: 'detail' },
      { question: 'What does "clothes" mean?', options: ['衣服', '鞋子', '帽子', '袜子'], correctIndex: 0, explanation: '"clothes"意思是"衣服"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-18',
    title: 'My Numbers',
    category: '学习',
    difficulty: 'easy',
    lexile: 450,
    recommendedGrade: 'G1',
    wordCount: 80,
    newWordRate: 0.06,
    keyNewWords: ['number', 'count', 'one', 'two', 'three', 'math'],
    paragraphs: [
      "I can count numbers. Numbers are useful.",
      "One is the first number. It is small.",
      "Two comes after one. I have two hands.",
      "Three comes after two. I have three pencils.",
      "I learn math with numbers. Numbers are fun."
    ],
    translation: [
      '我可以数数字，数字很有用。',
      '一是第一个数字，它很小。',
      '二在一后面，我有两只手。',
      '三在二后面，我有三支铅笔。',
      '我用数字学数学，数字很有趣。'
    ],
    questions: [
      { question: 'What can the writer do?', options: ['Sing', 'Count numbers', 'Dance', 'Sleep'], correctIndex: 1, explanation: '第一段说"I can count numbers"。', type: 'detail' },
      { question: 'What is the first number?', options: ['Two', 'Three', 'One', 'Four'], correctIndex: 2, explanation: '第二段说"One is the first number"。', type: 'detail' },
      { question: 'How many hands does the writer have?', options: ['One', 'Two', 'Three', 'Four'], correctIndex: 1, explanation: '第三段说"I have two hands"。', type: 'detail' },
      { question: 'What does "number" mean?', options: ['数字', '字母', '颜色', '形状'], correctIndex: 0, explanation: '"number"意思是"数字"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-19',
    title: 'My Music',
    category: '艺术',
    difficulty: 'easy',
    lexile: 460,
    recommendedGrade: 'G1',
    wordCount: 85,
    newWordRate: 0.07,
    keyNewWords: ['music', 'song', 'sing', 'dance', 'listen', 'happy'],
    paragraphs: [
      "I love music. Music makes me happy.",
      "I listen to songs. They are beautiful.",
      "I sing songs too. My voice is sweet.",
      "I dance to music. It is fun.",
      "Music is everywhere. I love music time."
    ],
    translation: [
      '我爱音乐，音乐让我开心。',
      '我听歌曲，它们很漂亮。',
      '我也唱歌，我的声音很甜美。',
      '我跟着音乐跳舞，这很有趣。',
      '音乐无处不在，我爱音乐时间。'
    ],
    questions: [
      { question: 'What does music make the writer?', options: ['Sad', 'Angry', 'Happy', 'Tired'], correctIndex: 2, explanation: '第一段说"Music makes me happy"。', type: 'detail' },
      { question: 'What does the writer do with songs?', options: ['Write', 'Listen', 'Draw', 'Eat'], correctIndex: 1, explanation: '第二段说"I listen to songs"。', type: 'detail' },
      { question: 'What does the writer do to music?', options: ['Sleep', 'Eat', 'Dance', 'Read'], correctIndex: 2, explanation: '第四段说"I dance to music"。', type: 'detail' },
      { question: 'What does "music" mean?', options: ['音乐', '画画', '读书', '写字'], correctIndex: 0, explanation: '"music"意思是"音乐"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g1-20',
    title: 'My Day',
    category: '生活',
    difficulty: 'easy',
    lexile: 470,
    recommendedGrade: 'G1',
    wordCount: 90,
    newWordRate: 0.07,
    keyNewWords: ['day', 'morning', 'afternoon', 'night', 'sleep', 'wake'],
    paragraphs: [
      "My day is busy. I do many things.",
      "In the morning, I wake up early. I eat breakfast.",
      "In the afternoon, I go to school. I learn and play.",
      "In the evening, I eat dinner with my family.",
      "At night, I sleep. I have a good day."
    ],
    translation: [
      '我的一天很忙，我做很多事情。',
      '在早上，我早起，我吃早餐。',
      '在下午，我去学校，我学习和玩。',
      '在晚上，我和家人吃晚餐。',
      '在晚上，我睡觉，我有一个美好的一天。'
    ],
    questions: [
      { question: 'How is the day?', options: ['Empty', 'Busy', 'Sad', 'Long'], correctIndex: 1, explanation: '第一段说"My day is busy"。', type: 'detail' },
      { question: 'What does the writer do in the morning?', options: ['Sleep', 'Wake up early', 'Go to school', 'Eat dinner'], correctIndex: 1, explanation: '第二段说"In the morning, I wake up early"。', type: 'detail' },
      { question: 'What does the writer do at night?', options: ['Eat', 'Play', 'Sleep', 'Study'], correctIndex: 2, explanation: '第五段说"At night, I sleep"。', type: 'detail' },
      { question: 'What does "morning" mean?', options: ['早上', '下午', '晚上', '夜晚'], correctIndex: 0, explanation: '"morning"意思是"早上"。', type: 'word-meaning' }
    ]
  }
];