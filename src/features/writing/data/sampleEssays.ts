export interface SampleEssay {
  id: string;
  grade: number;
  type: '书信' | '日记' | '议论文' | '说明文' | '看图写话' | '记叙文' | '演讲稿';
  title: string;
  titleEN: string;
  content: string;
  translation: string;
  wordCount: number;
  score: number;
  comments: { highlight: string; explanation: string }[];
  grammarPoints: string[];
  usefulPhrases: string[];
  structureAnalysis: string[];
}

export const sampleEssays: SampleEssay[] = [
  // === 一年级范文 ===
  {
    id: 'g1-01',
    grade: 1,
    type: '看图写话',
    title: '我的家人',
    titleEN: 'My Family',
    content: 'I have a happy family. There are four people in my family: my father, my mother, my sister, and me. My father is tall. He works in an office. My mother is beautiful. She cooks delicious food. My sister is three years old. She likes dolls. I love my family!',
    translation: '我有一个幸福的家庭。家里有四口人：爸爸、妈妈、妹妹和我。爸爸很高，他在办公室工作。妈妈很漂亮，她做美味的食物。妹妹三岁了，她喜欢娃娃。我爱我的家人！',
    wordCount: 58,
    score: 100,
    comments: [
      { highlight: 'I have a happy family.', explanation: '开篇直接点明主题，简单明了。' },
      { highlight: 'There are four people in my family', explanation: '正确使用There be句型介绍家庭成员数量。' },
      { highlight: 'My sister is three years old.', explanation: '准确表达年龄的常用句型。' },
      { highlight: 'I love my family!', explanation: '结尾表达情感，感情真挚。' }
    ],
    grammarPoints: ['There be句型', '一般现在时', '年龄表达'],
    usefulPhrases: ['There are...', 'in my family', 'works in', 'likes...', 'I love...'],
    structureAnalysis: ['开篇点题', '介绍家庭成员', '描述家人特点', '表达情感']
  },
  {
    id: 'g1-02',
    grade: 1,
    type: '日记',
    title: '我的一天',
    titleEN: 'My Day',
    content: 'Today is Monday. I get up at 7 o\'clock. I eat breakfast at 7:30. Then I go to school. School starts at 8:30. I have four classes in the morning. I eat lunch at school. I have two classes in the afternoon. I go home at 4:30. I do homework at 5:30. I go to bed at 9:00. I have a busy day!',
    translation: '今天是星期一。我7点起床。我7点半吃早餐。然后我去上学。学校8点半开始上课。上午我有四节课。我在学校吃午饭。下午我有两节课。我4点半回家。我5点半做作业。我9点睡觉。我有忙碌的一天！',
    wordCount: 62,
    score: 100,
    comments: [
      { highlight: 'Today is Monday.', explanation: '日记开头点明日期。' },
      { highlight: 'I get up at 7 o\'clock.', explanation: '正确使用时间表达。' },
      { highlight: 'School starts at 8:30.', explanation: '描述学校开始时间。' },
      { highlight: 'I have a busy day!', explanation: '总结一天的感受。' }
    ],
    grammarPoints: ['时间表达', '一般现在时', '日常活动词汇'],
    usefulPhrases: ['get up', 'eat breakfast', 'go to school', 'do homework', 'go to bed'],
    structureAnalysis: ['日期时间', '早晨活动', '学校生活', '晚上活动', '总结感受']
  },
  {
    id: 'g1-03',
    grade: 1,
    type: '记叙文',
    title: '我的宠物',
    titleEN: 'My Pet',
    content: 'I have a pet cat. Its name is Mimi. Mimi is white and black. It has big eyes and a long tail. Mimi likes to eat fish. It likes to play with a ball. Every day, I feed Mimi and play with it. Mimi is my good friend. I love Mimi very much.',
    translation: '我有一只宠物猫。它的名字叫咪咪。咪咪是黑白相间的。它有大眼睛和长尾巴。咪咪喜欢吃鱼。它喜欢玩球。每天我喂咪咪并和它一起玩。咪咪是我的好朋友。我非常爱咪咪。',
    wordCount: 60,
    score: 100,
    comments: [
      { highlight: 'Its name is Mimi.', explanation: '使用Its表示动物的所属。' },
      { highlight: 'It has big eyes and a long tail.', explanation: '使用have描述外貌特征。' },
      { highlight: 'Mimi is my good friend.', explanation: '表达与宠物的感情。' }
    ],
    grammarPoints: ['动物名词', '颜色形容词', 'have句型'],
    usefulPhrases: ['Its name is...', 'has...', 'likes to...', 'my good friend'],
    structureAnalysis: ['介绍宠物', '描述外貌', '描述习性', '表达情感']
  },
  {
    id: 'g1-04',
    grade: 1,
    type: '说明文',
    title: '我的书包',
    titleEN: 'My Schoolbag',
    content: 'I have a beautiful schoolbag. It is blue. It is big and strong. There are many things in my schoolbag: a pencil case, a notebook, a textbook, and a water bottle. My schoolbag has two pockets. I put my snacks in the small pocket. I carry my schoolbag every day. I like my schoolbag very much!',
    translation: '我有一个漂亮的书包。它是蓝色的。它又大又结实。我的书包里有很多东西：铅笔盒、笔记本、课本和水瓶。我的书包有两个口袋。我把零食放在小口袋里。我每天背着书包。我非常喜欢我的书包！',
    wordCount: 65,
    score: 100,
    comments: [
      { highlight: 'There are many things in my schoolbag.', explanation: '使用There be句型列举物品。' },
      { highlight: 'My schoolbag has two pockets.', explanation: '描述物品结构。' },
      { highlight: 'I carry my schoolbag every day.', explanation: '描述使用方式。' }
    ],
    grammarPoints: ['There be句型', '物品描述', '颜色形容词'],
    usefulPhrases: ['There is/are...', 'in my...', 'has...', 'carry...'],
    structureAnalysis: ['介绍物品', '描述外观', '列举内容', '使用方式', '表达喜爱']
  },
  {
    id: 'g1-05',
    grade: 1,
    type: '书信',
    title: '给奶奶的一封信',
    titleEN: 'A Letter to Grandma',
    content: 'Dear Grandma,\n\nHow are you? I miss you very much. I am fine at school. I learn many new things. Today I learned how to write a letter. I want to tell you about my cat. Its name is Mimi. It is very cute. Please come to visit us soon. I love you!\n\nLove,\nLi Hua',
    translation: '亲爱的奶奶：\n\n你好吗？我非常想念你。我在学校很好。我学到了很多新东西。今天我学会了写信。我想告诉你关于我的猫。它的名字叫咪咪。它非常可爱。请快来看望我们。我爱你！\n\n爱你的，\n李华',
    wordCount: 63,
    score: 100,
    comments: [
      { highlight: 'Dear Grandma,', explanation: '书信格式正确，称呼恰当。' },
      { highlight: 'How are you? I miss you.', explanation: '表达问候和思念。' },
      { highlight: 'Please come to visit us soon.', explanation: '表达愿望。' },
      { highlight: 'Love, Li Hua', explanation: '书信结尾格式正确。' }
    ],
    grammarPoints: ['书信格式', '问候语', '思念表达'],
    usefulPhrases: ['Dear...', 'How are you?', 'I miss you', 'Please...', 'Love,'],
    structureAnalysis: ['称呼', '问候与思念', '近况汇报', '表达愿望', '结尾']
  },
  // === 二年级范文 ===
  {
    id: 'g2-01',
    grade: 2,
    type: '日记',
    title: '一次有趣的户外活动',
    titleEN: 'An Interesting Outdoor Activity',
    content: 'Saturday, April 15. Sunny\n\nToday was wonderful! My class went on a picnic in the park. We met at school gate at 8:30. We took buses to the park. The park was beautiful with many flowers and trees. We played games first. Then we had lunch together. We ate sandwiches, fruits, and drinks. After lunch, we flew kites. My kite was a big dragon. It flew very high! At 4:00, we went back. I was tired but happy. I will never forget this day!',
    translation: '4月15日，星期六，晴\n\n今天很美好！我们班去公园野餐。我们8点半在学校门口集合。我们坐公交车去公园。公园里有很多花和树，非常漂亮。我们先玩游戏。然后我们一起吃午饭。我们吃了三明治、水果和饮料。午饭后，我们放风筝。我的风筝是一条大龙。它飞得很高！4点钟，我们回去了。我很累但很开心。我永远不会忘记这一天！',
    wordCount: 102,
    score: 100,
    comments: [
      { highlight: 'Saturday, April 15. Sunny', explanation: '日记格式正确，日期天气齐全。' },
      { highlight: 'My class went on a picnic.', explanation: '使用过去时态描述活动。' },
      { highlight: 'The park was beautiful with many flowers and trees.', explanation: '环境描写生动。' },
      { highlight: 'I was tired but happy.', explanation: '表达复杂感受。' }
    ],
    grammarPoints: ['一般过去时', '日记格式', '地点介词'],
    usefulPhrases: ['went on a picnic', 'met at', 'played games', 'flew kites', 'tired but happy'],
    structureAnalysis: ['日期天气', '活动准备', '环境描写', '活动过程', '感受总结']
  },
  {
    id: 'g2-02',
    grade: 2,
    type: '记叙文',
    title: '我的生日派对',
    titleEN: 'My Birthday Party',
    content: 'Last Sunday was my birthday. I had a big party at home. Many friends came. My mom made a big chocolate cake. My friends gave me many presents. We sang "Happy Birthday" together. Then we played games. We ate cake and ice cream. Everyone had a good time. I felt very happy and lucky. Thank you, my dear friends!',
    translation: '上周日是我的生日。我在家举办了一个盛大的派对。很多朋友来了。我妈妈做了一个大巧克力蛋糕。我的朋友们给了我很多礼物。我们一起唱"生日快乐"。然后我们玩游戏。我们吃了蛋糕和冰淇淋。每个人都玩得很开心。我感到非常开心和幸运。谢谢你们，我亲爱的朋友！',
    wordCount: 85,
    score: 100,
    comments: [
      { highlight: 'Last Sunday was my birthday.', explanation: '点明时间和事件。' },
      { highlight: 'My mom made a big chocolate cake.', explanation: '描述家人的准备。' },
      { highlight: 'We sang "Happy Birthday" together.', explanation: '描述派对活动。' },
      { highlight: 'I felt very happy and lucky.', explanation: '表达内心感受。' }
    ],
    grammarPoints: ['一般过去时', '情感表达', '事件描述'],
    usefulPhrases: ['had a party', 'made a cake', 'gave me presents', 'had a good time'],
    structureAnalysis: ['事件背景', '派对准备', '活动过程', '情感表达', '感谢']
  },
  {
    id: 'g2-03',
    grade: 2,
    type: '说明文',
    title: '我的学校',
    titleEN: 'My School',
    content: 'My school is called Sunshine Primary School. It is big and beautiful. There are three teaching buildings, a library, a gym, and a big playground. There are about 1,200 students and 80 teachers. My favorite place is the library. It has many interesting books. We have classes from Monday to Friday. We learn Chinese, Math, English, Science, and Art. After school, we can join different clubs. I love my school!',
    translation: '我的学校叫阳光小学。它又大又漂亮。有三栋教学楼、一个图书馆、一个体育馆和一个大操场。我们学校大约有1200名学生和80名老师。我最喜欢的地方是图书馆。它有很多有趣的书。我们从周一到周五上课。我们学习语文、数学、英语、科学和美术。放学后，我们可以参加不同的俱乐部。我热爱我的学校！',
    wordCount: 95,
    score: 100,
    comments: [
      { highlight: 'My school is called Sunshine Primary School.', explanation: '介绍学校名称。' },
      { highlight: 'There are three teaching buildings...', explanation: '使用There be句型介绍设施。' },
      { highlight: 'My favorite place is the library.', explanation: '表达个人喜好。' },
      { highlight: 'we can join different clubs.', explanation: '课外活动介绍。' }
    ],
    grammarPoints: ['There be句型', '学校设施词汇', '科目名称'],
    usefulPhrases: ['is called', 'There are...', 'My favorite place is...', 'join... clubs'],
    structureAnalysis: ['学校名称', '设施介绍', '规模描述', '个人喜好', '学习生活']
  },
  {
    id: 'g2-04',
    grade: 2,
    type: '书信',
    title: '给笔友的信',
    titleEN: 'A Letter to My Pen Pal',
    content: 'Dear Amy,\n\nHow are you? I hope you are well. My name is Wang Fang, and I am eleven years old. I live in Beijing, China. I am a student at No. 5 Primary School. I like reading and drawing. My favorite subject is English because it is very interesting. I have a little brother. His name is Wang Lei. He is five years old. He likes playing with cars.\n\nWhat about you? What do you like doing? Do you have any brothers or sisters? I would love to hear from you soon.\n\nBest wishes,\nWang Fang',
    translation: '亲爱的艾米：\n\n你好吗？希望你一切安好。我叫王芳，今年11岁。我住在中国北京。我是第五小学的学生。我喜欢阅读和画画。我最喜欢的科目是英语，因为它非常有趣。我有一个弟弟。他叫王磊。他五岁了。他喜欢玩汽车。\n\n你呢？你喜欢做什么？你有兄弟姐妹吗？我期待很快收到你的回信。\n\n祝好，\n王芳',
    wordCount: 105,
    score: 100,
    comments: [
      { highlight: 'Dear Amy,', explanation: '正确的书信格式。' },
      { highlight: 'My name is Wang Fang, and I am eleven years old.', explanation: '自我介绍完整。' },
      { highlight: 'My favorite subject is English because...', explanation: '说明喜好原因。' },
      { highlight: 'I would love to hear from you soon.', explanation: '期待回信的表达。' }
    ],
    grammarPoints: ['书信格式', '自我介绍', '喜好表达'],
    usefulPhrases: ['I hope you are well.', 'My name is...', 'I live in...', 'I would love to...'],
    structureAnalysis: ['问候', '自我介绍', '家庭介绍', '提问互动', '结尾']
  },
  {
    id: 'g2-05',
    grade: 2,
    type: '看图写话',
    title: '春天来了',
    titleEN: 'Spring Is Coming',
    content: 'Spring is coming! The weather is getting warmer. The trees are turning green. Flowers are blooming. Birds are singing in the trees. People are wearing light clothes. Children are playing in the park. Some are flying kites, some are playing football, and some are having picnics. I love spring because it is full of life. Everything looks fresh and beautiful. I want to go on a trip with my family this spring!',
    translation: '春天来了！天气变得越来越暖和。树木变绿了。花儿开放了。鸟儿在树上唱歌。人们穿着轻便的衣服。孩子们在公园里玩耍。有的在放风筝，有的在踢足球，有的在野餐。我喜欢春天，因为它充满生机。一切看起来都新鲜又美丽。今年春天我想和家人去旅行！',
    wordCount: 88,
    score: 100,
    comments: [
      { highlight: 'Spring is coming!', explanation: '开门见山点明主题。' },
      { highlight: 'Birds are singing in the trees.', explanation: '动态描写增加画面感。' },
      { highlight: 'Some are flying kites, some are playing football...', explanation: '使用some...some...句型列举活动。' },
      { highlight: 'it is full of life.', explanation: '总结季节特点。' }
    ],
    grammarPoints: ['现在进行时', '季节词汇', 'some...some...句型'],
    usefulPhrases: ['is coming', 'getting warmer', 'turning green', 'full of life'],
    structureAnalysis: ['点明季节', '自然变化', '人物活动', '个人感受', '愿望表达']
  },
  // === 三年级范文 ===
  {
    id: 'g3-01',
    grade: 3,
    type: '记叙文',
    title: '难忘的一天',
    titleEN: 'An Unforgettable Day',
    content: 'Last Saturday was unforgettable. I woke up early because my parents said we were going to the zoo. I was very excited. After breakfast, we took the subway to the zoo. When we arrived, I saw many animals: tigers, lions, elephants, monkeys, and pandas. My favorite was the panda. It was eating bamboo leaves slowly. We took many photos. At noon, we had lunch at the zoo restaurant. In the afternoon, we watched a dolphin show. The dolphins jumped high and did many tricks. They were very clever! We left at 4 o\'clock. I felt tired but very happy. This was the best day ever!',
    translation: '上周六令人难忘。我早早醒来，因为爸爸妈妈说我们要去动物园。我非常兴奋。早餐后，我们坐地铁去动物园。当我们到达时，我看到了很多动物：老虎、狮子、大象、猴子和熊猫。我最喜欢熊猫。它正在慢慢地吃竹叶。我们拍了很多照片。中午，我们在动物园餐厅吃午饭。下午，我们看了海豚表演。海豚跳得很高，做了很多特技。它们非常聪明！我们4点钟离开。我感到很累但非常开心。这是最好的一天！',
    wordCount: 132,
    score: 100,
    comments: [
      { highlight: 'Last Saturday was unforgettable.', explanation: '开篇点题。' },
      { highlight: 'I was very excited.', explanation: '表达心情。' },
      { highlight: 'It was eating bamboo leaves slowly.', explanation: '动作描写生动。' },
      { highlight: 'The dolphins jumped high and did many tricks.', explanation: '精彩的表演描写。' },
      { highlight: 'This was the best day ever!', explanation: '总结感受，感情真挚。' }
    ],
    grammarPoints: ['一般过去时', 'because引导的原因状语从句', '动作描写'],
    usefulPhrases: ['woke up early', 'was excited', 'arrived at', 'took photos', 'best day ever'],
    structureAnalysis: ['事件起因', '出发准备', '到达见闻', '活动过程', '感受总结']
  },
  {
    id: 'g3-02',
    grade: 3,
    type: '议论文',
    title: '为什么我们要上学？',
    titleEN: 'Why Do We Go to School?',
    content: 'Why do we go to school? I think there are three main reasons. First, we go to school to learn knowledge. At school, we learn many subjects like Chinese, Math, English, and Science. These help us understand the world better. Second, we go to school to make friends. We meet many classmates and learn to work together. This helps us become more social. Third, we go to school to learn good habits. Teachers teach us to be honest, kind, and hardworking. Some people might say school is boring. But I think school is a great place to grow and learn. We should enjoy our school days!',
    translation: '我们为什么要上学？我认为有三个主要原因。首先，我们上学是为了学习知识。在学校，我们学习很多科目，比如语文、数学、英语和科学。这些帮助我们更好地了解世界。其次，我们上学是为了交朋友。我们遇到很多同学，学会合作。这帮助我们变得更善于社交。第三，我们上学是为了学习好习惯。老师教我们要诚实、善良和勤奋。有些人可能会说上学很无聊。但我认为学校是成长和学习的好地方。我们应该享受我们的校园时光！',
    wordCount: 135,
    score: 100,
    comments: [
      { highlight: 'Why do we go to school?', explanation: '以问题开头，吸引读者。' },
      { highlight: 'First... Second... Third...', explanation: '使用连接词使结构清晰。' },
      { highlight: 'Some people might say...', explanation: '考虑反方观点，论证更全面。' },
      { highlight: 'We should enjoy our school days!', explanation: '提出呼吁，升华主题。' }
    ],
    grammarPoints: ['议论文结构', '连接词使用', '观点表达'],
    usefulPhrases: ['I think...', 'First... Second... Third...', 'help us...', 'should...'],
    structureAnalysis: ['提出问题', '分点论证', '反驳反方', '总结呼吁']
  },
  {
    id: 'g3-03',
    grade: 3,
    type: '说明文',
    title: '如何保持健康',
    titleEN: 'How to Stay Healthy',
    content: 'It is very important to stay healthy. Here are some good ways. First, we should eat healthy food. We need to eat more fruits and vegetables. We should drink more water and less sugary drinks. Second, we should exercise every day. Running, swimming, and playing sports are good for our bodies. Third, we should sleep well. We need about 8-10 hours of sleep each night. Fourth, we should wash our hands often to keep clean. Finally, we should be happy. A happy mind makes a healthy body. If we follow these tips, we will be healthy and strong!',
    translation: '保持健康非常重要。这里有一些保持健康的好方法。首先，我们应该吃健康的食物。我们需要多吃水果和蔬菜。我们应该多喝水，少喝含糖饮料。其次，我们应该每天锻炼。跑步、游泳和做运动对我们的身体有好处。第三，我们应该睡好。我们每晚需要大约8-10小时的睡眠。第四，我们应该经常洗手保持清洁。最后，我们应该保持快乐。快乐的心态造就健康的身体。如果我们遵循这些建议，我们将健康又强壮！',
    wordCount: 128,
    score: 100,
    comments: [
      { highlight: 'It is very important to stay healthy.', explanation: '点明主题重要性。' },
      { highlight: 'First... Second... Third... Fourth... Finally...', explanation: '使用顺序连接词。' },
      { highlight: 'A happy mind makes a healthy body.', explanation: '富有哲理的表达。' },
      { highlight: 'If we follow these tips...', explanation: '条件句结尾，给出期望。' }
    ],
    grammarPoints: ['建议句型', '顺序连接词', '条件句'],
    usefulPhrases: ['It is important to...', 'Here are some...', 'should...', 'need to...', 'If we... we will...'],
    structureAnalysis: ['主题引入', '分点建议', '总结期望']
  },
  {
    id: 'g3-04',
    grade: 3,
    type: '书信',
    title: '感谢老师',
    titleEN: 'A Letter of Thanks to My Teacher',
    content: 'Dear Miss Li,\n\nI am writing to thank you for being such a great teacher. You are always kind and patient with us. When I had trouble with my math homework, you stayed after class to help me. You explained the problems clearly until I understood. You also encourage us to read more books and write better. Because of you, I have become more confident in English. You make learning fun and exciting. Thank you for everything you do for us. We all love you very much!\n\nWith love,\nZhang Wei',
    translation: '亲爱的李老师：\n\n我写这封信是为了感谢您成为一位如此出色的老师。您对我们总是和蔼可亲、耐心十足。当我数学作业遇到困难时，您课后留下来帮助我。您把问题解释得很清楚，直到我理解为止。您还鼓励我们多读书、写得更好。因为您，我对英语更有信心了。您让学习变得有趣又令人兴奋。感谢您为我们所做的一切。我们都非常爱您！\n\n爱您的，\n张伟',
    wordCount: 118,
    score: 100,
    comments: [
      { highlight: 'I am writing to thank you...', explanation: '点明写信目的。' },
      { highlight: 'When I had trouble... you stayed after class...', explanation: '具体事例说明感谢原因。' },
      { highlight: 'Because of you, I have become more confident.', explanation: '说明老师的影响。' },
      { highlight: 'You make learning fun and exciting.', explanation: '赞美老师的教学方式。' }
    ],
    grammarPoints: ['感谢信格式', '原因表达', '具体事例'],
    usefulPhrases: ['I am writing to...', 'thank you for...', 'Because of you...', 'make... fun'],
    structureAnalysis: ['点明目的', '描述品质', '具体事例', '表达影响', '再次感谢']
  },
  {
    id: 'g3-05',
    grade: 3,
    type: '日记',
    title: '第一次骑自行车',
    titleEN: 'My First Time Riding a Bicycle',
    content: 'Monday, May 20. Cloudy\n\nToday was special because I learned to ride a bicycle! My dad bought me a new bike last week. It is blue with white stripes. This morning, we went to the park to practice. At first, I was very nervous. I kept falling off. But my dad said, "Don\'t give up! Keep trying!" I tried again and again. Finally, I could ride for a short distance without falling. I felt so happy! Now I can ride my bike to school. I can\'t wait to show my friends!',
    translation: '5月20日，星期一，多云\n\n今天很特别，因为我学会了骑自行车！爸爸上周给我买了一辆新自行车。它是蓝色的，带有白色条纹。今天早上，我们去公园练习。一开始，我很紧张。我总是摔倒。但爸爸说："不要放弃！继续尝试！"我试了一次又一次。最后，我可以骑一小段距离而不摔倒了。我感到非常开心！现在我可以骑自行车去上学了。我迫不及待想展示给朋友们看！',
    wordCount: 115,
    score: 100,
    comments: [
      { highlight: 'Today was special because...', explanation: '点明事件重要性。' },
      { highlight: '"Don\'t give up! Keep trying!"', explanation: '引用对话增加真实感。' },
      { highlight: 'I tried again and again.', explanation: '描述坚持过程。' },
      { highlight: 'I felt so happy!', explanation: '成功后的喜悦。' }
    ],
    grammarPoints: ['一般过去时', '情感变化描写', '直接引语'],
    usefulPhrases: ['was a special day', 'At first...', 'kept...', 'Don\'t give up!', 'can\'t wait to...'],
    structureAnalysis: ['事件背景', '困难挑战', '鼓励支持', '成功时刻', '未来计划']
  },
  // === 四年级范文 ===
  {
    id: 'g4-01',
    grade: 4,
    type: '记叙文',
    title: '一次有趣的实验',
    titleEN: 'An Interesting Experiment',
    content: 'Last week in science class, we did an interesting experiment - making a volcano erupt! Our teacher gave us plastic cups, baking soda, vinegar, red food coloring, and clay. First, we shaped the clay around the cup to look like a volcano. Then we put baking soda into the cup. Next, we mixed vinegar with red food coloring. When we poured it in, the mixture fizzed and bubbled, and "lava" flowed down! Everyone cheered! Our teacher explained that baking soda and vinegar react to produce carbon dioxide gas. This experiment taught me that science is fun and amazing!',
    translation: '上周在科学课上，我们做了一个有趣的实验——让火山爆发！老师给了我们塑料杯、小苏打、醋、红色食用色素和黏土。首先，我们用黏土围绕杯子塑形，看起来像一座火山。然后我们把小苏打放进杯子里。接下来，我们把醋和红色食用色素混合在一起。当我们倒进去时，混合物冒泡起泡，"岩浆"流了下来！每个人都欢呼起来！老师解释说小苏打和醋反应会产生二氧化碳气体。这个实验让我明白科学既有趣又神奇！',
    wordCount: 168,
    score: 100,
    comments: [
      { highlight: 'we did an interesting experiment...', explanation: '点明实验主题。' },
      { highlight: 'First... Then... Next...', explanation: '使用顺序词描述步骤。' },
      { highlight: 'the mixture fizzed and bubbled...', explanation: '生动的现象描写。' },
      { highlight: 'This experiment taught me...', explanation: '总结收获。' }
    ],
    grammarPoints: ['实验步骤描述', '顺序连接词', '科学词汇'],
    usefulPhrases: ['did an experiment', 'First... Then... Next...', 'something amazing happened', 'taught me that...'],
    structureAnalysis: ['实验主题', '材料准备', '实验步骤', '现象描述', '原理讲解', '收获总结']
  },
  {
    id: 'g4-02',
    grade: 4,
    type: '议论文',
    title: '读书的好处',
    titleEN: 'The Benefits of Reading',
    content: 'Reading is one of the best habits we can have. First, reading increases our knowledge. Books are full of information about history, science, and culture. Second, reading improves our vocabulary and writing skills. When we read good books, we learn new words and sentence structures. Third, reading helps us relax. A good book can take us to different worlds and help us forget our worries. Fourth, reading develops our imagination. Stories help us create pictures in our minds. Some people say they don\'t have time to read. But even 15 minutes a day can make a big difference. Let\'s make reading a part of our daily life!',
    translation: '阅读是我们能拥有的最好习惯之一。首先，阅读增加我们的知识。书籍充满了关于历史、科学和文化的信息。其次，阅读提高我们的词汇量和写作能力。当我们阅读好书时，我们学习新单词和句子结构。第三，阅读帮助我们放松。一本好书可以带我们去不同的世界，帮助我们忘记烦恼。第四，阅读培养我们的想象力。故事帮助我们在脑海中创造画面。有些人说他们没有时间阅读。但即使每天15分钟也能产生很大的不同。让我们让阅读成为日常生活的一部分！',
    wordCount: 152,
    score: 100,
    comments: [
      { highlight: 'Reading is one of the best habits...', explanation: '开篇点明主题重要性。' },
      { highlight: 'First... Second... Third... Fourth...', explanation: '清晰的分点论证。' },
      { highlight: 'A good book can take us to different worlds...', explanation: '生动的比喻。' },
      { highlight: 'Let\'s make reading a part of our daily life!', explanation: '呼吁行动。' }
    ],
    grammarPoints: ['议论文结构', '分点论证', '反驳技巧'],
    usefulPhrases: ['one of the best...', 'There are many benefits...', 'helps us...', 'Let\'s...'],
    structureAnalysis: ['主题引入', '分点论证', '反驳观点', '呼吁行动']
  },
  {
    id: 'g4-03',
    grade: 4,
    type: '说明文',
    title: '我的家乡',
    titleEN: 'My Hometown',
    content: 'My hometown is Qingdao, a beautiful city on the east coast of China. Qingdao is famous for its blue sea and golden beaches. Every summer, many tourists come to swim and enjoy seafood. The city has many parks and mountains. Lao Mountain is popular with its beautiful scenery and fresh air. Qingdao is also known for its beer. The Qingdao Beer Festival is held every summer and attracts people from all over the world. I love my hometown because it is clean, friendly, and full of life. I hope you can visit someday!',
    translation: '我的家乡是青岛，中国东海岸的一座美丽城市。青岛以其蓝色的大海和金色的沙滩而闻名。每年夏天，许多游客来这里游泳和品尝海鲜。这座城市有许多公园和山脉。崂山很受欢迎，有美丽的风景和清新的空气。青岛也以啤酒闻名。青岛啤酒节每年夏天举办，吸引来自世界各地的人们。我爱我的家乡，因为它干净、友好、充满生机。我希望有一天你能来参观！',
    wordCount: 138,
    score: 100,
    comments: [
      { highlight: 'My hometown is Qingdao...', explanation: '介绍家乡名称和位置。' },
      { highlight: 'Qingdao is famous for...', explanation: '介绍家乡特色。' },
      { highlight: 'The Qingdao Beer Festival...', explanation: '文化活动介绍。' },
      { highlight: 'I love my hometown because...', explanation: '表达热爱的原因。' }
    ],
    grammarPoints: ['地点描述', '特色介绍', '被动语态'],
    usefulPhrases: ['is located on...', 'is famous for...', 'is known for...', 'I hope you can...'],
    structureAnalysis: ['家乡名称', '地理位置', '自然特色', '著名景点', '文化活动', '情感表达']
  },
  {
    id: 'g4-04',
    grade: 4,
    type: '书信',
    title: '邀请朋友来做客',
    titleEN: 'Inviting a Friend to Visit',
    content: 'Dear Tom,\n\nHow are you? I hope this letter finds you well. I am writing to invite you to visit my hometown during summer holidays. My hometown is Chengdu, a beautiful city in southwestern China. Chengdu is famous for delicious food, especially hot pot and spicy noodles. We can try local snacks together. There are many interesting places like the Giant Panda Research Base and Jinli Ancient Street. We can watch pandas and walk through old streets. My parents would be happy to meet you. Please let me know if you can come. I am looking forward to your reply!\n\nBest regards,\nChen Yu',
    translation: '亲爱的汤姆：\n\n你好吗？希望这封信能让你一切安好。我写这封信是为了邀请你暑假期间来我的家乡做客。我的家乡是成都，中国西南部的一座美丽城市。成都以美食闻名，尤其是火锅和辣面条。我们可以一起品尝当地小吃。还有很多有趣的地方，比如大熊猫研究基地和锦里古街。我们可以看熊猫，在老街上散步。我的父母会很高兴见到你。如果你能来，请告诉我。期待你的回复！\n\n此致，\n陈宇',
    wordCount: 162,
    score: 100,
    comments: [
      { highlight: 'I am writing to invite you...', explanation: '点明写信目的。' },
      { highlight: 'Chengdu is famous for delicious food...', explanation: '介绍家乡特色。' },
      { highlight: 'We can try local snacks together.', explanation: '具体活动安排。' },
      { highlight: 'I am looking forward to your reply!', explanation: '期待回复。' }
    ],
    grammarPoints: ['邀请信格式', '活动描述', '期待表达'],
    usefulPhrases: ['I am writing to invite you...', 'is famous for...', 'We can... together', 'looking forward to...'],
    structureAnalysis: ['问候', '邀请目的', '家乡介绍', '活动安排', '期待回复']
  },
  {
    id: 'g4-05',
    grade: 4,
    type: '看图写话',
    title: '一场暴风雨',
    titleEN: 'A Storm',
    content: 'Last Friday afternoon, a big storm came. The sky turned dark suddenly. Strong winds blew, and thunder roared loudly. Rain poured down heavily. People ran for shelter everywhere. I was at school. My teacher told us to stay inside. We watched the rain through the windows. Trees were bending in the wind. Some leaves and garbage were flying. After an hour, the storm stopped. The sun came out, and a beautiful rainbow appeared. Everything looked fresh and clean. What an exciting experience!',
    translation: '上周五下午，一场暴风雨来了。天空突然变暗。狂风呼啸，雷声大作。大雨倾盆而下。人们到处跑着寻找躲避的地方。我当时在学校。老师告诉我们待在室内。我们透过窗户看雨。树木在风中弯曲。一些树叶和垃圾在空中飞舞。一小时后，暴风雨停了。太阳出来了，天空中出现了一道美丽的彩虹。一切看起来都清新干净。多么令人兴奋的经历啊！',
    wordCount: 128,
    score: 100,
    comments: [
      { highlight: 'a big storm came.', explanation: '点明事件。' },
      { highlight: 'Strong winds blew, and thunder roared loudly.', explanation: '感官描写。' },
      { highlight: 'a beautiful rainbow appeared.', explanation: '暴风雨后的美景。' },
      { highlight: 'Everything looked fresh and clean.', explanation: '环境变化描写。' }
    ],
    grammarPoints: ['天气描写', '感官词汇', '事件顺序'],
    usefulPhrases: ['turned dark', 'blew', 'roared', 'poured down', 'appeared in the sky'],
    structureAnalysis: ['事件开始', '天气变化', '人们反应', '景物描写', '事件结束', '感受表达']
  },
  // === 五年级范文 ===
  {
    id: 'g5-01',
    grade: 5,
    type: '记叙文',
    title: '我学会了游泳',
    titleEN: 'I Learned to Swim',
    content: 'Learning to swim was challenging but rewarding. Last summer, my parents signed me up for swimming lessons. At first, I was scared of water. I could barely put my face in without panicking. But my coach was patient. He taught me to float first. "Relax and let the water hold you," he said. After many tries, I learned to float. Then came kicking and arm strokes. Every day, I practiced for an hour. There were times I wanted to give up, but I kept going. After two weeks, I could swim across the pool! I felt so proud. Now swimming is my favorite hobby. It taught me that perseverance pays off.',
    translation: '学会游泳很有挑战性但收获很大。去年夏天，父母给我报名参加了游泳课。一开始，我很害怕水。我几乎不能把脸放进水里而不惊慌。但我的教练很耐心。他先教我漂浮。"放松，让水托住你，"他说。经过多次尝试，我学会了漂浮。然后是踢腿和划臂。每天我练习一小时。有几次我想放弃，但我坚持下去了。两周后，我能游过泳池了！我感到非常自豪。现在游泳是我最喜欢的爱好。它教会我坚持会有回报。',
    wordCount: 185,
    score: 100,
    comments: [
      { highlight: 'Learning to swim was challenging but rewarding.', explanation: '开篇点题，点明意义。' },
      { highlight: '"Relax and let the water hold you," he said.', explanation: '引用教练的话，增加真实感。' },
      { highlight: 'There were times I wanted to give up, but I kept going.', explanation: '描述坚持过程。' },
      { highlight: 'It taught me that perseverance pays off.', explanation: '总结经验教训。' }
    ],
    grammarPoints: ['经历叙述', '情感变化', '直接引语'],
    usefulPhrases: ['was challenging but rewarding', 'At first...', 'After many tries...', 'taught me that...'],
    structureAnalysis: ['事件背景', '初始困难', '学习过程', '坚持与努力', '成功时刻', '经验总结']
  },
  {
    id: 'g5-02',
    grade: 5,
    type: '议论文',
    title: '电视的利弊',
    titleEN: 'Pros and Cons of Television',
    content: 'Television is common in modern life. It has both advantages and disadvantages. On one hand, TV is a great source of information and entertainment. We can learn news, science, and culture from programs. It provides fun shows and movies to relax us. On the other hand, watching too much TV is harmful. It damages eyesight and reduces physical activity. Some programs are unsuitable for children. Also, excessive TV watching takes time from reading and family. The key is to use TV wisely. We should choose good programs and limit viewing time. If we do that, TV can be helpful.',
    translation: '电视在现代生活中很常见。它既有优点也有缺点。一方面，电视是信息和娱乐的重要来源。我们可以从节目中了解新闻、科学和文化。它提供有趣的节目和电影让我们放松。另一方面，看太多电视有害。它损害视力，减少体育活动。有些节目不适合儿童。此外，过度看电视会占用阅读和家庭时间。关键是明智地使用电视。我们应该选择好的节目并限制观看时间。如果我们这样做，电视会很有帮助。',
    wordCount: 182,
    score: 100,
    comments: [
      { highlight: 'It has both advantages and disadvantages.', explanation: '点明论点。' },
      { highlight: 'On one hand... On the other hand...', explanation: '对比论证结构。' },
      { highlight: 'The key is to use television wisely.', explanation: '提出解决方案。' },
      { highlight: 'If we do that, TV can be helpful...', explanation: '总结观点。' }
    ],
    grammarPoints: ['利弊分析', '对比论证', '平衡观点'],
    usefulPhrases: ['has both advantages and disadvantages', 'On one hand... On the other hand...', 'The key is to...', 'If we do that...'],
    structureAnalysis: ['话题引入', '优点分析', '缺点分析', '解决方案', '总结观点']
  },
  {
    id: 'g5-03',
    grade: 5,
    type: '说明文',
    title: '如何制作三明治',
    titleEN: 'How to Make a Sandwich',
    content: 'Making a sandwich is easy and fun. Here is how to make a delicious ham and cheese sandwich. First, gather ingredients: two bread slices, ham, cheese, lettuce, tomato, mayonnaise, and butter. Next, prepare them: wash lettuce and tomato, slice tomato thinly. Then, spread butter on one side of each bread. On one slice, spread mayonnaise. Place ham on top, then cheese, then lettuce and tomato slices. Finally, put the other slice on top, butter side out. Cut diagonally. Now your sandwich is ready! Serve with milk or juice. Enjoy!',
    translation: '制作三明治既简单又有趣。下面是如何制作美味的火腿芝士三明治。首先，准备材料：两片面包、火腿、芝士、生菜、番茄、蛋黄酱和黄油。接下来，准备食材：清洗生菜和番茄，把番茄切成薄片。然后，在每片面包的一面涂上黄油。在一片面包上，涂上蛋黄酱。把火腿放在上面，然后是芝士，然后是生菜和番茄片。最后，把另一片面包放在上面，黄油面朝外。斜切成两半。现在你的三明治做好了！配上牛奶或果汁。享用吧！',
    wordCount: 188,
    score: 100,
    comments: [
      { highlight: 'Making a sandwich is easy and fun.', explanation: '开篇吸引读者。' },
      { highlight: 'First... Next... Then... Finally...', explanation: '清晰的步骤顺序。' },
      { highlight: 'Cut diagonally.', explanation: '收尾步骤。' },
      { highlight: 'Enjoy!', explanation: '友好结尾。' }
    ],
    grammarPoints: ['操作步骤描述', '顺序连接词', '祈使句'],
    usefulPhrases: ['Here is how to...', 'First... Next... Then... Finally...', 'gather your ingredients', 'Enjoy...'],
    structureAnalysis: ['引言', '材料准备', '分步操作', '收尾完成', '享用建议']
  },
  {
    id: 'g5-04',
    grade: 5,
    type: '书信',
    title: '给远方朋友的信',
    titleEN: 'A Letter to a Friend Far Away',
    content: 'Dear Sarah,\n\nIt has been almost a year since we last met. I miss you so much! How have you been? I hope you are doing well in your new school. Life here has been busy but exciting. I joined the school choir, and we are preparing for a concert next month. I also started learning piano. It is challenging, but I enjoy it. Have you tried any new activities?\n\nLast weekend, my family went camping in the mountains. We hiked to the top and had a picnic. The view was amazing! I took many photos and will send them soon. I wish you were there.\n\nPlease write back and tell me about your life. Remember, no matter how far apart we are, we will always be friends.\n\nWith love,\nEmma',
    translation: '亲爱的莎拉：\n\n自从我们上次见面已经快一年了。我非常想念你！你过得怎么样？希望你在新学校一切安好。这里的生活忙碌但令人兴奋。今年我加入了学校合唱团，我们正在为下个月的音乐会做准备。我还开始学习弹钢琴。这很有挑战性，但我很享受。你尝试过什么新活动吗？\n\n上周末，我的家人去山里露营。我们徒步到山顶并野餐。景色太美了！我拍了很多照片，很快会发给你。真希望你也在那里。\n\n请回信告诉我你的生活。记住，无论我们相隔多远，我们永远是朋友。\n\n爱你的，\n艾玛',
    wordCount: 175,
    score: 100,
    comments: [
      { highlight: 'It has been almost a year since...', explanation: '点明时间流逝。' },
      { highlight: 'I miss you so much!', explanation: '直接表达思念。' },
      { highlight: 'Life here has been busy but exciting.', explanation: '总结近况。' },
      { highlight: 'Remember, no matter how far apart we are...', explanation: '强调友谊。' }
    ],
    grammarPoints: ['书信格式', '思念表达', '经历分享'],
    usefulPhrases: ['It has been... since...', 'I miss you...', 'Life has been...', 'no matter how...'],
    structureAnalysis: ['问候与思念', '个人近况', '活动分享', '提问互动', '友谊强调']
  },
  {
    id: 'g5-05',
    grade: 5,
    type: '日记',
    title: '参加运动会',
    titleEN: 'The School Sports Day',
    content: 'Wednesday, October 20. Sunny\n\nToday was our school sports day, unforgettable! The day started with a parade. All classes marched with colorful flags. Then the principal gave a speech. After that, competitions began. I took part in the 100-meter race and long jump. In the race, I ran as fast as I could and came second! I was so excited. For long jump, I practiced hard. When it was my turn, I ran, jumped, and landed far. I won first place! My classmates cheered loudly. At the end, our class won the trophy for best performance. Everyone was happy. This taught me that hard work pays off and teamwork is important.',
    translation: '10月20日，星期三，晴\n\n今天是我们学校的运动会，令人难忘！一天从游行开始。所有班级举着彩旗行进。然后校长发表了演讲。之后，比赛开始了。我参加了100米赛跑和跳远。在比赛中，我尽可能快地跑，得了第二名！我非常兴奋。对于跳远，我刻苦练习。轮到我时，我跑、跳、落地很远。我赢得了第一名！同学们为我大声欢呼。最后，我们班赢得了最佳表现奖杯。每个人都很高兴。这教会我努力会有回报，团队合作很重要。',
    wordCount: 168,
    score: 100,
    comments: [
      { highlight: 'Today was our school sports day, unforgettable!', explanation: '开篇点题。' },
      { highlight: 'I ran as fast as I could and came second!', explanation: '比赛结果。' },
      { highlight: 'I practiced hard.', explanation: '准备过程。' },
      { highlight: 'This taught me that...', explanation: '经验总结。' }
    ],
    grammarPoints: ['事件叙述', '比赛词汇', '情感表达'],
    usefulPhrases: ['started with...', 'took part in...', 'ran as fast as I could', 'came in... place', 'practiced hard'],
    structureAnalysis: ['事件背景', '活动开始', '个人参与', '比赛过程', '结果与感受', '经验总结']
  },
  // === 六年级范文 ===
  {
    id: 'g6-01',
    grade: 6,
    type: '记叙文',
    title: '一次难忘的演讲',
    titleEN: 'An Unforgettable Speech',
    content: 'Last month, I gave my first public speech, one of my most memorable experiences. Our school held a "Good Habits" speech contest. At first, I was very nervous. I practiced every day after school. My teacher helped me improve and gave tips on standing and speaking. On contest day, I was fifth. When I walked onto stage, my heart beat fast. But when I started, I forgot my nerves. I talked about reading\'s importance and how it changed my life. I saw my teacher smiling, which gave me confidence. When I finished, everyone clapped. I won second prize! This taught me practice makes perfect and facing fears leads to great things.',
    translation: '上个月，我做了我的第一次公开演讲，这是我最难忘的经历之一。我们学校举办了一场"好习惯"演讲比赛。一开始，我非常紧张。我每天放学后都练习。我的老师帮助我改进演讲，并教我站立和说话的技巧。比赛那天，我是第五个演讲者。当我走上舞台时，我的心跳得很快。但当我开始演讲时，我忘记了紧张。我谈到了阅读的重要性以及它如何改变了我的生活。我看到老师对我微笑，这给了我信心。当我结束时，每个人都大声鼓掌。我获得了二等奖！这教会我熟能生巧，面对恐惧可以带来伟大的成就。',
    wordCount: 208,
    score: 100,
    comments: [
      { highlight: 'one of my most memorable experiences.', explanation: '开篇点明意义。' },
      { highlight: 'my heart beat fast.', explanation: '紧张心理描写。' },
      { highlight: 'I saw my teacher smiling, which gave me confidence.', explanation: '细节描写增加真实感。' },
      { highlight: 'This taught me practice makes perfect...', explanation: '经验总结。' }
    ],
    grammarPoints: ['经历叙述', '心理描写', '演讲技巧'],
    usefulPhrases: ['one of my most memorable...', 'At first...', 'heart beat fast', 'taught me that...'],
    structureAnalysis: ['事件背景', '准备过程', '演讲时刻', '心理变化', '结果与感受', '经验总结']
  },
  {
    id: 'g6-02',
    grade: 6,
    type: '议论文',
    title: '互联网的影响',
    titleEN: 'The Impact of the Internet',
    content: 'The Internet has become essential in modern life, with both positive and negative impacts. Positively, it provides instant access to information. We can learn anything with a few clicks. It connects people worldwide, making communication easier. Online education allows learning anywhere. E-commerce has changed shopping and business. However, overuse causes addiction and harms health. False information misleads people. Cyberbullying affects many young people. Privacy issues grow as personal data is shared online. In conclusion, the Internet is powerful. We should use it wisely, taking advantage of benefits while being aware of risks. With guidance and discipline, it enhances our lives.',
    translation: '互联网已经成为现代生活的重要组成部分，既有积极也有消极影响。积极方面，它提供即时获取信息的途径。我们只需点击几下就能了解任何事情。它连接世界各地的人们，使交流更容易。在线教育允许在任何地方学习。电子商务改变了购物和商业。然而，过度使用会导致成瘾并损害健康。虚假信息误导人们。网络欺凌影响许多年轻人。随着个人数据在网上共享，隐私问题越来越严重。总之，互联网很强大。我们应该明智地使用它，利用其好处同时意识到风险。通过指导和自律，它可以改善我们的生活。',
    wordCount: 225,
    score: 100,
    comments: [
      { highlight: 'with both positive and negative impacts.', explanation: '点明论点。' },
      { highlight: 'Positively... However...', explanation: '对比论证结构。' },
      { highlight: 'In conclusion, the Internet is powerful.', explanation: '总结观点。' },
      { highlight: 'With guidance and discipline...', explanation: '提出建议。' }
    ],
    grammarPoints: ['利弊分析', '对比论证', '复杂句式'],
    usefulPhrases: ['has become essential...', 'both positive and negative', 'In conclusion...', 'With...'],
    structureAnalysis: ['话题引入', '优点分析', '缺点分析', '总结建议']
  },
  {
    id: 'g6-03',
    grade: 6,
    type: '说明文',
    title: '我的梦想职业',
    titleEN: 'My Dream Job',
    content: 'When I grow up, I want to be a veterinarian. A vet is a doctor who cares for animals. I have loved animals since childhood. I have a pet dog named Lucky. When he was sick last year, the vet helped him recover. That made me want to become a vet. To achieve this, I need to study hard, especially biology and chemistry. I volunteer at an animal shelter every weekend, helping feed animals, clean cages, and play with them. This helps me understand different animals. Being a vet will be challenging, but I am willing to work hard. I want to help sick animals and make them healthy again. I believe caring for animals is rewarding.',
    translation: '当我长大后，我想成为一名兽医。兽医是照顾动物的医生。我从小就喜欢动物。我有一只叫幸运的宠物狗。去年他生病时，兽医帮助他康复了。这让我想成为一名兽医。为了实现这个目标，我需要努力学习，尤其是生物和化学。我每个周末都在动物收容所做志愿者，帮助喂动物、清洁笼子和陪它们玩耍。这帮助我了解不同的动物。成为兽医会很有挑战性，但我愿意努力工作。我想帮助生病的动物，让它们恢复健康。我相信照顾动物是有意义的。',
    wordCount: 198,
    score: 100,
    comments: [
      { highlight: 'When I grow up, I want to be a veterinarian.', explanation: '明确职业目标。' },
      { highlight: 'That made me want to become a vet.', explanation: '说明职业动机。' },
      { highlight: 'I volunteer at an animal shelter...', explanation: '描述准备行动。' },
      { highlight: 'I believe caring for animals is rewarding.', explanation: '表达信念。' }
    ],
    grammarPoints: ['职业描述', '动机表达', '计划说明'],
    usefulPhrases: ['When I grow up...', 'want to be...', 'That made me...', 'I volunteer...', 'I believe...'],
    structureAnalysis: ['职业目标', '动机原因', '准备计划', '未来展望']
  },
  {
    id: 'g6-04',
    grade: 6,
    type: '书信',
    title: '毕业感言',
    titleEN: 'Graduation Message',
    content: 'Dear Teachers and Friends,\n\nAs we prepare to graduate, I feel a mix of excitement and sadness. Excited because we are moving to a new chapter, but sad to leave this place we call home. I want to thank our teachers for their guidance and patience. They have taught us not only knowledge but also how to be good people. To my friends, we have shared so many memories - laughter, tears, and achievements. We have grown together. Even though we will go to different schools, our friendship will last forever. As we step into the future, let us remember to work hard, stay curious, and never stop learning. Congratulations to all of us! We did it!\n\nSincerely,\nClass 6-1',
    translation: '亲爱的老师和朋友们：\n\n当我们准备毕业时，我感到既兴奋又悲伤。兴奋是因为我们即将进入新的篇章，但悲伤是因为要离开这个我们称之为家的地方。我想感谢老师们的指导和耐心。他们不仅教给我们知识，还教我们如何成为好人。致我的朋友们，我们分享了太多回忆——欢笑、泪水和成就。我们一起成长。即使我们将去不同的学校，我们的友谊将永远持续。当我们踏入未来时，让我们记住努力工作、保持好奇心、永不停止学习。祝贺我们所有人！我们做到了！\n\n此致，\n六年级一班',
    wordCount: 215,
    score: 100,
    comments: [
      { highlight: 'I feel a mix of excitement and sadness.', explanation: '表达复杂情感。' },
      { highlight: 'They have taught us not only knowledge but also how to be good people.', explanation: '赞美老师的教导。' },
      { highlight: 'our friendship will last forever.', explanation: '强调友谊的永恒。' },
      { highlight: 'let us remember to work hard, stay curious, and never stop learning.', explanation: '提出希望与祝福。' }
    ],
    grammarPoints: ['毕业感言格式', '情感表达', '感谢与祝福'],
    usefulPhrases: ['a mix of...', 'not only... but also...', 'will last forever', 'let us remember to...'],
    structureAnalysis: ['情感表达', '感谢老师', '感谢朋友', '未来展望', '祝贺与告别']
  },
  {
    id: 'g6-05',
    grade: 6,
    type: '演讲稿',
    title: '保护环境，从我做起',
    titleEN: 'Protect the Environment, Start with Me',
    content: 'Dear classmates,\n\nToday, I want to talk about protecting our environment. Our planet is facing many problems: pollution, deforestation, and climate change. These affect our daily lives. What can we do? First, we can reduce waste by recycling and using reusable bags. Second, we can save energy by turning off lights and unplugging devices when not in use. Third, we can plant trees and protect green spaces. Fourth, we can use public transport or walk instead of driving. Every small action counts. If each of us does our part, we can make a big difference. Let us work together to protect our Earth - our only home. Thank you!',
    translation: '亲爱的同学们：\n\n今天，我想谈谈保护我们的环境。我们的星球面临着许多问题：污染、森林砍伐和气候变化。这些影响着我们的日常生活。我们能做些什么？首先，我们可以通过回收和使用可重复使用的袋子来减少浪费。其次，我们可以通过在不使用时关灯和拔掉电器插头来节约能源。第三，我们可以植树并保护绿地。第四，我们可以使用公共交通工具或步行而不是开车。每一个小行动都很重要。如果我们每个人都尽自己的一份力，我们就能产生很大的影响。让我们共同努力保护我们的地球——我们唯一的家园。谢谢！',
    wordCount: 205,
    score: 100,
    comments: [
      { highlight: 'Our planet is facing many problems...', explanation: '点明问题的严重性。' },
      { highlight: 'What can we do?', explanation: '提出问题引导思考。' },
      { highlight: 'First... Second... Third... Fourth...', explanation: '清晰的行动建议。' },
      { highlight: 'Every small action counts.', explanation: '强调行动的重要性。' },
      { highlight: 'Let us work together to protect our Earth.', explanation: '呼吁共同行动。' }
    ],
    grammarPoints: ['演讲稿格式', '问题提出', '行动建议', '呼吁号召'],
    usefulPhrases: ['is facing many problems', 'What can we do?', 'Every small action counts', 'Let us work together...'],
    structureAnalysis: ['开场引入', '问题阐述', '行动建议', '呼吁号召', '结尾致谢']
  }
];

export function getEssaysByGrade(grade: number): SampleEssay[] {
  return sampleEssays.filter(e => e.grade === grade);
}

export function getEssaysByType(type: SampleEssay['type']): SampleEssay[] {
  return sampleEssays.filter(e => e.type === type);
}

export function getEssayById(id: string): SampleEssay | undefined {
  return sampleEssays.find(e => e.id === id);
}
