import type { Word } from '../types';

export function createWord(
  word: string,
  phonetic: string,
  meaning: string,
  example: string,
  level: number,
  category: string,
  rootAffix?: { prefix: string; root: string; suffix: string; analysis: string }
): Word {
  return {
    id: `${word}-${level}`,
    word,
    phonetic,
    meaning,
    example,
    rootAffix: rootAffix || {
      prefix: '',
      root: '',
      suffix: '',
      analysis: '暂无词根词缀分析'
    },
    level,
    category
  };
}

export const grade1Words: Word[] = [
  createWord('cat', '/kæt/', '猫', 'The cat is cute.', 1, '动物', {
    prefix: '',
    root: 'cat',
    suffix: '',
    analysis: 'cat是一个基础词汇，表示猫科动物'
  }),
  createWord('dog', '/dɒɡ/', '狗', 'I have a dog.', 1, '动物', {
    prefix: '',
    root: 'dog',
    suffix: '',
    analysis: 'dog是一个基础词汇，表示犬科动物'
  }),
  createWord('sun', '/sʌn/', '太阳', 'The sun is bright.', 1, '自然', {
    prefix: '',
    root: 'sun',
    suffix: '',
    analysis: 'sun是一个基础词汇，表示太阳'
  }),
  createWord('book', '/bʊk/', '书', 'I read a book.', 1, '学习', {
    prefix: '',
    root: 'book',
    suffix: '',
    analysis: 'book是一个基础词汇，表示书籍'
  }),
  createWord('pen', '/pen/', '钢笔', 'I write with a pen.', 1, '学习', {
    prefix: '',
    root: 'pen',
    suffix: '',
    analysis: 'pen是一个基础词汇，表示书写工具'
  }),
  createWord('red', '/red/', '红色', 'The apple is red.', 1, '颜色', {
    prefix: '',
    root: 'red',
    suffix: '',
    analysis: 'red是一个基础词汇，表示颜色'
  }),
  createWord('blue', '/bluː/', '蓝色', 'The sky is blue.', 1, '颜色', {
    prefix: '',
    root: 'blue',
    suffix: '',
    analysis: 'blue是一个基础词汇，表示颜色'
  }),
  createWord('yellow', '/ˈjeləʊ/', '黄色', 'Bananas are yellow.', 1, '颜色', {
    prefix: '',
    root: 'yellow',
    suffix: '',
    analysis: 'yellow是一个基础词汇，表示颜色'
  }),
  createWord('one', '/wʌn/', '一', 'I have one book.', 1, '数字', {
    prefix: '',
    root: 'one',
    suffix: '',
    analysis: 'one是基数词，表示数字1'
  }),
  createWord('two', '/tuː/', '二', 'I have two pens.', 1, '数字', {
    prefix: '',
    root: 'two',
    suffix: '',
    analysis: 'two是基数词，表示数字2'
  }),
  createWord('father', '/ˈfɑːðə/', '爸爸', 'This is my father.', 1, '家庭', {
    prefix: '',
    root: 'father',
    suffix: '',
    analysis: 'father表示父亲，来自古英语fæder'
  }),
  createWord('mother', '/ˈmʌðə/', '妈妈', 'This is my mother.', 1, '家庭', {
    prefix: '',
    root: 'mother',
    suffix: '',
    analysis: 'mother表示母亲，来自古英语mōdor'
  }),
  createWord('bird', '/bɜːd/', '鸟', 'The bird can fly.', 1, '动物', {
    prefix: '',
    root: 'bird',
    suffix: '',
    analysis: 'bird是一个基础词汇，表示鸟类'
  }),
  createWord('fish', '/fɪʃ/', '鱼', 'Fish can swim.', 1, '动物', {
    prefix: '',
    root: 'fish',
    suffix: '',
    analysis: 'fish是一个基础词汇，表示鱼类'
  }),
  createWord('rabbit', '/ˈræbɪt/', '兔子', 'The rabbit is white.', 1, '动物', {
    prefix: '',
    root: 'rabbit',
    suffix: '',
    analysis: 'rabbit表示兔子，来自古法语rabot'
  }),
  createWord('green', '/ɡriːn/', '绿色', 'Grass is green.', 1, '颜色', {
    prefix: '',
    root: 'green',
    suffix: '',
    analysis: 'green是一个基础词汇，表示颜色'
  }),
  createWord('black', '/blæk/', '黑色', 'The cat is black.', 1, '颜色', {
    prefix: '',
    root: 'black',
    suffix: '',
    analysis: 'black是一个基础词汇，表示颜色'
  }),
  createWord('white', '/waɪt/', '白色', 'Snow is white.', 1, '颜色', {
    prefix: '',
    root: 'white',
    suffix: '',
    analysis: 'white是一个基础词汇，表示颜色'
  }),
  createWord('three', '/θriː/', '三', 'Three apples.', 1, '数字', {
    prefix: '',
    root: 'three',
    suffix: '',
    analysis: 'three是基数词，表示数字3'
  }),
  createWord('four', '/fɔː/', '四', 'Four books.', 1, '数字', {
    prefix: '',
    root: 'four',
    suffix: '',
    analysis: 'four是基数词，表示数字4'
  }),
  createWord('five', '/faɪv/', '五', 'Five pens.', 1, '数字', {
    prefix: '',
    root: 'five',
    suffix: '',
    analysis: 'five是基数词，表示数字5'
  }),
  createWord('sister', '/ˈsɪstə/', '姐妹', 'This is my sister.', 1, '家庭', {
    prefix: '',
    root: 'sister',
    suffix: '',
    analysis: 'sister表示姐妹，来自古英语sweostor'
  }),
  createWord('brother', '/ˈbrʌðə/', '兄弟', 'This is my brother.', 1, '家庭', {
    prefix: '',
    root: 'brother',
    suffix: '',
    analysis: 'brother表示兄弟，来自古英语broþor'
  }),
  createWord('bag', '/bæɡ/', '书包', 'I carry a bag.', 1, '学习', {
    prefix: '',
    root: 'bag',
    suffix: '',
    analysis: 'bag是一个基础词汇，表示袋子'
  }),
  createWord('desk', '/desk/', '书桌', 'I sit at the desk.', 1, '学习', {
    prefix: '',
    root: 'desk',
    suffix: '',
    analysis: 'desk是一个基础词汇，表示书桌'
  }),
  createWord('chair', '/tʃeə/', '椅子', 'Sit on the chair.', 1, '学习', {
    prefix: '',
    root: 'chair',
    suffix: '',
    analysis: 'chair是一个基础词汇，表示椅子'
  }),
  createWord('six', '/sɪks/', '六', 'Six pencils.', 1, '数字', {
    prefix: '',
    root: 'six',
    suffix: '',
    analysis: 'six是基数词，表示数字6'
  }),
  createWord('seven', '/ˈsevən/', '七', 'Seven days.', 1, '数字', {
    prefix: '',
    root: 'seven',
    suffix: '',
    analysis: 'seven是基数词，表示数字7'
  }),
  createWord('eight', '/eɪt/', '八', 'Eight crayons.', 1, '数字', {
    prefix: '',
    root: 'eight',
    suffix: '',
    analysis: 'eight是基数词，表示数字8'
  }),
  createWord('nine', '/naɪn/', '九', 'Nine rulers.', 1, '数字', {
    prefix: '',
    root: 'nine',
    suffix: '',
    analysis: 'nine是基数词，表示数字9'
  }),
  createWord('ten', '/ten/', '十', 'Ten books.', 1, '数字', {
    prefix: '',
    root: 'ten',
    suffix: '',
    analysis: 'ten是基数词，表示数字10'
  }),
  createWord('orange', '/ˈɒrɪndʒ/', '橙色', 'Oranges are orange.', 1, '颜色', {
    prefix: '',
    root: 'orange',
    suffix: '',
    analysis: 'orange既是水果名也是颜色名'
  }),
  createWord('purple', '/ˈpɜːpl/', '紫色', 'The flower is purple.', 1, '颜色', {
    prefix: '',
    root: 'purple',
    suffix: '',
    analysis: 'purple是一个基础词汇，表示颜色'
  }),
  createWord('pink', '/pɪŋk/', '粉色', 'The dress is pink.', 1, '颜色', {
    prefix: '',
    root: 'pink',
    suffix: '',
    analysis: 'pink是一个基础词汇，表示颜色'
  }),
  createWord('brown', '/braʊn/', '棕色', 'The bear is brown.', 1, '颜色', {
    prefix: '',
    root: 'brown',
    suffix: '',
    analysis: 'brown是一个基础词汇，表示颜色'
  }),
  createWord('gray', '/ɡreɪ/', '灰色', 'The cloud is gray.', 1, '颜色', {
    prefix: '',
    root: 'gray',
    suffix: '',
    analysis: 'gray是一个基础词汇，表示颜色'
  }),
  createWord('gold', '/ɡəʊld/', '金色', 'Gold is shiny.', 1, '颜色', {
    prefix: '',
    root: 'gold',
    suffix: '',
    analysis: 'gold既是金属名也是颜色名'
  }),
  createWord('mouse', '/maʊs/', '老鼠', 'The mouse is small.', 1, '动物', {
    prefix: '',
    root: 'mouse',
    suffix: '',
    analysis: 'mouse表示老鼠，复数形式是mice'
  }),
  createWord('cow', '/kaʊ/', '牛', 'The cow gives milk.', 1, '动物', {
    prefix: '',
    root: 'cow',
    suffix: '',
    analysis: 'cow表示奶牛，来自古英语cū'
  }),
  createWord('horse', '/hɔːs/', '马', 'The horse runs fast.', 1, '动物', {
    prefix: '',
    root: 'horse',
    suffix: '',
    analysis: 'horse表示马，来自古英语hors'
  }),
  createWord('pig', '/pɪɡ/', '猪', 'The pig is fat.', 1, '动物', {
    prefix: '',
    root: 'pig',
    suffix: '',
    analysis: 'pig表示猪，来自中古英语pigge'
  }),
  createWord('duck', '/dʌk/', '鸭子', 'The duck swims.', 1, '动物', {
    prefix: '',
    root: 'duck',
    suffix: '',
    analysis: 'duck表示鸭子，来自古英语ducan'
  }),
  createWord('apple', '/ˈæpl/', '苹果', 'I eat an apple.', 1, '食物', {
    prefix: '',
    root: 'apple',
    suffix: '',
    analysis: 'apple表示苹果，来自古英语æppel'
  }),
  createWord('banana', '/bəˈnænə/', '香蕉', 'Bananas are yellow.', 1, '食物', {
    prefix: '',
    root: 'banana',
    suffix: '',
    analysis: 'banana来自西班牙语或葡萄牙语'
  }),
  createWord('water', '/ˈwɔːtər/', '水', 'I drink water.', 1, '食物', {
    prefix: '',
    root: 'water',
    suffix: '',
    analysis: 'water表示水，来自古英语wæter'
  }),
  createWord('milk', '/mɪlk/', '牛奶', 'I drink milk.', 1, '食物', {
    prefix: '',
    root: 'milk',
    suffix: '',
    analysis: 'milk表示牛奶，来自古英语milc'
  }),
  createWord('bread', '/bred/', '面包', 'I eat bread.', 1, '食物', {
    prefix: '',
    root: 'bread',
    suffix: '',
    analysis: 'bread表示面包，来自古英语brēad'
  }),
  createWord('rice', '/raɪs/', '米饭', 'I eat rice.', 1, '食物', {
    prefix: '',
    root: 'rice',
    suffix: '',
    analysis: 'rice表示米饭，来自古法语ris'
  }),
  createWord('egg', '/eɡ/', '鸡蛋', 'I eat an egg.', 1, '食物', {
    prefix: '',
    root: 'egg',
    suffix: '',
    analysis: 'egg表示鸡蛋，来自古英语ægg'
  }),
  createWord('meat', '/miːt/', '肉', 'I eat meat.', 1, '食物', {
    prefix: '',
    root: 'meat',
    suffix: '',
    analysis: 'meat表示肉，来自古英语mete'
  }),
  createWord('run', '/rʌn/', '跑', 'I can run.', 1, '动作', {
    prefix: '',
    root: 'run',
    suffix: '',
    analysis: 'run表示跑步，来自古英语rinnan'
  }),
  createWord('walk', '/wɔːk/', '走', 'I walk to school.', 1, '动作', {
    prefix: '',
    root: 'walk',
    suffix: '',
    analysis: 'walk表示行走，来自古英语wealcan'
  }),
  createWord('jump', '/dʒʌmp/', '跳', 'I can jump.', 1, '动作', {
    prefix: '',
    root: 'jump',
    suffix: '',
    analysis: 'jump表示跳跃，来自中古英语jumpen'
  }),
  createWord('sing', '/sɪŋ/', '唱', 'I can sing.', 1, '动作', {
    prefix: '',
    root: 'sing',
    suffix: '',
    analysis: 'sing表示唱歌，来自古英语singan'
  }),
  createWord('dance', '/dɑːns/', '跳舞', 'I can dance.', 1, '动作', {
    prefix: '',
    root: 'dance',
    suffix: '',
    analysis: 'dance表示跳舞，来自古法语danser'
  }),
  createWord('eat', '/iːt/', '吃', 'I eat food.', 1, '动作', {
    prefix: '',
    root: 'eat',
    suffix: '',
    analysis: 'eat表示吃，来自古英语etan'
  }),
  createWord('drink', '/drɪŋk/', '喝', 'I drink water.', 1, '动作', {
    prefix: '',
    root: 'drink',
    suffix: '',
    analysis: 'drink表示喝，来自古英语drincan'
  }),
  createWord('sleep', '/sliːp/', '睡觉', 'I sleep at night.', 1, '动作', {
    prefix: '',
    root: 'sleep',
    suffix: '',
    analysis: 'sleep表示睡觉，来自古英语slǣpan'
  }),
  createWord('play', '/pleɪ/', '玩', 'I play games.', 1, '动作', {
    prefix: '',
    root: 'play',
    suffix: '',
    analysis: 'play表示玩耍，来自古英语plegian'
  }),
  createWord('read', '/riːd/', '读', 'I read books.', 1, '动作', {
    prefix: '',
    root: 'read',
    suffix: '',
    analysis: 'read表示阅读，来自古英语rǣdan'
  }),
  createWord('write', '/raɪt/', '写', 'I write with a pen.', 1, '动作', {
    prefix: '',
    root: 'write',
    suffix: '',
    analysis: 'write表示书写，来自古英语writan'
  }),
  createWord('draw', '/drɔː/', '画', 'I draw a picture.', 1, '动作', {
    prefix: '',
    root: 'draw',
    suffix: '',
    analysis: 'draw表示画画，来自古英语dragan'
  }),
  createWord('paint', '/peɪnt/', '涂色', 'I paint a flower.', 1, '动作', {
    prefix: '',
    root: 'paint',
    suffix: '',
    analysis: 'paint表示涂色，来自古法语peint'
  }),
  createWord('cut', '/kʌt/', '切', 'I cut paper.', 1, '动作', {
    prefix: '',
    root: 'cut',
    suffix: '',
    analysis: 'cut表示切割，来自古英语cyttan'
  }),
  createWord('paste', '/peɪst/', '粘贴', 'I paste stickers.', 1, '动作', {
    prefix: '',
    root: 'paste',
    suffix: '',
    analysis: 'paste表示粘贴，来自古法语paste'
  }),
  createWord('build', '/bɪld/', '建造', 'I build a house.', 1, '动作', {
    prefix: '',
    root: 'build',
    suffix: '',
    analysis: 'build表示建造，来自古英语byldan'
  }),
  createWord('clean', '/kliːn/', '清洁', 'I clean my room.', 1, '动作', {
    prefix: '',
    root: 'clean',
    suffix: '',
    analysis: 'clean表示清洁，来自古英语clǣne'
  }),
  createWord('wash', '/wɒʃ/', '洗', 'I wash my hands.', 1, '动作', {
    prefix: '',
    root: 'wash',
    suffix: '',
    analysis: 'wash表示洗，来自古英语wæscan'
  }),
  createWord('cook', '/kʊk/', '烹饪', 'My mom can cook.', 1, '动作', {
    prefix: '',
    root: 'cook',
    suffix: '',
    analysis: 'cook表示烹饪，来自古英语coc'
  }),
  createWord('help', '/help/', '帮助', 'I help my friend.', 1, '动作', {
    prefix: '',
    root: 'help',
    suffix: '',
    analysis: 'help表示帮助，来自古英语helpan'
  }),
  createWord('grandfather', '/ˈɡrændfɑːðə/', '爷爷', 'This is my grandfather.', 1, '家庭', {
    prefix: 'grand-',
    root: 'father',
    suffix: '',
    analysis: 'grand-表示祖父辈，father表示父亲'
  }),
  createWord('grandmother', '/ˈɡrændmʌðə/', '奶奶', 'This is my grandmother.', 1, '家庭', {
    prefix: 'grand-',
    root: 'mother',
    suffix: '',
    analysis: 'grand-表示祖父辈，mother表示母亲'
  }),
  createWord('uncle', '/ˈʌŋkl/', '叔叔', 'This is my uncle.', 1, '家庭', {
    prefix: '',
    root: 'uncle',
    suffix: '',
    analysis: 'uncle表示叔叔，来自拉丁语avunculus'
  }),
  createWord('aunt', '/ɑːnt/', '阿姨', 'This is my aunt.', 1, '家庭', {
    prefix: '',
    root: 'aunt',
    suffix: '',
    analysis: 'aunt表示阿姨，来自拉丁语amita'
  }),
  createWord('cousin', '/ˈkʌzn/', '堂兄弟姐妹', 'This is my cousin.', 1, '家庭', {
    prefix: '',
    root: 'cousin',
    suffix: '',
    analysis: 'cousin表示堂兄弟姐妹，来自拉丁语consobrinus'
  }),
  createWord('family', '/ˈfæməli/', '家庭', 'I love my family.', 1, '家庭', {
    prefix: '',
    root: 'family',
    suffix: '',
    analysis: 'family表示家庭，来自拉丁语familia'
  }),
  createWord('tiger', '/ˈtaɪɡər/', '老虎', 'The tiger is strong.', 1, '动物', {
    prefix: '',
    root: 'tiger',
    suffix: '',
    analysis: 'tiger表示老虎，来自希腊语tigris'
  }),
  createWord('lion', '/ˈlaɪən/', '狮子', 'The lion is the king.', 1, '动物', {
    prefix: '',
    root: 'lion',
    suffix: '',
    analysis: 'lion表示狮子，来自拉丁语leo'
  }),
  createWord('elephant', '/ˈelɪfənt/', '大象', 'The elephant is big.', 1, '动物', {
    prefix: '',
    root: 'elephant',
    suffix: '',
    analysis: 'elephant表示大象，来自希腊语elephas'
  }),
  createWord('monkey', '/ˈmʌŋki/', '猴子', 'The monkey climbs trees.', 1, '动物', {
    prefix: '',
    root: 'monkey',
    suffix: '',
    analysis: 'monkey表示猴子，可能来自阿拉伯语makki'
  }),
  createWord('bear', '/beər/', '熊', 'The bear is brown.', 1, '动物', {
    prefix: '',
    root: 'bear',
    suffix: '',
    analysis: 'bear表示熊，来自古英语bera'
  }),
  createWord('snake', '/sneɪk/', '蛇', 'The snake is long.', 1, '动物', {
    prefix: '',
    root: 'snake',
    suffix: '',
    analysis: 'snake表示蛇，来自古英语snaca'
  }),
  createWord('frog', '/frɒɡ/', '青蛙', 'The frog jumps.', 1, '动物', {
    prefix: '',
    root: 'frog',
    suffix: '',
    analysis: 'frog表示青蛙，来自古英语frogga'
  }),
  createWord('butterfly', '/ˈbʌtəflaɪ/', '蝴蝶', 'The butterfly is beautiful.', 1, '动物', {
    prefix: 'butter-',
    root: 'fly',
    suffix: '',
    analysis: 'butter-可能来自颜色，fly表示飞虫'
  }),
  createWord('bee', '/biː/', '蜜蜂', 'The bee makes honey.', 1, '动物', {
    prefix: '',
    root: 'bee',
    suffix: '',
    analysis: 'bee表示蜜蜂，来自古英语beo'
  }),
  createWord('ant', '/ænt/', '蚂蚁', 'The ant is small.', 1, '动物', {
    prefix: '',
    root: 'ant',
    suffix: '',
    analysis: 'ant表示蚂蚁，来自古英语æmette'
  }),
  createWord('shirt', '/ʃɜːt/', '衬衫', 'I wear a shirt.', 1, '衣物', {
    prefix: '',
    root: 'shirt',
    suffix: '',
    analysis: 'shirt表示衬衫，来自古英语scyrte'
  }),
  createWord('pants', '/pænts/', '裤子', 'I wear pants.', 1, '衣物', {
    prefix: '',
    root: 'pants',
    suffix: '',
    analysis: 'pants表示裤子，来自苏格兰英语panties'
  }),
  createWord('dress', '/dres/', '连衣裙', 'She wears a dress.', 1, '衣物', {
    prefix: '',
    root: 'dress',
    suffix: '',
    analysis: 'dress表示连衣裙，来自古法语drecier'
  }),
  createWord('skirt', '/skɜːt/', '裙子', 'She wears a skirt.', 1, '衣物', {
    prefix: '',
    root: 'skirt',
    suffix: '',
    analysis: 'skirt表示裙子，来自古英语scyrte'
  }),
  createWord('coat', '/kəʊt/', '外套', 'I wear a coat.', 1, '衣物', {
    prefix: '',
    root: 'coat',
    suffix: '',
    analysis: 'coat表示外套，来自古法语cote'
  }),
  createWord('hat', '/hæt/', '帽子', 'I wear a hat.', 1, '衣物', {
    prefix: '',
    root: 'hat',
    suffix: '',
    analysis: 'hat表示帽子，来自古英语hæt'
  }),
  createWord('shoe', '/ʃuː/', '鞋子', 'I wear shoes.', 1, '衣物', {
    prefix: '',
    root: 'shoe',
    suffix: '',
    analysis: 'shoe表示鞋子，来自古英语scōh'
  }),
  createWord('sock', '/sɒk/', '袜子', 'I wear socks.', 1, '衣物', {
    prefix: '',
    root: 'sock',
    suffix: '',
    analysis: 'sock表示袜子，来自古英语socc'
  }),
  createWord('sweater', '/ˈswetər/', '毛衣', 'I wear a sweater.', 1, '衣物', {
    prefix: '',
    root: 'sweater',
    suffix: '',
    analysis: 'sweater表示毛衣，来自sweat（出汗）'
  }),
  createWord('jacket', '/ˈdʒækɪt/', '夹克', 'I wear a jacket.', 1, '衣物', {
    prefix: '',
    root: 'jacket',
    suffix: '',
    analysis: 'jacket表示夹克，来自法语jaquette'
  })
];

