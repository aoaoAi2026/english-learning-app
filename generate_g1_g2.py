import re, os

# ============================================================
# G1 & G2 单词生成器
# 输出适合 6-8 岁儿童的英语词汇到 TypeScript 文件
# ============================================================

G1_TOPICS = {
    'part1': ('Colors & Numbers', [
        # Colors (10)
        ('red', '红色', 'red', '/red/', '/rɛd/', 'adj', 'the color of blood', 'The apple is red.', '苹果是红色的。', '红色', 1),
        ('blue', '蓝色', 'blue', '/bluː/', '/blu/', 'adj', 'the color of sky', 'The sky is blue.', '天空是蓝色的。', '蓝色', 1),
        ('yellow', '黄色', 'yellow', '/ˈjeləʊ/', '/ˈjeloʊ/', 'adj', 'the color of the sun', 'The banana is yellow.', '香蕉是黄色的。', '黄色', 1),
        ('green', '绿色', 'green', '/griːn/', '/griːn/', 'adj', 'the color of grass', 'The grass is green.', '草是绿色的。', '绿色', 1),
        ('orange', '橙色', 'orange', '/ˈɒrɪndʒ/', '/ˈɔːrɪndʒ/', 'adj', 'the color of an orange', 'The orange is orange.', '橙子是橙色的。', '橙色', 1),
        ('pink', '粉色', 'pink', '/pɪŋk/', '/pɪŋk/', 'adj', 'light red color', 'Her dress is pink.', '她的裙子是粉色的。', '粉色', 1),
        ('purple', '紫色', 'purple', '/ˈpɜːpəl/', '/ˈpɜːrpəl/', 'adj', 'blue and red mixed', 'The flower is purple.', '花是紫色的。', '紫色', 1),
        ('white', '白色', 'white', '/waɪt/', '/waɪt/', 'adj', 'the color of snow', 'The paper is white.', '纸是白色的。', '白色', 1),
        ('black', '黑色', 'black', '/blæk/', '/blæk/', 'adj', 'the color of night', 'The cat is black.', '猫是黑色的。', '黑色', 1),
        ('brown', '棕色', 'brown', '/braʊn/', '/braʊn/', 'adj', 'the color of wood', 'The dog is brown.', '狗是棕色的。', '棕色', 1),
        # Numbers 1-10 (10)
        ('one', '一', 'one', '/wʌn/', '/wʌn/', 'num', 'the number 1', 'I have one apple.', '我有一个苹果。', '数字', 1),
        ('two', '二', 'two', '/tuː/', '/tuː/', 'num', 'the number 2', 'I have two pens.', '我有两支笔。', '数字', 1),
        ('three', '三', 'three', '/θriː/', '/θriː/', 'num', 'the number 3', 'I am three.', '我三岁了。', '数字', 1),
        ('four', '四', 'four', '/fɔː/', '/fɔːr/', 'num', 'the number 4', 'I have four books.', '我有四本书。', '数字', 1),
        ('five', '五', 'five', '/faɪv/', '/faɪv/', 'num', 'the number 5', 'I see five birds.', '我看见五只鸟。', '数字', 1),
        ('six', '六', 'six', '/sɪks/', '/sɪks/', 'num', 'the number 6', 'I am six years old.', '我六岁了。', '数字', 1),
        ('seven', '七', 'seven', '/ˈsevən/', '/ˈsevən/', 'num', 'the number 7', 'I have seven balls.', '我有七个球。', '数字', 1),
        ('eight', '八', 'eight', '/eɪt/', '/eɪt/', 'num', 'the number 8', 'There are eight chairs.', '有八把椅子。', '数字', 1),
        ('nine', '九', 'nine', '/naɪn/', '/naɪn/', 'num', 'the number 9', 'I have nine pencils.', '我有九支铅笔。', '数字', 1),
        ('ten', '十', 'ten', '/ten/', '/ten/', 'num', 'the number 10', 'Count to ten.', '数到十。', '数字', 1),
    ]),
    'part2': ('Family', [
        ('mum', '妈妈', 'mum', '/mʌm/', '/mʌm/', 'noun', 'informal word for mother', 'My mum is kind.', '我妈妈很善良。', '家人', 1),
        ('dad', '爸爸', 'dad', '/dæd/', '/dæd/', 'noun', 'informal word for father', 'My dad is tall.', '我爸爸很高。', '家人', 1),
        ('mommy', '妈咪', 'mommy', '/ˈmɒmi/', '/ˈmɑːmi/', 'noun', 'loving word for mother', 'Mommy, I love you!', '妈妈，我爱你！', '家人', 1),
        ('daddy', '爹地', 'daddy', '/ˈdædi/', '/ˈdædi/', 'noun', 'loving word for father', 'Daddy, read me a book!', '爸爸，给我读本书！', '家人', 1),
        ('baby', '宝宝', 'baby', '/ˈbeɪbi/', '/ˈbeɪbi/', 'noun', 'a very young child', 'The baby is sleeping.', '宝宝在睡觉。', '家人', 1),
        ('grandma', '奶奶/外婆', 'grandma', '/ˈɡrænmɑː/', '/ˈɡrænmɑː/', 'noun', "father's or mother's mother", 'My grandma bakes cakes.', '我奶奶会烤蛋糕。', '家人', 1),
        ('grandpa', '爷爷/外公', 'grandpa', '/ˈɡrænpɑː/', '/ˈɡrænpɑː/', 'noun', "father's or mother's father", 'My grandpa tells stories.', '我爷爷会讲故事。', '家人', 1),
        ('sister', '姐妹', 'sister', '/ˈsɪstə/', '/ˈsɪstər/', 'noun', 'a female sibling', 'I have a sister.', '我有一个姐姐/妹妹。', '家人', 1),
        ('brother', '兄弟', 'brother', '/ˈbrʌðə/', '/ˈbrʌðər/', 'noun', 'a male sibling', 'My brother plays games.', '我哥哥/弟弟会玩游戏。', '家人', 1),
        ('family', '家庭', 'family', '/ˈfæməli/', '/ˈfæməli/', 'noun', 'a group of people living together', 'My family is big.', '我的家庭很大。', '家人', 1),
        # Body parts (10)
        ('head', '头', 'head', '/hed/', '/hed/', 'noun', 'the top part of your body', 'My head hurts.', '我的头疼。', '身体', 1),
        ('eye', '眼睛', 'eye', '/aɪ/', '/aɪ/', 'noun', 'the organ for seeing', 'I have two eyes.', '我有两只眼睛。', '身体', 1),
        ('nose', '鼻子', 'nose', '/nəʊz/', '/noʊz/', 'noun', 'the organ for smelling', 'The dog has a wet nose.', '狗的鼻子是湿的。', '身体', 1),
        ('mouth', '嘴巴', 'mouth', '/maʊθ/', '/maʊθ/', 'noun', 'the part you eat with', 'Open your mouth.', '张开你的嘴巴。', '身体', 1),
        ('hand', '手', 'hand', '/hænd/', '/hænd/', 'noun', 'the part at the end of your arm', 'Raise your hand.', '举起你的手。', '身体', 1),
        ('foot', '脚', 'foot', '/fʊt/', '/fʊt/', 'noun', 'the part at the bottom of your leg', 'I have two feet.', '我有两只脚。', '身体', 1),
        ('ear', '耳朵', 'ear', '/ɪə/', '/ɪr/', 'noun', 'the organ for hearing', 'I hear with my ears.', '我用耳朵听。', '身体', 1),
        ('arm', '胳膊', 'arm', '/ɑːm/', '/ɑːrm/', 'noun', 'the part from shoulder to hand', 'I wave my arm.', '我挥动胳膊。', '身体', 1),
        ('leg', '腿', 'leg', '/leɡ/', '/leɡ/', 'noun', 'the part from knee to foot', 'I kick the ball with my leg.', '我用腿踢球。', '身体', 1),
        ('face', '脸', 'face', '/feɪs/', '/feɪs/', 'noun', 'the front part of your head', 'Wash your face.', '洗你的脸。', '身体', 1),
    ]),
    'part3': ('Animals - Farm & Pets', [
        ('dog', '狗', 'dog', '/dɒɡ/', '/dɔːɡ/', 'noun', 'a common pet that barks', 'The dog is cute.', '这只狗很可爱。', '动物', 1),
        ('cat', '猫', 'cat', '/kæt/', '/kæt/', 'noun', 'a common pet that meows', 'The cat is sleeping.', '猫在睡觉。', '动物', 1),
        ('bird', '鸟', 'bird', '/bɜːd/', '/bɜːrd/', 'noun', 'an animal that can fly', 'The bird sings.', '小鸟在唱歌。', '动物', 1),
        ('fish', '鱼', 'fish', '/fɪʃ/', '/fɪʃ/', 'noun', 'an animal that lives in water', 'The fish swims.', '鱼在游泳。', '动物', 1),
        ('rabbit', '兔子', 'rabbit', '/ˈræbɪt/', '/ˈræbɪt/', 'noun', 'a small animal with long ears', 'The rabbit hops.', '兔子在跳。', '动物', 1),
        ('mouse', '老鼠', 'mouse', '/maʊs/', '/maʊs/', 'noun', 'a very small rodent', 'The mouse is tiny.', '老鼠很小。', '动物', 1),
        ('hen', '母鸡', 'hen', '/hen/', '/hen/', 'noun', 'a female chicken on a farm', 'The hen lays eggs.', '母鸡下蛋。', '动物', 1),
        ('cow', '奶牛', 'cow', '/kaʊ/', '/kaʊ/', 'noun', 'a large farm animal that gives milk', 'The cow is big.', '奶牛很大。', '动物', 1),
        ('pig', '猪', 'pig', '/pɪɡ/', '/pɪɡ/', 'noun', 'a round farm animal', 'The pig says oink.', '小猪哼哼叫。', '动物', 1),
        ('duck', '鸭子', 'duck', '/dʌk/', '/dʌk/', 'noun', 'a bird that lives near water', 'The duck swims in the pond.', '鸭子在池塘里游泳。', '动物', 1),
        ('sheep', '绵羊', 'sheep', '/ʃiːp/', '/ʃiːp/', 'noun', 'a farm animal with wool', 'The sheep is fluffy.', '绵羊毛茸茸的。', '动物', 1),
        ('horse', '马', 'horse', '/hɔːs/', '/hɔːrs/', 'noun', 'a large animal people ride', 'The horse runs fast.', '马跑得很快。', '动物', 1),
        ('chicken', '小鸡', 'chicken', '/ˈtʃɪkɪn/', '/ˈtʃɪkɪn/', 'noun', 'a baby chick or a farm bird', 'The chicken is yellow.', '小鸡是黄色的。', '动物', 1),
        ('pet', '宠物', 'pet', '/pet/', '/pet/', 'noun', 'an animal you keep at home', 'I have a pet dog.', '我有一只宠物狗。', '动物', 1),
        ('frog', '青蛙', 'frog', '/frɒɡ/', '/frɔːɡ/', 'noun', 'a small green animal that jumps', 'The frog sits on a lily.', '青蛙坐在荷叶上。', '动物', 1),
        ('bear', '熊', 'bear', '/beə/', '/ber/', 'noun', 'a large strong animal', 'The bear is big and strong.', '熊又大又壮。', '动物', 1),
        ('monkey', '猴子', 'monkey', '/ˈmʌŋki/', '/ˈmʌŋki/', 'noun', 'an animal that likes to climb trees', 'The monkey swings on branches.', '猴子在树枝上荡来荡去。', '动物', 1),
        ('elephant', '大象', 'elephant', '/ˈelɪfənt/', '/ˈelɪfənt/', 'noun', 'a very large animal with a trunk', 'The elephant has a long trunk.', '大象有长长的鼻子。', '动物', 1),
        ('lion', '狮子', 'lion', '/ˈlaɪən/', '/ˈlaɪən/', 'noun', 'a large wild cat called the king of animals', 'The lion is the king of the jungle.', '狮子是丛林之王。', '动物', 1),
        ('tiger', '老虎', 'tiger', '/ˈtaɪɡə/', '/ˈtaɪɡər/', 'noun', 'a large wild cat with stripes', 'The tiger has orange and black stripes.', '老虎有橙色和黑色的条纹。', '动物', 1),
    ]),
    'part4': ('Food & Drink', [
        ('apple', '苹果', 'apple', '/ˈæpəl/', '/ˈæpəl/', 'noun', 'a round red or green fruit', 'An apple a day keeps the doctor away.', '每天一个苹果，医生远离我。', '食物', 1),
        ('banana', '香蕉', 'banana', '/bəˈnɑːnə/', '/bəˈnænə/', 'noun', 'a long yellow fruit', 'I like bananas.', '我喜欢吃香蕉。', '食物', 1),
        ('orange', '橙子', 'orange', '/ˈɒrɪndʒ/', '/ˈɔːrɪndʒ/', 'noun', 'a round orange fruit', 'The orange is sweet.', '橙子很甜。', '食物', 1),
        ('milk', '牛奶', 'milk', '/mɪlk/', '/mɪlk/', 'noun', 'a white drink from cows', 'I drink milk every morning.', '我每天早上喝牛奶。', '饮料', 1),
        ('water', '水', 'water', '/ˈwɔːtə/', '/ˈwɔːtər/', 'noun', 'the liquid you drink most', 'I drink water every day.', '我每天喝水。', '饮料', 1),
        ('juice', '果汁', 'juice', '/dʒuːs/', '/dʒuːs/', 'noun', 'drink made from fruit', 'I have orange juice.', '我喝了橙汁。', '饮料', 1),
        ('bread', '面包', 'bread', '/bred/', '/bred/', 'noun', 'food made from flour', 'I eat bread for breakfast.', '我早餐吃面包。', '食物', 1),
        ('egg', '鸡蛋', 'egg', '/eɡ/', '/eɡ/', 'noun', 'a food from chickens', 'I have an egg for breakfast.', '我早餐吃鸡蛋。', '食物', 1),
        ('rice', '米饭', 'rice', '/raɪs/', '/raɪs/', 'noun', 'white food from Asia', 'I eat rice every day.', '我每天都吃米饭。', '食物', 1),
        ('cake', '蛋糕', 'cake', '/keɪk/', '/keɪk/', 'noun', 'a sweet food for birthdays', 'I have a birthday cake.', '我有一个生日蛋糕。', '食物', 1),
        ('cookie', '饼干', 'cookie', '/ˈkʊki/', '/ˈkʊki/', 'noun', 'a small sweet biscuit', 'I eat a cookie after school.', '我放学后吃饼干。', '食物', 1),
        ('candy', '糖果', 'candy', '/ˈkændi/', '/ˈkændi/', 'noun', 'a sweet treat', 'I like candy very much.', '我很喜欢糖果。', '食物', 1),
        ('ice cream', '冰淇淋', 'ice cream', '/aɪs kriːm/', '/aɪs kriːm/', 'noun', 'a cold sweet frozen food', 'I eat ice cream in summer.', '夏天我吃冰淇淋。', '食物', 1),
        ('chicken', '鸡肉', 'chicken', '/ˈtʃɪkɪn/', '/ˈtʃɪkɪn/', 'noun', 'meat from a chicken', 'I eat chicken for lunch.', '我午餐吃鸡肉。', '食物', 1),
        ('fish', '鱼肉', 'fish', '/fɪʃ/', '/fɪʃ/', 'noun', 'meat from a fish', 'I eat fish with rice.', '我配米饭吃鱼。', '食物', 1),
        ('noodle', '面条', 'noodle', '/ˈnuːdəl/', '/ˈnuːdəl/', 'noun', 'long thin food made from flour', 'I eat noodles for lunch.', '我午餐吃面条。', '食物', 1),
        ('soup', '汤', 'soup', '/suːp/', '/suːp/', 'noun', 'liquid food with things in it', 'This soup is very hot.', '这个汤很烫。', '食物', 1),
        ('pizza', '披萨', 'pizza', '/ˈpiːtsə/', '/ˈpiːtsə/', 'noun', 'a round flat bread with cheese', 'I love pizza!', '我爱吃披萨！', '食物', 1),
        ('hamburger', '汉堡', 'hamburger', '/ˈhæmbɜːɡə/', '/ˈhæmbɜːrɡər/', 'noun', 'meat in a bread roll', 'I eat a hamburger for lunch.', '我午餐吃汉堡。', '食物', 1),
        ('vegetable', '蔬菜', 'vegetable', '/ˈvedʒtəbəl/', '/ˈvedʒtəbəl/', 'noun', 'a plant used as food', 'Eat more vegetables!', '多吃蔬菜！', '食物', 1),
    ]),
    'part5': ('School Items', [
        ('book', '书', 'book', '/bʊk/', '/bʊk/', 'noun', 'something you read', 'I read a book every day.', '我每天读书。', '学校', 1),
        ('pen', '钢笔', 'pen', '/pen/', '/pen/', 'noun', 'something you write with', 'I write with a pen.', '我用钢笔写字。', '学校', 1),
        ('pencil', '铅笔', 'pencil', '/ˈpensəl/', '/ˈpensəl/', 'noun', 'a writing tool with lead', 'I draw with a pencil.', '我用铅笔画画。', '学校', 1),
        ('bag', '书包', 'bag', '/bæɡ/', '/bæɡ/', 'noun', 'a container for carrying things', 'I carry my bag to school.', '我背书包去学校。', '学校', 1),
        ('ruler', '尺子', 'ruler', '/ˈruːlə/', '/ˈruːlər/', 'noun', 'a tool for measuring and drawing lines', 'I use a ruler to draw lines.', '我用尺子画线。', '学校', 1),
        ('eraser', '橡皮', 'eraser', '/ɪˈreɪzə/', '/ɪˈreɪzər/', 'noun', 'a thing that removes pencil marks', 'I use an eraser to fix mistakes.', '我用橡皮擦改错误。', '学校', 1),
        ('crayon', '蜡笔', 'crayon', '/ˈkreɪən/', '/ˈkreɪən/', 'noun', 'a colored wax stick for drawing', 'I draw with crayons.', '我用蜡笔画画。', '学校', 1),
        ('paper', '纸', 'paper', '/ˈpeɪpə/', '/ˈpeɪpər/', 'noun', 'a flat white thing to write on', 'I write on paper.', '我在纸上写字。', '学校', 1),
        ('chair', '椅子', 'chair', '/tʃeə/', '/tʃer/', 'noun', 'something you sit on', 'I sit on a chair.', '我坐在椅子上。', '学校', 1),
        ('desk', '桌子', 'desk', '/desk/', '/desk/', 'noun', 'a table for working or studying', 'My book is on the desk.', '我的书在桌子上。', '学校', 1),
        ('teacher', '老师', 'teacher', '/ˈtiːtʃə/', '/ˈtiːtʃər/', 'noun', 'a person who teaches', 'My teacher is very kind.', '我的老师很和蔼。', '学校', 1),
        ('student', '学生', 'student', '/ˈstjuːdənt/', '/ˈstuːdənt/', 'noun', 'a person who learns at school', 'I am a student.', '我是一名学生。', '学校', 1),
        ('class', '课', 'class', '/klɑːs/', '/klæs/', 'noun', 'a group of students having a lesson', 'We have English class today.', '今天我们有英语课。', '学校', 1),
        ('school', '学校', 'school', '/skuːl/', '/skuːl/', 'noun', 'a place where you learn', 'I go to school every day.', '我每天去学校。', '学校', 1),
        ('homework', '作业', 'homework', '/ˈhəʊmwɜːk/', '/ˈhoʊmwɜːrk/', 'noun', 'work you do at home after school', 'I do my homework every day.', '我每天做作业。', '学校', 1),
        ('friend', '朋友', 'friend', '/frend/', '/frend/', 'noun', 'a person you like and play with', 'My friend sits next to me.', '我的朋友坐在我旁边。', '学校', 1),
        ('ball', '球', 'ball', '/bɔːl/', '/bɔːl/', 'noun', 'a round toy you throw or kick', 'The children play with a ball.', '孩子们在玩球。', '学校', 1),
        ('toy', '玩具', 'toy', '/tɔɪ/', '/tɔɪ/', 'noun', 'a thing children play with', 'I have many toys.', '我有很多玩具。', '学校', 1),
        ('game', '游戏', 'game', '/ɡeɪm/', '/ɡeɪm/', 'noun', 'something fun you play', 'We play games in class.', '我们在课堂上做游戏。', '学校', 1),
        ('sing', '唱歌', 'sing', '/sɪŋ/', '/sɪŋ/', 'verb', 'to make music with your voice', 'We sing songs in music class.', '我们在音乐课唱歌。', '动作', 1),
    ]),
    'part6': ('Daily Activities & Actions', [
        ('eat', '吃', 'eat', '/iːt/', '/iːt/', 'verb', 'to put food in your mouth and swallow', 'I eat breakfast at home.', '我在家吃早餐。', '动作', 1),
        ('drink', '喝', 'drink', '/drɪŋk/', '/drɪŋk/', 'verb', 'to take liquid into your body', 'I drink water every day.', '我每天喝水。', '动作', 1),
        ('sleep', '睡觉', 'sleep', '/sliːp/', '/sliːp/', 'verb', 'to rest with your eyes closed at night', 'I sleep at nine o clock.', '我九点睡觉。', '动作', 1),
        ('wake up', '起床', 'wake up', '/weɪk ʌp/', '/weɪk ʌp/', 'verb', 'to get out of bed in the morning', 'I wake up at seven.', '我七点起床。', '动作', 1),
        ('run', '跑', 'run', '/rʌn/', '/rʌn/', 'verb', 'to move fast with your legs', 'I run in the park.', '我在公园跑步。', '动作', 1),
        ('walk', '走路', 'walk', '/wɔːk/', '/wɔːk/', 'verb', 'to move on foot', 'I walk to school.', '我走路去学校。', '动作', 1),
        ('jump', '跳', 'jump', '/dʒʌmp/', '/dʒʌmp/', 'verb', 'to push your body off the ground with your legs', 'The frog jumps high.', '青蛙跳得很高。', '动作', 1),
        ('play', '玩', 'play', '/pleɪ/', '/pleɪ/', 'verb', 'to have fun with toys or games', 'I play with my friends.', '我和朋友们一起玩。', '动作', 1),
        ('read', '读', 'read', '/riːd/', '/riːd/', 'verb', 'to look at words and understand them', 'I read books every day.', '我每天读书。', '动作', 1),
        ('write', '写', 'write', '/raɪt/', '/raɪt/', 'verb', 'to make letters and words on paper', 'I write my name.', '我写我的名字。', '动作', 1),
        ('draw', '画画', 'draw', '/drɔː/', '/drɔː/', 'verb', 'to make pictures with a pencil or crayon', 'I draw pictures in art class.', '我在美术课画画。', '动作', 1),
        ('swim', '游泳', 'swim', '/swɪm/', '/swɪm/', 'verb', 'to move through water', 'I swim in the pool in summer.', '夏天我在游泳池游泳。', '动作', 1),
        ('sit', '坐', 'sit', '/sɪt/', '/sɪt/', 'verb', 'to put your body on a chair', 'I sit on my chair.', '我坐在椅子上。', '动作', 1),
        ('stand', '站', 'stand', '/stænd/', '/stænd/', 'verb', 'to be on your feet', 'I stand up when the teacher asks.', '老师提问时我站起来。', '动作', 1),
        ('open', '打开', 'open', '/ˈəʊpən/', '/ˈoʊpən/', 'verb', 'to make something not closed', 'Open the door, please.', '请打开门。', '动作', 1),
        ('close', '关闭', 'close', '/kləʊz/', '/kloʊz/', 'verb', 'to make something shut', 'Close your eyes.', '闭上眼睛。', '动作', 1),
        ('see', '看见', 'see', '/siː/', '/siː/', 'verb', 'to look at something with your eyes', 'I see a bird in the tree.', '我看见树上有一只鸟。', '动作', 1),
        ('hear', '听见', 'hear', '/hɪə/', '/hɪr/', 'verb', 'to receive sound with your ears', 'I hear music in the room.', '我听见房间里有音乐。', '动作', 1),
        ('look', '看', 'look', '/lʊk/', '/lʊk/', 'verb', 'to use your eyes', 'Look at the blackboard.', '看黑板。', '动作', 1),
        ('go', '去', 'go', '/ɡəʊ/', '/ɡoʊ/', 'verb', 'to move from one place to another', 'I go to school every day.', '我每天去学校。', '动作', 1),
    ]),
    'part7': ('Clothes & Weather', [
        ('hat', '帽子', 'hat', '/hæt/', '/hæt/', 'noun', 'something you wear on your head', 'I wear a hat in summer.', '夏天我戴帽子。', '衣物', 1),
        ('coat', '外套', 'coat', '/kəʊt/', '/koʊt/', 'noun', 'a warm piece of clothing for outside', 'Put on your coat.', '穿上你的外套。', '衣物', 1),
        ('dress', '裙子', 'dress', '/dres/', '/dres/', 'noun', 'a piece of clothing for girls', 'She wears a red dress.', '她穿了一条红裙子。', '衣物', 1),
        ('shirt', '衬衫', 'shirt', '/ʃɜːt/', '/ʃɜːrt/', 'noun', 'a piece of clothing for your top', 'My shirt is white.', '我的衬衫是白色的。', '衣物', 1),
        ('shoe', '鞋子', 'shoe', '/ʃuː/', '/ʃuː/', 'noun', 'something you wear on your feet', 'These shoes are new.', '这双鞋是新的。', '衣物', 1),
        ('sock', '袜子', 'sock', '/sɒk/', '/sɔːk/', 'noun', 'something you wear on your feet inside shoes', 'I have new socks.', '我有新袜子。', '衣物', 1),
        ('glove', '手套', 'glove', '/ɡlʌv/', '/ɡlʌv/', 'noun', 'something you wear on your hands in winter', 'My gloves are warm.', '我的手套很暖和。', '衣物', 1),
        ('rain', '雨', 'rain', '/reɪn/', '/reɪn/', 'noun', 'water that falls from clouds', 'It is raining today.', '今天在下雨。', '天气', 1),
        ('sun', '太阳', 'sun', '/sʌn/', '/sʌn/', 'noun', 'the big bright thing in the sky', 'The sun is bright.', '太阳很亮。', '天气', 1),
        ('wind', '风', 'wind', '/wɪnd/', '/wɪnd/', 'noun', 'moving air outside', 'The wind is strong today.', '今天风很大。', '天气', 1),
        ('snow', '雪', 'snow', '/snəʊ/', '/snoʊ/', 'noun', 'white frozen water that falls in winter', 'Snow falls in winter.', '冬天下雪。', '天气', 1),
        ('hot', '热的', 'hot', '/hɒt/', '/hɑːt/', 'adj', 'having a high temperature', 'It is very hot today.', '今天很热。', '天气', 1),
        ('cold', '冷的', 'cold', '/kəʊld/', '/koʊld/', 'adj', 'having a low temperature', 'It is very cold in winter.', '冬天很冷。', '天气', 1),
        ('warm', '暖和的', 'warm', '/wɔːm/', '/wɔːrm/', 'adj', 'a little hot, comfortable temperature', 'It is warm in spring.', '春天很暖和。', '天气', 1),
        ('cool', '凉爽的', 'cool', '/kuːl/', '/kuːl/', 'adj', 'a little cold but nice', 'The evening is cool.', '傍晚很凉爽。', '天气', 1),
        ('sky', '天空', 'sky', '/skaɪ/', '/skaɪ/', 'noun', 'the space above us', 'The sky is blue.', '天空是蓝色的。', '天气', 1),
        ('cloud', '云', 'cloud', '/klaʊd/', '/klaʊd/', 'noun', 'white things floating in the sky', 'There are white clouds in the sky.', '天上有白云。', '天气', 1),
        ('rainbow', '彩虹', 'rainbow', '/ˈreɪnbəʊ/', '/ˈreɪnboʊ/', 'noun', 'colorful arc in the sky after rain', 'I see a rainbow after the rain.', '雨后我看见了彩虹。', '天气', 1),
        ('summer', '夏天', 'summer', '/ˈsʌmə/', '/ˈsʌmər/', 'noun', 'the hot season of the year', 'I swim in summer.', '夏天我游泳。', '季节', 1),
        ('winter', '冬天', 'winter', '/ˈwɪntə/', '/ˈwɪntər/', 'noun', 'the cold season of the year', 'It is cold in winter.', '冬天很冷。', '季节', 1),
    ]),
    'part8': ('Toys, Shapes & Opposites', [
        ('ball', '球', 'ball', '/bɔːl/', '/bɔːl/', 'noun', 'a round toy', 'I kick the ball.', '我踢球。', '玩具', 1),
        ('balloon', '气球', 'balloon', '/bəˈluːn/', '/bəˈluːn/', 'noun', 'a rubber bag filled with air', 'The balloon is red.', '气球是红色的。', '玩具', 1),
        ('doll', '娃娃', 'doll', '/dɒl/', '/dɑːl/', 'noun', 'a toy that looks like a person', 'I have a baby doll.', '我有一个娃娃。', '玩具', 1),
        ('car', '汽车', 'car', '/kɑː/', '/kɑːr/', 'noun', 'a vehicle with four wheels', 'The red car is fast.', '红色的汽车跑得很快。', '玩具', 1),
        ('bus', '公共汽车', 'bus', '/bʌs/', '/bʌs/', 'noun', 'a big vehicle that carries many people', 'I take the bus to school.', '我坐公共汽车去学校。', '交通工具', 1),
        ('bike', '自行车', 'bike', '/baɪk/', '/baɪk/', 'noun', 'a vehicle with two wheels', 'I ride my bike.', '我骑自行车。', '交通工具', 1),
        ('plane', '飞机', 'plane', '/pleɪn/', '/pleɪn/', 'noun', 'a vehicle that flies in the sky', 'The plane flies in the sky.', '飞机在天上飞。', '交通工具', 1),
        ('boat', '船', 'boat', '/bəʊt/', '/boʊt/', 'noun', 'a vehicle that floats on water', 'The boat is on the water.', '船在水上。', '交通工具', 1),
        ('shape', '形状', 'shape', '/ʃeɪp/', '/ʃeɪp/', 'noun', 'the form of something', 'What shape is this?', '这是什么形状？', '形状', 1),
        ('circle', '圆形', 'circle', '/ˈsɜːkəl/', '/ˈsɜːrkəl/', 'noun', 'a round shape', 'The moon is a circle.', '月亮是圆形的。', '形状', 1),
        ('square', '正方形', 'square', '/skweə/', '/skwer/', 'noun', 'a shape with four equal sides', 'The box is a square.', '盒子是正方形的。', '形状', 1),
        ('big', '大的', 'big', '/bɪɡ/', '/bɪɡ/', 'adj', 'large in size', 'The elephant is big.', '大象很大。', '反义词', 1),
        ('small', '小的', 'small', '/smɔːl/', '/smɔːl/', 'adj', 'not large in size', 'The mouse is small.', '老鼠很小。', '反义词', 1),
        ('tall', '高的', 'tall', '/tɔːl/', '/tɔːl/', 'adj', 'not short, having height', 'My dad is tall.', '我爸爸很高。', '反义词', 1),
        ('short', '矮的', 'short', '/ʃɔːt/', '/ʃɔːrt/', 'adj', 'not tall', 'I am short.', '我个子矮。', '反义词', 1),
        ('happy', '开心的', 'happy', '/ˈhæpi/', '/ˈhæpi/', 'adj', 'feeling good and joyful', 'I am very happy today.', '我今天很开心。', '情感', 1),
        ('sad', '伤心的', 'sad', '/sæd/', '/sæd/', 'adj', 'feeling unhappy', 'The boy looks sad.', '这个男孩看起来很伤心。', '情感', 1),
        ('good', '好的', 'good', '/ɡʊd/', '/ɡʊd/', 'adj', 'positive, nice, right', 'This is a good book.', '这是一本好书。', '反义词', 1),
        ('bad', '坏的', 'bad', '/bæd/', '/bæd/', 'adj', 'not good, negative', 'Too much candy is bad for you.', '吃太多糖果对身体不好。', '反义词', 1),
        ('new', '新的', 'new', '/njuː/', '/nuː/', 'adj', 'just made, not old', 'I have a new bag.', '我有一个新书包。', '反义词', 1),
    ]),
    'part9': ('Places & Prepositions', [
        ('home', '家', 'home', '/həʊm/', '/hoʊm/', 'noun', 'the place where you live', 'I go home after school.', '放学后我回家。', '地点', 1),
        ('park', '公园', 'park', '/pɑːk/', '/pɑːrk/', 'noun', 'a place with trees and grass', 'I play in the park.', '我在公园玩。', '地点', 1),
        ('zoo', '动物园', 'zoo', '/zuː/', '/zuː/', 'noun', 'a place where wild animals live', 'I see lions at the zoo.', '我在动物园看狮子。', '地点', 1),
        ('farm', '农场', 'farm', '/fɑːm/', '/fɑːrm/', 'noun', 'a place where farmers grow food and keep animals', 'I see cows on the farm.', '我在农场看见奶牛。', '地点', 1),
        ('beach', '海滩', 'beach', '/biːtʃ/', '/biːtʃ/', 'noun', 'a sandy place by the sea', 'I play on the beach.', '我在海滩上玩。', '地点', 1),
        ('river', '河流', 'river', '/ˈrɪvə/', '/ˈrɪvər/', 'noun', 'a long line of water flowing to the sea', 'The river is long.', '河流很长。', '地点', 1),
        ('lake', '湖泊', 'lake', '/leɪk/', '/leɪk/', 'noun', 'a large area of water surrounded by land', 'The lake is beautiful.', '湖泊很美。', '地点', 1),
        ('mountain', '山', 'mountain', '/ˈmaʊntɪn/', '/ˈmaʊntən/', 'noun', 'a very high piece of land', 'The mountain is very high.', '山很高。', '地点', 1),
        ('tree', '树', 'tree', '/triː/', '/triː/', 'noun', 'a tall plant with a trunk and branches', 'The tree is green.', '树是绿色的。', '地点', 1),
        ('flower', '花', 'flower', '/ˈflaʊə/', '/ˈflaʊər/', 'noun', 'the colored part of a plant', 'The flower is beautiful.', '花很漂亮。', '地点', 1),
        ('in', '在...里面', 'in', '/ɪn/', '/ɪn/', 'prep', 'inside something', 'The cat is in the box.', '猫在盒子里。', '介词', 1),
        ('on', '在...上面', 'on', '/ɒn/', '/ɑːn/', 'prep', 'above and touching something', 'The book is on the desk.', '书在桌子上。', '介词', 1),
        ('under', '在...下面', 'under', '/ˈʌndə/', '/ˈʌndər/', 'prep', 'below something', 'The ball is under the chair.', '球在椅子下面。', '介词', 1),
        ('up', '向上', 'up', '/ʌp/', '/ʌp/', 'adv', 'towards a higher place', 'Look up!', '往上看！', '介词', 1),
        ('down', '向下', 'down', '/daʊn/', '/daʊn/', 'adv', 'towards a lower place', 'Sit down.', '坐下。', '介词', 1),
        ('here', '这里', 'here', '/hɪə/', '/hɪr/', 'adv', 'in this place', 'Come here.', '到这里来。', '地点', 1),
        ('there', '那里', 'there', '/ðeə/', '/ðer/', 'adv', 'in that place', 'Go there.', '去那里。', '地点', 1),
        ('garden', '花园', 'garden', '/ˈɡɑːdən/', '/ˈɡɑːrdən/', 'noun', 'a place where flowers and plants grow', 'I grow flowers in the garden.', '我在花园里种花。', '地点', 1),
        ('pool', '游泳池', 'pool', '/puːl/', '/puːl/', 'noun', 'an area of water for swimming', 'I swim in the pool.', '我在游泳池游泳。', '地点', 1),
        ('market', '市场', 'market', '/ˈmɑːkɪt/', '/ˈmɑːrkɪt/', 'noun', 'a place where people buy food', 'We buy fruit at the market.', '我们在市场买水果。', '地点', 1),
    ]),
    'part10': ('Time, Days & Verbs Review', [
        ('day', '白天/一天', 'day', '/deɪ/', '/deɪ/', 'noun', 'the time from morning to night', 'What a beautiful day!', '多么美好的一天！', '时间', 1),
        ('night', '夜晚', 'night', '/naɪt/', '/naɪt/', 'noun', 'the time from evening to morning', 'The stars come out at night.', '星星在夜晚出现。', '时间', 1),
        ('morning', '早上', 'morning', '/ˈmɔːnɪŋ/', '/ˈmɔːrnɪŋ/', 'noun', 'the early part of the day', 'I eat breakfast in the morning.', '我早上吃早餐。', '时间', 1),
        ('afternoon', '下午', 'afternoon', '/ˌɑːftəˈnuːn/', '/ˌæftərˈnuːn/', 'noun', 'the time between noon and evening', 'I play in the afternoon.', '我下午玩。', '时间', 1),
        ('evening', '傍晚', 'evening', '/ˈiːvnɪŋ/', '/ˈiːvnɪŋ/', 'noun', 'the time between afternoon and night', 'I do homework in the evening.', '我傍晚做作业。', '时间', 1),
        ('today', '今天', 'today', '/təˈdeɪ/', '/təˈdeɪ/', 'noun', 'this day', 'Today is Monday.', '今天是星期一。', '时间', 1),
        ('Monday', '星期一', 'Monday', '/ˈmʌndeɪ/', '/ˈmʌndeɪ/', 'noun', 'the first day of the week', 'Today is Monday.', '今天是星期一。', '时间', 1),
        ('Tuesday', '星期二', 'Tuesday', '/ˈtjuːzdeɪ/', '/ˈtuːzdeɪ/', 'noun', 'the second day of the week', 'Tuesday comes after Monday.', '星期二在星期一之后。', '时间', 1),
        ('Wednesday', '星期三', 'Wednesday', '/ˈwenzdeɪ/', '/ˈwenzdeɪ/', 'noun', 'the third day of the week', 'Wednesday is in the middle of the week.', '星期三在一周的中间。', '时间', 1),
        ('Thursday', '星期四', 'Thursday', '/ˈθɜːzdeɪ/', '/ˈθɜːrzdeɪ/', 'noun', 'the fourth day of the week', 'Thursday comes before Friday.', '星期四在星期五之前。', '时间', 1),
        ('Friday', '星期五', 'Friday', '/ˈfraɪdeɪ/', '/ˈfraɪdeɪ/', 'noun', 'the fifth day of the week', 'Friday is my favorite day.', '星期五是我最喜欢的一天。', '时间', 1),
        ('Saturday', '星期六', 'Saturday', '/ˈsætədeɪ/', '/ˈsætərdeɪ/', 'noun', 'the sixth day of the week', 'I play on Saturday.', '我星期六玩。', '时间', 1),
        ('Sunday', '星期日', 'Sunday', '/ˈsʌndeɪ/', '/ˈsʌndeɪ/', 'noun', 'the seventh day of the week', 'Sunday is a holiday.', '星期日是休息日。', '时间', 1),
        ('love', '爱', 'love', '/lʌv/', '/lʌv/', 'verb', 'to like someone or something very much', 'I love my family.', '我爱我的家人。', '动作', 1),
        ('like', '喜欢', 'like', '/laɪk/', '/laɪk/', 'verb', 'to think something is good', 'I like ice cream.', '我喜欢冰淇淋。', '动作', 1),
        ('want', '想要', 'want', '/wɒnt/', '/wɑːnt/', 'verb', 'to wish for something', 'I want an apple.', '我想要一个苹果。', '动作', 1),
        ('help', '帮助', 'help', '/help/', '/help/', 'verb', 'to make it easier for someone', 'Can you help me?', '你能帮我吗？', '动作', 1),
        ('come', '来', 'come', '/kʌm/', '/kʌm/', 'verb', 'to move towards the speaker', 'Come here, please.', '请到这里来。', '动作', 1),
        ('give', '给', 'give', '/ɡɪv/', '/ɡɪv/', 'verb', 'to put something into someone else\'s hand', 'Give me the book, please.', '请把书给我。', '动作', 1),
        ('make', '做/制作', 'make', '/meɪk/', '/meɪk/', 'verb', 'to create or build something', 'I make a birthday card.', '我做一张生日卡片。', '动作', 1),
    ]),
}

