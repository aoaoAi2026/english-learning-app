/// <reference types="vite/client" />

import type {{ WordEntry, ExampleSentence }} from '@/types'

function a(accent: 'uk' | 'us', w: string): string {{ return `speech:${{accent}}:${{w}}` }}
function ex(en: string, zh: string): ExampleSentence {{ return {{ en, zh, audioUrl: `speech:uk:${{encodeURIComponent(en)}}` }} }}

function mk(
  id: string, word: string, phoneticUK: string, phoneticUS: string,
  pos: string, defCN: string, defEN: string,
  s1: [string, string], s2: [string, string],
  grade: number, topic: string, diff: 1|2|3|4|5,
  stage: 'recognition'|'understanding'|'application'|'extension',
  tip: string, phoneticDiff: string[] = [],
  examFreq: 'high'|'medium'|'low' = 'medium',
  collocations: string[] = []
): WordEntry {{
  return {{
    id, word, phoneticUK, phoneticUS,
    audioUrlUK: a('uk', word), audioUrlUS: a('us', word),
    partOfSpeech: pos, definitionCN: defCN, definitionEN: defEN,
    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],
    gradeLevel: grade, topicCategory: topic, difficulty: diff,
    examFrequency: examFreq, learningStage: stage,
    memoryTip: tip, phoneticDifficulty: phoneticDiff, collocations
  }}
}}

