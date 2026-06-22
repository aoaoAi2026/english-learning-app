import { WORDS as wordsPart1 } from '@/services/data/grade1Words-part1';
import { WORDS as wordsPart2 } from '@/services/data/grade1Words-part2';
import { WORDS as wordsPart3 } from '@/services/data/grade1Words-part3';
import { WORDS as wordsPart4 } from '@/services/data/grade1Words-part4';
import { WORDS as wordsPart5 } from '@/services/data/grade1Words-part5';
import { WORDS as wordsPart6 } from '@/services/data/grade1Words-part6';
import { WORDS as wordsPart7 } from '@/services/data/grade1Words-part7';
import { WORDS as wordsPart8 } from '@/services/data/grade1Words-part8';
import { WORDS as wordsPart9 } from '@/services/data/grade1Words-part9';
import { WORDS as wordsPart10 } from '@/services/data/grade1Words-part10';

export interface WordData {
  word: string;
  phonetic: string;
  meaning: string;
  emoji: string;
}

export interface LetterData {
  letter: string;
  namePronunciation: string;
  phonetic: string;
  mouthShape: string;
  words: WordData[];
  examples: string[];
}

export const letterDataList: LetterData[] = [
  {
    letter: 'A',
    namePronunciation: '/eɪ/',
    phonetic: '/eɪ/',
    mouthShape: '张大嘴巴',
    words: [
      { word: 'apple', phonetic: '/ˈæpl/', meaning: '苹果', emoji: '🍎' },
      { word: 'ant', phonetic: '/ænt/', meaning: '蚂蚁', emoji: '🐜' },
      { word: 'cat', phonetic: '/kæt/', meaning: '猫', emoji: '�' }
    ],
    examples: ['I have an apple.', 'An ant is small.']
  },
  {
    letter: 'B',
    namePronunciation: '/biː/',
    phonetic: '/biː/',
    mouthShape: '嘴唇紧闭',
    words: [
      { word: 'banana', phonetic: '/bəˈnænə/', meaning: '香蕉', emoji: '🍌' },
      { word: 'book', phonetic: '/bʊk/', meaning: '书', emoji: '📚' },
      { word: 'ball', phonetic: '/bɔːl/', meaning: '球', emoji: '⚽' }
    ],
    examples: ['I like bananas.', 'This is a book.']
  },
  {
    letter: 'C',
    namePronunciation: '/siː/',
    phonetic: '/siː/',
    mouthShape: '舌头顶住上颚',
    words: [
      { word: 'cat', phonetic: '/kæt/', meaning: '猫', emoji: '🐱' },
      { word: 'cake', phonetic: '/keɪk/', meaning: '蛋糕', emoji: '🎂' },
      { word: 'car', phonetic: '/kɑːr/', meaning: '汽车', emoji: '🚗' }
    ],
    examples: ['The cat is cute.', 'I want cake.']
  },
  {
    letter: 'D',
    namePronunciation: '/diː/',
    phonetic: '/diː/',
    mouthShape: '舌尖抵住牙齿',
    words: [
      { word: 'dog', phonetic: '/dɒɡ/', meaning: '狗', emoji: '🐶' },
      { word: 'door', phonetic: '/dɔːr/', meaning: '门', emoji: '🚪' },
      { word: 'desk', phonetic: '/desk/', meaning: '书桌', emoji: '🖥️' }
    ],
    examples: ['The dog is happy.', 'Close the door.']
  },
  {
    letter: 'E',
    namePronunciation: '/iː/',
    phonetic: '/iː/',
    mouthShape: '嘴角向两边拉开',
    words: [
      { word: 'egg', phonetic: '/eɡ/', meaning: '鸡蛋', emoji: '🥚' },
      { word: 'elephant', phonetic: '/ˈelɪfənt/', meaning: '大象', emoji: '🐘' },
      { word: 'eye', phonetic: '/aɪ/', meaning: '眼睛', emoji: '👀' }
    ],
    examples: ['I eat eggs.', 'Elephants are big.']
  },
  {
    letter: 'F',
    namePronunciation: '/ef/',
    phonetic: '/ef/',
    mouthShape: '上齿轻触下唇',
    words: [
      { word: 'fish', phonetic: '/fɪʃ/', meaning: '鱼', emoji: '🐟' },
      { word: 'flower', phonetic: '/ˈflaʊər/', meaning: '花', emoji: '🌸' },
      { word: 'foot', phonetic: '/fʊt/', meaning: '脚', emoji: '🦶' }
    ],
    examples: ['Fish can swim.', 'The flower is red.']
  },
  {
    letter: 'G',
    namePronunciation: '/dʒiː/',
    phonetic: '/dʒiː/',
    mouthShape: '喉咙震动',
    words: [
      { word: 'girl', phonetic: '/ɡɜːrl/', meaning: '女孩', emoji: '👧' },
      { word: 'goat', phonetic: '/ɡoʊt/', meaning: '山羊', emoji: '🐐' },
      { word: 'gift', phonetic: '/ɡɪft/', meaning: '礼物', emoji: '🎁' }
    ],
    examples: ['She is a girl.', 'I got a gift.']
  },
  {
    letter: 'H',
    namePronunciation: '/eɪtʃ/',
    phonetic: '/eɪtʃ/',
    mouthShape: '嘴巴张开送气',
    words: [
      { word: 'hat', phonetic: '/hæt/', meaning: '帽子', emoji: '🧢' },
      { word: 'house', phonetic: '/haʊs/', meaning: '房子', emoji: '🏠' },
      { word: 'hand', phonetic: '/hænd/', meaning: '手', emoji: '✋' }
    ],
    examples: ['Put on your hat.', 'This is my house.']
  },
  {
    letter: 'I',
    namePronunciation: '/aɪ/',
    phonetic: '/aɪ/',
    mouthShape: '嘴巴张大',
    words: [
      { word: 'ice', phonetic: '/aɪs/', meaning: '冰', emoji: '🧊' },
      { word: 'ice cream', phonetic: '/aɪs kriːm/', meaning: '冰淇淋', emoji: '🍦' },
      { word: 'insect', phonetic: '/ˈɪnsekt/', meaning: '昆虫', emoji: '🐛' }
    ],
    examples: ['I like ice cream.', 'Look at the insect.']
  },
  {
    letter: 'J',
    namePronunciation: '/dʒeɪ/',
    phonetic: '/dʒeɪ/',
    mouthShape: '舌尖抵上颚',
    words: [
      { word: 'jump', phonetic: '/dʒʌmp/', meaning: '跳', emoji: '🦵' },
      { word: 'juice', phonetic: '/dʒuːs/', meaning: '果汁', emoji: '🧃' },
      { word: 'jungle', phonetic: '/ˈdʒʌŋɡl/', meaning: '丛林', emoji: '🌴' }
    ],
    examples: ['Jump high!', 'I drink juice.']
  },
  {
    letter: 'K',
    namePronunciation: '/keɪ/',
    phonetic: '/keɪ/',
    mouthShape: '舌根抵软腭',
    words: [
      { word: 'kite', phonetic: '/kaɪt/', meaning: '风筝', emoji: '🪁' },
      { word: 'key', phonetic: '/kiː/', meaning: '钥匙', emoji: '🔑' },
      { word: 'king', phonetic: '/kɪŋ/', meaning: '国王', emoji: '👑' }
    ],
    examples: ['Fly a kite.', 'Where is the key?']
  },
  {
    letter: 'L',
    namePronunciation: '/el/',
    phonetic: '/el/',
    mouthShape: '舌尖抵上齿龈',
    words: [
      { word: 'lion', phonetic: '/ˈlaɪən/', meaning: '狮子', emoji: '🦁' },
      { word: 'leaf', phonetic: '/liːf/', meaning: '树叶', emoji: '🍃' },
      { word: 'lamp', phonetic: '/læmp/', meaning: '灯', emoji: '💡' }
    ],
    examples: ['The lion is strong.', 'The leaf falls.']
  },
  {
    letter: 'M',
    namePronunciation: '/em/',
    phonetic: '/em/',
    mouthShape: '双唇紧闭',
    words: [
      { word: 'mouse', phonetic: '/maʊs/', meaning: '老鼠', emoji: '🐭' },
      { word: 'milk', phonetic: '/mɪlk/', meaning: '牛奶', emoji: '🥛' },
      { word: 'moon', phonetic: '/muːn/', meaning: '月亮', emoji: '🌙' }
    ],
    examples: ['The mouse is small.', 'I drink milk.']
  },
  {
    letter: 'N',
    namePronunciation: '/en/',
    phonetic: '/en/',
    mouthShape: '舌尖抵上齿龈',
    words: [
      { word: 'nose', phonetic: '/noʊz/', meaning: '鼻子', emoji: '👃' },
      { word: 'notebook', phonetic: '/ˈnoʊtbʊk/', meaning: '笔记本', emoji: '📒' },
      { word: 'nest', phonetic: '/nest/', meaning: '鸟巢', emoji: '🕊️' }
    ],
    examples: ['Touch your nose.', 'Write in notebook.']
  },
  {
    letter: 'O',
    namePronunciation: '/oʊ/',
    phonetic: '/oʊ/',
    mouthShape: '嘴巴呈圆形',
    words: [
      { word: 'orange', phonetic: '/ˈɔːrɪndʒ/', meaning: '橙子', emoji: '🍊' },
      { word: 'octopus', phonetic: '/ˈɒktəpʊs/', meaning: '章鱼', emoji: '🐙' },
      { word: 'owl', phonetic: '/aʊl/', meaning: '猫头鹰', emoji: '🦉' }
    ],
    examples: ['I eat oranges.', 'The owl is wise.']
  },
  {
    letter: 'P',
    namePronunciation: '/piː/',
    phonetic: '/piː/',
    mouthShape: '双唇紧闭送气',
    words: [
      { word: 'pig', phonetic: '/pɪɡ/', meaning: '猪', emoji: '🐷' },
      { word: 'pen', phonetic: '/pen/', meaning: '钢笔', emoji: '✒️' },
      { word: 'pizza', phonetic: '/ˈpiːtsə/', meaning: '披萨', emoji: '🍕' }
    ],
    examples: ['The pig is pink.', 'Write with pen.']
  },
  {
    letter: 'Q',
    namePronunciation: '/kjuː/',
    phonetic: '/kjuː/',
    mouthShape: '舌根抵软腭',
    words: [
      { word: 'queen', phonetic: '/kwiːn/', meaning: '女王', emoji: '👸' },
      { word: 'question', phonetic: '/ˈkwestʃən/', meaning: '问题', emoji: '❓' },
      { word: 'quilt', phonetic: '/kwɪlt/', meaning: '被子', emoji: '🧶' }
    ],
    examples: ['The queen is beautiful.', 'Ask a question.']
  },
  {
    letter: 'R',
    namePronunciation: '/ɑːr/',
    phonetic: '/ɑːr/',
    mouthShape: '舌尖后卷',
    words: [
      { word: 'rabbit', phonetic: '/ˈræbɪt/', meaning: '兔子', emoji: '🐰' },
      { word: 'rain', phonetic: '/reɪn/', meaning: '雨', emoji: '🌧️' },
      { word: 'rainbow', phonetic: '/ˈreɪnboʊ/', meaning: '彩虹', emoji: '🌈' }
    ],
    examples: ['The rabbit is cute.', 'It is raining.']
  },
  {
    letter: 'S',
    namePronunciation: '/es/',
    phonetic: '/es/',
    mouthShape: '舌尖抵上齿龈',
    words: [
      { word: 'snake', phonetic: '/sneɪk/', meaning: '蛇', emoji: '🐍' },
      { word: 'sun', phonetic: '/sʌn/', meaning: '太阳', emoji: '☀️' },
      { word: 'star', phonetic: '/stɑːr/', meaning: '星星', emoji: '⭐' }
    ],
    examples: ['Snakes are long.', 'The sun is hot.']
  },
  {
    letter: 'T',
    namePronunciation: '/tiː/',
    phonetic: '/tiː/',
    mouthShape: '舌尖抵上齿龈送气',
    words: [
      { word: 'tiger', phonetic: '/ˈtaɪɡər/', meaning: '老虎', emoji: '🐯' },
      { word: 'tree', phonetic: '/triː/', meaning: '树', emoji: '🌳' },
      { word: 'train', phonetic: '/treɪn/', meaning: '火车', emoji: '🚂' }
    ],
    examples: ['The tiger is fierce.', 'Climb the tree.']
  },
  {
    letter: 'U',
    namePronunciation: '/juː/',
    phonetic: '/juː/',
    mouthShape: '嘴巴微张',
    words: [
      { word: 'umbrella', phonetic: '/ʌmˈbrelə/', meaning: '雨伞', emoji: '☂️' },
      { word: 'uncle', phonetic: '/ˈʌŋkl/', meaning: '叔叔', emoji: '👨' },
      { word: 'under', phonetic: '/ˈʌndər/', meaning: '在...下面', emoji: '⬇️' }
    ],
    examples: ['Take an umbrella.', 'Sit under the tree.']
  },
  {
    letter: 'V',
    namePronunciation: '/viː/',
    phonetic: '/viː/',
    mouthShape: '上齿轻触下唇',
    words: [
      { word: 'van', phonetic: '/væn/', meaning: '货车', emoji: '🚐' },
      { word: 'vegetable', phonetic: '/ˈvedʒtəbl/', meaning: '蔬菜', emoji: '🥦' },
      { word: 'village', phonetic: '/ˈvɪlɪdʒ/', meaning: '村庄', emoji: '🏡' }
    ],
    examples: ['The van is big.', 'Eat vegetables.']
  },
  {
    letter: 'W',
    namePronunciation: '/ˈdʌbəl.juː/',
    phonetic: '/ˈdʌbəl.juː/',
    mouthShape: '嘴唇呈圆形',
    words: [
      { word: 'water', phonetic: '/ˈwɔːtər/', meaning: '水', emoji: '💧' },
      { word: 'window', phonetic: '/ˈwɪndoʊ/', meaning: '窗户', emoji: '🪟' },
      { word: 'watch', phonetic: '/wɒtʃ/', meaning: '手表', emoji: '⌚' }
    ],
    examples: ['Drink water.', 'Open the window.']
  },
  {
    letter: 'X',
    namePronunciation: '/eks/',
    phonetic: '/eks/',
    mouthShape: '舌头顶住上颚',
    words: [
      { word: 'box', phonetic: '/bɒks/', meaning: '盒子', emoji: '📦' },
      { word: 'fox', phonetic: '/fɒks/', meaning: '狐狸', emoji: '🦊' },
      { word: 'ax', phonetic: '/æks/', meaning: '斧头', emoji: '🪓' }
    ],
    examples: ['Open the box.', 'The fox is clever.']
  },
  {
    letter: 'Y',
    namePronunciation: '/waɪ/',
    phonetic: '/waɪ/',
    mouthShape: '嘴巴微张',
    words: [
      { word: 'yellow', phonetic: '/ˈjeləʊ/', meaning: '黄色', emoji: '💛' },
      { word: 'yogurt', phonetic: '/ˈjoʊɡərt/', meaning: '酸奶', emoji: '🥛' },
      { word: 'yesterday', phonetic: '/ˈjestərdeɪ/', meaning: '昨天', emoji: '📅' }
    ],
    examples: ['Yellow is bright.', 'I ate yogurt.']
  },
  {
    letter: 'Z',
    namePronunciation: '/ziː/',
    phonetic: '/ziː/',
    mouthShape: '舌尖抵上齿龈',
    words: [
      { word: 'zebra', phonetic: '/ˈzebrə/', meaning: '斑马', emoji: '🦓' },
      { word: 'zoo', phonetic: '/zuː/', meaning: '动物园', emoji: '🏛️' },
      { word: 'zero', phonetic: '/ˈzɪroʊ/', meaning: '零', emoji: '0️⃣' }
    ],
    examples: ['Zebras have stripes.', 'Let\'s go to the zoo.']
  }
];