G2_TOPICS = {
    'part1': ('Numbers 11-20 & Basic Math', [
        ('eleven', '十一', 'eleven', '/ɪˈlevən/', '/ɪˈlevən/', 'num', 'the number 11', 'There are eleven students.', '有十一个学生。', '数字', 2),
        ('twelve', '十二', 'twelve', '/twelv/', '/twelv/', 'num', 'the number 12', 'A year has twelve months.', '一年有十二个月。', '数字', 2),
        ('thirteen', '十三', 'thirteen', '/θɜːˈtiːn/', '/θɜːrˈtiːn/', 'num', 'the number 13', 'I am thirteen years old.', '我十三岁了。', '数字', 2),
        ('fourteen', '十四', 'fourteen', '/fɔːˈtiːn/', '/fɔːrˈtiːn/', 'num', 'the number 14', 'There are fourteen books.', '有十四本书。', '数字', 2),
        ('fifteen', '十五', 'fifteen', '/fɪfˈtiːn/', '/fɪfˈtiːn/', 'num', 'the number 15', 'Fifteen plus five equals twenty.', '十五加五等于二十。', '数字', 2),
        ('sixteen', '十六', 'sixteen', '/sɪksˈtiːn/', '/sɪksˈtiːn/', 'num', 'the number 16', 'My bag has sixteen books.', '我的书包里有十六本书。', '数字', 2),
        ('seventeen', '十七', 'seventeen', '/ˌsevənˈtiːn/', '/ˌsevənˈtiːn/', 'num', 'the number 17', 'She is seventeen years old.', '她十七岁了。', '数字', 2),
        ('eighteen', '十八', 'eighteen', '/ˌeɪˈtiːn/', '/ˌeɪˈtiːn/', 'num', 'the number 18', 'There are eighteen birds.', '有十八只鸟。', '数字', 2),
        ('nineteen', '十九', 'nineteen', '/ˌnaɪnˈtiːn/', '/ˌnaɪnˈtiːn/', 'num', 'the number 19', 'Nineteen students are here.', '有十九个学生在这里。', '数字', 2),
        ('twenty', '二十', 'twenty', '/ˈtwenti/', '/ˈtwenti/', 'num', 'the number 20', 'I have twenty pencils.', '我有二十支铅笔。', '数字', 2),
        ('plus', '加', 'plus', '/plʌs/', '/plʌs/', 'prep', 'used in addition', 'Two plus three equals five.', '二加三等于五。', '数学', 2),
        ('minus', '减', 'minus', '/ˈmaɪnəs/', '/ˈmaɪnəs/', 'prep', 'used in subtraction', 'Ten minus four equals six.', '十减四等于六。', '数学', 2),
        ('equals', '等于', 'equals', '/ˈiːkwəlz/', '/ˈiːkwəlz/', 'verb', 'is the same as', 'Three plus two equals five.', '三加二等于五。', '数学', 2),
        ('half', '一半', 'half', '/hɑːf/', '/hæf/', 'noun', 'one of two equal parts', 'I eat half the cake.', '我吃了半个蛋糕。', '数学', 2),
        ('dozen', '一打/十二个', 'dozen', '/ˈdʌzən/', '/ˈdʌzən/', 'noun', 'a group of twelve', 'I buy a dozen eggs.', '我买了一打鸡蛋。', '数学', 2),
        ('first', '第一', 'first', '/fɜːst/', '/fɜːrst/', 'adj', 'coming before all others', 'He is the first in the race.', '他是比赛第一名。', '序数', 2),
        ('second', '第二', 'second', '/ˈsekənd/', '/ˈsekənd/', 'adj', 'coming after the first', 'I am the second to arrive.', '我是第二个到的。', '序数', 2),
        ('third', '第三', 'third', '/θɜːd/', '/θɜːrd/', 'adj', 'coming after the second', 'She is third in line.', '她是第三个排队的。', '序数', 2),
        ('last', '最后的', 'last', '/lɑːst/', '/læst/', 'adj', 'after all others', 'December is the last month.', '十二月是一年中的最后一个月。', '序数', 2),
        ('every', '每个', 'every', '/ˈevri/', '/ˈevri/', 'adj', 'each one', 'I go to school every day.', '我每天都去学校。', '形容词', 2),
    ]),
    'part2': ('Feelings & Adjectives', [
        ('angry', '生气的', 'angry', '/ˈæŋɡri/', '/ˈæŋɡri/', 'adj', 'feeling very upset', 'He looks angry.', '他看起来很生气。', '情感', 2),
        ('scared', '害怕的', 'scared', '/skeəd/', '/skerd/', 'adj', 'feeling afraid', 'I am scared of the dark.', '我怕黑。', '情感', 2),
        ('tired', '累的', 'tired', '/ˈtaɪəd/', '/ˈtaɪərd/', 'adj', 'needing rest', 'I am tired after school.', '放学后我很累。', '情感', 2),
        ('excited', '兴奋的', 'excited', '/ɪkˈsaɪtɪd/', '/ɪkˈsaɪtɪd/', 'adj', 'feeling very happy and looking forward to something', 'I am excited for the trip.', '我对这次旅行很兴奋。', '情感', 2),
        ('proud', '自豪的', 'proud', '/praʊd/', '/praʊd/', 'adj', 'feeling pleased about something you did', 'I am proud of my work.', '我为我的作品感到自豪。', '情感', 2),
        ('shy', '害羞的', 'shy', '/ʃaɪ/', '/ʃaɪ/', 'adj', 'nervous around other people', 'The girl is very shy.', '这个女孩很害羞。', '情感', 2),
        ('kind', '善良的', 'kind', '/kaɪnd/', '/kaɪnd/', 'adj', 'being nice to others', 'My teacher is very kind.', '我的老师很善良。', '形容词', 2),
        ('clever', '聪明的', 'clever', '/ˈklevə/', '/ˈklevər/', 'adj', 'smart and quick to learn', 'The clever boy solves the puzzle.', '这个聪明的男孩解开了谜题。', '形容词', 2),
        ('lazy', '懒惰的', 'lazy', '/ˈleɪzi/', '/ˈleɪzi/', 'adj', 'not wanting to work or move', 'The lazy cat sleeps all day.', '懒惰的猫整天睡觉。', '形容词', 2),
        ('clean', '干净的', 'clean', '/kliːn/', '/kliːn/', 'adj', 'not dirty', 'My room is clean.', '我的房间很干净。', '形容词', 2),
        ('dirty', '脏的', 'dirty', '/ˈdɜːti/', '/ˈdɜːrti/', 'adj', 'not clean', 'My shoes are dirty.', '我的鞋子脏了。', '形容词', 2),
        ('fast', '快的', 'fast', '/fɑːst/', '/fæst/', 'adj', 'moving with great speed', 'The cheetah runs very fast.', '猎豹跑得很快。', '形容词', 2),
        ('slow', '慢的', 'slow', '/sləʊ/', '/sloʊ/', 'adj', 'not fast', 'The tortoise is slow.', '乌龟很慢。', '形容词', 2),
        ('easy', '容易的', 'easy', '/ˈiːzi/', '/ˈiːzi/', 'adj', 'not difficult', 'This math problem is easy.', '这道数学题很容易。', '形容词', 2),
        ('difficult', '困难的', 'difficult', '/ˈdɪfɪkəlt/', '/ˈdɪfɪkəlt/', 'adj', 'hard to do', 'This problem is difficult.', '这道题很难。', '形容词', 2),
        ('quiet', '安静的', 'quiet', '/ˈkwaɪət/', '/ˈkwaɪət/', 'adj', 'making very little noise', 'Please be quiet in the library.', '请在图书馆保持安静。', '形容词', 2),
        ('loud', '大声的', 'loud', '/laʊd/', '/laʊd/', 'adj', 'making a lot of noise', 'The music is very loud.', '音乐声很大。', '形容词', 2),
        ('strong', '强壮的', 'strong', '/strɒŋ/', '/strɔːŋ/', 'adj', 'having great power', 'The strong man lifts the heavy box.', '强壮的人举起重箱子。', '形容词', 2),
        ('weak', '虚弱的', 'weak', '/wiːk/', '/wiːk/', 'adj', 'not strong', 'I feel weak when I am sick.', '我生病时感觉很虚弱。', '形容词', 2),
        ('old', '老的/旧的', 'old', '/əʊld/', '/oʊld/', 'adj', 'having lived a long time, or not new', 'My grandfather is very old.', '我的爷爷年纪很大。', '形容词', 2),
    ]),
    'part3': ('Nature & Science', [
        ('star', '星星', 'star', '/stɑː/', '/stɑːr/', 'noun', 'a bright light in the night sky', 'I see many stars at night.', '我晚上看到很多星星。', '自然', 2),
        ('moon', '月亮', 'moon', '/muːn/', '/muːn/', 'noun', 'the round object in the night sky', 'The moon is bright tonight.', '今晚的月亮很亮。', '自然', 2),
        ('leaf', '树叶', 'leaf', '/liːf/', '/liːf/', 'noun', 'a flat green part of a plant', 'The leaf turns yellow in autumn.', '树叶在秋天变黄。', '自然', 2),
        ('grass', '草', 'grass', '/ɡrɑːs/', '/ɡræs/', 'noun', 'the green ground cover', 'The grass is soft.', '草是柔软的。', '自然', 2),
        ('seed', '种子', 'seed', '/siːd/', '/siːd/', 'noun', 'the small hard part of a plant', 'We plant seeds in the spring.', '我们在春天播种。', '自然', 2),
        ('plant', '植物', 'plant', '/plɑːnt/', '/plænt/', 'noun', 'a living thing that grows in the ground', 'Water the plant every day.', '每天给植物浇水。', '自然', 2),
        ('ocean', '海洋', 'ocean', '/ˈəʊʃən/', '/ˈoʊʃən/', 'noun', 'the very large body of salt water', 'The ocean is very big.', '海洋非常大。', '自然', 2),
        ('sea', '大海', 'sea', '/siː/', '/siː/', 'noun', 'the salt water that covers most of the earth', 'I swim in the sea.', '我在海里游泳。', '自然', 2),
        ('island', '岛屿', 'island', '/ˈaɪlənd/', '/ˈaɪlənd/', 'noun', 'a piece of land surrounded by water', 'The island is beautiful.', '这个岛屿很美。', '自然', 2),
        ('forest', '森林', 'forest', '/ˈfɒrɪst/', '/ˈfɔːrɪst/', 'noun', 'a large area covered with trees', 'Many animals live in the forest.', '很多动物住在森林里。', '自然', 2),
        ('desert', '沙漠', 'desert', '/ˈdezət/', '/ˈdezərt/', 'noun', 'a very dry place with sand', 'The desert is very hot in the day.', '沙漠白天很热。', '自然', 2),
        ('world', '世界', 'world', '/wɜːld/', '/wɜːrld/', 'noun', 'the planet we live on', 'There are many countries in the world.', '世界上有很多国家。', '自然', 2),
        ('earth', '地球', 'earth', '/ɜːθ/', '/ɜːrθ/', 'noun', 'the planet we live on', 'The Earth goes around the sun.', '地球绕着太阳转。', '自然', 2),
        ('river', '河流', 'river', '/ˈrɪvə/', '/ˈrɪvər/', 'noun', 'a long stream of water flowing to the sea', 'The river flows to the sea.', '河流流向大海。', '自然', 2),
        ('rock', '岩石', 'rock', '/rɒk/', '/rɑːk/', 'noun', 'a hard thing found in the ground', 'The rock is very hard.', '岩石很硬。', '自然', 2),
        ('sand', '沙子', 'sand', '/sænd/', '/sænd/', 'noun', 'very small pieces of stone on beaches', 'The beach is covered with sand.', '海滩被沙子覆盖。', '自然', 2),
        ('waterfall', '瀑布', 'waterfall', '/ˈwɔːtəfɔːl/', '/ˈwɔːtərfɔːl/', 'noun', 'water falling from a high place', 'The waterfall is beautiful.', '瀑布很美。', '自然', 2),
        ('rainbow', '彩虹', 'rainbow', '/ˈreɪnbəʊ/', '/ˈreɪnboʊ/', 'noun', 'colorful arc seen after rain', 'The rainbow has seven colors.', '彩虹有七种颜色。', '自然', 2),
        ('seedling', '幼苗', 'seedling', '/ˈsiːdlɪŋ/', '/ˈsiːdlɪŋ/', 'noun', 'a very young plant', 'The seedling grows into a flower.', '幼苗长成了一朵花。', '自然', 2),
        ('soil', '土壤', 'soil', '/sɔɪl/', '/sɔɪl/', 'noun', 'the top layer of earth where plants grow', 'Flowers grow in the soil.', '花生长在土壤里。', '自然', 2),
    ]),
    'part4': ('Science & Technology Words', [
        ('light', '光', 'light', '/laɪt/', '/laɪt/', 'noun', 'what lets you see', 'The light is bright.', '光很亮。', '科学', 2),
        ('dark', '黑暗', 'dark', '/dɑːk/', '/dɑːrk/', 'adj', 'with little or no light', 'It is dark at night.', '夜晚很黑。', '科学', 2),
        ('sound', '声音', 'sound', '/saʊnd/', '/saʊnd/', 'noun', 'what you hear', 'I hear a strange sound.', '我听到了奇怪的声音。', '科学', 2),
        ('heat', '热度', 'heat', '/hiːt/', '/hiːt/', 'noun', 'the feeling of being hot', 'The heat of the sun is warm.', '太阳的热度很温暖。', '科学', 2),
        ('cool', '凉的', 'cool', '/kuːl/', '/kuːl/', 'adj', 'slightly cold', 'The evening is cool.', '傍晚很凉快。', '科学', 2),
        ('ice', '冰', 'ice', '/aɪs/', '/aɪs/', 'noun', 'frozen water', 'The lake is covered with ice.', '湖面结冰了。', '科学', 2),
        ('steam', '蒸汽', 'steam', '/stiːm/', '/stiːm/', 'noun', 'hot gas from boiling water', 'I see steam from the hot water.', '我看到热水冒出的蒸汽。', '科学', 2),
        ('magnet', '磁铁', 'magnet', '/ˈmæɡnɪt/', '/ˈmæɡnɪt/', 'noun', 'something that attracts iron', 'The magnet attracts the pin.', '磁铁吸引回形针。', '科学', 2),
        ('float', '漂浮', 'float', '/fləʊt/', '/floʊt/', 'verb', 'to stay on the surface of water', 'Wood floats on water.', '木头在水上漂浮。', '科学', 2),
        ('sink', '下沉', 'sink', '/sɪŋk/', '/sɪŋk/', 'verb', 'to go below the surface of water', 'The stone sinks in water.', '石头在水中下沉。', '科学', 2),
        ('electricity', '电', 'electricity', '/ˌelekˈtrɪsəti/', '/ˌelekˈtrɪsəti/', 'noun', 'the power used for lights and machines', 'We use electricity every day.', '我们每天用电。', '科学', 2),
        ('computer', '电脑', 'computer', '/kəmˈpjuːtə/', '/kəmˈpjuːtər/', 'noun', 'an electronic machine for working', 'I use a computer at school.', '我在学校用电脑。', '科技', 2),
        ('screen', '屏幕', 'screen', '/skriːn/', '/skriːn/', 'noun', 'the flat part of a TV or computer', 'Look at the screen.', '看屏幕。', '科技', 2),
        ('camera', '相机', 'camera', '/ˈkæmərə/', '/ˈkæmərə/', 'noun', 'a machine for taking photos', 'I take a photo with the camera.', '我用相机拍照。', '科技', 2),
        ('robot', '机器人', 'robot', '/ˈrəʊbɒt/', '/ˈroʊbɑːt/', 'noun', 'a machine that can do work by itself', 'The robot can walk.', '机器人会走路。', '科技', 2),
        ('phone', '电话', 'phone', '/fəʊn/', '/foʊn/', 'noun', 'a machine for talking to people far away', 'I call my mom with the phone.', '我用电话打给妈妈。', '科技', 2),
        ('TV', '电视', 'TV', '/ˌtiːˈviː/', '/ˌtiːˈviː/', 'noun', 'a box that shows pictures and sound', 'I watch TV after dinner.', '我晚饭后看电视。', '科技', 2),
        ('weather', '天气', 'weather', '/ˈweðə/', '/ˈweðər/', 'noun', 'the outside temperature and sky conditions', 'What is the weather like today?', '今天天气怎么样？', '科学', 2),
        ('rainy', '下雨的', 'rainy', '/ˈreɪni/', '/ˈreɪni/', 'adj', 'having a lot of rain', 'It is rainy today.', '今天下雨。', '科学', 2),
        ('sunny', '晴朗的', 'sunny', '/ˈsʌni/', '/ˈsʌni/', 'adj', 'having a lot of bright sunlight', 'It is sunny today.', '今天是晴天。', '科学', 2),
    ]),
    'part5': ('House & Home Life', [
        ('house', '房子', 'house', '/haʊs/', '/haʊs/', 'noun', 'a building where people live', 'My house has three rooms.', '我的房子有三个房间。', '家居', 2),
        ('kitchen', '厨房', 'kitchen', '/ˈkɪtʃɪn/', '/ˈkɪtʃɪn/', 'noun', 'a room where you cook food', 'My mom cooks in the kitchen.', '我妈妈在厨房做饭。', '家居', 2),
        ('bathroom', '浴室', 'bathroom', '/ˈbɑːθruːm/', '/ˈbæθruːm/', 'noun', 'a room with a toilet and often a bath', 'I brush my teeth in the bathroom.', '我在浴室刷牙。', '家居', 2),
        ('bedroom', '卧室', 'bedroom', '/ˈbedruːm/', '/ˈbedruːm/', 'noun', 'the room where you sleep', 'My bedroom is small but tidy.', '我的卧室小但整洁。', '家居', 2),
        ('living room', '客厅', 'living room', '/ˈlɪvɪŋ ruːm/', '/ˈlɪvɪŋ ruːm/', 'noun', 'the main room in a house', 'We watch TV in the living room.', '我们在客厅看电视。', '家居', 2),
        ('garden', '花园', 'garden', '/ˈɡɑːdən/', '/ˈɡɑːrdən/', 'noun', 'a piece of land where flowers or vegetables grow', 'I grow flowers in the garden.', '我在花园种花。', '家居', 2),
        ('door', '门', 'door', '/dɔː/', '/dɔːr/', 'noun', 'the thing you open to enter a room', 'Open the door, please.', '请开门。', '家居', 2),
        ('window', '窗户', 'window', '/ˈwɪndəʊ/', '/ˈwɪndoʊ/', 'noun', 'a glass opening in a wall', 'Open the window.', '打开窗户。', '家居', 2),
        ('table', '桌子', 'table', '/ˈteɪbəl/', '/ˈteɪbəl/', 'noun', 'a piece of furniture with a flat top', 'The food is on the table.', '食物在桌子上。', '家居', 2),
        ('chair', '椅子', 'chair', '/tʃeə/', '/tʃer/', 'noun', 'a piece of furniture for sitting', 'I sit on the chair.', '我坐在椅子上。', '家居', 2),
        ('bed', '床', 'bed', '/bed/', '/bed/', 'noun', 'a piece of furniture for sleeping on', 'I go to bed at nine.', '我九点上床睡觉。', '家居', 2),
        ('lamp', '灯', 'lamp', '/læmp/', '/læmp/', 'noun', 'a thing that gives light', 'Turn on the lamp.', '打开灯。', '家居', 2),
        ('clock', '时钟', 'clock', '/klɒk/', '/klɑːk/', 'noun', 'a thing that shows the time', 'What time is it on the clock?', '时钟上几点了？', '家居', 2),
        ('plate', '盘子', 'plate', '/pleɪt/', '/pleɪt/', 'noun', 'a flat thing you put food on', 'I put the food on the plate.', '我把食物放在盘子上。', '家居', 2),
        ('cup', '杯子', 'cup', '/kʌp/', '/kʌp/', 'noun', 'a small container for drinking', 'I drink water from a cup.', '我用杯子喝水。', '家居', 2),
        ('bottle', '瓶子', 'bottle', '/ˈbɒtəl/', '/ˈbɑːtəl/', 'noun', 'a container for liquid', 'I have a water bottle.', '我有一个水瓶。', '家居', 2),
        ('knife', '刀', 'knife', '/naɪf/', '/naɪf/', 'noun', 'a sharp tool for cutting', 'Be careful with the knife.', '小心刀。', '家居', 2),
        ('fork', '叉子', 'fork', '/fɔːk/', '/fɔːrk/', 'noun', 'a tool with prongs for eating', 'I use a fork to eat noodles.', '我用叉子吃面条。', '家居', 2),
        ('spoon', '勺子', 'spoon', '/spuːn/', '/spuːn/', 'noun', 'a tool with a bowl for eating soup', 'I eat soup with a spoon.', '我用勺子喝汤。', '家居', 2),
        ('mirror', '镜子', 'mirror', '/ˈmɪrə/', '/ˈmɪrər/', 'noun', 'a thing that shows your reflection', 'I look in the mirror.', '我照镜子。', '家居', 2),
    ]),
    'part6': ('Actions & Phrasal Verbs', [
        ('watch', '观看', 'watch', '/wɒtʃ/', '/wɑːtʃ/', 'verb', 'to look at something for a period of time', 'I watch TV every evening.', '我每天晚上看电视。', '动作', 2),
        ('listen', '听', 'listen', '/ˈlɪsən/', '/ˈlɪsən/', 'verb', 'to pay attention to sounds', 'I listen to music.', '我听音乐。', '动作', 2),
        ('learn', '学习', 'learn', '/lɜːn/', '/lɜːrn/', 'verb', 'to get knowledge or skill', 'I learn English at school.', '我在学校学英语。', '动作', 2),
        ('teach', '教', 'teach', '/tiːtʃ/', '/tiːtʃ/', 'verb', 'to give knowledge to someone', 'My teacher teaches me English.', '我的老师教我英语。', '动作', 2),
        ('think', '想/思考', 'think', '/θɪŋk/', '/θɪŋk/', 'verb', 'to use your mind', 'I think it is a good idea.', '我认为这是个好主意。', '动作', 2),
        ('know', '知道', 'know', '/nəʊ/', '/noʊ/', 'verb', 'to have information in your mind', 'I know the answer.', '我知道答案。', '动作', 2),
        ('remember', '记得', 'remember', '/rɪˈmembə/', '/rɪˈmembər/', 'verb', 'to have something in your mind from the past', 'I remember my birthday.', '我记得我的生日。', '动作', 2),
        ('forget', '忘记', 'forget', '/fəˈɡet/', '/fərˈɡet/', 'verb', 'to not be able to remember', 'I sometimes forget my homework.', '我有时忘记作业。', '动作', 2),
        ('find', '找到', 'find', '/faɪnd/', '/faɪnd/', 'verb', 'to look and get something you lost', 'I find my key!', '我找到钥匙了！', '动作', 2),
        ('lose', '丢失', 'lose', '/luːz/', '/luːz/', 'verb', 'to not be able to find something', 'I lose my book sometimes.', '我有时会丢书。', '动作', 2),
        ('cook', '烹饪', 'cook', '/kʊk/', '/kʊk/', 'verb', 'to make food ready to eat by heating', 'My mom cooks dinner.', '我妈妈做晚餐。', '动作', 2),
        ('wash', '洗', 'wash', '/wɒʃ/', '/wɑːʃ/', 'verb', 'to clean with water', 'I wash my hands before eating.', '饭前我洗手。', '动作', 2),
        ('brush', '刷', 'brush', '/brʌʃ/', '/brʌʃ/', 'verb', 'to clean with a brush', 'I brush my teeth twice a day.', '我每天刷两次牙。', '动作', 2),
        ('clean', '打扫', 'clean', '/kliːn/', '/kliːn/', 'verb', 'to make a place clean', 'I clean my room on Saturday.', '我星期六打扫房间。', '动作', 2),
        ('travel', '旅行', 'travel', '/ˈtrævəl/', '/ˈtrævəl/', 'verb', 'to go to different places', 'I travel with my family.', '我和家人一起旅行。', '动作', 2),
        ('visit', '拜访', 'visit', '/ˈvɪzɪt/', '/ˈvɪzɪt/', 'verb', 'to go to see someone or a place', 'I visit my grandparents on Sunday.', '我星期天去看望祖父母。', '动作', 2),
        ('share', '分享', 'share', '/ʃeə/', '/ʃer/', 'verb', 'to give part of something to others', 'I share my snacks with my friends.', '我和朋友分享零食。', '动作', 2),
        ('wait', '等待', 'wait', '/weɪt/', '/weɪt/', 'verb', 'to stay in a place until something happens', 'Please wait for me.', '请等我。', '动作', 2),
        ('need', '需要', 'need', '/niːd/', '/niːd/', 'verb', 'to require something', 'I need water when I am thirsty.', '渴的时候我需要水。', '动作', 2),
        ('try', '尝试', 'try', '/traɪ/', '/traɪ/', 'verb', 'to attempt to do something', 'I try my best.', '我尽我所能。', '动作', 2),
    ]),
    'part7': ('Food, Meals & Cooking', [
        ('breakfast', '早餐', 'breakfast', '/ˈbrekfəst/', '/ˈbrekfəst/', 'noun', 'the first meal of the day', 'I eat breakfast at seven.', '我七点吃早餐。', '食物', 2),
        ('lunch', '午餐', 'lunch', '/lʌntʃ/', '/lʌntʃ/', 'noun', 'the meal in the middle of the day', 'I eat lunch at school.', '我在学校吃午餐。', '食物', 2),
        ('dinner', '晚餐', 'dinner', '/ˈdɪnə/', '/ˈdɪnər/', 'noun', 'the evening meal', 'We have dinner together.', '我们一起吃晚餐。', '食物', 2),
        ('meal', '一顿饭', 'meal', '/miːl/', '/miːl/', 'noun', 'an occasion when food is eaten', 'We have three meals a day.', '我们每天吃三顿饭。', '食物', 2),
        ('chef', '厨师', 'chef', '/ʃef/', '/ʃef/', 'noun', 'a person who cooks as a job', 'The chef makes delicious food.', '厨师做出美味的食物。', '食物', 2),
        ('taste', '品尝', 'taste', '/teɪst/', '/teɪst/', 'verb', 'to feel food in your mouth', 'The soup tastes good.', '汤尝起来很好。', '动作', 2),
        ('delicious', '美味的', 'delicious', '/dɪˈlɪʃəs/', '/dɪˈlɪʃəs/', 'adj', 'very tasty', 'The cake is delicious.', '蛋糕很美味。', '形容词', 2),
        ('sweet', '甜的', 'sweet', '/swiːt/', '/swiːt/', 'adj', 'tasting like sugar', 'This apple is sweet.', '这个苹果很甜。', '形容词', 2),
        ('sour', '酸的', 'sour', '/ˈsaʊə/', '/ˈsaʊər/', 'adj', 'tasting like a lemon', 'The lemon is sour.', '柠檬是酸的。', '形容词', 2),
        ('salty', '咸的', 'salty', '/ˈsɔːlti/', '/ˈsɔːlti/', 'adj', 'tasting like salt', 'This soup is too salty.', '这个汤太咸了。', '形容词', 2),
        ('bitter', '苦的', 'bitter', '/ˈbɪtə/', '/ˈbɪtər/', 'adj', 'tasting like coffee without sugar', 'The medicine is bitter.', '药很苦。', '形容词', 2),
        ('fresh', '新鲜的', 'fresh', '/freʃ/', '/freʃ/', 'adj', 'just picked or made, not old', 'The fruit is fresh.', '水果很新鲜。', '形容词', 2),
        ('strawberry', '草莓', 'strawberry', '/ˈstrɔːbəri/', '/ˈstrɔːberi/', 'noun', 'a small red sweet fruit', 'I like strawberries.', '我喜欢草莓。', '食物', 2),
        ('grape', '葡萄', 'grape', '/ɡreɪp/', '/ɡreɪp/', 'noun', 'a small round fruit that grows in bunches', 'Grapes are purple or green.', '葡萄是紫色或绿色的。', '食物', 2),
        ('watermelon', '西瓜', 'watermelon', '/ˈwɔːtəmelən/', '/ˈwɔːtərmelən/', 'noun', 'a large green fruit with red inside', 'Watermelon is juicy.', '西瓜很多汁。', '食物', 2),
        ('pineapple', '菠萝', 'pineapple', '/ˈpaɪnæpəl/', '/ˈpaɪnæpəl/', 'noun', 'a large tropical fruit with prickly skin', 'Pineapple is sweet and sour.', '菠萝又甜又酸。', '食物', 2),
        ('carrot', '胡萝卜', 'carrot', '/ˈkærət/', '/ˈkærət/', 'noun', 'a long orange vegetable', 'Rabbits love carrots.', '兔子爱吃胡萝卜。', '食物', 2),
        ('potato', '土豆', 'potato', '/pəˈteɪtəʊ/', '/pəˈteɪtoʊ/', 'noun', 'a round white vegetable that grows underground', 'French fries are made from potatoes.', '薯条是用土豆做的。', '食物', 2),
        ('tomato', '番茄', 'tomato', '/təˈmɑːtəʊ/', '/təˈmeɪtoʊ/', 'noun', 'a round red vegetable used in cooking', 'Tomatoes are red.', '番茄是红色的。', '食物', 2),
        ('sandwich', '三明治', 'sandwich', '/ˈsænwɪdʒ/', '/ˈsændwɪtʃ/', 'noun', 'two pieces of bread with food between', 'I eat a sandwich for lunch.', '我午餐吃三明治。', '食物', 2),
    ]),
    'part8': ('Clothing, Shopping & Money', [
        ('wear', '穿', 'wear', '/weə/', '/wer/', 'verb', 'to have clothes on your body', 'I wear a uniform to school.', '我穿校服去学校。', '动作', 2),
        ('jacket', '夹克', 'jacket', '/ˈdʒækɪt/', '/ˈdʒækɪt/', 'noun', 'a short coat', 'This jacket is warm.', '这件夹克很暖和。', '衣物', 2),
        ('scarf', '围巾', 'scarf', '/skɑːf/', '/skɑːrf/', 'noun', 'a piece of cloth worn around the neck', 'I wear a scarf in winter.', '我冬天戴围巾。', '衣物', 2),
        ('umbrella', '雨伞', 'umbrella', '/ʌmˈbrelə/', '/ʌmˈbrelə/', 'noun', 'a thing that keeps rain off you', 'I open my umbrella in the rain.', '下雨时我撑开雨伞。', '衣物', 2),
        ('glove', '手套', 'glove', '/ɡlʌv/', '/ɡlʌv/', 'noun', 'clothing for the hand', 'My gloves keep my hands warm.', '手套保暖。', '衣物', 2),
        ('shop', '商店', 'shop', '/ʃɒp/', '/ʃɑːp/', 'noun', 'a place where things are sold', 'I go to the shop to buy milk.', '我去商店买牛奶。', '地点', 2),
        ('store', '商店', 'store', '/stɔː/', '/stɔːr/', 'noun', 'a place where goods are sold', 'There is a big store near my home.', '我家附近有一家大商店。', '地点', 2),
        ('buy', '买', 'buy', '/baɪ/', '/baɪ/', 'verb', 'to get something by paying money', 'I want to buy a new bike.', '我想买一辆新自行车。', '动作', 2),
        ('sell', '卖', 'sell', '/sel/', '/sel/', 'verb', 'to give something in exchange for money', 'The shop sells bread.', '这家店卖面包。', '动作', 2),
        ('pay', '付款', 'pay', '/peɪ/', '/peɪ/', 'verb', 'to give money for something', 'I pay for my lunch.', '我付午餐的钱。', '动作', 2),
        ('money', '钱', 'money', '/ˈmʌni/', '/ˈmʌni/', 'noun', 'what you use to buy things', 'I save my money in a bank.', '我把钱存银行。', '物品', 2),
        ('coin', '硬币', 'coin', '/kɔɪn/', '/kɔɪn/', 'noun', 'a small metal piece of money', 'I have some coins in my pocket.', '我口袋里有硬币。', '物品', 2),
        ('note', '纸币', 'note', '/nəʊt/', '/noʊt/', 'noun', 'a piece of paper money', 'I have a ten-dollar note.', '我有一张十美元的纸币。', '物品', 2),
        ('price', '价格', 'price', '/praɪs/', '/praɪs/', 'noun', 'how much something costs', 'What is the price of this book?', '这本书的价格是多少？', '物品', 2),
        ('cheap', '便宜的', 'cheap', '/tʃiːp/', '/tʃiːp/', 'adj', 'not expensive', 'This pencil is cheap.', '这支铅笔很便宜。', '形容词', 2),
        ('expensive', '贵的', 'expensive', '/ɪkˈspensɪv/', '/ɪkˈspensɪv/', 'adj', 'costing a lot of money', 'The computer is very expensive.', '这台电脑很贵。', '形容词', 2),
        ('free', '免费的', 'free', '/friː/', '/friː/', 'adj', 'not needing to pay money', 'The park is free to enter.', '公园免费进入。', '形容词', 2),
        ('shirt', '衬衫', 'shirt', '/ʃɜːt/', '/ʃɜːrt/', 'noun', 'a piece of clothing for the upper body', 'My new shirt is blue.', '我的新衬衫是蓝色的。', '衣物', 2),
        ('trousers', '裤子', 'trousers', '/ˈtraʊzəz/', '/ˈtraʊzərz/', 'noun', 'clothing for the legs', 'My trousers are long.', '我的裤子很长。', '衣物', 2),
        ('skirt', '短裙', 'skirt', '/skɜːt/', '/skɜːrt/', 'noun', 'a piece of clothing for women that hangs from the waist', 'She wears a pink skirt.', '她穿着粉色的短裙。', '衣物', 2),
    ]),
    'part9': ('Seasons, Months & Time Words', [
        ('spring', '春天', 'spring', '/sprɪŋ/', '/sprɪŋ/', 'noun', 'the season between winter and summer', 'Flowers bloom in spring.', '春天花开了。', '季节', 2),
        ('autumn', '秋天', 'autumn', '/ˈɔːtəm/', '/ˈɔːtəm/', 'noun', 'the season between summer and winter', 'The leaves fall in autumn.', '秋天树叶落下。', '季节', 2),
        ('season', '季节', 'season', '/ˈsiːzən/', '/ˈsiːzən/', 'noun', 'one of the four parts of the year', 'Which season do you like best?', '你最喜欢哪个季节？', '季节', 2),
        ('month', '月份', 'month', '/mʌnθ/', '/mʌnθ/', 'noun', 'one of the 12 parts of a year', 'There are twelve months in a year.', '一年有十二个月。', '时间', 2),
        ('January', '一月', 'January', '/ˈdʒænjuəri/', '/ˈdʒænjuˌeri/', 'noun', 'the first month of the year', 'New Year is in January.', '新年在一月。', '时间', 2),
        ('February', '二月', 'February', '/ˈfebruəri/', '/ˈfebruˌeri/', 'noun', 'the second month of the year', 'February is the shortest month.', '二月是最短的月份。', '时间', 2),
        ('March', '三月', 'March', '/mɑːtʃ/', '/mɑːrtʃ/', 'noun', 'the third month of the year', 'March comes after February.', '三月在二月之后。', '时间', 2),
        ('April', '四月', 'April', '/ˈeɪprəl/', '/ˈeɪprəl/', 'noun', 'the fourth month of the year', 'April is the month of rain.', '四月是多雨的月份。', '时间', 2),
        ('May', '五月', 'May', '/meɪ/', '/meɪ/', 'noun', 'the fifth month of the year', 'May is a beautiful spring month.', '五月是美丽的春天月份。', '时间', 2),
        ('June', '六月', 'June', '/dʒuːn/', '/dʒuːn/', 'noun', 'the sixth month of the year', 'June is the start of summer.', '六月是夏天的开始。', '时间', 2),
        ('July', '七月', 'July', '/dʒuˈlaɪ/', '/dʒuˈlaɪ/', 'noun', 'the seventh month of the year', 'July is a hot summer month.', '七月是炎热的夏季月份。', '时间', 2),
        ('August', '八月', 'August', '/ˈɔːɡəst/', '/ˈɔːɡəst/', 'noun', 'the eighth month of the year', 'August is the hottest month.', '八月是最热的月份。', '时间', 2),
        ('September', '九月', 'September', '/sepˈtembə/', '/sepˈtembər/', 'noun', 'the ninth month of the year', 'School starts in September.', '九月开学。', '时间', 2),
        ('October', '十月', 'October', '/ɒkˈtəʊbə/', '/ɑːkˈtoʊbər/', 'noun', 'the tenth month of the year', 'Halloween is in October.', '万圣节在十月。', '时间', 2),
        ('November', '十一月', 'November', '/nəʊˈvembə/', '/noʊˈvembər/', 'noun', 'the eleventh month of the year', 'November comes after October.', '十一月在十月之后。', '时间', 2),
        ('December', '十二月', 'December', '/dɪˈsembə/', '/dɪˈsembər/', 'noun', 'the twelfth month of the year', 'Christmas is in December.', '圣诞节在十二月。', '时间', 2),
        ('hour', '小时', 'hour', '/ˈaʊə/', '/ˈaʊər/', 'noun', 'a period of 60 minutes', 'There are 24 hours in a day.', '一天有二十四小时。', '时间', 2),
        ('minute', '分钟', 'minute', '/ˈmɪnɪt/', '/ˈmɪnɪt/', 'noun', 'a period of 60 seconds', 'Wait a minute, please.', '请等一分钟。', '时间', 2),
        ('second', '秒', 'second', '/ˈsekənd/', '/ˈsekənd/', 'noun', 'a very short period of time', 'I will be back in a second.', '我一会儿就回来。', '时间', 2),
        ('always', '总是', 'always', '/ˈɔːlweɪz/', '/ˈɔːlweɪz/', 'adv', 'at all times, every time', 'I always do my homework.', '我总是做作业。', '副词', 2),
    ]),
    'part10': ('Countries, Languages & Review', [
        ('China', '中国', 'China', '/ˈtʃaɪnə/', '/ˈtʃaɪnə/', 'noun', 'the country where we live', 'China is a very large country.', '中国是一个很大的国家。', '国家', 2),
        ('country', '国家', 'country', '/ˈkʌntri/', '/ˈkʌntri/', 'noun', 'a nation with its own government', 'There are many countries in the world.', '世界上有很多国家。', '国家', 2),
        ('city', '城市', 'city', '/ˈsɪti/', '/ˈsɪti/', 'noun', 'a large town', 'Beijing is a big city.', '北京是一个大城市。', '国家', 2),
        ('town', '城镇', 'town', '/taʊn/', '/taʊn/', 'noun', 'a place with houses and shops, smaller than a city', 'My town is small but beautiful.', '我的城镇小但很美。', '国家', 2),
        ('village', '村庄', 'village', '/ˈvɪlɪdʒ/', '/ˈvɪlɪdʒ/', 'noun', 'a very small place in the countryside', 'My grandparents live in a village.', '我的祖父母住在村庄里。', '国家', 2),
        ('American', '美国人', 'American', '/əˈmerɪkən/', '/əˈmerɪkən/', 'noun', 'a person from the United States', 'My teacher is American.', '我的老师是美国人。', '国家', 2),
        ('British', '英国人', 'British', '/ˈbrɪtɪʃ/', '/ˈbrɪtɪʃ/', 'adj', 'from the United Kingdom', 'British people speak English.', '英国人说英语。', '国家', 2),
        ('Japanese', '日本人', 'Japanese', '/ˌdʒæpəˈniːz/', '/ˌdʒæpəˈniːz/', 'noun', 'a person from Japan', 'Japanese food is very popular.', '日本料理很受欢迎。', '国家', 2),
        ('Chinese', '中国人', 'Chinese', '/ˌtʃaɪˈniːz/', '/ˌtʃaɪˈniːz/', 'adj', 'from China', 'Chinese food is delicious.', '中餐很美味。', '国家', 2),
        ('language', '语言', 'language', '/ˈlæŋɡwɪdʒ/', '/ˈlæŋɡwɪdʒ/', 'noun', 'a system of communication', 'English is my second language.', '英语是我的第二语言。', '国家', 2),
        ('never', '从不', 'never', '/ˈnevə/', '/ˈnevər/', 'adv', 'at no time, not ever', 'I never eat meat.', '我从不吃肉。', '副词', 2),
        ('sometimes', '有时', 'sometimes', '/ˈsʌmtaɪmz/', '/ˈsʌmtaɪmz/', 'adv', 'at certain times, but not always', 'I sometimes play football.', '我有时踢足球。', '副词', 2),
        ('often', '经常', 'often', '/ˈɒfən/', '/ˈɔːfən/', 'adv', 'many times, frequently', 'I often read books.', '我经常读书。', '副词', 2),
        ('probably', '可能', 'probably', '/ˈprɒbəbli/', '/ˈprɑːbəbli/', 'adv', 'maybe, likely', 'It will probably rain today.', '今天可能会下雨。', '副词', 2),
        ('really', '真的', 'really', '/ˈrɪəli/', '/ˈrɪəli/', 'adv', 'very much, truly', 'I really like this song.', '我真的喜欢这首歌。', '副词', 2),
        ('together', '一起', 'together', '/təˈɡeðə/', '/təˈɡeðər/', 'adv', 'with each other', 'We eat dinner together.', '我们一起吃晚餐。', '副词', 2),
        ('outside', '外面', 'outside', '/ˌaʊtˈsaɪd/', '/ˌaʊtˈsaɪd/', 'adv', 'not inside a building', 'It is cold outside.', '外面很冷。', '副词', 2),
        ('inside', '里面', 'inside', '/ˌɪnˈsaɪd/', '/ˌɪnˈsaɪd/', 'adv', 'within a building or container', 'Come inside, it is warm here.', '进来吧，里面暖和。', '副词', 2),
        ('away', '离开', 'away', '/əˈweɪ/', '/əˈweɪ/', 'adv', 'to a different place', 'The bird flies away.', '鸟飞走了。', '副词', 2),
        ('back', '回来/背部', 'back', '/bæk/', '/bæk/', 'adv', 'to or at the place where something was before', 'I go back home after school.', '放学后我回家。', '副词', 2),
    ]),
}


