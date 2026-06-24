import type { ReadingArticle } from '../articlesData';

// 4年级文章 Part 1 - Easy-Medium难度 (10篇)
export const grade4Articles1: ReadingArticle[] = [
  {
    id: 'art-g4-01',
    title: 'A Trip to the Beach',
    category: '户外活动',
    difficulty: 'medium',
    lexile: 550,
    recommendedGrade: 'G4',
    wordCount: 145,
    newWordRate: 0.10,
    keyNewWords: ['beach', 'sunscreen', 'sandcastle', 'wave', 'seashell', 'horizon'],
    paragraphs: [
      "Last summer, my family went to the beach for vacation. It was a sunny day with blue sky.",
      "We arrived early in the morning. The beach was not crowded yet. We found a good spot near the water.",
      "First, we put on sunscreen to protect our skin. Then we ran into the ocean. The water was cool and refreshing.",
      "My brother and I built a big sandcastle. We used buckets and shovels. We decorated it with seashells.",
      "At noon, we had a picnic on the beach. We ate sandwiches, fruits, and drank juice. The food tasted better outdoors.",
      "In the afternoon, I collected seashells along the shore. I found many beautiful ones in different colors and shapes.",
      "We watched the sunset before leaving. The sky turned orange and pink. It was a perfect day!"
    ],
    translation: [
      '去年夏天，我们一家去海边度假。那是一个阳光明媚的日子，天空湛蓝。',
      '我们一大早就到了。海滩还不拥挤。我们在水边找到了一个好位置。',
      '首先，我们涂了防晒霜保护皮肤。然后我们跑进大海。海水凉爽清新。',
      '我和弟弟建了一个大沙堡。我们用水桶和铲子。我们用贝壳装饰它。',
      '中午，我们在海滩上野餐。我们吃三明治、水果，喝果汁。户外食物味道更好。',
      '下午，我沿着海岸捡贝壳。我找到了许多不同颜色和形状的漂亮贝壳。',
      '离开前我们看了日落。天空变成了橙色和粉色。这是完美的一天！'
    ],
    questions: [
      { question: 'When did they arrive at the beach?', options: ['At noon', 'In the afternoon', 'Early in the morning', 'In the evening'], correctIndex: 2, explanation: '第二段说"We arrived early in the morning"。', type: 'detail' },
      { question: 'Why did they put on sunscreen?', options: ['To look beautiful', 'To protect their skin', 'To swim faster', 'To stay warm'], correctIndex: 1, explanation: '第三段说"We put on sunscreen to protect our skin"。', type: 'detail' },
      { question: 'What did they use to decorate the sandcastle?', options: ['Flags', 'Flowers', 'Seashells', 'Stones'], correctIndex: 2, explanation: '第四段说"We decorated it with seashells"。', type: 'detail' },
      { question: 'What does "horizon" mean?', options: ['地平线', '海浪', '沙滩', '天空'], correctIndex: 0, explanation: '"horizon"意思是"地平线"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-02',
    title: 'The School Play',
    category: '学校生活',
    difficulty: 'medium',
    lexile: 560,
    recommendedGrade: 'G4',
    wordCount: 150,
    newWordRate: 0.10,
    keyNewWords: ['play', 'rehearse', 'costume', 'stage', 'audience', 'applause'],
    paragraphs: [
      "Our class performed a play at school last month. I was chosen to play the main character.",
      "We practiced for three weeks. Every day after school, we rehearsed our lines and movements on stage.",
      "My costume was a beautiful dress. My mother made it for me. I felt like a princess.",
      "On the day of the play, many parents and teachers came to watch. The auditorium was full.",
      "When I walked onto the stage, I was nervous. But I remembered my lines and spoke clearly.",
      "The audience laughed at the funny parts and clapped at the end. I felt proud.",
      "Performing in a play was a wonderful experience. I learned to be brave and confident."
    ],
    translation: [
      '上个月我们班在学校表演了一部戏剧。我被选中扮演主角。',
      '我们练习了三周。每天放学后，我们在舞台上排练台词和动作。',
      '我的服装是一件漂亮的裙子。我妈妈为我做的。我感觉像个公主。',
      '演出那天，很多家长和老师来观看。礼堂坐满了人。',
      '当我走上舞台时，我很紧张。但我记住了台词，说得很清楚。',
      '观众在有趣的部分大笑，结束时鼓掌。我感到很自豪。',
      '在戏剧中表演是一次美好的经历。我学会了勇敢和自信。'
    ],
    questions: [
      { question: 'How long did they practice?', options: ['One week', 'Two weeks', 'Three weeks', 'Four weeks'], correctIndex: 2, explanation: '第二段说"We practiced for three weeks"。', type: 'detail' },
      { question: 'Who made the costume?', options: ['Teacher', 'Mother', 'Friend', 'Store'], correctIndex: 1, explanation: '第三段说"My mother made it for me"。', type: 'detail' },
      { question: 'How did the writer feel on stage?', options: ['Happy', 'Sad', 'Nervous', 'Angry'], correctIndex: 2, explanation: '第五段说"When I walked onto the stage, I was nervous"。', type: 'detail' },
      { question: 'What does "applause" mean?', options: ['掌声', '笑声', '哭声', '叫声'], correctIndex: 0, explanation: '"applause"意思是"掌声"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-03',
    title: 'Learning to Swim',
    category: '运动',
    difficulty: 'medium',
    lexile: 540,
    recommendedGrade: 'G4',
    wordCount: 140,
    newWordRate: 0.09,
    keyNewWords: ['swim', 'pool', 'instructor', 'float', 'stroke', 'practice'],
    paragraphs: [
      "Last summer, I learned to swim. My parents signed me up for swimming lessons.",
      "The swimming pool was big and clean. There were many children learning to swim.",
      "My instructor was kind and patient. He taught us how to float first.",
      "I was afraid at first. The water seemed deep. But the instructor helped me.",
      "Slowly, I learned to kick my legs and move my arms. I practiced every day.",
      "After two weeks, I could swim across the pool. I was so happy!",
      "Swimming is fun and healthy. Now I go swimming every weekend."
    ],
    translation: [
      '去年夏天，我学会了游泳。我父母给我报名了游泳课程。',
      '游泳池很大很干净。有很多孩子在学游泳。',
      '我的教练很善良耐心。他先教我们如何漂浮。',
      '起初我很害怕。水看起来很深。但教练帮助了我。',
      '慢慢地，我学会了踢腿和划臂。我每天练习。',
      '两周后，我可以游过游泳池。我太高兴了！',
      '游泳既有趣又健康。现在我每个周末都去游泳。'
    ],
    questions: [
      { question: 'Where did the writer learn to swim?', options: ['In the ocean', 'In a swimming pool', 'In a river', 'In a lake'], correctIndex: 1, explanation: '第二段说"The swimming pool was big and clean"。', type: 'detail' },
      { question: 'What did the instructor teach first?', options: ['How to dive', 'How to float', 'How to swim fast', 'How to jump'], correctIndex: 1, explanation: '第三段说"He taught us how to float first"。', type: 'detail' },
      { question: 'How long did it take to swim across the pool?', options: ['One week', 'Two weeks', 'Three weeks', 'One month'], correctIndex: 1, explanation: '第六段说"After two weeks, I could swim across the pool"。', type: 'detail' },
      { question: 'What does "instructor" mean?', options: ['教练', '学生', '家长', '朋友'], correctIndex: 0, explanation: '"instructor"意思是"教练、指导员"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-04',
    title: 'My Favorite Book',
    category: '阅读',
    difficulty: 'medium',
    lexile: 530,
    recommendedGrade: 'G4',
    wordCount: 135,
    newWordRate: 0.09,
    keyNewWords: ['book', 'story', 'character', 'adventure', 'imagine', 'library'],
    paragraphs: [
      "I love reading books. My favorite book is 'The Magic Tree House'.",
      "The story is about two children, Jack and Annie. They find a magic tree house.",
      "The tree house can take them to different places and times. They go on amazing adventures.",
      "In one story, they go to ancient Egypt. They see pyramids and meet a pharaoh.",
      "In another story, they go to the moon. They wear spacesuits and walk on the moon.",
      "I imagine I am with them on their adventures. Reading makes me feel excited.",
      "I borrow books from the library every week. Reading is my favorite hobby."
    ],
    translation: [
      '我喜欢读书。我最喜欢的书是《神奇树屋》。',
      '故事是关于两个孩子，Jack和Annie。他们发现了一个神奇的树屋。',
      '树屋可以带他们去不同的地方和时间。他们经历精彩的冒险。',
      '在一个故事中，他们去了古埃及。他们看到金字塔，遇见了法老。',
      '在另一个故事中，他们去了月球。他们穿宇航服，在月球上行走。',
      '我想象我和他们一起冒险。阅读让我感到兴奋。',
      '我每周从图书馆借书。阅读是我最喜欢的爱好。'
    ],
    questions: [
      { question: 'What is the favorite book?', options: ['Harry Potter', 'The Magic Tree House', 'Alice in Wonderland', 'Peter Pan'], correctIndex: 1, explanation: '第一段说"My favorite book is \'The Magic Tree House\'"。', type: 'detail' },
      { question: 'Who are the main characters?', options: ['Tom and Mary', 'Jack and Annie', 'John and Lisa', 'Mike and Sarah'], correctIndex: 1, explanation: '第二段说"The story is about two children, Jack and Annie"。', type: 'detail' },
      { question: 'Where do they go in one story?', options: ['China', 'Ancient Egypt', 'Australia', 'Canada'], correctIndex: 1, explanation: '第四段说"In one story, they go to ancient Egypt"。', type: 'detail' },
      { question: 'What does "adventure" mean?', options: ['冒险', '故事', '旅行', '游戏'], correctIndex: 0, explanation: '"adventure"意思是"冒险"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-05',
    title: 'Helping the Environment',
    category: '环保',
    difficulty: 'medium',
    lexile: 570,
    recommendedGrade: 'G4',
    wordCount: 155,
    newWordRate: 0.10,
    keyNewWords: ['environment', 'recycle', 'plastic', 'pollution', 'protect', 'nature'],
    paragraphs: [
      "Our planet needs our help. There are many environmental problems today.",
      "Pollution is a big problem. Cars and factories make the air dirty.",
      "Plastic waste is another problem. Plastic bottles and bags harm animals and nature.",
      "We can help the environment. First, we should recycle paper, plastic, and glass.",
      "Second, we should use less plastic. We can bring our own bags to the store.",
      "Third, we should save water and electricity. Turn off lights when we leave a room.",
      "Fourth, we can plant trees. Trees clean the air and give us oxygen.",
      "Small actions can make a big difference. Let's protect our planet together!"
    ],
    translation: [
      '我们的星球需要我们的帮助。今天有很多环境问题。',
      '污染是一个大问题。汽车和工厂让空气变脏。',
      '塑料垃圾是另一个问题。塑料瓶和袋子伤害动物和自然。',
      '我们可以帮助环境。首先，我们应该回收纸张、塑料和玻璃。',
      '其次，我们应该少用塑料。我们可以自带袋子去商店。',
      '第三，我们应该节约水和电。离开房间时关灯。',
      '第四，我们可以种树。树木净化空气，给我们氧气。',
      '小行动可以带来大改变。让我们一起保护我们的星球！'
    ],
    questions: [
      { question: 'What makes the air dirty?', options: ['Trees', 'Cars and factories', 'Water', 'Animals'], correctIndex: 1, explanation: '第二段说"Cars and factories make the air dirty"。', type: 'detail' },
      { question: 'What should we recycle?', options: ['Food', 'Paper, plastic, and glass', 'Clothes', 'Toys'], correctIndex: 1, explanation: '第四段说"we should recycle paper, plastic, and glass"。', type: 'detail' },
      { question: 'Why should we plant trees?', options: ['They are beautiful', 'They clean the air', 'They give fruit', 'They are tall'], correctIndex: 1, explanation: '第七段说"Trees clean the air and give us oxygen"。', type: 'detail' },
      { question: 'What does "pollution" mean?', options: ['污染', '清洁', '美丽', '自然'], correctIndex: 0, explanation: '"pollution"意思是"污染"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-06',
    title: 'A Visit to the Museum',
    category: '文化',
    difficulty: 'medium',
    lexile: 580,
    recommendedGrade: 'G4',
    wordCount: 160,
    newWordRate: 0.10,
    keyNewWords: ['museum', 'exhibit', 'ancient', 'artifact', 'history', 'guide'],
    paragraphs: [
      "Last weekend, my class visited the history museum. It was an exciting trip.",
      "The museum was big. There were many exhibits about different times and places.",
      "We saw ancient artifacts from Egypt. There were mummies and beautiful jewelry.",
      "We also saw dinosaur bones. They were huge! The dinosaurs lived millions of years ago.",
      "Our guide told us interesting stories about each exhibit. I learned a lot.",
      "My favorite part was the science exhibit. I saw how machines work.",
      "After the visit, we wrote reports about what we learned. It was a great day.",
      "Museums are wonderful places to learn about history and science."
    ],
    translation: [
      '上周末，我们班参观了历史博物馆。这是一次令人兴奋的旅行。',
      '博物馆很大。有很多关于不同时代和地方的展览。',
      '我们看到了来自埃及的古代文物。有木乃伊和漂亮的珠宝。',
      '我们也看到了恐龙骨头。它们很大！恐龙生活在数百万年前。',
      '我们的导游给我们讲了关于每个展览的有趣故事。我学到了很多。',
      '我最喜欢的部分是科学展览。我看到了机器是如何工作的。',
      '参观后，我们写了关于所学内容的报告。这是美好的一天。',
      '博物馆是学习历史和科学的绝佳地方。'
    ],
    questions: [
      { question: 'What did they see from Egypt?', options: ['Dinosaur bones', 'Mummies and jewelry', 'Modern art', 'Spaceships'], correctIndex: 1, explanation: '第三段说"We saw ancient artifacts from Egypt. There were mummies and beautiful jewelry"。', type: 'detail' },
      { question: 'When did dinosaurs live?', options: ['Thousands of years ago', 'Millions of years ago', 'Last year', 'Today'], correctIndex: 1, explanation: '第四段说"The dinosaurs lived millions of years ago"。', type: 'detail' },
      { question: 'What was the favorite part?', options: ['Egypt exhibit', 'Dinosaur exhibit', 'Science exhibit', 'Art exhibit'], correctIndex: 2, explanation: '第六段说"My favorite part was the science exhibit"。', type: 'detail' },
      { question: 'What does "artifact" mean?', options: ['文物', '建筑', '绘画', '雕塑'], correctIndex: 0, explanation: '"artifact"意思是"文物、手工艺品"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-07',
    title: 'My New Pet',
    category: '动物',
    difficulty: 'medium',
    lexile: 520,
    recommendedGrade: 'G4',
    wordCount: 130,
    newWordRate: 0.09,
    keyNewWords: ['pet', 'hamster', 'cage', 'feed', 'care', 'responsibility'],
    paragraphs: [
      "Last month, I got a new pet. It's a hamster named Fluffy.",
      "Fluffy is small and cute. He has soft fur and big eyes.",
      "I keep Fluffy in a cage in my room. The cage has a wheel for him to run on.",
      "Every day, I feed Fluffy seeds and vegetables. I also give him fresh water.",
      "I clean his cage once a week. Keeping a pet takes responsibility.",
      "Fluffy likes to sleep during the day. He is active at night.",
      "I love watching him run on his wheel. He is so funny!",
      "Having a pet teaches me to care for others. I am happy with Fluffy."
    ],
    translation: [
      '上个月，我得到了一个新宠物。它是一只叫Fluffy的仓鼠。',
      'Fluffy又小又可爱。他有柔软的毛和大眼睛。',
      '我把Fluffy放在我房间的一个笼子里。笼子里有一个轮子让他跑。',
      '每天，我给Fluffy喂种子和蔬菜。我也给他新鲜的水。',
      '我每周清理一次他的笼子。养宠物需要责任感。',
      'Fluffy喜欢白天睡觉。他在晚上很活跃。',
      '我喜欢看他跑轮子。他太有趣了！',
      '养宠物教会我关心他人。我和Fluffy在一起很快乐。'
    ],
    questions: [
      { question: 'What kind of pet does the writer have?', options: ['Dog', 'Cat', 'Hamster', 'Fish'], correctIndex: 2, explanation: '第一段说"It\'s a hamster named Fluffy"。', type: 'detail' },
      { question: 'What does the writer feed Fluffy?', options: ['Meat', 'Seeds and vegetables', 'Fish', 'Bread'], correctIndex: 1, explanation: '第四段说"I feed Fluffy seeds and vegetables"。', type: 'detail' },
      { question: 'When is Fluffy active?', options: ['During the day', 'At night', 'All day', 'Never'], correctIndex: 1, explanation: '第六段说"He is active at night"。', type: 'detail' },
      { question: 'What does "responsibility" mean?', options: ['责任', '游戏', '快乐', '玩具'], correctIndex: 0, explanation: '"responsibility"意思是"责任"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-08',
    title: 'The Science Experiment',
    category: '科学',
    difficulty: 'medium',
    lexile: 590,
    recommendedGrade: 'G4',
    wordCount: 165,
    newWordRate: 0.10,
    keyNewWords: ['experiment', 'hypothesis', 'result', 'observe', 'conclusion', 'science'],
    paragraphs: [
      "In science class, we did an interesting experiment. We wanted to see how plants grow.",
      "First, we made a hypothesis. We thought plants need sunlight and water to grow.",
      "We planted seeds in three pots. We put them in different places.",
      "Pot A was in the sunlight. We gave it water every day.",
      "Pot B was in a dark box. We also gave it water every day.",
      "Pot C was in the sunlight. But we did not give it water.",
      "After two weeks, we observed the results. Pot A grew tall and green.",
      "Pot B grew but was yellow and weak. Pot C did not grow at all.",
      "Our conclusion was that plants need both sunlight and water to grow well.",
      "Science experiments help us understand the world."
    ],
    translation: [
      '在科学课上，我们做了一个有趣的实验。我们想看看植物如何生长。',
      '首先，我们提出了假设。我们认为植物需要阳光和水才能生长。',
      '我们在三个盆里种了种子。我们把它们放在不同的地方。',
      '盆A放在阳光下。我们每天给它浇水。',
      '盆B放在黑暗的盒子里。我们也每天给它浇水。',
      '盆C放在阳光下。但我们不给它浇水。',
      '两周后，我们观察了结果。盆A长得又高又绿。',
      '盆B长了但呈黄色且虚弱。盆C完全没有生长。',
      '我们的结论是植物需要阳光和水才能长得好。',
      '科学实验帮助我们理解世界。'
    ],
    questions: [
      { question: 'What was the hypothesis?', options: ['Plants need only water', 'Plants need only sunlight', 'Plants need sunlight and water', 'Plants need nothing'], correctIndex: 2, explanation: '第二段说"We thought plants need sunlight and water to grow"。', type: 'detail' },
      { question: 'Where was Pot B?', options: ['In the sunlight', 'In a dark box', 'Outside', 'In water'], correctIndex: 1, explanation: '第五段说"Pot B was in a dark box"。', type: 'detail' },
      { question: 'What happened to Pot C?', options: ['It grew tall', 'It grew yellow', 'It did not grow at all', 'It grew green'], correctIndex: 2, explanation: '第八段说"Pot C did not grow at all"。', type: 'detail' },
      { question: 'What does "hypothesis" mean?', options: ['假设', '结果', '结论', '观察'], correctIndex: 0, explanation: '"hypothesis"意思是"假设"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-09',
    title: 'Making a Pizza',
    category: '食物',
    difficulty: 'medium',
    lexile: 510,
    recommendedGrade: 'G4',
    wordCount: 125,
    newWordRate: 0.09,
    keyNewWords: ['pizza', 'ingredient', 'dough', 'cheese', 'bake', 'delicious'],
    paragraphs: [
      "Yesterday, I made a pizza with my mom. It was fun!",
      "First, we made the dough. We mixed flour, water, and yeast.",
      "Then we rolled the dough into a round shape. It looked like a big circle.",
      "Next, we added ingredients. We put tomato sauce on the dough.",
      "We added cheese, mushrooms, and peppers. My favorite part was adding cheese.",
      "Mom put the pizza in the oven. We baked it for 20 minutes.",
      "When the pizza was ready, it smelled delicious. The cheese was melted and golden.",
      "We ate the pizza together. It tasted wonderful!",
      "Making food at home is fun and healthy."
    ],
    translation: [
      '昨天，我和妈妈做了一个披萨。很有趣！',
      '首先，我们做了面团。我们混合面粉、水和酵母。',
      '然后我们把面团擀成圆形。它看起来像一个大圆圈。',
      '接下来，我们添加配料。我们在面团上放番茄酱。',
      '我们加了奶酪、蘑菇和辣椒。我最喜欢的部分是加奶酪。',
      '妈妈把披萨放进烤箱。我们烤了20分钟。',
      '披萨准备好时，闻起来很美味。奶酪融化并呈金黄色。',
      '我们一起吃披萨。味道太棒了！',
      '在家做饭既有趣又健康。'
    ],
    questions: [
      { question: 'What did they make first?', options: ['The sauce', 'The dough', 'The cheese', 'The toppings'], correctIndex: 1, explanation: '第二段说"First, we made the dough"。', type: 'detail' },
      { question: 'What shape was the dough?', options: ['Square', 'Triangle', 'Round', 'Star'], correctIndex: 2, explanation: '第三段说"we rolled the dough into a round shape"。', type: 'detail' },
      { question: 'How long did they bake the pizza?', options: ['10 minutes', '15 minutes', '20 minutes', '30 minutes'], correctIndex: 2, explanation: '第六段说"We baked it for 20 minutes"。', type: 'detail' },
      { question: 'What does "ingredient" mean?', options: ['配料', '工具', '盘子', '烤箱'], correctIndex: 0, explanation: '"ingredient"意思是"配料、成分"。', type: 'word-meaning' }
    ]
  },
  {
    id: 'art-g4-10',
    title: 'The Camping Trip',
    category: '户外活动',
    difficulty: 'medium',
    lexile: 600,
    recommendedGrade: 'G4',
    wordCount: 170,
    newWordRate: 0.10,
    keyNewWords: ['camp', 'tent', 'fire', 'nature', 'hike', 'stars'],
    paragraphs: [
      "Last summer, my family went camping in the mountains. It was an exciting adventure.",
      "We drove to a beautiful campsite near a lake. The air was fresh and clean.",
      "First, we set up our tent. It was big enough for four people.",
      "Then we collected wood and made a campfire. We sat around the fire and told stories.",
      "Mom cooked dinner on the fire. We had hot soup and grilled meat.",
      "After dinner, we went for a hike. We saw many birds and squirrels.",
      "At night, we looked at the stars. There were so many stars in the sky!",
      "We slept in the tent. It was quiet and peaceful.",
      "In the morning, we had breakfast outside. The food tasted better in nature.",
      "Camping is a great way to enjoy nature with family."
    ],
    translation: [
      '去年夏天，我们一家去山里露营。这是一次令人兴奋的冒险。',
      '我们开车到一个靠近湖泊的美丽营地。空气清新干净。',
      '首先，我们搭起帐篷。它足够容纳四个人。',
      '然后我们收集木头，生起篝火。我们围坐在火边讲故事。',
      '妈妈在火上做饭。我们喝了热汤和烤肉。',
      '晚饭后，我们去徒步旅行。我们看到了很多鸟和松鼠。',
      '晚上，我们看星星。天空中有那么多星星！',
      '我们在帐篷里睡觉。安静而平和。',
      '早上，我们在外面吃早餐。在大自然中食物味道更好。',
      '露营是与家人享受大自然的好方式。'
    ],
    questions: [
      { question: 'Where did they camp?', options: ['In the city', 'In the mountains', 'At home', 'In a hotel'], correctIndex: 1, explanation: '第一段说"my family went camping in the mountains"。', type: 'detail' },
      { question: 'What did they make after setting up the tent?', options: ['A bed', 'A campfire', 'A boat', 'A house'], correctIndex: 1, explanation: '第四段说"we collected wood and made a campfire"。', type: 'detail' },
      { question: 'What did they see during the hike?', options: ['Fish and frogs', 'Birds and squirrels', 'Dogs and cats', 'Cows and horses'], correctIndex: 1, explanation: '第六段说"We saw many birds and squirrels"。', type: 'detail' },
      { question: 'What does "hike" mean?', options: ['徒步旅行', '开车', '游泳', '跑步'], correctIndex: 0, explanation: '"hike"意思是"徒步旅行"。', type: 'word-meaning' }
    ]
  }
];