export interface ExamQuestion {
  id: number;
  taskId?: number;
  type: 'listen' | 'image' | 'spelling' | 'order' | 'vowel' | 'spelling_word';
  question: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  score: number;
}

export const task1ExamQuestions: ExamQuestion[] = [
  {
    id: 1,
    taskId: 1,
    type: 'listen',
    question: '听发音，选择正确的字母',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 'A',
    hint: '这是字母表中第一个字母',
    score: 10
  },
  {
    id: 2,
    taskId: 1,
    type: 'image',
    question: '🍎 这个图片的首字母是？',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 'A',
    hint: '苹果的英文是 apple',
    score: 10
  },
  {
    id: 3,
    taskId: 1,
    type: 'listen',
    question: '听发音，选择正确的字母',
    options: ['E', 'F', 'G', 'H'],
    correctAnswer: 'E',
    hint: '这是字母表中第5个字母',
    score: 10
  },
  {
    id: 4,
    taskId: 1,
    type: 'image',
    question: '🐶 这个图片的首字母是？',
    options: ['C', 'D', 'E', 'F'],
    correctAnswer: 'D',
    hint: '狗的英文是 dog',
    score: 10
  },
  {
    id: 5,
    taskId: 1,
    type: 'order',
    question: '按字母表顺序排列：C, A, B',
    options: ['A, B, C', 'B, A, C', 'C, A, B', 'A, C, B'],
    correctAnswer: 'A, B, C',
    hint: '想想字母表的顺序',
    score: 10
  },
  {
    id: 6,
    taskId: 1,
    type: 'listen',
    question: '听发音，选择正确的字母',
    options: ['I', 'J', 'K', 'L'],
    correctAnswer: 'I',
    hint: '这是字母表中第9个字母',
    score: 10
  },
  {
    id: 7,
    taskId: 1,
    type: 'image',
    question: '🐱 这个图片的首字母是？',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 'C',
    hint: '猫的英文是 cat',
    score: 10
  },
  {
    id: 8,
    taskId: 1,
    type: 'spelling',
    question: '/biː/ 这个发音对应的字母是？',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 'B',
    hint: 'bee 和这个字母发音相同',
    score: 10
  },
  {
    id: 9,
    taskId: 1,
    type: 'order',
    question: '按字母表顺序排列：F, D, E',
    options: ['D, E, F', 'E, D, F', 'F, D, E', 'D, F, E'],
    correctAnswer: 'D, E, F',
    hint: '想想字母表的顺序',
    score: 10
  },
  {
    id: 10,
    taskId: 1,
    type: 'listen',
    question: '听发音，选择正确的字母',
    options: ['X', 'Y', 'Z', 'W'],
    correctAnswer: 'Z',
    hint: '这是字母表中最后一个字母',
    score: 10
  }
];