export const grade2Words: Word[] = [
  createWord('cat', '/kæt/', '猫', 'The cat is cute.', 2, '动物', {
    prefix: '',
    root: 'cat',
    suffix: '',
    analysis: '短元音/æ/发音练习'
  }),
  createWord('hat', '/hæt/', '帽子', 'I wear a hat.', 2, '衣物', {
    prefix: '',
    root: 'hat',
    suffix: '',
    analysis: '短元音/æ/发音练习'
  }),
  createWord('bag', '/bæɡ/', '书包', 'I carry a bag.', 2, '学习', {
    prefix: '',
    root: 'bag',
    suffix: '',
    analysis: '短元音/æ/发音练习'
  }),
  createWord('map', '/mæp/', '地图', 'Look at the map.', 2, '学习', {
    prefix: '',
    root: 'map',
    suffix: '',
    analysis: '短元音/æ/发音练习'
  }),
  createWord('fan', '/fæn/', '风扇', 'The fan is on.', 2, '生活', {
    prefix: '',
    root: 'fan',
    suffix: '',
    analysis: '短元音/æ/发音练习'
  }),
  createWord('pen', '/pen/', '钢笔', 'I write with a pen.', 2, '学习', {
    prefix: '',
    root: 'pen',
    suffix: '',
    analysis: '短元音/e/发音练习'
  }),
  createWord('ten', '/ten/', '十', 'Ten books.', 2, '数字', {
    prefix: '',
    root: 'ten',
    suffix: '',
    analysis: '短元音/e/发音练习'
  }),
  createWord('red', '/red/', '红色', 'The apple is red.', 2, '颜色', {
    prefix: '',
    root: 'red',
    suffix: '',
    analysis: '短元音/e/发音练习'
  }),
  createWord('bed', '/bed/', '床', 'I sleep in bed.', 2, '生活', {
    prefix: '',
    root: 'bed',
    suffix: '',
    analysis: '短元音/e/发音练习'
  }),
  createWord('leg', '/leɡ/', '腿', 'My leg is long.', 2, '身体', {
    prefix: '',
    root: 'leg',
    suffix: '',
    analysis: '短元音/e/发音练习'
  }),
  createWord('big', '/bɪɡ/', '大的', 'The elephant is big.', 2, '形容词', {
    prefix: '',
    root: 'big',
    suffix: '',
    analysis: '短元音/ɪ/发音练习'
  }),
  createWord('pig', '/pɪɡ/', '猪', 'The pig is fat.', 2, '动物', {
    prefix: '',
    root: 'pig',
    suffix: '',
    analysis: '短元音/ɪ/发音练习'
  }),
  createWord('sit', '/sɪt/', '坐', 'Sit down.', 2, '动作', {
    prefix: '',
    root: 'sit',
    suffix: '',
    analysis: '短元音/ɪ/发音练习'
  }),
  createWord('hit', '/hɪt/', '打', 'Don\'t hit.', 2, '动作', {
    prefix: '',
    root: 'hit',
    suffix: '',
    analysis: '短元音/ɪ/发音练习'
  }),
  createWord('six', '/sɪks/', '六', 'Six pencils.', 2, '数字', {
    prefix: '',
    root: 'six',
    suffix: '',
    analysis: '短元音/ɪ/发音练习'
  }),
  createWord('dog', '/dɒɡ/', '狗', 'I have a dog.', 2, '动物', {
    prefix: '',
    root: 'dog',
    suffix: '',
    analysis: '短元音/ɒ/发音练习'
  }),
  createWord('box', '/bɒks/', '盒子', 'Open the box.', 2, '生活', {
    prefix: '',
    root: 'box',
    suffix: '',
    analysis: '短元音/ɒ/发音练习'
  }),
  createWord('hot', '/hɒt/', '热的', 'The sun is hot.', 2, '形容词', {
    prefix: '',
    root: 'hot',
    suffix: '',
    analysis: '短元音/ɒ/发音练习'
  }),
  createWord('sun', '/sʌn/', '太阳', 'The sun is bright.', 2, '自然', {
    prefix: '',
    root: 'sun',
    suffix: '',
    analysis: '短元音/ʌ/发音练习'
  }),
  createWord('fun', '/fʌn/', '有趣的', 'We have fun.', 2, '形容词', {
    prefix: '',
    root: 'fun',
    suffix: '',
    analysis: '短元音/ʌ/发音练习'
  }),
  createWord('bee', '/biː/', '蜜蜂', 'The bee makes honey.', 2, '动物', {
    prefix: '',
    root: 'bee',
    suffix: '',
    analysis: '长元音/iː/发音练习'
  }),
  createWord('see', '/siː/', '看见', 'I see a bird.', 2, '动作', {
    prefix: '',
    root: 'see',
    suffix: '',
    analysis: '长元音/iː/发音练习'
  }),
  createWord('tree', '/triː/', '树', 'The tree is tall.', 2, '自然', {
    prefix: '',
    root: 'tree',
    suffix: '',
    analysis: '长元音/iː/发音练习'
  }),
  createWord('green', '/ɡriːn/', '绿色', 'Grass is green.', 2, '颜色', {
    prefix: '',
    root: 'green',
    suffix: '',
    analysis: '长元音/iː/发音练习'
  }),
  createWord('sheep', '/ʃiːp/', '绵羊', 'The sheep is white.', 2, '动物', {
    prefix: '',
    root: 'sheep',
    suffix: '',
    analysis: '长元音/iː/发音练习'
  }),
  createWord('car', '/kɑː/', '汽车', 'I drive a car.', 2, '交通工具', {
    prefix: '',
    root: 'car',
    suffix: '',
    analysis: '长元音/ɑː/发音练习'
  }),
  createWord('far', '/fɑː/', '远的', 'The school is far.', 2, '形容词', {
    prefix: '',
    root: 'far',
    suffix: '',
    analysis: '长元音/ɑː/发音练习'
  }),
  createWord('star', '/stɑː/', '星星', 'The star is bright.', 2, '自然', {
    prefix: '',
    root: 'star',
    suffix: '',
    analysis: '长元音/ɑː/发音练习'
  }),
  createWord('arm', '/ɑːm/', '手臂', 'Raise your arm.', 2, '身体', {
    prefix: '',
    root: 'arm',
    suffix: '',
    analysis: '长元音/ɑː/发音练习'
  }),
  createWord('hard', '/hɑːd/', '难的', 'This is hard.', 2, '形容词', {
    prefix: '',
    root: 'hard',
    suffix: '',
    analysis: '长元音/ɑː/发音练习'
  }),
  createWord('door', '/dɔː/', '门', 'Open the door.', 2, '生活', {
    prefix: '',
    root: 'door',
    suffix: '',
    analysis: '长元音/ɔː/发音练习'
  }),
  createWord('floor', '/flɔː/', '地板', 'The floor is clean.', 2, '生活', {
    prefix: '',
    root: 'floor',
    suffix: '',
    analysis: '长元音/ɔː/发音练习'
  }),
  createWord('moon', '/muːn/', '月亮', 'The moon is round.', 2, '自然', {
    prefix: '',
    root: 'moon',
    suffix: '',
    analysis: '长元音/uː/发音练习'
  }),
  createWord('food', '/fuːd/', '食物', 'I eat food.', 2, '食物', {
    prefix: '',
    root: 'food',
    suffix: '',
    analysis: '长元音/uː/发音练习'
  }),
  createWord('room', '/ruːm/', '房间', 'I have a room.', 2, '生活', {
    prefix: '',
    root: 'room',
    suffix: '',
    analysis: '长元音/uː/发音练习'
  }),
  createWord('bird', '/bɜːd/', '鸟', 'The bird can fly.', 2, '动物', {
    prefix: '',
    root: 'bird',
    suffix: '',
    analysis: '长元音/ɜː/发音练习'
  }),
  createWord('girl', '/ɡɜːl/', '女孩', 'The girl is happy.', 2, '人物', {
    prefix: '',
    root: 'girl',
    suffix: '',
    analysis: '长元音/ɜː/发音练习'
  }),
  createWord('shirt', '/ʃɜːt/', '衬衫', 'I wear a shirt.', 2, '衣物', {
    prefix: '',
    root: 'shirt',
    suffix: '',
    analysis: '长元音/ɜː/发音练习'
  }),
  createWord('skirt', '/skɜːt/', '裙子', 'She wears a skirt.', 2, '衣物', {
    prefix: '',
    root: 'skirt',
    suffix: '',
    analysis: '长元音/ɜː/发音练习'
  }),
  createWord('first', '/fɜːst/', '第一', 'I am first.', 2, '数字', {
    prefix: '',
    root: 'first',
    suffix: '',
    analysis: '长元音/ɜː/发音练习'
  }),
  createWord('ship', '/ʃɪp/', '船', 'The ship sails.', 2, '交通工具', {
    prefix: '',
    root: 'ship',
    suffix: '',
    analysis: 'sh组合发音练习'
  }),
  createWord('shop', '/ʃɒp/', '商店', 'I go to the shop.', 2, '生活', {
    prefix: '',
    root: 'shop',
    suffix: '',
    analysis: 'sh组合发音练习'
  }),
  createWord('chair', '/tʃeə/', '椅子', 'Sit on the chair.', 2, '生活', {
    prefix: '',
    root: 'chair',
    suffix: '',
    analysis: 'ch组合发音练习'
  }),
  createWord('teach', '/tiːtʃ/', '教', 'My teacher teaches.', 2, '动作', {
    prefix: '',
    root: 'teach',
    suffix: '',
    analysis: 'ch组合发音练习'
  }),
  createWord('think', '/θɪŋk/', '想', 'I think hard.', 2, '动作', {
    prefix: '',
    root: 'think',
    suffix: '',
    analysis: 'th清辅音发音练习'
  }),
  createWord('three', '/θriː/', '三', 'Three apples.', 2, '数字', {
    prefix: '',
    root: 'three',
    suffix: '',
    analysis: 'th清辅音发音练习'
  }),
  createWord('this', '/ðɪs/', '这个', 'This is a book.', 2, '代词', {
    prefix: '',
    root: 'this',
    suffix: '',
    analysis: 'th浊辅音发音练习'
  }),
  createWord('that', '/ðæt/', '那个', 'That is a dog.', 2, '代词', {
    prefix: '',
    root: 'that',
    suffix: '',
    analysis: 'th浊辅音发音练习'
  }),
  createWord('black', '/blæk/', '黑色', 'The cat is black.', 2, '颜色', {
    prefix: '',
    root: 'black',
    suffix: '',
    analysis: 'ck组合发音练习'
  }),
  createWord('duck', '/dʌk/', '鸭子', 'The duck swims.', 2, '动物', {
    prefix: '',
    root: 'duck',
    suffix: '',
    analysis: 'ck组合发音练习'
  }),
  createWord('sing', '/sɪŋ/', '唱', 'I can sing.', 2, '动作', {
    prefix: '',
    root: 'sing',
    suffix: '',
    analysis: 'ng组合发音练习'
  }),
  createWord('ring', '/rɪŋ/', '戒指', 'She has a ring.', 2, '饰品', {
    prefix: '',
    root: 'ring',
    suffix: '',
    analysis: 'ng组合发音练习'
  }),
  createWord('phone', '/fəʊn/', '电话', 'I call on the phone.', 2, '生活', {
    prefix: '',
    root: 'phone',
    suffix: '',
    analysis: 'ph组合发音练习'
  }),
  createWord('photo', '/ˈfəʊtəʊ/', '照片', 'This is a photo.', 2, '生活', {
    prefix: '',
    root: 'photo',
    suffix: '',
    analysis: 'ph组合发音练习'
  }),
  createWord('what', '/wɒt/', '什么', 'What is this?', 2, '疑问词', {
    prefix: '',
    root: 'what',
    suffix: '',
    analysis: 'wh组合发音练习'
  }),
  createWord('where', '/weə/', '哪里', 'Where are you?', 2, '疑问词', {
    prefix: '',
    root: 'where',
    suffix: '',
    analysis: 'wh组合发音练习'
  }),
  createWord('queen', '/kwiːn/', '女王', 'The queen is beautiful.', 2, '人物', {
    prefix: '',
    root: 'queen',
    suffix: '',
    analysis: 'qu组合发音练习'
  }),
  createWord('quick', '/kwɪk/', '快的', 'Be quick!', 2, '形容词', {
    prefix: '',
    root: 'quick',
    suffix: '',
    analysis: 'qu组合发音练习'
  }),
  createWord('rabbit', '/ˈræbɪt/', '兔子', 'The rabbit is white.', 2, '动物', {
    prefix: '',
    root: 'rabbit',
    suffix: '',
    analysis: '双音节词发音练习'
  }),
  createWord('banana', '/bəˈnænə/', '香蕉', 'Bananas are yellow.', 2, '食物', {
    prefix: '',
    root: 'banana',
    suffix: '',
    analysis: '多音节词发音练习'
  }),
  createWord('apple', '/ˈæpl/', '苹果', 'I eat an apple.', 2, '食物', {
    prefix: '',
    root: 'apple',
    suffix: '',
    analysis: '双音节词发音练习'
  }),
  createWord('water', '/ˈwɔːtər/', '水', 'I drink water.', 2, '食物', {
    prefix: '',
    root: 'water',
    suffix: '',
    analysis: '双音节词发音练习'
  }),
  createWord('family', '/ˈfæməli/', '家庭', 'I love my family.', 2, '家庭', {
    prefix: '',
    root: 'family',
    suffix: '',
    analysis: '三音节词发音练习'
  }),
  createWord('happy', '/ˈhæpi/', '快乐的', 'I am happy.', 2, '形容词', {
    prefix: '',
    root: 'happy',
    suffix: '-y',
    analysis: '-y后缀表示"充满...的"，happy表示快乐的'
  }),
  createWord('sunny', '/ˈsʌni/', '晴朗的', 'Today is sunny.', 2, '形容词', {
    prefix: '',
    root: 'sun',
    suffix: '-y',
    analysis: '-y后缀表示"充满...的"，sunny表示晴朗的'
  }),
  createWord('rainy', '/ˈreɪni/', '下雨的', 'Today is rainy.', 2, '形容词', {
    prefix: '',
    root: 'rain',
    suffix: '-y',
    analysis: '-y后缀表示"充满...的"，rainy表示下雨的'
  }),
  createWord('windy', '/ˈwɪndi/', '有风的', 'Today is windy.', 2, '形容词', {
    prefix: '',
    root: 'wind',
    suffix: '-y',
    analysis: '-y后缀表示"充满...的"，windy表示有风的'
  }),
  createWord('cloudy', '/ˈklaʊdi/', '多云的', 'Today is cloudy.', 2, '形容词', {
    prefix: '',
    root: 'cloud',
    suffix: '-y',
    analysis: '-y后缀表示"充满...的"，cloudy表示多云的'
  })
];