export const VOCABULARY_BUNDLE_A: WordEntry[] = [
  mk('vb-spo-3-00000', 'run', '/rʌn/', '/rʌn/', 'verb', '跑；奔跑', 'to move fast on foot', ['I run every morning.', '我每天早晨跑步。'], ['She runs fast.', '她跑得很快。'], 3, 'sports', 1, 'recognition', '读\'润\'。', [], 'high', ['run fast', 'run away', 'every day']),
  mk('vb-dai-3-00001', 'walk', '/wɔːk/', '/wɔːk/', 'verb', '走；步行', 'to move on foot slowly', ['I walk to school.', '我步行上学。'], ['We walk in the park.', '我们在公园散步。'], 3, 'daily-routine', 1, 'recognition', '读\'沃克\'。', ['w'], 'high', ['walk to school', 'go for a walk']),
  mk('vb-spo-3-00002', 'jump', '/dʒʌmp/', '/dʒʌmp/', 'verb', '跳', 'to push off the ground', ['The rabbit can jump.', '兔子会跳。'], ['Jump over the rope.', '跳过绳子。'], 3, 'sports', 1, 'recognition', '读\'扎姆普\'。', ['dʒ'], 'high', ['jump up', 'jump rope']),
  mk('vb-spo-3-00003', 'swim', '/swɪm/', '/swɪm/', 'verb', '游泳', 'to move in water', ['I swim in summer.', '我夏天游泳。'], ['Fish swim in water.', '鱼在水里游。'], 3, 'sports', 1, 'recognition', '读\'斯威姆\'。', ['sw'], 'high', ['swim fast', 'go swimming']),
  mk('vb-rea-3-00004', 'read', '/riːd/', '/riːd/', 'verb', '阅读', 'to look at written words', ['I read a book every night.', '我每晚读书。'], ['She likes to read.', '她喜欢阅读。'], 3, 'reading', 1, 'recognition', '读\'瑞德\'，ea发长音。', ['r'], 'high', ['read a book', 'read aloud']),
  mk('vb-sch-3-00005', 'write', '/raɪt/', '/raɪt/', 'verb', '写', 'to mark letters on paper', ['I write my homework.', '我写作业。'], ['She writes a letter.', '她写信。'], 3, 'school', 1, 'recognition', '读\'莱特\'，wr 只发 r。', ['r'], 'high', ['write a letter', 'write down']),
  mk('vb-hob-3-00006', 'draw', '/drɔː/', '/drɔː/', 'verb', '画；绘制', 'to make lines/pictures', ['I draw a cat.', '我画一只猫。'], ['She draws well.', '她画得很好。'], 3, 'hobbies', 1, 'recognition', '读\'卓\'，aw发长音。', ['dr'], 'high', ['draw a picture', 'draw well']),
  mk('vb-gam-3-00007', 'play', '/pleɪ/', '/pleɪ/', 'verb', '玩；打（球）；弹奏', 'to have fun or make music', ['The kids play in the yard.', '孩子们在院子里玩。'], ['I play the piano.', '我弹钢琴。'], 3, 'games', 1, 'recognition', '读\'普雷\'。', ['pl'], 'high', ['play games', 'play the piano']),
  mk('vb-foo-3-00008', 'eat', '/iːt/', '/iːt/', 'verb', '吃', 'to put food in mouth', ['I eat breakfast at seven.', '我七点吃早饭。'], ['We eat lunch together.', '我们一起吃午饭。'], 3, 'food', 1, 'recognition', '读\'伊特\'，ea长音。', ['iː'], 'high', ['eat breakfast', 'eat lunch']),
  mk('vb-foo-3-00009', 'drink', '/drɪŋk/', '/drɪŋk/', 'verb', '喝', 'to swallow liquid', ['I drink milk every day.', '我每天喝牛奶。'], ['She drinks tea.', '她喝茶。'], 3, 'food', 1, 'recognition', 'dr + ink。', ['dr', 'ŋ'], 'high', ['drink milk', 'drink water']),
  mk('vb-dai-3-00010', 'wake', '/weɪk/', '/weɪk/', 'verb', '醒；唤醒', 'to stop sleeping', ['I wake at seven.', '我七点醒。'], ['Wake up!', '醒醒！'], 3, 'daily-routine', 1, 'recognition', 'w + ake。', ['w'], 'high', ['wake up', 'wake early']),
  mk('vb-foo-3-00011', 'cook', '/kʊk/', '/kʊk/', 'verb', '烹饪', 'to make food by heat', ['Mom cooks dinner.', '妈妈做晚饭。'], ['I cook eggs.', '我煮鸡蛋。'], 3, 'food', 1, 'recognition', 'c + ook。', ['k'], 'high', ['cook dinner', 'cook eggs']),
  mk('vb-foo-4-00012', 'bake', '/beɪk/', '/beɪk/', 'verb', '烘焙', 'to cook in oven', ['She bakes a cake.', '她烤蛋糕。'], ['I bake cookies.', '我烤饼干。'], 4, 'food', 2, 'recognition', 'b + ake。', ['b'], 'medium', ['bake a cake', 'bake cookies']),
  mk('vb-foo-4-00013', 'fry', '/fraɪ/', '/fraɪ/', 'verb', '煎；炸', 'to cook in hot oil', ['She fries fish.', '她煎鱼。'], ['Fry the eggs.', '煎鸡蛋。'], 4, 'food', 2, 'recognition', 'f + ry。', ['f'], 'medium', ['fry fish', 'deep fry']),
  mk('vb-foo-4-00014', 'boil', '/bɔɪl/', '/bɔɪl/', 'verb', '煮沸', 'to heat to bubbling', ['Boil the water.', '把水烧开。'], ['Water boils at 100°C.', '水在100度沸腾。'], 4, 'food', 2, 'recognition', 'b + oil。', ['b', 'ɔɪ'], 'medium', ['boil water', 'boil eggs']),
  mk('vb-foo-3-00015', 'cut', '/kʌt/', '/kʌt/', 'verb', '切；割', 'to divide with knife', ['I cut the apple.', '我切苹果。'], ['Be careful when you cut.', '切东西时小心。'], 3, 'food', 1, 'recognition', '读\'卡特\'。', ['k', 't'], 'high', ['cut the apple', 'cut off']),
  mk('vb-foo-4-00016', 'chop', '/tʃɒp/', '/tʃɑːp/', 'verb', '砍；切', 'to cut with force', ['Chop the wood.', '劈柴。'], ['She chops vegetables.', '她切菜。'], 4, 'food', 2, 'recognition', 'ch + op。', ['tʃ'], 'medium', ['chop vegetables', 'chop wood']),
  mk('vb-foo-5-00017', 'slice', '/slaɪs/', '/slaɪs/', 'verb', '切薄片', 'to cut thin pieces', ['Slice the bread.', '切面包片。'], ['Slice the tomato.', '切番茄片。'], 5, 'food', 2, 'application', 'sl + ice。', ['sl'], 'medium', ['slice bread', 'slice tomato']),
  mk('vb-foo-4-00018', 'mix', '/mɪks/', '/mɪks/', 'verb', '混合', 'to combine things', ['Mix the flour and eggs.', '把面粉和鸡蛋混合。'], ['Mix well.', '搅拌均匀。'], 4, 'food', 2, 'application', 'm + ix。', ['m', 'ks'], 'medium', ['mix well', 'mix together']),
  mk('vb-foo-5-00019', 'stir', '/stɜː/', '/stɜːr/', 'verb', '搅拌', 'to move with spoon', ['Stir the soup.', '搅拌汤。'], ['Stir gently.', '轻轻搅拌。'], 5, 'food', 2, 'application', 'st + ir。', ['st'], 'medium', ['stir the soup', 'stir gently']),
  mk('vb-foo-4-00020', 'pour', '/pɔː/', '/pɔːr/', 'verb', '倒；倾倒', 'to flow liquid', ['Pour the milk in a cup.', '把牛奶倒进杯子。'], ['Pour slowly.', '慢慢倒。'], 4, 'food', 2, 'application', 'p + our。', ['p'], 'medium', ['pour milk', 'pour slowly']),
  mk('vb-foo-5-00021', 'serve', '/sɜːv/', '/sɜːrv/', 'verb', '端上（饭菜）；服务', 'to give food', ['She serves dinner.', '她端上晚餐。'], ['Serve the food hot.', '趁热端上饭菜。'], 5, 'food', 2, 'application', 's + erve。', ['s', 'v'], 'medium', ['serve dinner', 'serve hot']),
  mk('vb-dai-3-00022', 'shop', '/ʃɒp/', '/ʃɑːp/', 'verb', '购物', 'to buy things', ['I shop on weekends.', '我周末购物。'], ['We shop for clothes.', '我们买衣服。'], 3, 'daily-routine', 1, 'recognition', '读\'夏普\'。', ['ʃ'], 'high', ['go shopping', 'shop for clothes']),
  mk('vb-mon-3-00023', 'buy', '/baɪ/', '/baɪ/', 'verb', '买', 'to get for money', ['I buy bread.', '我买面包。'], ['She buys a pen.', '她买一支笔。'], 3, 'money', 1, 'recognition', '读\'拜\'。', ['b'], 'high', ['buy food', 'buy clothes']),
  mk('vb-mon-4-00024', 'sell', '/sel/', '/sel/', 'verb', '卖', 'to give for money', ['He sells books.', '他卖书。'], ['The shop sells toys.', '这个店卖玩具。'], 4, 'money', 1, 'recognition', '读\'塞尔\'。', ['s', 'l'], 'high', ['sell books', 'sell well']),
  mk('vb-mon-4-00025', 'pay', '/peɪ/', '/peɪ/', 'verb', '支付', 'to give money', ['I pay for lunch.', '我付午餐钱。'], ['She pays the bill.', '她付账单。'], 4, 'money', 2, 'application', 'p + ay。', ['p'], 'medium', ['pay for', 'pay the bill']),
  mk('vb-mon-4-00026', 'cost', '/kɒst/', '/kɔːst/', 'verb', '花费；成本', 'to be priced', ['The book costs ten yuan.', '这本书十元。'], ['It costs a lot.', '它花费很多。'], 4, 'money', 2, 'application', 'c + ost。', ['k', 'st'], 'medium', ['cost a lot', 'low cost']),
  mk('vb-mon-4-00027', 'spend', '/spend/', '/spend/', 'verb', '花费（时间/金钱）', 'to use time/money', ['I spend two hours reading.', '我花两小时读书。'], ['He spends money on books.', '他花钱买书。'], 4, 'money', 2, 'application', 'sp + end。', ['sp', 'nd'], 'medium', ['spend time', 'spend money']),
  mk('vb-mon-4-00028', 'save', '/seɪv/', '/seɪv/', 'verb', '节省；保存', 'to keep money/time', ['Save water, please.', '请节约用水。'], ['I save money for a bike.', '我存钱买自行车。'], 4, 'money', 2, 'application', 's + ave。', ['s', 'v'], 'high', ['save money', 'save time']),
  mk('vb-mon-5-00029', 'earn', '/ɜːn/', '/ɜːrn/', 'verb', '赚取', 'to get by work', ['He earns money.', '他赚钱。'], ['She earns well.', '她赚得多。'], 5, 'money', 2, 'application', 'earn 读\'恩\'。', ['ɜː'], 'medium', ['earn money', 'earn well']),
  mk('vb-wor-3-00030', 'work', '/wɜːk/', '/wɜːrk/', 'verb', '工作', 'to do a job', ['I work at school.', '我在学校工作。'], ['She works hard.', '她努力工作。'], 3, 'workplace', 1, 'recognition', '读\'沃克\'。', ['w'], 'high', ['work hard', 'work at school']),
  mk('vb-sch-3-00031', 'study', '/ˈstʌdi/', '/ˈstʌdi/', 'verb', '学习', 'to learn', ['I study English every day.', '我每天学英语。'], ['She studies at home.', '她在家学习。'], 3, 'school', 1, 'recognition', 'stud + y。', ['st', 'd'], 'high', ['study English', 'study hard']),
  mk('vb-sch-3-00032', 'learn', '/lɜːn/', '/lɜːrn/', 'verb', '学习', 'to gain knowledge', ['We learn English at school.', '我们在学校学英语。'], ['Learn from mistakes.', '从错误中学习。'], 3, 'school', 1, 'recognition', 'l + earn。', ['l', 'ɜː'], 'high', ['learn English', 'learn from']),
  mk('vb-sch-3-00033', 'teach', '/tiːtʃ/', '/tiːtʃ/', 'verb', '教', 'to give lessons', ['She teaches English.', '她教英语。'], ['Teach me to swim.', '教我游泳。'], 3, 'school', 1, 'recognition', 't + each。', ['t', 'tʃ'], 'high', ['teach English', 'teach well']),
  mk('vb-soc-3-00034', 'help', '/help/', '/help/', 'verb', '帮助', 'to give a hand', ['Please help me.', '请帮助我。'], ['She helps her mom.', '她帮妈妈。'], 3, 'social', 1, 'recognition', '读\'海尔普\'。', ['h', 'lp'], 'high', ['help me', 'help others']),
  mk('vb-soc-3-00035', 'share', '/ʃeə/', '/ʃer/', 'verb', '分享', 'to give part', ['Share your toys.', '分享你的玩具。'], ['We share lunch.', '我们分享午餐。'], 3, 'social', 1, 'recognition', 'sh + are。', ['ʃ'], 'high', ['share toys', 'share food']),
  mk('vb-soc-3-00036', 'give', '/ɡɪv/', '/ɡɪv/', 'verb', '给', 'to hand over', ['Please give me a pen.', '请给我一支笔。'], ['She gives me a book.', '她给我一本书。'], 3, 'social', 1, 'recognition', '读\'给乌\'。', ['ɡ', 'v'], 'high', ['give me', 'give a book']),
  mk('vb-dai-3-00037', 'take', '/teɪk/', '/teɪk/', 'verb', '拿；带走', 'to pick up', ['Take your bag.', '带上你的包。'], ['I take a bus to school.', '我坐公交上学。'], 3, 'daily-routine', 1, 'recognition', 't + ake。', ['t', 'k'], 'high', ['take a bus', 'take away']),
  mk('vb-dai-4-00038', 'bring', '/brɪŋ/', '/brɪŋ/', 'verb', '带来', 'to carry here', ['Bring your book tomorrow.', '明天带你的书来。'], ['She brings lunch.', '她带午餐。'], 4, 'daily-routine', 1, 'recognition', 'br + ing。', ['br', 'ŋ'], 'high', ['bring a book', 'bring lunch']),
  mk('vb-dai-4-00039', 'carry', '/ˈkæri/', '/ˈkæri/', 'verb', '携带；运送', 'to hold and move', ['I carry my bag.', '我背着我的包。'], ['She carries a baby.', '她抱着婴儿。'], 4, 'daily-routine', 1, 'recognition', 'car + ry。', ['k', 'r'], 'high', ['carry a bag', 'carry a baby']),
  mk('vb-tec-4-00040', 'send', '/send/', '/send/', 'verb', '发送', 'to make go', ['I send a letter.', '我寄一封信。'], ['She sends an email.', '她发邮件。'], 4, 'technology', 2, 'application', 's + end。', ['s', 'nd'], 'high', ['send an email', 'send a letter']),
  mk('vb-dai-3-00041', 'get', '/ɡet/', '/ɡet/', 'verb', '得到；到达', 'to obtain', ['I get up at seven.', '我七点起床。'], ['Get a book, please.', '请拿一本书。'], 3, 'daily-routine', 1, 'recognition', '读\'盖特\'。', ['ɡ', 't'], 'high', ['get up', 'get a book']),
  mk('vb-sch-3-00042', 'find', '/faɪnd/', '/faɪnd/', 'verb', '找到；发现', 'to discover', ['I find my pen.', '我找到我的笔。'], ['Find the answer.', '找到答案。'], 3, 'school', 1, 'recognition', 'f + ind。', ['f', 'nd'], 'high', ['find a pen', 'find the answer']),
  mk('vb-dai-3-00043', 'lose', '/luːz/', '/luːz/', 'verb', '丢失；输', 'to misplace', ['I lose my keys.', '我丢了钥匙。'], ['Don\'t lose hope.', '别失去希望。'], 3, 'daily-routine', 1, 'recognition', 'l + ose。', ['l', 'z'], 'high', ['lose keys', 'lose hope']),
  mk('vb-dai-3-00044', 'keep', '/kiːp/', '/kiːp/', 'verb', '保持；保存', 'to hold on to', ['Keep quiet, please.', '请保持安静。'], ['Keep the change.', '零钱不用找。'], 3, 'daily-routine', 1, 'recognition', 'k + eep（长音）。', ['k', 'iːp'], 'high', ['keep quiet', 'keep clean']),
  mk('vb-dai-4-00045', 'hold', '/həʊld/', '/hoʊld/', 'verb', '握住；举行', 'to grasp', ['Hold my hand.', '握住我的手。'], ['They hold a party.', '他们举办派对。'], 4, 'daily-routine', 2, 'application', 'h + old。', ['h', 'ld'], 'medium', ['hold hands', 'hold a party']),
  mk('vb-dai-3-00046', 'put', '/pʊt/', '/pʊt/', 'verb', '放', 'to place', ['Put the book on the table.', '把书放在桌上。'], ['Put on your shoes.', '穿上你的鞋。'], 3, 'daily-routine', 1, 'recognition', '读\'普特\'。', ['p', 't'], 'high', ['put on', 'put down']),
  mk('vb-dai-4-00047', 'pick', '/pɪk/', '/pɪk/', 'verb', '挑选；采摘', 'to choose', ['Pick a card.', '挑一张卡片。'], ['We pick apples.', '我们摘苹果。'], 4, 'daily-routine', 2, 'application', 'p + ick。', ['p', 'k'], 'medium', ['pick up', 'pick apples']),
  mk('vb-sch-4-00048', 'choose', '/tʃuːz/', '/tʃuːz/', 'verb', '选择', 'to select', ['Choose a color.', '选一个颜色。'], ['She chooses a red dress.', '她选红裙子。'], 4, 'school', 2, 'application', 'ch + oose。', ['tʃ', 'z'], 'high', ['choose one', 'choose wisely']),
]