export const task2ExamQuestions: ExamQuestion[] = [
  {
    id: 21,
    taskId: 2,
    type: 'vowel',
    question: '哪个是元音字母？',
    options: ['B', 'C', 'D', 'E'],
    correctAnswer: 'E',
    hint: '元音字母有：A, E, I, O, U',
    score: 10
  },
  {
    id: 22,
    taskId: 2,
    type: 'vowel',
    question: '元音字母 A 发什么音？',
    options: ['/eɪ/', '/iː/', '/aɪ/', '/əʊ/'],
    correctAnswer: '/eɪ/',
    hint: 'A 的发音和 "day" 中的 "a" 相同',
    score: 10
  },
  {
    id: 23,
    taskId: 2,
    type: 'vowel',
    question: '元音字母 O 发什么音？',
    options: ['/eɪ/', '/iː/', '/aɪ/', '/əʊ/'],
    correctAnswer: '/əʊ/',
    hint: 'O 的发音和 "go" 中的 "o" 相同',
    score: 10
  },
  {
    id: 24,
    taskId: 2,
    type: 'vowel',
    question: '元音字母 I 发什么音？',
    options: ['/eɪ/', '/iː/', '/aɪ/', '/əʊ/'],
    correctAnswer: '/aɪ/',
    hint: 'I 的发音和 "hi" 中的 "i" 相同',
    score: 10
  },
  {
    id: 25,
    taskId: 2,
    type: 'vowel',
    question: '哪个字母在 "cat" 中发 /æ/ 音？',
    options: ['A', 'B', 'C', 'D'],
    correctAnswer: 'A',
    hint: 'cat 发 /kæt/，其中 a 发 /æ/ 音',
    score: 10
  },
  {
    id: 26,
    taskId: 2,
    type: 'vowel',
    question: '元音字母 U 发什么音？',
    options: ['/eɪ/', '/iː/', '/aɪ/', '/ʌ/'],
    correctAnswer: '/ʌ/',
    hint: 'U 的发音和 "cup" 中的 "u" 相同',
    score: 10
  },
  {
    id: 27,
    taskId: 2,
    type: 'vowel',
    question: '哪个不是元音字母？',
    options: ['E', 'I', 'U', 'Y'],
    correctAnswer: 'Y',
    hint: 'Y 有时是元音，但主要算辅音',
    score: 10
  },
  {
    id: 28,
    taskId: 2,
    type: 'vowel',
    question: '元音字母 E 发什么音？',
    options: ['/eɪ/', '/iː/', '/aɪ/', '/ʌ/'],
    correctAnswer: '/iː/',
    hint: 'E 的发音和 "see" 中的 "e" 相同',
    score: 10
  },
  {
    id: 29,
    taskId: 2,
    type: 'vowel',
    question: '在 "bike" 中哪个字母发 /aɪ/ 音？',
    options: ['B', 'K', 'I', 'E'],
    correctAnswer: 'I',
    hint: 'bike 发 /baɪk/，其中 i 发 /aɪ/ 音',
    score: 10
  },
  {
    id: 30,
    taskId: 2,
    type: 'vowel',
    question: '5个元音字母按顺序是？',
    options: ['A, E, I, O, U', 'A, I, E, O, U', 'E, A, I, O, U', 'A, O, E, I, U'],
    correctAnswer: 'A, E, I, O, U',
    hint: '记住顺序：Alphabet 中的 A 和 E 是元音',
    score: 10
  }
];