export const grade3Words: Word[] = [
  createWord('classroom', '/ˈklɑːsruːm/', '教室', 'We study in the classroom.', 3, '学校', {
    prefix: 'class-',
    root: 'room',
    suffix: '',
    analysis: 'class（班级）+ room（房间）= 教室'
  }),
  createWord('teacher', '/ˈtiːtʃər/', '老师', 'My teacher is nice.', 3, '人物', {
    prefix: '',
    root: 'teach',
    suffix: '-er',
    analysis: 'teach（教）+ -er（表示人）= 老师'
  }),
  createWord('student', '/ˈstjuːdnt/', '学生', 'I am a student.', 3, '人物', {
    prefix: '',
    root: 'study',
    suffix: '-ent',
    analysis: 'study（学习）的变形，-ent表示人'
  }),
  createWord('notebook', '/ˈnəʊtbʊk/', '笔记本', 'I write in my notebook.', 3, '学习', {
    prefix: 'note-',
    root: 'book',
    suffix: '',
    analysis: 'note（笔记）+ book（书）= 笔记本'
  }),
  createWord('computer', '/kəmˈpjuːtər/', '电脑', 'I use a computer.', 3, '学习', {
    prefix: 'com-',
    root: 'put',
    suffix: '-er',
    analysis: 'com-（共同）+ put（放置）+ -er = 电脑'
  }),
  createWord('blackboard', '/ˈblækbɔːd/', '黑板', 'The teacher writes on the blackboard.', 3, '学习', {
    prefix: 'black-',
    root: 'board',
    suffix: '',
    analysis: 'black（黑色）+ board（板）= 黑板'
  }),
  createWord('whiteboard', '/ˈwaɪtbɔːd/', '白板', 'We draw on the whiteboard.', 3, '学习', {
    prefix: 'white-',
    root: 'board',
    suffix: '',
    analysis: 'white（白色）+ board（板）= 白板'
  }),
  createWord('window', '/ˈwɪndəʊ/', '窗户', 'The window is open.', 3, '生活', {
    prefix: '',
    root: 'wind',
    suffix: '-ow',
    analysis: 'wind（风）+ -ow = 窗户'
  }),
  createWord('door', '/dɔː/', '门', 'Close the door.', 3, '生活', {
    prefix: '',
    root: 'door',
    suffix: '',
    analysis: '基础词汇，表示门'
  }),
  createWord('table', '/ˈteɪbl/', '桌子', 'Put the book on the table.', 3, '生活', {
    prefix: '',
    root: 'table',
    suffix: '',
    analysis: '基础词汇，表示桌子'
  }),
  createWord('sun', '/sʌn/', '太阳', 'The sun rises in the east.', 3, '自然', {
    prefix: '',
    root: 'sun',
    suffix: '',
    analysis: '基础词汇，表示太阳'
  }),
  createWord('moon', '/muːn/', '月亮', 'The moon is bright at night.', 3, '自然', {
    prefix: '',
    root: 'moon',
    suffix: '',
    analysis: '基础词汇，表示月亮'
  }),
  createWord('star', '/stɑː/', '星星', 'There are many stars.', 3, '自然', {
    prefix: '',
    root: 'star',
    suffix: '',
    analysis: '基础词汇，表示星星'
  }),
  createWord('cloud', '/klaʊd/', '云', 'The cloud is white.', 3, '自然', {
    prefix: '',
    root: 'cloud',
    suffix: '',
    analysis: '基础词汇，表示云'
  }),
  createWord('rain', '/reɪn/', '雨', 'It is raining.', 3, '自然', {
    prefix: '',
    root: 'rain',
    suffix: '',
    analysis: '基础词汇，表示雨'
  }),
  createWord('snow', '/snəʊ/', '雪', 'It is snowing.', 3, '自然', {
    prefix: '',
    root: 'snow',
    suffix: '',
    analysis: '基础词汇，表示雪'
  }),
  createWord('wind', '/wɪnd/', '风', 'The wind is blowing.', 3, '自然', {
    prefix: '',
    root: 'wind',
    suffix: '',
    analysis: '基础词汇，表示风'
  }),
  createWord('tree', '/triː/', '树', 'The tree is tall.', 3, '自然', {
    prefix: '',
    root: 'tree',
    suffix: '',
    analysis: '基础词汇，表示树'
  }),
  createWord('flower', '/ˈflaʊər/', '花', 'The flower is beautiful.', 3, '自然', {
    prefix: '',
    root: 'flower',
    suffix: '',
    analysis: '基础词汇，表示花'
  }),
  createWord('grass', '/ɡrɑːs/', '草', 'The grass is green.', 3, '自然', {
    prefix: '',
    root: 'grass',
    suffix: '',
    analysis: '基础词汇，表示草'
  }),
  createWord('river', '/ˈrɪvər/', '河流', 'The river flows.', 3, '自然', {
    prefix: '',
    root: 'river',
    suffix: '',
    analysis: '基础词汇，表示河流'
  }),
  createWord('mountain', '/ˈmaʊntɪn/', '山', 'The mountain is high.', 3, '自然', {
    prefix: '',
    root: 'mountain',
    suffix: '',
    analysis: '基础词汇，表示山'
  }),
  createWord('sky', '/skaɪ/', '天空', 'The sky is blue.', 3, '自然', {
    prefix: '',
    root: 'sky',
    suffix: '',
    analysis: '基础词汇，表示天空'
  }),
  createWord('earth', '/ɜːθ/', '地球', 'The earth is round.', 3, '自然', {
    prefix: '',
    root: 'earth',
    suffix: '',
    analysis: '基础词汇，表示地球'
  }),
  createWord('plant', '/plɑːnt/', '植物', 'I water the plant.', 3, '自然', {
    prefix: '',
    root: 'plant',
    suffix: '',
    analysis: '基础词汇，表示植物'
  }),
  createWord('time', '/taɪm/', '时间', 'What time is it?', 3, '时间', {
    prefix: '',
    root: 'time',
    suffix: '',
    analysis: '基础词汇，表示时间'
  }),
  createWord('clock', '/klɒk/', '时钟', 'The clock shows time.', 3, '时间', {
    prefix: '',
    root: 'clock',
    suffix: '',
    analysis: '基础词汇，表示时钟'
  }),
  createWord('watch', '/wɒtʃ/', '手表', 'I wear a watch.', 3, '时间', {
    prefix: '',
    root: 'watch',
    suffix: '',
    analysis: '基础词汇，表示手表'
  }),
  createWord('morning', '/ˈmɔːnɪŋ/', '早晨', 'Good morning!', 3, '时间', {
    prefix: '',
    root: 'morning',
    suffix: '',
    analysis: '基础词汇，表示早晨'
  }),
  createWord('afternoon', '/ˌɑːftəˈnuːn/', '下午', 'Good afternoon!', 3, '时间', {
    prefix: 'after-',
    root: 'noon',
    suffix: '',
    analysis: 'after（在...之后）+ noon（中午）= 下午'
  }),
  createWord('evening', '/ˈiːvnɪŋ/', '晚上', 'Good evening!', 3, '时间', {
    prefix: '',
    root: 'evening',
    suffix: '',
    analysis: '基础词汇，表示晚上'
  }),
  createWord('today', '/təˈdeɪ/', '今天', 'Today is sunny.', 3, '时间', {
    prefix: 'to-',
    root: 'day',
    suffix: '',
    analysis: 'to（到）+ day（天）= 今天'
  }),
  createWord('tomorrow', '/təˈmɒrəʊ/', '明天', 'Tomorrow is Monday.', 3, '时间', {
    prefix: 'to-',
    root: 'morrow',
    suffix: '',
    analysis: 'to（到）+ morrow（次日）= 明天'
  }),
  createWord('yesterday', '/ˈjestədeɪ/', '昨天', 'Yesterday was rainy.', 3, '时间', {
    prefix: 'yes-',
    root: 'ter',
    suffix: '-day',
    analysis: 'yes（以前）+ ter + day = 昨天'
  }),
  createWord('week', '/wiːk/', '周', 'There are seven days in a week.', 3, '时间', {
    prefix: '',
    root: 'week',
    suffix: '',
    analysis: '基础词汇，表示周'
  }),
  createWord('month', '/mʌnθ/', '月', 'There are twelve months in a year.', 3, '时间', {
    prefix: '',
    root: 'month',
    suffix: '',
    analysis: '基础词汇，表示月'
  }),
  createWord('year', '/jɪər/', '年', 'Happy New Year!', 3, '时间', {
    prefix: '',
    root: 'year',
    suffix: '',
    analysis: '基础词汇，表示年'
  }),
  createWord('happy', '/ˈhæpi/', '快乐的', 'I am happy.', 3, '情感', {
    prefix: '',
    root: 'happy',
    suffix: '',
    analysis: '基础词汇，表示快乐的'
  }),
  createWord('sad', '/sæd/', '悲伤的', 'Don\'t be sad.', 3, '情感', {
    prefix: '',
    root: 'sad',
    suffix: '',
    analysis: '基础词汇，表示悲伤的'
  }),
  createWord('angry', '/ˈæŋɡri/', '生气的', 'My mom is angry.', 3, '情感', {
    prefix: '',
    root: 'angry',
    suffix: '',
    analysis: '基础词汇，表示生气的'
  }),
  createWord('tired', '/ˈtaɪəd/', '累的', 'I am tired.', 3, '情感', {
    prefix: '',
    root: 'tired',
    suffix: '',
    analysis: '基础词汇，表示累的'
  }),
  createWord('hungry', '/ˈhʌŋɡri/', '饿的', 'I am hungry.', 3, '情感', {
    prefix: '',
    root: 'hungry',
    suffix: '',
    analysis: '基础词汇，表示饿的'
  }),
  createWord('thirsty', '/ˈθɜːsti/', '渴的', 'I am thirsty.', 3, '情感', {
    prefix: '',
    root: 'thirsty',
    suffix: '',
    analysis: '基础词汇，表示渴的'
  }),
  createWord('excited', '/ɪkˈsaɪtɪd/', '兴奋的', 'I am excited.', 3, '情感', {
    prefix: 'ex-',
    root: 'cite',
    suffix: '-ed',
    analysis: 'ex-（出）+ cite（唤起）+ -ed = 兴奋的'
  }),
  createWord('surprised', '/səˈpraɪzd/', '惊讶的', 'I am surprised.', 3, '情感', {
    prefix: 'sur-',
    root: 'prise',
    suffix: '-ed',
    analysis: 'sur-（突然）+ prise（抓住）+ -ed = 惊讶的'
  }),
  createWord('worried', '/ˈwʌrid/', '担心的', 'My mom is worried.', 3, '情感', {
    prefix: '',
    root: 'worry',
    suffix: '-ed',
    analysis: 'worry（担心）+ -ed = 担心的'
  }),
  createWord('scared', '/skeəd/', '害怕的', 'I am scared.', 3, '情感', {
    prefix: '',
    root: 'scare',
    suffix: '-ed',
    analysis: 'scare（吓唬）+ -ed = 害怕的'
  }),
  createWord('go', '/ɡəʊ/', '去', 'I go to school.', 3, '动作', {
    prefix: '',
    root: 'go',
    suffix: '',
    analysis: '基础动词，表示去'
  }),
  createWord('come', '/kʌm/', '来', 'Come here!', 3, '动作', {
    prefix: '',
    root: 'come',
    suffix: '',
    analysis: '基础动词，表示来'
  }),
  createWord('take', '/teɪk/', '拿', 'Take the book.', 3, '动作', {
    prefix: '',
    root: 'take',
    suffix: '',
    analysis: '基础动词，表示拿'
  }),
  createWord('give', '/ɡɪv/', '给', 'Give me the pen.', 3, '动作', {
    prefix: '',
    root: 'give',
    suffix: '',
    analysis: '基础动词，表示给'
  }),
  createWord('make', '/meɪk/', '做', 'I make a cake.', 3, '动作', {
    prefix: '',
    root: 'make',
    suffix: '',
    analysis: '基础动词，表示做'
  }),
  createWord('do', '/duː/', '做', 'I do my homework.', 3, '动作', {
    prefix: '',
    root: 'do',
    suffix: '',
    analysis: '基础动词，表示做'
  }),
  createWord('say', '/seɪ/', '说', 'Say hello.', 3, '动作', {
    prefix: '',
    root: 'say',
    suffix: '',
    analysis: '基础动词，表示说'
  }),
  createWord('ask', '/ɑːsk/', '问', 'Ask a question.', 3, '动作', {
    prefix: '',
    root: 'ask',
    suffix: '',
    analysis: '基础动词，表示问'
  }),
  createWord('tell', '/tel/', '告诉', 'Tell me a story.', 3, '动作', {
    prefix: '',
    root: 'tell',
    suffix: '',
    analysis: '基础动词，表示告诉'
  }),
  createWord('show', '/ʃəʊ/', '展示', 'Show me your book.', 3, '动作', {
    prefix: '',
    root: 'show',
    suffix: '',
    analysis: '基础动词，表示展示'
  }),
  createWord('look', '/lʊk/', '看', 'Look at me.', 3, '动作', {
    prefix: '',
    root: 'look',
    suffix: '',
    analysis: '基础动词，表示看'
  }),
  createWord('listen', '/ˈlɪsn/', '听', 'Listen to me.', 3, '动作', {
    prefix: '',
    root: 'listen',
    suffix: '',
    analysis: '基础动词，表示听'
  }),
  createWord('talk', '/tɔːk/', '说话', 'Talk to me.', 3, '动作', {
    prefix: '',
    root: 'talk',
    suffix: '',
    analysis: '基础动词，表示说话'
  }),
  createWord('walk', '/wɔːk/', '走', 'Walk with me.', 3, '动作', {
    prefix: '',
    root: 'walk',
    suffix: '',
    analysis: '基础动词，表示走'
  }),
  createWord('run', '/rʌn/', '跑', 'Run fast!', 3, '动作', {
    prefix: '',
    root: 'run',
    suffix: '',
    analysis: '基础动词，表示跑'
  }),
  createWord('come', '/kʌm/', '来', 'Come here!', 3, '动作', {
    prefix: '',
    root: 'come',
    suffix: '',
    analysis: '基础动词，表示来'
  }),
  createWord('go', '/ɡəʊ/', '去', 'Go away!', 3, '动作', {
    prefix: '',
    root: 'go',
    suffix: '',
    analysis: '基础动词，表示去'
  }),
  createWord('sit', '/sɪt/', '坐', 'Sit down.', 3, '动作', {
    prefix: '',
    root: 'sit',
    suffix: '',
    analysis: '基础动词，表示坐'
  }),
  createWord('stand', '/stænd/', '站', 'Stand up.', 3, '动作', {
    prefix: '',
    root: 'stand',
    suffix: '',
    analysis: '基础动词，表示站'
  }),
  createWord('turn', '/tɜːn/', '转', 'Turn around.', 3, '动作', {
    prefix: '',
    root: 'turn',
    suffix: '',
    analysis: '基础动词，表示转'
  })
];