def make_word_entry(word_id, word, phonetic_uk, phonetic_us, pos, def_cn, def_en,
                    ex_en, ex_zh, topic, difficulty, grade):
    """生成一条单词的 mk() 调用"""

    def esc(s):
        """转义字符串中的单引号和反斜杠"""
        return s.replace('\\', '\\\\').replace("'", "\\'")

    memory_tips = {
        'family': 'family 家庭，想想全家人在一起的温暖场景。',
        '身体': '身体部位，结合图片记忆更有效。',
        '动物': '动物词汇，看图听音，跟读模仿动物叫声。',
        '食物': '食物词汇，联系三餐记忆。',
        '饮料': '饮料词汇，联系 drink 记忆。',
        '学校': '学校物品，学习场景记忆。',
        '动作': '动词动作，边做边说印象深刻。',
        '衣物': '衣物词汇，联系穿脱动作记忆。',
        '天气': '天气词汇，结合实际天气观察。',
        '季节': '季节词汇，四季变化联想。',
        '玩具': '玩具词汇，联系玩游戏的快乐场景。',
        '交通工具': '交通工具，联系出行方式记忆。',
        '形状': '形状词汇，观察身边物品的形状。',
        '反义词': '反义词配对记忆，效果更好。',
        '情感': '情感词汇，联系表情和感受。',
        '地点': '地点词汇，联系你去过的地方。',
        '介词': '介词要放在具体场景中理解记忆。',
        '时间': '时间词汇，日常作息中自然习得。',
        '数字': '数字词汇，结合物品数量练习。',
        '数学': '数学词汇，联系加减法运算。',
        '序数': '序数词，first/second/third，要按顺序记。',
        '形容词': '形容词，描述事物的特征。',
        '自然': '自然词汇，多去户外观察。',
        '科学': '科学词汇，动手实验印象深。',
        '科技': '科技词汇，联系日常生活中的电子产品。',
        '家居': '家居词汇，联系家里的房间和物品。',
        '国家': '国家语言词汇，联系地图和文化。',
        '副词': '副词修饰动词和形容词，注意位置。',
    }
    tip = memory_tips.get(topic, '多听多读，自然习得。')
    phonetic_diffs = []
    if 'th' in word.lower():
        phonetic_diffs.append('th咬舌音')
    if 'sh' in word.lower():
        phonetic_diffs.append('sh')
    if 'r' in word.lower():
        phonetic_diffs.append('r卷舌')
    if ' ' in word:
        word_clean = word.replace(' ', '')
        phonetic_diffs = []
    if pos == 'num':
        exam = 'low'
    elif pos == 'noun' and topic in ('食物', '动物', '国家', '数字'):
        exam = 'medium'
    else:
        exam = 'low'

    return (f"mk('{word_id}','{esc(word)}','{phonetic_uk}','{phonetic_us}','{pos}',"
            f"' {def_cn} ','{esc(def_en)}',\n"
            f"['{esc(ex_en)}',' {ex_zh}'],\n"
            f"['{esc(ex_en)}',' {ex_zh}'],\n"
            f"{grade},'{topic}',{difficulty},'recognition',"
            f"'{esc(tip)}',{phonetic_diffs!r},'{exam}',[]),")