export const task3ExamQuestions: ExamQuestion[] = [
  {
    id: 31,
    taskId: 3,
    type: 'spelling',
    question: '大写字母 A 书写时从哪个方向开始？',
    options: ['从右到左', '从左到右', '从上到下', '从下到上'],
    correctAnswer: '从左到右',
    hint: '先写左边一斜，再写右边一斜，最后一横',
    score: 10
  },
  {
    id: 32,
    taskId: 3,
    type: 'spelling',
    question: '小写字母 a 是什么形状？',
    options: ['圆形', '三角形', '方形', '椭圆形'],
    correctAnswer: '圆形',
    hint: '先写一个圆形，再写右边的小竖',
    score: 10
  },
  {
    id: 33,
    taskId: 3,
    type: 'spelling',
    question: '大写字母 B 有几个圆圈？',
    options: ['1个', '2个', '3个', '没有'],
    correctAnswer: '2个',
    hint: 'B 上面一个小圆圈，下面一个大圆圈',
    score: 10
  },
  {
    id: 34,
    taskId: 3,
    type: 'spelling',
    question: '小写字母 d 的形状像什么？',
    options: ['圆形', '半月形', '三角形', '方形'],
    correctAnswer: '半月形',
    hint: '先写一个半月形，再写右边的小竖',
    score: 10
  },
  {
    id: 35,
    taskId: 3,
    type: 'spelling',
    question: '大写字母 C 从哪里开始写？',
    options: ['最上面', '最下面', '中间', '都可以'],
    correctAnswer: '最上面',
    hint: 'C 是一个半圆形，从右上开始逆时针画',
    score: 10
  },
  {
    id: 36,
    taskId: 3,
    type: 'spelling',
    question: '小写字母 e 怎么写？',
    options: ['先写圆圈再写横', '先写横再写圆圈', '从上到下写', '从下到上写'],
    correctAnswer: '先写圆圈再写横',
    hint: '从左边开始画圆，到右边不封口，最后写中间一横',
    score: 10
  },
  {
    id: 37,
    taskId: 3,
    type: 'spelling',
    question: '大写字母 I 怎么写？',
    options: ['一竖加上下横', '一竖', '一横', '弯弯的'],
    correctAnswer: '一竖加上下横',
    hint: 'I 是一竖，上下各加一个小横',
    score: 10
  },
  {
    id: 38,
    taskId: 3,
    type: 'spelling',
    question: '小写字母 f 怎么写？',
    options: ['像数字9', '像数字1', '像字母o', '像字母c'],
    correctAnswer: '像数字9',
    hint: '先写一个像9的形状，再写上面的横和下面的小勾',
    score: 10
  },
  {
    id: 39,
    taskId: 3,
    type: 'spelling',
    question: '大写字母 S 是什么形状？',
    options: ['直线', '直角', '蛇形弯曲', '圆形'],
    correctAnswer: '蛇形弯曲',
    hint: 'S 像一条蛇，从上到下弯弯曲曲',
    score: 10
  },
  {
    id: 40,
    taskId: 3,
    type: 'spelling',
    question: '小写字母 g 怎么写？',
    options: ['像9', '像p', '像q', '像y'],
    correctAnswer: '像9',
    hint: '先写一个像9的形状，再写左边的半圆弯钩',
    score: 10
  }
];