export const grade4Words: Word[] = [
  createWord('beautiful', '/ˈbjuːtɪfl/', '美丽的', 'The flower is beautiful.', 4, '形容词', {
    prefix: 'be-',
    root: 'beauty',
    suffix: '-ful',
    analysis: 'beauty（美丽）+ -ful（充满）= 美丽的'
  }),
  createWord('wonderful', '/ˈwʌndəfl/', '精彩的', 'What a wonderful day!', 4, '形容词', {
    prefix: '',
    root: 'wonder',
    suffix: '-ful',
    analysis: 'wonder（奇迹）+ -ful（充满）= 精彩的'
  }),
  createWord('careful', '/ˈkeəfl/', '小心的', 'Be careful!', 4, '形容词', {
    prefix: '',
    root: 'care',
    suffix: '-ful',
    analysis: 'care（小心）+ -ful（充满）= 小心的'
  }),
  createWord('helpful', '/ˈhelpfl/', '有帮助的', 'She is helpful.', 4, '形容词', {
    prefix: '',
    root: 'help',
    suffix: '-ful',
    analysis: 'help（帮助）+ -ful（充满）= 有帮助的'
  }),
  createWord('powerful', '/ˈpaʊəfl/', '强大的', 'The lion is powerful.', 4, '形容词', {
    prefix: '',
    root: 'power',
    suffix: '-ful',
    analysis: 'power（力量）+ -ful（充满）= 强大的'
  }),
  createWord('careless', '/ˈkeələs/', '粗心的', 'Don\'t be careless.', 4, '形容词', {
    prefix: '',
    root: 'care',
    suffix: '-less',
    analysis: 'care（小心）+ -less（没有）= 粗心的'
  }),
  createWord('homeless', '/ˈhəʊmləs/', '无家可归的', 'The dog is homeless.', 4, '形容词', {
    prefix: '',
    root: 'home',
    suffix: '-less',
    analysis: 'home（家）+ -less（没有）= 无家可归的'
  }),
  createWord('endless', '/ˈendləs/', '无尽的', 'The road is endless.', 4, '形容词', {
    prefix: '',
    root: 'end',
    suffix: '-less',
    analysis: 'end（结束）+ -less（没有）= 无尽的'
  }),
  createWord('hopeless', '/ˈhəʊpləs/', '无望的', 'Don\'t be hopeless.', 4, '形容词', {
    prefix: '',
    root: 'hope',
    suffix: '-less',
    analysis: 'hope（希望）+ -less（没有）= 无望的'
  }),
  createWord('useless', '/ˈjuːsləs/', '无用的', 'This is useless.', 4, '形容词', {
    prefix: '',
    root: 'use',
    suffix: '-less',
    analysis: 'use（使用）+ -less（没有）= 无用的'
  }),
  createWord('unhappy', '/ʌnˈhæpi/', '不开心的', 'I am unhappy.', 4, '形容词', {
    prefix: 'un-',
    root: 'happy',
    suffix: '',
    analysis: 'un-（不）+ happy（开心）= 不开心的'
  }),
  createWord('unable', '/ʌnˈeɪbl/', '不能的', 'I am unable to come.', 4, '形容词', {
    prefix: 'un-',
    root: 'able',
    suffix: '',
    analysis: 'un-（不）+ able（能够）= 不能的'
  }),
  createWord('unfair', '/ʌnˈfeə/', '不公平的', 'This is unfair.', 4, '形容词', {
    prefix: 'un-',
    root: 'fair',
    suffix: '',
    analysis: 'un-（不）+ fair（公平）= 不公平的'
  }),
  createWord('uncomfortable', '/ʌnˈkʌmftəbl/', '不舒服的', 'I feel uncomfortable.', 4, '形容词', {
    prefix: 'un-',
    root: 'comfort',
    suffix: '-able',
    analysis: 'un-（不）+ comfort（舒适）+ -able = 不舒服的'
  }),
  createWord('unknown', '/ʌnˈnəʊn/', '未知的', 'The answer is unknown.', 4, '形容词', {
    prefix: 'un-',
    root: 'known',
    suffix: '',
    analysis: 'un-（不）+ known（已知）= 未知的'
  })
];