def generate_grade_file(grade_num, part_name, topic_name, words, output_path):
    """生成一个年级的 part 文件"""
    grade_prefix = f'g{grade_num}'
    lines = [
        '/// <reference types="vite/client" />',
        '',
        "import type { WordEntry, ExampleSentence } from '@/types'",
        '',
        'function a(accent: \'uk\' | \'us\', w: string): string {',
        "  return `speech:${accent}:${w}`",
        '}',
        'function ex(en: string, zh: string): ExampleSentence {',
        '  return { en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }',
        '}',
        '',
        'function mk(',
        '  id: string, word: string, phoneticUK: string, phoneticUS: string,',
        '  pos: string, defCN: string, defEN: string,',
        '  s1: [string, string], s2: [string, string],',
        '  grade: number, topic: string, diff: 1|2|3|4|5,',
        '  stage: \'recognition\'|\'understanding\'|\'application\'|\'extension\',',
        '  tip: string, phoneticDiff: string[] = [],',
        "  examFreq: 'high'|'medium'|'low' = 'low',",
        '  collocations: string[] = []',
        '): WordEntry {',
        '  return {',
        '    id, word, phoneticUK, phoneticUS,',
        "    audioUrlUK: a('uk', word), audioUrlUS: a('us', word),",
        '    partOfSpeech: pos, definitionCN: defCN, definitionEN: defEN,',
        '    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],',
        '    gradeLevel: grade, topicCategory: topic, difficulty: diff,',
        '    examFrequency: examFreq, learningStage: stage,',
        '    memoryTip: tip, phoneticDifficulty: phoneticDiff, collocations',
        '  }',
        '}',
        '',
        'export const WORDS: WordEntry[] = [',
    ]

    word_id_counter = {}
    for i, word_data in enumerate(words):
        word = word_data[0]
        def_cn = word_data[1]
        word_en = word_data[2]
        phonetic_uk = word_data[3]
        phonetic_us = word_data[4]
        pos = word_data[5]
        def_en = word_data[6]
        ex_en = word_data[7]
        ex_zh = word_data[8]
        topic = word_data[9]
        difficulty = word_data[10]

        # 确保每个part的序号唯一
        key = f'{grade_prefix}-{part_name}'
        if key not in word_id_counter:
            word_id_counter[key] = 1
        seq = word_id_counter[key]
        word_id_counter[key] += 1

        word_id = f'{grade_prefix}-{part_name}-{seq:03d}'
        entry = make_word_entry(word_id, word_en, phonetic_uk, phonetic_us, pos,
                                def_cn, def_en, ex_en, ex_zh, topic, difficulty, grade_num)
        lines.append(entry)

    lines.append(']')

    with open(output_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    print(f'  Generated: {output_path} ({len(words)} words)')


def main():
    base_dir = 'src/services/data'

    print('Generating Grade 1 files...')
    for part, (topic, words) in G1_TOPICS.items():
        output_path = os.path.join(base_dir, f'grade1Words-{part}.ts')
        generate_grade_file(1, part, topic, words, output_path)

    print(f'\nG1 total: {sum(len(w) for _, w in G1_TOPICS.values())} words')

    print('\nGenerating Grade 2 files...')
    for part, (topic, words) in G2_TOPICS.items():
        output_path = os.path.join(base_dir, f'grade2Words-{part}.ts')
        generate_grade_file(2, part, topic, words, output_path)

    print(f'\nG2 total: {sum(len(w) for _, w in G2_TOPICS.values())} words')


if __name__ == '__main__':
    main()