export const task4ExamQuestions: ExamQuestion[] = [
  {
    id: 41,
    taskId: 4,
    type: 'image',
    question: '🍎 这个单词怎么读？',
    options: ['apple', 'banana', 'orange', 'grape'],
    correctAnswer: 'apple',
    hint: '苹果的英文是 apple',
    score: 10
  },
  {
    id: 42,
    taskId: 4,
    type: 'image',
    question: '🐱 这个动物用英语怎么说？',
    options: ['dog', 'bird', 'cat', 'fish'],
    correctAnswer: 'cat',
    hint: '猫的英文是 cat',
    score: 10
  },
  {
    id: 43,
    taskId: 4,
    type: 'image',
    question: '🍌 这个水果的英语是？',
    options: ['apple', 'banana', 'cherry', 'pear'],
    correctAnswer: 'banana',
    hint: '香蕉的英文是 banana',
    score: 10
  },
  {
    id: 44,
    taskId: 4,
    type: 'image',
    question: '🐶 这个动物用英语怎么说？',
    options: ['cat', 'dog', 'pig', 'cow'],
    correctAnswer: 'dog',
    hint: '狗的英文是 dog',
    score: 10
  },
  {
    id: 45,
    taskId: 4,
    type: 'spelling_word',
    question: 'apple 这个单词有几个字母？',
    options: ['3个', '4个', '5个', '6个'],
    correctAnswer: '5个',
    hint: 'a-p-p-l-e，一共5个字母',
    score: 10
  },
  {
    id: 46,
    taskId: 4,
    type: 'image',
    question: '🐟 这个动物用英语怎么说？',
    options: ['bird', 'fish', 'duck', 'frog'],
    correctAnswer: 'fish',
    hint: '鱼的英文是 fish',
    score: 10
  },
  {
    id: 47,
    taskId: 4,
    type: 'image',
    question: '🥚 这个食物的英语是？',
    options: ['egg', 'milk', 'bread', 'rice'],
    correctAnswer: 'egg',
    hint: '鸡蛋的英文是 egg',
    score: 10
  },
  {
    id: 48,
    taskId: 4,
    type: 'spelling_word',
    question: '哪个单词的意思是"书"？',
    options: ['book', 'look', 'cook', 'hook'],
    correctAnswer: 'book',
    hint: 'book 的意思是书',
    score: 10
  },
  {
    id: 49,
    taskId: 4,
    type: 'image',
    question: '🏠 这个建筑的英语是？',
    options: ['school', 'house', 'park', 'zoo'],
    correctAnswer: 'house',
    hint: '房子的英文是 house',
    score: 10
  },
  {
    id: 50,
    taskId: 4,
    type: 'spelling_word',
    question: '"水" 的英语单词怎么写？',
    options: ['milk', 'rice', 'water', 'food'],
    correctAnswer: 'water',
    hint: '水的英文是 water',
    score: 10
  }
];