export const grade5Words: Word[] = [
  createWord('mathematics', '/ˌmæθəˈmætɪks/', '数学', 'I like mathematics.', 5, '学科', {
    prefix: '',
    root: 'math',
    suffix: '-ematics',
    analysis: 'math（计算）+ -ematics = 数学'
  }),
  createWord('science', '/ˈsaɪəns/', '科学', 'Science is interesting.', 5, '学科', {
    prefix: '',
    root: 'sci',
    suffix: '-ence',
    analysis: 'sci（知道）+ -ence = 科学'
  }),
  createWord('history', '/ˈhɪstri/', '历史', 'I study history.', 5, '学科', {
    prefix: '',
    root: 'histor',
    suffix: '-y',
    analysis: 'histor（知识）+ -y = 历史'
  }),
  createWord('geography', '/dʒiˈɒɡrəfi/', '地理', 'Geography is fun.', 5, '学科', {
    prefix: 'geo-',
    root: 'graph',
    suffix: '-y',
    analysis: 'geo-（地球）+ graph（写）+ -y = 地理'
  }),
  createWord('technology', '/tekˈnɒlədʒi/', '技术', 'Technology is advancing.', 5, '学科', {
    prefix: 'techno-',
    root: 'log',
    suffix: '-y',
    analysis: 'techno-（技术）+ log（学科）+ -y = 技术'
  }),
  createWord('beautifully', '/ˈbjuːtɪfli/', '美丽地', 'She sings beautifully.', 5, '副词', {
    prefix: '',
    root: 'beautiful',
    suffix: '-ly',
    analysis: 'beautiful（美丽的）+ -ly = 美丽地'
  }),
  createWord('carefully', '/ˈkeəfli/', '小心地', 'Drive carefully.', 5, '副词', {
    prefix: '',
    root: 'careful',
    suffix: '-ly',
    analysis: 'careful（小心的）+ -ly = 小心地'
  }),
  createWord('quickly', '/ˈkwɪkli/', '快速地', 'Run quickly.', 5, '副词', {
    prefix: '',
    root: 'quick',
    suffix: '-ly',
    analysis: 'quick（快的）+ -ly = 快速地'
  }),
  createWord('slowly', '/ˈsləʊli/', '缓慢地', 'Walk slowly.', 5, '副词', {
    prefix: '',
    root: 'slow',
    suffix: '-ly',
    analysis: 'slow（慢的）+ -ly = 缓慢地'
  }),
  createWord('happily', '/ˈhæpɪli/', '快乐地', 'She lives happily.', 5, '副词', {
    prefix: '',
    root: 'happy',
    suffix: '-ly',
    analysis: 'happy（快乐的）+ -ly = 快乐地'
  })
];

