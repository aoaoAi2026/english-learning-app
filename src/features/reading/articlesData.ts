export interface ReadingQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  type: 'main-idea' | 'detail' | 'inference' | 'word-meaning'
}

export interface ReadingArticle {
  id: string
  title: string
  paragraphs: string[]
  translation: string[]
  lexile: number
  recommendedGrade: string
  wordCount: number
  newWordRate: number
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
  questions: ReadingQuestion[]
  keyNewWords: string[]
}

export const READING_ARTICLES: ReadingArticle[] = [
  {
    id: 'art-a1',
    title: 'A Happy Day at the Zoo',
    category: '故事 / 动物园',
    difficulty: 'easy',
    lexile: 320,
    recommendedGrade: 'G3',
    wordCount: 112,
    newWordRate: 0.08,
    keyNewWords: ['zoo', 'monkey', 'banana', 'elephant', 'excited', 'parent'],
    paragraphs: [
      "Last Saturday, Tom went to the zoo with his parents. They woke up early and took a bus to the zoo. When they arrived, the sun was shining brightly.",
      "First, they visited the monkeys. The monkeys were jumping up and down. They loved bananas. Tom gave a banana to a small monkey, and it ate it fast.",
      "Next, they saw a big elephant. It had a long nose and big ears. It was drinking water from a pool. Tom felt very excited. After that, they had sandwiches for lunch.",
      "In the afternoon, they watched a bird show. Many colorful birds flew around. Tom took lots of photos. Before leaving, he bought a small toy monkey from the shop. It was a happy day."
    ],
    translation: [
      '上周六，汤姆和父母一起去了动物园。他们很早就起床，然后坐公共汽车去动物园。当他们到达时，阳光灿烂。',
      '首先，他们去看了猴子。猴子们跳来跳去，非常喜欢吃香蕉。汤姆给一只小猴子一根香蕉，它很快就吃完了。',
      '接着，他们看到一头大象。大象有长长的鼻子和大大的耳朵，正在水池里喝水。汤姆非常兴奋。之后，他们吃了三明治当午餐。',
      '下午，他们看了一场鸟类表演。许多五颜六色的鸟飞来飞去。汤姆拍了很多照片。离开前，他从商店买了一只小玩具猴子。这是非常开心的一天。'
    ],
    questions: [
      {
        question: 'What is the main idea of the story?',
        options: ['Tom hates animals', 'Tom had a happy day at the zoo', 'Tom goes to school every day', 'Tom does not like bananas'],
        correctIndex: 1,
        explanation: '全文描述了汤姆在动物园度过的一天，标题也直接说明了是"快乐的一天"。',
        type: 'main-idea'
      },
      {
        question: 'Who did Tom go to the zoo with?',
        options: ['His friends', 'His teacher', 'His parents', 'Nobody'],
        correctIndex: 2,
        explanation: '第一段第一句提到"Tom went to the zoo with his parents"。',
        type: 'detail'
      },
      {
        question: 'What can we learn from the story?',
        options: ['Tom was sick all day', 'Tom did not like the zoo', 'Tom enjoyed the visit very much', 'Tom lives in the zoo'],
        correctIndex: 2,
        explanation: '文中多次提到"excited"、"happy day"等词，可以推断汤姆非常喜欢这次旅行。',
        type: 'inference'
      },
      {
        question: 'In the sentence "They woke up early", what does "woke up" mean in Chinese?',
        options: ['睡觉', '醒来', '吃饭', '跑步'],
        correctIndex: 1,
        explanation: '"woke up" 是"wake up"的过去式，意思是"醒来/起床"。',
        type: 'word-meaning'
      }
    ]
  },
  {
    id: 'art-a2',
    title: 'My School Day',
    category: '学校生活',
    difficulty: 'easy',
    lexile: 380,
    recommendedGrade: 'G3-G4',
    wordCount: 128,
    newWordRate: 0.07,
    keyNewWords: ['school', 'teacher', 'lesson', 'lunch', 'friend', 'math', 'science'],
    paragraphs: [
      "My name is Lisa. I am in Grade 4. Every morning, I get up at 7 o'clock. My mother makes breakfast for me. I usually eat bread and milk.",
      "I walk to school with my neighbor, Jack. We arrive at school at 8:15. Our first lesson starts at 8:30. In the morning, we have Chinese, English and math. My favorite subject is English. My English teacher, Ms. Wang, is very kind.",
      "At 12:00, we have lunch at the school dining hall. The food is tasty. In the afternoon, we have science and PE. I love science because we do many interesting experiments.",
      "School ends at 4:30. Jack and I play table tennis before going home. I finish my homework before dinner. Then I read a book for 30 minutes. I go to bed at 9:30. I love my school days."
    ],
    translation: [
      '我叫莉萨，读四年级。每天早上7点我起床，妈妈为我做早餐，我通常吃面包和牛奶。',
      '我和邻居杰克一起步行去学校，8点15分到达。第一节课8点30分开始。上午我们有语文、英语和数学课。我最喜欢的科目是英语，我的英语老师王老师非常和蔼。',
      '中午12点，我们在学校食堂吃午饭，饭菜很美味。下午，我们有科学课和体育课。我喜欢科学课，因为我们做很多有趣的实验。',
      '下午4点30分放学。我和杰克在回家前打一会儿乒乓球。晚饭前我完成作业，然后读30分钟书。我9点30分上床睡觉。我热爱我的学校生活。'
    ],
    questions: [
      {
        question: 'What does the passage mainly talk about?',
        options: ["Lisa's family life", "Lisa's school day", "Lisa's summer holiday", "Lisa's birthday party"],
        correctIndex: 1,
        explanation: '文章按时间顺序描述了莉萨从早上起床到晚上睡觉的一天学校生活，标题也是"My School Day"。',
        type: 'main-idea'
      },
      {
        question: 'What time does the first lesson start?',
        options: ['8:00', '8:15', '8:30', '9:00'],
        correctIndex: 2,
        explanation: '第二段明确写到"Our first lesson starts at 8:30"。',
        type: 'detail'
      },
      {
        question: 'Why does Lisa like science?',
        options: ['Because the teacher is strict', 'Because she does many experiments', 'Because she is good at math', 'Because science is easy'],
        correctIndex: 1,
        explanation: '第三段最后一句说"I love science because we do many interesting experiments"。',
        type: 'inference'
      },
      {
        question: '"Neighbor" most probably means:',
        options: ['同学', '邻居', '老师', '亲戚'],
        correctIndex: 1,
        explanation: '"neighbor" 意为"邻居"，指住在隔壁或附近的人。',
        type: 'word-meaning'
      },
      {
        question: 'Which of the following is true?',
        options: ['Lisa hates English', 'Lisa goes to school by bus', 'Lisa reads before sleeping', 'Lisa has no friends at school'],
        correctIndex: 2,
        explanation: '最后一段"Then I read a book for 30 minutes"说明她睡觉前会读书。',
        type: 'detail'
      }
    ]
  },
  {
    id: 'art-a3',
    title: 'My Lovely Pet Cat',
    category: '家庭日常 / 动物',
    difficulty: 'easy',
    lexile: 420,
    recommendedGrade: 'G4',
    wordCount: 135,
    newWordRate: 0.08,
    keyNewWords: ['pet', 'cat', 'kitten', 'soft', 'fluffy', 'catch', 'mice'],
    paragraphs: [
      "I have a lovely pet cat. Her name is Mimi. She is white and brown with soft, fluffy hair. I got her on my tenth birthday from my grandma. She was a small kitten at that time.",
      "Mimi loves to sleep on the sofa. When she is awake, she likes to play with a small red ball. Sometimes she runs after butterflies in the garden. Her favorite food is fish and milk.",
      "Every evening, Mimi sits on my desk while I do my homework. She watches me quietly. After I finish, I brush her hair and she purrs happily. Mimi also catches small mice in the house. She is a good helper.",
      "When I feel sad, Mimi comes to me. She puts her small head on my hand. She is my best friend. I love her very much, and she loves me too."
    ],
    translation: [
      '我有一只可爱的宠物猫，名字叫咪咪。她有一身白棕相间、柔软蓬松的毛。她是奶奶在我十岁生日时送给我的，那时候她还是一只小猫。',
      '咪咪喜欢在沙发上睡觉。醒着的时候，她喜欢玩一个红色的小球。有时候她在花园里追蝴蝶。她最喜欢的食物是鱼和牛奶。',
      '每天晚上，我做作业时，咪咪就坐在我的书桌上，静静地看着我。做完作业后，我给她梳毛，她就高兴地呼噜呼噜。咪咪还会在屋里抓小老鼠，她是一个好帮手。',
      '当我难过时，咪咪会走过来，把小脑袋靠在我的手上。她是我最好的朋友。我非常爱她，她也爱我。'
    ],
    questions: [
      {
        question: 'What is the best title for this passage?',
        options: ['My Grandmother', 'My Pet Cat Mimi', 'How to Catch Mice', 'A Red Ball'],
        correctIndex: 1,
        explanation: '全文都围绕咪咪（作者的宠物猫）展开描述，这是文章的中心主题。',
        type: 'main-idea'
      },
      {
        question: 'Who gave the cat to the writer?',
        options: ['His/Her friend', 'His/Her teacher', 'His/Her grandma', 'His/Her uncle'],
        correctIndex: 2,
        explanation: '第一段说"I got her on my tenth birthday from my grandma"。',
        type: 'detail'
      },
      {
        question: 'We can learn from the passage that Mimi is:',
        options: ['lazy and angry', 'lovely and helpful', 'big and scary', 'noisy and dirty'],
        correctIndex: 1,
        explanation: '从"lovely pet"、"happy"、"best friend"、"good helper"等描述可以推断咪咪是可爱且有帮助的。',
        type: 'inference'
      },
      {
        question: 'The word "purrs" in paragraph 3 probably means:',
        options: ['喵喵地叫', '呼噜呼噜（猫满足时发出的声音）', '大声喊', '跑开'],
        correctIndex: 1,
        explanation: '"purr" 是猫满足时发出的低沉的呼噜声。',
        type: 'word-meaning'
      }
    ]
  },
  {
    id: 'art-b1',
    title: 'The Sun and Its Power',
    category: '科普 / 自然科学',
    difficulty: 'medium',
    lexile: 620,
    recommendedGrade: 'G5-G6',
    wordCount: 185,
    newWordRate: 0.09,
    keyNewWords: ['sun', 'star', 'energy', 'surface', 'temperature', 'solar', 'plant'],
    paragraphs: [
      "The sun is the star at the center of our solar system. It is a huge ball of hot gas. Without the sun, there would be no life on Earth. The sun gives us light and heat every day.",
      "Scientists say that the sun is about 4.6 billion years old. It is much larger than our planet. Over one million Earths could fit inside the sun! The surface temperature of the sun is around 5,500 degrees Celsius. Inside the sun, the temperature is even higher.",
      "The sun's energy reaches Earth as sunlight. Plants use sunlight to make food through a process called photosynthesis. Animals and humans then eat these plants. In this way, the sun supports all life on our planet.",
      "Today, people also use solar energy to make electricity. Solar panels are put on rooftops of houses. Sunlight hits the panels and turns into power. This clean energy helps us protect the environment. The sun is amazing and important to all of us."
    ],
    translation: [
      '太阳是我们太阳系中心的恒星，是一个巨大的热气体球。没有太阳，地球上就不会有生命。太阳每天给我们带来光和热。',
      '科学家说太阳大约有46亿年的历史，它比我们的星球大得多，太阳内部可以容纳超过100万个地球！太阳表面温度约为5500摄氏度，太阳内部温度更高。',
      '太阳的能量以阳光的形式到达地球。植物通过光合作用利用阳光制造食物，然后动物和人类食用这些植物。通过这种方式，太阳支撑着地球上的所有生命。',
      '今天，人们也利用太阳能发电，在屋顶安装太阳能板。阳光照射到面板上并转化为电力。这种清洁能源帮助我们保护环境。太阳既神奇又对我们所有人都很重要。'
    ],
    questions: [
      {
        question: 'What is the main idea of the passage?',
        options: ['The sun is harmful to people', 'The sun is an important star that supports life and provides energy', 'Plants can live without the sun', 'The sun is very small'],
        correctIndex: 1,
        explanation: '文章解释了太阳是什么、它有多老多大、它如何支撑生命，以及人们如何利用太阳能。这正是选项B的概括。',
        type: 'main-idea'
      },
      {
        question: 'What is the approximate surface temperature of the sun?',
        options: ['1,000 degrees Celsius', '2,000 degrees Celsius', '5,500 degrees Celsius', '10,000 degrees Celsius'],
        correctIndex: 2,
        explanation: '第二段明确写出"The surface temperature of the sun is around 5,500 degrees Celsius"。',
        type: 'detail'
      },
      {
        question: 'From the passage, we can infer that:',
        options: ['Solar energy is a dirty energy source', 'The sun will disappear tomorrow', 'Solar energy is a good way to protect the environment', 'Plants do not need sunlight'],
        correctIndex: 2,
        explanation: '最后一段说"This clean energy helps us protect the environment"，暗示太阳能是一种保护环境的好方法。',
        type: 'inference'
      },
      {
        question: 'The word "photosynthesis" probably refers to:',
        options: ['动物吃食物的过程', '植物利用阳光制造食物的过程', '太阳燃烧的过程', '人们发电的过程'],
        correctIndex: 1,
        explanation: '根据上下文"Plants use sunlight to make food through a process called photosynthesis"，可以判断这是植物进行光合作用的过程。',
        type: 'word-meaning'
      },
      {
        question: 'Which of the following is NOT mentioned in the passage?',
        options: ['The age of the sun', 'Solar panels on rooftops', 'The color of sunlight at sunset', 'Photosynthesis by plants'],
        correctIndex: 2,
        explanation: '文章提到太阳的年龄（约46亿年）、屋顶的太阳能板以及植物的光合作用，但没有提到日落时光的颜色。',
        type: 'detail'
      }
    ]
  },
  {
    id: 'art-b2',
    title: 'The Spring Festival',
    category: '文化 / 节日',
    difficulty: 'medium',
    lexile: 680,
    recommendedGrade: 'G5-G6',
    wordCount: 198,
    newWordRate: 0.08,
    keyNewWords: ['festival', 'celebrate', 'tradition', 'lantern', 'reunion', 'firecracker', 'lucky'],
    paragraphs: [
      "The Spring Festival, also called Chinese New Year, is the most important traditional festival in China. It usually comes in late January or early February. People celebrate it for about 15 days, ending with the Lantern Festival.",
      "Before the festival, families clean their houses. They believe that cleaning sweeps away bad luck. They also put up red paper cuttings and couplets on their doors. Red is the color of good luck and happiness. In the evening before the first day of the new year, the whole family has a big reunion dinner.",
      "On New Year's Day, children wear new clothes. They visit relatives and say 'Happy New Year'. The elders give children red envelopes with money inside. These are called lucky money. People also set off firecrackers and watch lion dances.",
      "During the festival, people eat many special foods. Dumplings are popular in northern China. In the south, people eat niangao, a kind of sweet rice cake. Each food has a special meaning. For example, niangao means 'higher and higher each year'. The Spring Festival brings families together and fills everyone with joy."
    ],
    translation: [
      '春节，也叫中国新年，是中国最重要的传统节日。它通常在一月下旬或二月上旬到来。人们庆祝大约15天，最后以元宵节结束。',
      '节日前，家家户户打扫房子，他们相信打扫可以驱走厄运。人们还在门上贴红色剪纸和春联。红色是吉祥和幸福的颜色。在除夕晚上，全家人聚在一起吃丰盛的团圆饭。',
      '新年第一天，孩子们穿新衣服，拜访亲戚并说"新年快乐"。长辈们给孩子们装有钱的红包，这叫压岁钱。人们还放鞭炮、看舞狮。',
      '节日期间，人们吃许多特别的食物。在中国北方，饺子很受欢迎；在南方，人们吃年糕。每种食物都有特殊的含义。例如，年糕意味着"年年高"。春节让家人团聚，让每个人都充满欢乐。'
    ],
    questions: [
      {
        question: 'What is the best title for this passage?',
        options: ['How to Make Dumplings', 'The Spring Festival', 'Lion Dance in China', 'Red Envelopes'],
        correctIndex: 1,
        explanation: '整篇文章围绕春节的时间、准备、庆祝活动和食物展开，是对春节的整体介绍。',
        type: 'main-idea'
      },
      {
        question: 'When does the Spring Festival usually come?',
        options: ['In March or April', 'In late January or early February', 'In September', 'In July'],
        correctIndex: 1,
        explanation: '第一段明确写了"It usually comes in late January or early February"。',
        type: 'detail'
      },
      {
        question: 'Why do people clean their houses before the festival?',
        options: ['Because they are bored', 'Because cleaning sweeps away bad luck', 'Because the houses are new', 'Because children ask them to'],
        correctIndex: 1,
        explanation: '第二段写道"They believe that cleaning sweeps away bad luck"。',
        type: 'detail'
      },
      {
        question: 'From the passage we can infer that "niangao" is eaten mostly in:',
        options: ['Northern China', 'Southern China', 'Western countries', 'All parts of China equally'],
        correctIndex: 1,
        explanation: '最后一段提到"In the south, people eat niangao"，因此选B。',
        type: 'inference'
      },
      {
        question: 'The word "reunion" in "reunion dinner" most likely means:',
        options: ['分离', '争吵', '团聚', '告别'],
        correctIndex: 2,
        explanation: '"reunion" 的意思是"重逢、团聚"，reunion dinner即团圆饭。',
        type: 'word-meaning'
      }
    ]
  },
  {
    id: 'art-b3',
    title: 'My Wonderful Hometown',
    category: '家庭 / 地方介绍',
    difficulty: 'medium',
    lexile: 640,
    recommendedGrade: 'G5',
    wordCount: 176,
    newWordRate: 0.08,
    keyNewWords: ['hometown', 'village', 'mountain', 'river', 'peaceful', 'neighbor', 'delicious'],
    paragraphs: [
      "My hometown is a small village in southern China. It is surrounded by green mountains. A clean river runs through the village. When I was a child, I played by the river every day with my friends.",
      "There are about two hundred families in my village. Most of the villagers are farmers. They grow rice, tea and oranges. Every spring, the hills turn bright green. In autumn, the oranges become golden and sweet. They are delicious!",
      "In the center of the village, there is an old tree. It is over one hundred years old. Under the tree, there is a small square. In summer evenings, elderly people sit there to chat and play chess. Children run around laughing. My grandmother often tells me old stories there.",
      "My hometown has changed a lot in recent years. New roads have been built, and more families have cars and computers. But the peace and kindness of the villagers never change. I love my hometown very much. Whenever I am away, I always miss it."
    ],
    translation: [
      '我的家乡是中国南方的一个小村庄，被绿色的群山环绕。一条清澈的河流穿过村庄。小时候，我每天都和朋友们在河边玩耍。',
      '村里大约有200户人家，大多数村民是农民。他们种植水稻、茶叶和橘子。每年春天，山上变得翠绿一片。秋天，橘子变成金黄色，又甜又好吃。',
      '村子中央有一棵古树，它已经有100多年的历史了。树下有一个小广场。夏天的晚上，老人们坐在那里聊天和下棋，孩子们笑着跑来跑去。奶奶经常在那里给我讲古老的故事。',
      '近年来，我的家乡变化很大，修了新的马路，更多家庭有了汽车和电脑。但是村民们的平和与善良从未改变。我非常爱我的家乡。每当我离开时，总是想念它。'
    ],
    questions: [
      {
        question: 'The main idea of this passage is:',
        options: ['How to grow oranges', 'The writer loves and misses his/her hometown', 'All villages are the same', 'Southern China is very hot'],
        correctIndex: 1,
        explanation: '文章从家乡的风景、村民、变化等角度描写，最后两句"I love my hometown... I always miss it"点明主题。',
        type: 'main-idea'
      },
      {
        question: 'What do the villagers mostly grow?',
        options: ['Cotton and wheat', 'Rice, tea and oranges', 'Apples and pears', 'Corn and potatoes'],
        correctIndex: 1,
        explanation: '第二段明确写了"They grow rice, tea and oranges"。',
        type: 'detail'
      },
      {
        question: 'How old is the old tree in the center of the village?',
        options: ['About 50 years', 'Over 100 years', 'About 10 years', 'Over 1,000 years'],
        correctIndex: 1,
        explanation: '第三段明确写了"It is over one hundred years old"。',
        type: 'detail'
      },
      {
        question: 'We can infer from the passage that the writer:',
        options: ['Hates living in the village', 'Feels warm and happy about his/her hometown', 'Has never been to his hometown', 'Wants to leave forever'],
        correctIndex: 1,
        explanation: '从"wonderful"、"delicious"、"love... very much"、"always miss it"等词可以推断作者对家乡充满温暖和喜爱。',
        type: 'inference'
      },
      {
        question: 'The word "peaceful" most probably means:',
        options: ['吵闹的', '拥挤的', '宁静的', '贫穷的'],
        correctIndex: 2,
        explanation: '"peaceful" 意为"和平的、宁静的"，和文中"平静祥和"的氛围一致。',
        type: 'word-meaning'
      }
    ]
  },
  {
    id: 'art-c1',
    title: 'Thomas Edison: The Great Inventor',
    category: '名人传记 / 历史',
    difficulty: 'medium',
    lexile: 820,
    recommendedGrade: 'G7-G8',
    wordCount: 215,
    newWordRate: 0.09,
    keyNewWords: ['inventor', 'invention', 'bulb', 'phonograph', 'experiment', 'genius', 'perspiration'],
    paragraphs: [
      "Thomas Edison was one of the greatest inventors in history. He was born in 1847 in the United States. When he was young, he was very curious about everything around him. He always asked questions and wanted to find answers by himself.",
      "Edison went to school for only three months. His teacher thought he was not smart, so his mother decided to teach him at home. She encouraged him to read books and do experiments. Edison built his first small laboratory at the age of 10. He worked very hard every day.",
      "During his life, Edison invented more than 1,000 things. His most famous invention was the practical electric light bulb. Before that, people used candles and gas lamps which were dark and dangerous. He tested hundreds of materials before finding the right one for the bulb. He also invented the phonograph, an early machine that could record and play sound.",
      "Edison once said, 'Genius is one percent inspiration and ninety-nine percent perspiration.' He worked late into the night on his experiments. He died in 1931 at the age of 84. His inventions changed the world and made life easier for millions of people. He taught us that hard work leads to success."
    ],
    translation: [
      '托马斯·爱迪生是历史上最伟大的发明家之一。他1847年出生于美国。小时候，他对周围的一切都充满好奇，总是提出问题并自己寻找答案。',
      '爱迪生只上过三个月的学。他的老师认为他不够聪明，所以他的母亲决定在家教他。她鼓励他读书和做实验。爱迪生10岁时就建立了自己的第一个小型实验室。他每天都非常努力地工作。',
      '爱迪生一生中发明了1000多件东西。他最著名的发明是实用的电灯泡。在此之前，人们使用既暗又危险的蜡烛和煤气灯。他测试了数百种材料才找到合适的灯丝。他还发明了留声机——一种可以录制和播放声音的早期机器。',
      '爱迪生曾经说过："天才是百分之一的灵感加上百分之九十九的汗水。"他常常工作到深夜做实验。他于1931年去世，享年84岁。他的发明改变了世界，使数百万人的生活更便利。他告诉我们：勤奋造就成功。'
    ],
    questions: [
      {
        question: 'What is the main idea of the passage?',
        options: ['Edison invented only one thing', 'Edison was a great inventor whose hard work changed the world', 'Edison hated doing experiments', 'Edison became rich easily'],
        correctIndex: 1,
        explanation: '文章介绍了爱迪生的生平、他的多项重要发明以及他勤奋工作的精神，总结了他对世界的影响。',
        type: 'main-idea'
      },
      {
        question: 'How long did Edison go to school?',
        options: ['One year', 'Three months', 'Ten years', 'Never went to school'],
        correctIndex: 1,
        explanation: '第二段第一句说"Edison went to school for only three months"。',
        type: 'detail'
      },
      {
        question: 'Which of the following did Edison invent?',
        options: ['The airplane', 'The telephone', 'The practical electric light bulb', 'The computer'],
        correctIndex: 2,
        explanation: '第三段明确写了"His most famous invention was the practical electric light bulb"。',
        type: 'detail'
      },
      {
        question: 'From the sentence "Genius is one percent inspiration and ninety-nine percent perspiration", we can infer that Edison believed:',
        options: ['Talent alone makes you great', 'Hard work is the most important thing', 'You never need to try', 'Everyone is born a genius'],
        correctIndex: 1,
        explanation: '这句话强调了努力（汗水）远比天赋（灵感）重要，说明爱迪生相信勤奋工作的力量。',
        type: 'inference'
      },
      {
        question: 'The word "perspiration" most likely means:',
        options: ['灵感', '汗水', '成功', '失败'],
        correctIndex: 1,
        explanation: '"perspiration" 的意思是"汗水"，在这里引申为"辛苦努力"。',
        type: 'word-meaning'
      },
      {
        question: 'Why was the electric light bulb important?',
        options: ['Because it was colorful', 'Because it replaced dangerous candles and gas lamps', 'Because it cost nothing', 'Because it used water'],
        correctIndex: 1,
        explanation: '第三段提到之前使用的蜡烛和煤气灯"dark and dangerous"，因此灯泡带来了更安全的光明。',
        type: 'inference'
      }
    ]
  },
  {
    id: 'art-c2',
    title: 'Protecting Our Environment',
    category: '科普 / 环保',
    difficulty: 'hard',
    lexile: 920,
    recommendedGrade: 'G8-G9',
    wordCount: 228,
    newWordRate: 0.10,
    keyNewWords: ['environment', 'pollution', 'reduce', 'recycle', 'resource', 'sustainable', 'carbon'],
    paragraphs: [
      "Our environment is facing serious challenges. Air pollution, water pollution and waste are problems in many countries. As population grows, we use more energy, produce more waste and put more pressure on nature. It is important for everyone to take action.",
      "There are many simple things we can do every day. First, we can reduce waste. We should use things longer and not throw them away after just one use. Buying products with less packaging also helps. Second, we can reuse containers, bags and bottles. Third, we can recycle paper, plastic, glass and metal. Recycling saves resources and energy.",
      "Saving water and electricity is another way to help. We can turn off lights when leaving a room. We can take shorter showers and fix dripping taps. Walking, cycling or taking public transport instead of driving reduces air pollution and saves energy.",
      "Governments and large companies also play important roles. They can develop clean energy such as solar and wind power, and set rules to reduce pollution. However, individual actions matter too. Every small effort adds up. If each of us changes a little, together we can make our planet cleaner and healthier for future generations."
    ],
    translation: [
      '我们的环境正面临严峻挑战。空气污染、水污染和垃圾问题在许多国家普遍存在。随着人口增长，我们消耗更多能源、产生更多垃圾，给自然带来更大压力。每个人都应该采取行动。',
      '我们每天可以做许多简单的事。第一，我们可以减少浪费。物品应尽量多用，不要用一次就丢弃。购买包装较少的产品也有帮助。第二，我们可以重复使用容器、袋子和瓶子。第三，我们可以回收纸张、塑料、玻璃和金属。回收利用可以节约资源和能源。',
      '节约用水和用电是另一种帮助方式。离开房间时关灯、缩短洗澡时间、修理滴水的水龙头。步行、骑自行车或乘坐公共交通代替开车，可以减少空气污染并节约能源。',
      '政府和大公司也扮演着重要角色。他们可以发展太阳能、风能等清洁能源，并制定减少污染的规定。但是个人的行动同样重要。每一点小小的努力都会累积起来。如果我们每个人都做出一点改变，就能共同让地球变得更清洁、更健康，造福子孙后代。'
    ],
    questions: [
      {
        question: 'What is the passage mainly about?',
        options: ['How to buy more products', 'Why we should protect the environment and how to do it', 'Why pollution is getting better automatically', 'How governments make money'],
        correctIndex: 1,
        explanation: '文章既解释了环境问题的现状，又从个人、政府、公司三个角度给出了具体保护方法，B选项概括全面。',
        type: 'main-idea'
      },
      {
        question: 'Which of the following is NOT listed as something we can do?',
        options: ['Reduce waste', 'Reuse containers', 'Recycle paper and plastic', 'Drive more cars every day'],
        correctIndex: 3,
        explanation: '文章强调"instead of driving"（少开车），因此开车更多不是建议。',
        type: 'detail'
      },
      {
        question: 'We can infer from the passage that:',
        options: ['Only governments need to act', 'Individual actions are useless', 'Both individuals and organizations should help', 'The environment will fix itself'],
        correctIndex: 2,
        explanation: '第三、四段同时强调了个人和政府/公司的行动重要性，因此选C。',
        type: 'inference'
      },
      {
        question: 'The word "sustainable" (if used in context) most likely means:',
        options: ['可持续的', '昂贵的', '困难的', '短暂的'],
        correctIndex: 0,
        explanation: '"sustainable" 意为"可持续的"，指可以长期保持、不破坏环境的发展方式。',
        type: 'word-meaning'
      },
      {
        question: 'Why does recycling help the environment?',
        options: ['Because it makes rubbish bigger', 'Because it saves resources and energy', 'Because it uses more water', 'Because it produces more pollution'],
        correctIndex: 1,
        explanation: '第二段最后一句明确指出"Recycling saves resources and energy"。',
        type: 'detail'
      }
    ]
  },
  {
    id: 'art-c3',
    title: 'The Internet and Our Life',
    category: '科技 / 互联网',
    difficulty: 'hard',
    lexile: 880,
    recommendedGrade: 'G7-G8',
    wordCount: 212,
    newWordRate: 0.09,
    keyNewWords: ['internet', 'technology', 'network', 'information', 'social', 'connect', 'challenge'],
    paragraphs: [
      "The Internet has changed the way we live, work and study. Only 30 years ago, most people had never used a computer. Today, billions of people are connected online every day. The Internet makes information easy to find and share.",
      "In education, students can take online courses from famous universities. They can watch videos, read articles and discuss ideas with classmates around the world. Teachers use digital tools to make lessons more interesting. During the COVID-19 pandemic, online learning helped students continue their studies from home.",
      "For business, the Internet allows people to work from anywhere. Many shops and services have moved online. People can buy food, books and clothes on websites or mobile apps. They can also talk with family and friends through video calls even if they live in different countries.",
      "However, the Internet also brings challenges. Too much screen time is bad for eyes and health. False information can spread quickly online. Personal information may not always be safe. We should use the Internet wisely: balance online and offline life, choose reliable sources and protect personal data. The Internet is a powerful tool — how we use it decides its true value."
    ],
    translation: [
      '互联网改变了我们的生活、工作和学习方式。仅在30年前，大多数人还从未使用过电脑。今天，每天有数十亿人在线连接。互联网让信息容易查找和分享。',
      '在教育方面，学生可以选修著名大学的在线课程，观看视频、阅读文章、与世界各地的同学讨论想法。老师使用数字工具让课堂更有趣。新冠疫情期间，在线学习帮助学生在家继续学业。',
      '在商业方面，互联网让人们可以在任何地方工作。许多商店和服务已经搬到网上。人们可以通过网站或手机应用购买食物、书籍和衣服。即使家人和朋友住在不同国家，也可以通过视频通话交流。',
      '然而，互联网也带来了挑战。过多的屏幕时间对眼睛和健康不利。虚假信息可能在网上迅速传播。个人信息未必总是安全的。我们应该明智地使用互联网：平衡线上和线下生活、选择可靠的信息来源并保护个人数据。互联网是一个强大的工具——它的真正价值取决于我们如何使用它。'
    ],
    questions: [
      {
        question: 'What is the main idea of the last paragraph?',
        options: ['The Internet is perfect in every way', 'The Internet brings both benefits and challenges; we should use it wisely', 'We should stop using the Internet completely', 'Only old people use the Internet'],
        correctIndex: 1,
        explanation: '最后一段先讲挑战，然后提出"We should use the Internet wisely"，强调要明智地使用互联网。',
        type: 'main-idea'
      },
      {
        question: 'Which of the following is mentioned as a good use of the Internet?',
        options: ['Online courses from universities', 'Playing games all night long', 'Sharing every personal detail', 'Reading only false news'],
        correctIndex: 0,
        explanation: '第二段明确提到"students can take online courses from famous universities"。',
        type: 'detail'
      },
      {
        question: 'The passage suggests that the writer thinks the Internet:',
        options: ['Is totally bad and useless', 'Is a powerful tool that depends on how we use it', 'Should be banned for students', 'Makes people smarter automatically'],
        correctIndex: 1,
        explanation: '最后一句"The Internet is a powerful tool — how we use it decides its true value"点明了作者的观点。',
        type: 'inference'
      },
      {
        question: 'The word "pandemic" most likely means:',
        options: ['快乐的假期', '全球大流行（疾病）', '普通感冒', '考试'],
        correctIndex: 1,
        explanation: '"pandemic" 指在全球范围流行的疾病，文中指COVID-19疫情。',
        type: 'word-meaning'
      },
      {
        question: 'According to the passage, what should we do with the Internet?',
        options: ['Use it without thinking', 'Balance online and offline life', 'Share all our passwords online', 'Spend all day online'],
        correctIndex: 1,
        explanation: '最后一段说"balance online and offline life, choose reliable sources and protect personal data"。',
        type: 'detail'
      }
    ]
  },
  {
    id: 'art-d1',
    title: 'The Power of Habits',
    category: '自我成长 / 心理',
    difficulty: 'hard',
    lexile: 950,
    recommendedGrade: 'G8-G9',
    wordCount: 240,
    newWordRate: 0.10,
    keyNewWords: ['habit', 'routine', 'behavior', 'automatic', 'willpower', 'positive', 'negative'],
    paragraphs: [
      "A habit is something we do often and almost without thinking. Good habits, such as exercising, reading and getting enough sleep, can improve our health and success. Bad habits, like staying up late or eating too much junk food, can harm us over time. Understanding habits helps us build better ones.",
      "Scientists say that habits have three parts: a cue, a routine and a reward. The cue is something that starts the habit, such as the ring of an alarm clock. The routine is the behavior itself, like brushing teeth or running. The reward is the good feeling we get, such as fresh breath or a stronger body.",
      "To develop a good habit, we should start small. For example, instead of trying to read for two hours, try reading for just 10 minutes every day. Small actions are easy to repeat. Over time, they become automatic. We should also choose a clear cue and reward ourselves so our brain remembers the habit.",
      "Breaking bad habits takes patience. It is often better to replace a bad habit with a good one, rather than simply trying to stop. For example, if you always eat snacks while watching TV, try drinking tea instead. Remember, habits shape our life. By choosing our habits carefully, we can become the person we want to be."
    ],
    translation: [
      '习惯是我们经常、几乎不假思索地做的事情。良好的习惯（如锻炼、阅读、充足睡眠）可以改善我们的健康和成功。不良习惯（如熬夜或吃太多垃圾食品）会逐渐伤害我们。了解习惯能帮助我们养成更好的习惯。',
      '科学家说，习惯包含三个部分：提示、常规行为和奖励。提示是启动习惯的东西，比如闹钟铃声。常规行为是行为本身，比如刷牙或跑步。奖励是我们获得的良好感觉，比如清新的口气或更强壮的身体。',
      '要养成一个好习惯，应该从小事开始。例如，与其尝试读两个小时的书，不如每天只读10分钟。小行动容易重复，随着时间推移，它们会变成自动的。我们还应该选择一个明确的提示并奖励自己，这样大脑就会记住这个习惯。',
      '改掉坏习惯需要耐心。与其简单地试图停止，不如用一个好习惯代替坏习惯。例如，如果你总是在看电视时吃零食，可以试着改喝茶。记住：习惯塑造我们的生活。通过谨慎选择习惯，我们可以成为想成为的人。'
    ],
    questions: [
      {
        question: 'What is the passage mainly about?',
        options: ['Why habits are impossible to change', 'What habits are and how to build good ones and break bad ones', 'Why only adults have habits', 'How to eat more junk food'],
        correctIndex: 1,
        explanation: '文章从什么是习惯、习惯的三部分、养成好习惯的方法、改掉坏习惯的方法四个方面展开。',
        type: 'main-idea'
      },
      {
        question: 'What are the three parts of a habit according to scientists?',
        options: ['Work, rest and play', 'Cue, routine and reward', 'Morning, afternoon and evening', 'Food, water and air'],
        correctIndex: 1,
        explanation: '第二段第一句明确写出"habits have three parts: a cue, a routine and a reward"。',
        type: 'detail'
      },
      {
        question: 'The writer suggests that to develop a good habit, we should:',
        options: ['Start with very big changes', 'Start small and be consistent', 'Never try anything new', 'Only do it once a month'],
        correctIndex: 1,
        explanation: '第三段说"To develop a good habit, we should start small"并给出例子说明从小处开始、持续重复的重要性。',
        type: 'inference'
      },
      {
        question: 'The word "automatic" most likely means:',
        options: ['困难的', '需要思考的', '自动的、无需思考的', '昂贵的'],
        correctIndex: 2,
        explanation: '"automatic" 意为"自动的"，文中指习惯成熟后无需刻意思考就能去做。',
        type: 'word-meaning'
      },
      {
        question: 'According to the passage, breaking a bad habit is easier when we:',
        options: ['Try to stop it suddenly without a replacement', 'Replace it with a good one', 'Do it more often', 'Forget about it completely'],
        correctIndex: 1,
        explanation: '最后一段说"It is often better to replace a bad habit with a good one"。',
        type: 'detail'
      }
    ]
  },
  {
    id: 'art-d2',
    title: 'A Journey to Beijing',
    category: '旅行 / 文化',
    difficulty: 'medium',
    lexile: 760,
    recommendedGrade: 'G6-G7',
    wordCount: 208,
    newWordRate: 0.08,
    keyNewWords: ['journey', 'capital', 'ancient', 'palace', 'museum', 'impressive', 'culture'],
    paragraphs: [
      "Last summer, my family and I took a trip to Beijing, the capital of China. We traveled there by high-speed train. The journey took about six hours from our city. We were very excited when we finally saw the tall buildings of Beijing from the window.",
      "On the first day, we visited Tiananmen Square. It is one of the largest city squares in the world. Many people were walking and taking photos there. Then we entered the Forbidden City, which was the home of emperors for hundreds of years. The red walls and golden roofs were very impressive.",
      "On the second day, we climbed the Great Wall. It winds across mountains like a huge dragon. My father told me that it was built over many centuries to protect the country. We walked a long way on the wall. Although I was tired, I felt very proud. We also tried Beijing Roast Duck in the evening. It was delicious.",
      "On the last day, we visited the National Museum of China. We learned about thousands of years of Chinese history through ancient objects. Before leaving, we bought some books and postcards as souvenirs. Beijing is a wonderful city that mixes old culture and modern life. I hope to visit again someday."
    ],
    translation: [
      '去年夏天，我和家人去了中国首都北京旅行。我们坐高铁前往，从我们的城市到北京大约用了6个小时。当我从车窗看到北京的高楼时，我非常激动。',
      '第一天，我们参观了天安门广场，它是世界上最大的城市广场之一。许多人在那里散步和拍照。然后我们进入了故宫——数百年来皇帝居住的地方。红色的墙和金色的屋顶非常壮观。',
      '第二天，我们爬了长城。长城像一条巨龙蜿蜒横跨群山。爸爸告诉我，它是在许多世纪里为保卫国家而建造的。我们在长城上走了很长一段路。虽然很累，但我感到非常自豪。晚上我们还吃了北京烤鸭，非常美味。',
      '最后一天，我们参观了中国国家博物馆。通过古代文物，我们了解了数千年的中国历史。离开前，我们买了一些书和明信片作为纪念品。北京是一座将古老文化与现代生活完美融合的精彩城市。我希望将来还能再去一次。'
    ],
    questions: [
      {
        question: 'What is the passage mainly about?',
        options: ['How to cook Beijing duck', 'A family trip to Beijing', 'High-speed trains in China', 'The history of China'],
        correctIndex: 1,
        explanation: '文章按时间顺序描述了作者一家三天的北京之旅，是一个旅行记录。',
        type: 'main-idea'
      },
      {
        question: 'What did the family do on the second day?',
        options: ['Visited the National Museum', 'Climbed the Great Wall and ate Beijing duck', 'Stayed at the hotel', 'Took the train back home'],
        correctIndex: 1,
        explanation: '第三段详细描述了第二天爬长城和吃北京烤鸭。',
        type: 'detail'
      },
      {
        question: 'How did the writer feel after walking on the Great Wall?',
      options: ['Bored and hungry', 'Tired but proud', 'Angry and sad', 'Afraid and worried'],
        correctIndex: 1,
        explanation: '第三段写了"Although I was tired, I felt very proud"。',
        type: 'detail'
      },
      {
        question: 'From the passage, we can infer that the writer:',
        options: ['Hated the trip', 'Enjoyed the trip and wants to return', 'Found Beijing boring', 'Never wants to travel again'],
        correctIndex: 1,
        explanation: '"excited"、"wonderful city"、"I hope to visit again"等词表明作者非常喜欢这次旅行。',
        type: 'inference'
      },
      {
        question: 'The word "impressive" most likely means:',
        options: ['令人印象深刻的', '无聊的', '小的', '丑陋的'],
        correctIndex: 0,
        explanation: '"impressive" 意为"给人留下深刻印象的、令人赞叹的"。',
        type: 'word-meaning'
      }
    ]
  },
  {
    id: 'art-d3',
    title: 'Healthy Eating for Students',
    category: '健康 / 生活方式',
    difficulty: 'medium',
    lexile: 720,
    recommendedGrade: 'G6-G7',
    wordCount: 196,
    newWordRate: 0.09,
    keyNewWords: ['healthy', 'nutrition', 'vegetable', 'protein', 'vitamin', 'balance', 'diet'],
    paragraphs: [
      "Healthy eating is important for students. Good food gives us energy for study and sports. A balanced diet helps us grow strong and stay healthy. However, many students today eat too much fast food and too few vegetables.",
      "A good meal should have several parts. First, we need grains like rice, bread or noodles. They give us energy. Second, we need fruit and vegetables. They provide vitamins and fiber. Third, we need protein from meat, fish, eggs, beans or milk. Protein helps our muscles grow. Finally, we should drink enough water every day, especially when we exercise.",
      "Breakfast is the most important meal of the day. Students who eat breakfast do better in school. They can concentrate better in class. A good breakfast may include milk, eggs, fruit and whole-grain bread. Skipping breakfast makes you tired and hungry by mid-morning.",
      "We should also limit foods with too much sugar, salt and fat. Too many sweets and soft drinks can cause weight problems and toothaches. Remember: what we eat today shapes how we feel tomorrow. Choose wisely, and your body and mind will thank you."
    ],
    translation: [
      '健康饮食对学生非常重要。好的食物为我们学习和运动提供能量。均衡的饮食帮助我们茁壮成长、保持健康。然而，今天许多学生吃太多快餐，蔬菜却吃得太少。',
      '一顿好饭应该包含几个部分。第一，我们需要米饭、面包或面条等谷物，它们提供能量。第二，我们需要水果和蔬菜，它们提供维生素和纤维。第三，我们需要从肉、鱼、蛋、豆类或牛奶中获取蛋白质，蛋白质帮助肌肉生长。最后，我们每天应该喝足够的水，尤其是在运动时。',
      '早餐是一天中最重要的一餐。吃早餐的学生在学校表现更好，课堂上更能集中注意力。好的早餐可以包括牛奶、鸡蛋、水果和全麦面包。不吃早餐会让你在上午中段感到疲惫和饥饿。',
      '我们还应该限制含糖、盐和脂肪过多的食物。过多的甜食和软饮料会导致体重问题和牙痛。记住：今天吃什么，决定明天感觉如何。明智地选择，你的身心都会感谢你。'
    ],
    questions: [
      {
        question: 'What is the main idea of the passage?',
        options: ['Students should eat only fast food', 'Healthy eating helps students stay strong and learn better', 'Food has no effect on health', 'All food tastes the same'],
        correctIndex: 1,
        explanation: '文章第一段点明主题，随后分述均衡饮食、早餐的重要性及应避免的食物，都是围绕健康饮食的重要性展开。',
        type: 'main-idea'
      },
      {
        question: 'Which of the following is NOT mentioned as a part of a good meal?',
        options: ['Grains', 'Fruit and vegetables', 'Protein', 'Lots of candy'],
        correctIndex: 3,
        explanation: '第二段讲了谷物、水果和蔬菜、蛋白质，最后一段强调要限制糖。',
        type: 'detail'
      },
      {
        question: 'According to the passage, why is breakfast important?',
        options: ['Because students who eat breakfast do better in school', 'Because breakfast is the cheapest meal', 'Because only teachers eat breakfast', 'Because breakfast makes you sleep all day'],
        correctIndex: 0,
        explanation: '第三段写了"Students who eat breakfast do better in school. They can concentrate better in class."。',
        type: 'detail'
      },
      {
        question: 'From the passage, we can infer that:',
        options: ['Eating too much fast food and sugar is bad for students', 'All students eat perfectly', 'Food has nothing to do with study', 'Candy is better than vegetables'],
        correctIndex: 0,
        explanation: '第一段和最后一段都提到过多快餐和甜食的坏处，可以推断作者认为这些对学生健康有害。',
        type: 'inference'
      },
      {
        question: 'The word "balanced" in "balanced diet" most likely means:',
        options: ['昂贵的', '不平衡的', '均衡的', '多余的'],
        correctIndex: 2,
        explanation: '"balanced" 意为"平衡的、均衡的"，"balanced diet"指包含多种营养的均衡饮食。',
        type: 'word-meaning'
      }
    ]
  }
]