export interface Task {
  id: number;
  name: string;
  status: 'locked' | 'available' | 'completed';
  requiredScore: number;
  description: string;
  icon: string;
}

export interface Level {
  id: number;
  name: string;
  icon: string;
  desc: string;
  description: string;
  completed: boolean;
  current: boolean;
  unlocked: boolean;
  progress: number;
  tasks: Task[];
}

export const grade1Data: Level = {
  id: 1,
  name: 'Grade 1',
  icon: '🌱',
  desc: '字母萌芽期',
  description: '认识26个英文字母，掌握基础发音，开启英语学习之旅！',
  completed: false,
  current: true,
  unlocked: true,
  progress: 0,
  tasks: [
    {
      id: 1,
      name: '认识字母 A-Z',
      status: 'available',
      requiredScore: 70,
      description: '学习26个英文字母的形状和名称',
      icon: '🔤'
    },
    {
      id: 2,
      name: '字母发音练习',
      status: 'locked',
      requiredScore: 70,
      description: '学习字母的标准发音和音标',
      icon: '🔊'
    },
    {
      id: 3,
      name: '字母书写练习',
      status: 'locked',
      requiredScore: 70,
      description: '学习字母的正确书写顺序',
      icon: '✏️'
    },
    {
      id: 4,
      name: '简单单词认读',
      status: 'locked',
      requiredScore: 70,
      description: '学习常用英语单词',
      icon: '📖'
    }
  ]
};