export const grade6Words: Word[] = [
  createWord('environment', '/ɪnˈvaɪrənmənt/', '环境', 'Protect the environment.', 6, '科普', {
    prefix: 'en-',
    root: 'viron',
    suffix: '-ment',
    analysis: 'en-（在...中）+ viron（周围）+ -ment = 环境'
  }),
  createWord('atmosphere', '/ˈætməsfɪə/', '大气', 'The atmosphere is important.', 6, '科普', {
    prefix: 'atmo-',
    root: 'sphere',
    suffix: '',
    analysis: 'atmo-（蒸汽）+ sphere（球）= 大气'
  }),
  createWord('ecosystem', '/ˈiːkəsɪstəm/', '生态系统', 'The ecosystem is balanced.', 6, '科普', {
    prefix: 'eco-',
    root: 'system',
    suffix: '',
    analysis: 'eco-（生态）+ system（系统）= 生态系统'
  }),
  createWord('pollution', '/pəˈluːʃn/', '污染', 'Pollution is bad.', 6, '科普', {
    prefix: '',
    root: 'pollute',
    suffix: '-ion',
    analysis: 'pollute（污染）+ -ion = 污染'
  }),
  createWord('conservation', '/ˌkɒnsəˈveɪʃn/', '保护', 'Conservation is important.', 6, '科普', {
    prefix: 'con-',
    root: 'serv',
    suffix: '-ation',
    analysis: 'con-（共同）+ serv（保持）+ -ation = 保护'
  }),
  createWord('describe', '/dɪˈskraɪb/', '描述', 'Describe the picture.', 6, '写作', {
    prefix: 'de-',
    root: 'scrib',
    suffix: '-e',
    analysis: 'de-（向下）+ scrib（写）= 描述'
  }),
  createWord('explain', '/ɪkˈspleɪn/', '解释', 'Explain your answer.', 6, '写作', {
    prefix: 'ex-',
    root: 'plain',
    suffix: '',
    analysis: 'ex-（出）+ plain（清楚）= 解释'
  }),
  createWord('compare', '/kəmˈpeə/', '比较', 'Compare the two.', 6, '写作', {
    prefix: 'com-',
    root: 'par',
    suffix: '-e',
    analysis: 'com-（共同）+ par（相等）= 比较'
  }),
  createWord('contrast', '/ˈkɒntrɑːst/', '对比', 'Contrast the ideas.', 6, '写作', {
    prefix: 'contra-',
    root: 'st',
    suffix: '',
    analysis: 'contra-（相反）+ st（站立）= 对比'
  }),
  createWord('summarize', '/ˈsʌməraɪz/', '总结', 'Summarize the story.', 6, '写作', {
    prefix: '',
    root: 'summary',
    suffix: '-ize',
    analysis: 'summary（摘要）+ -ize = 总结'
  })
];

export function getWordsByGrade(grade: number): Word[] {
  switch (grade) {
    case 1:
      return grade1Words;
    case 2:
      return grade2Words;
    case 3:
      return grade3Words;
    case 4:
      return grade4Words;
    case 5:
      return grade5Words;
    case 6:
      return grade6Words;
    default:
      return [];
  }
}

export function getWordsByCategory(grade: number, category: string): Word[] {
  return getWordsByGrade(grade).filter(word => word.category === category);
}

export function getWordsByLevel(level: number): Word[] {
  return [
    ...grade1Words,
    ...grade2Words,
    ...grade3Words,
    ...grade4Words,
    ...grade5Words,
    ...grade6Words
  ].filter(word => word.level <= level);
}