export const allGrade1Words = [
  ...wordsPart1,
  ...wordsPart2,
  ...wordsPart3,
  ...wordsPart4,
  ...wordsPart5,
  ...wordsPart6,
  ...wordsPart7,
  ...wordsPart8,
  ...wordsPart9,
  ...wordsPart10
];

export const wordDataList = allGrade1Words.map(word => ({
  word: word.word,
  phonetic: word.phoneticUK,
  meaning: word.definitionCN,
  emoji: getEmojiForWord(word.word)
}));

function getEmojiForWord(word: string): string {
  const emojiMap: Record<string, string> = {
    'apple': '🍎', 'ant': '🐜', 'alligator': '🐊', 'airplane': '✈️', 'axe': '🪓',
    'book': '📚', 'banana': '🍌', 'ball': '⚽', 'bear': '🐻', 'bird': '🐦',
    'cat': '🐱', 'cake': '🎂', 'car': '🚗', 'cow': '�', 'cup': '🥤',
    'dog': '🐶', 'door': '🚪', 'desk': '🖥️', 'duck': '🦆', 'dinosaur': '🦕',
    'egg': '🥚', 'elephant': '🐘', 'eye': '👀', 'ear': '👂', 'eraser': '🧹',
    'fish': '🐟', 'flower': '🌸', 'foot': '🦶', 'frog': '�', 'fan': '🌀',
    'girl': '👧', 'goat': '🐐', 'gift': '🎁', 'giraffe': '🦒', 'guitar': '🎸',
    'hat': '🧢', 'house': '🏠', 'hand': '✋', 'horse': '🐴', 'hamburger': '🍔',
    'ice': '🧊', 'insect': '🐛', 'island': '🏝️', 'igloo': '🏔️', 'icecream': '🍦',
    'jump': '�', 'juice': '🧃', 'jungle': '🌴', 'jellyfish': '🎐', 'jeep': '🚙',
    'kite': '🪁', 'key': '🔑', 'king': '👑', 'kangaroo': '🦘', 'koala': '�',
    'lion': '🦁', 'leaf': '🍃', 'lamp': '💡', 'lemon': '🍋', 'ladybug': '🐞',
    'mouse': '🐭', 'milk': '🥛', 'moon': '🌙', 'monkey': '�', 'mountain': '⛰️',
    'nose': '👃', 'notebook': '📒', 'nest': '🕊️', 'necklace': '💎', 'nut': '🌰',
    'orange': '🍊', 'octopus': '🐙', 'owl': '🦉', 'ostrich': '🐦', 'onion': '🧅',
    'pig': '🐷', 'pen': '✒️', 'pizza': '🍕', 'penguin': '🐧', 'pencil': '✏️',
    'queen': '👸', 'question': '❓', 'quilt': '🧶', 'quail': '🐦', 'quartz': '💎',
    'rabbit': '🐰', 'rain': '🌧️', 'rainbow': '🌈', 'rose': '🌹', 'robot': '�',
    'sun': '☀️', 'star': '⭐', 'snake': '🐍', 'snowman': '☃️', 'sandwich': '🥪',
    'tiger': '🐯', 'tree': '🌳', 'train': '🚂', 'turtle': '🐢', 'tomato': '🍅',
    'umbrella': '☂️', 'uncle': '👨', 'underwear': '🩲', 'uniform': '👕', 'utensils': '🍴',
    'van': '🚐', 'vegetable': '🥦', 'village': '🏡', 'vulture': '🦅', 'violin': '🎻',
    'water': '💧', 'window': '🪟', 'watch': '⌚', 'whale': '🐋', 'watermelon': '🍉',
    'box': '📦', 'fox': '🦊', 'xylophone': '🎹', 'xerox': '🖨️', 'x-ray': '📷',
    'yellow': '💛', 'yogurt': '🥛', 'yesterday': '📅', 'yam': '🍠', 'yacht': '🛥️',
    'zebra': '🦓', 'zoo': '🏛️', 'zero': '0️⃣', 'zucchini': '🥒', 'zigzag': '⚡',
    'mum': '👩', 'dad': '👨', 'mommy': '�', 'daddy': '👨', 'baby': '👶',
    'grandma': '👵', 'grandpa': '👴', 'sister': '👧', 'brother': '👦', 'family': '👨👩👧👦',
    'head': '🧠', 'mouth': '👄', 'arm': '💪', 'leg': '🦵', 'face': '�',
    'pet': '🐾', 'chicken': '🐔', 'sheep': '🐑', 'hen': '🐔'
  };
  return emojiMap[word.toLowerCase()] || '�';
}

export const taskWordLists: Record<number, typeof wordDataList> = {
  1: letterDataList.flatMap(letter => letter.words),
  2: allGrade1Words.slice(0, 30).map(word => ({
    word: word.word,
    phonetic: word.phoneticUK,
    meaning: word.definitionCN,
    emoji: getEmojiForWord(word.word)
  })),
  3: allGrade1Words.slice(30, 60).map(word => ({
    word: word.word,
    phonetic: word.phoneticUK,
    meaning: word.definitionCN,
    emoji: getEmojiForWord(word.word)
  })),
  4: allGrade1Words.slice(60).map(word => ({
    word: word.word,
    phonetic: word.phoneticUK,
    meaning: word.definitionCN,
    emoji: getEmojiForWord(word.word)
  }))
};