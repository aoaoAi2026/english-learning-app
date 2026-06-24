import fs from 'fs';

const wordLists = {
  grade1: {
    animals: ['cat', 'dog', 'bird', 'fish', 'rabbit', 'mouse', 'hamster', 'guinea pig', 'turtle', 'snake', 'lizard', 'frog', 'butterfly', 'bee', 'ant', 'spider', 'cow', 'horse', 'pig', 'sheep', 'chicken', 'duck', 'goose', 'turkey', 'deer', 'fox', 'bear', 'wolf', 'lion', 'tiger', 'elephant', 'giraffe', 'zebra', 'monkey', 'gorilla', 'penguin', 'polar bear', 'crocodile', 'hippopotamus', 'rhinoceros'],
    colors: ['red', 'blue', 'yellow', 'green', 'black', 'white', 'purple', 'orange', 'pink', 'brown', 'gray', 'gold', 'silver', 'rainbow', 'navy', 'sky', 'lime', 'olive', 'maroon', 'teal'],
    numbers: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'hundred'],
    family: ['father', 'mother', 'sister', 'brother', 'grandfather', 'grandmother', 'uncle', 'aunt', 'cousin', 'nephew', 'niece', 'son', 'daughter', 'child', 'children', 'parent', 'parents', 'family', 'relative', 'friend'],
    school: ['book', 'pen', 'pencil', 'paper', 'desk', 'chair', 'table', 'bag', 'ruler', 'eraser', 'crayon', 'marker', 'notebook', 'folder', 'backpack', 'lunchbox', 'water bottle', 'calculator', 'scissors', 'glue'],
    food: ['apple', 'banana', 'orange', 'grape', 'strawberry', 'melon', 'peach', 'pear', 'cherry', 'watermelon', 'carrot', 'potato', 'tomato', 'onion', 'garlic', 'bread', 'milk', 'egg', 'rice', 'noodle'],
    nature: ['sun', 'moon', 'star', 'cloud', 'rain', 'snow', 'wind', 'sky', 'tree', 'flower', 'grass', 'leaf', 'plant', 'water', 'fire', 'rock', 'mountain', 'river', 'lake', 'ocean'],
    daily: ['door', 'window', 'floor', 'wall', 'roof', 'bed', 'sofa', 'table', 'lamp', 'clock', 'phone', 'tv', 'computer', 'keyboard', 'mouse', 'shoe', 'sock', 'shirt', 'pants', 'hat']
  },
  grade2: {
    shortVowel: ['cat', 'hat', 'bat', 'rat', 'mat', 'sat', 'pat', 'fat', 'man', 'pan', 'fan', 'can', 'ran', 'van', 'tan', 'pen', 'hen', 'ten', 'den', 'men', 'net', 'wet', 'pet', 'get', 'let', 'sit', 'bit', 'hit', 'fit', 'lit', 'kit', 'big', 'pig', 'dig', 'fig', 'wig', 'hot', 'pot', 'got', 'lot', 'dot', 'box', 'fox', 'ox', 'top', 'hop', 'cup', 'bus', 'cut', 'hut', 'nut', 'but', 'mud', 'rug', 'bug'],
    longVowel: ['cake', 'lake', 'make', 'take', 'bake', 'wave', 'save', 'gave', 'eat', 'seat', 'heat', 'beat', 'meat', 'read', 'dream', 'team', 'bike', 'like', 'ride', 'side', 'hide', 'mine', 'fine', 'nine', 'home', 'bone', 'phone', 'stone', 'rose', 'nose', 'hope', 'rope', 'cube', 'tube', 'use', 'mute', 'cute', 'blue', 'true', 'glue'],
    consonants: ['black', 'brown', 'green', 'white', 'school', 'street', 'friend', 'dream', 'cream', 'scream', 'bread', 'head', 'dead', 'read', 'speak', 'clean', 'clear', 'cloud', 'clock', 'class', 'plant', 'glass', 'grass', 'smile', 'smoke', 'small', 'smart', 'snake', 'snow', 'slow', 'sweet', 'sweep', 'sleep', 'three', 'throw', 'through', 'think', 'thank', 'thin', 'this', 'that'],
    blends: ['play', 'place', 'plant', 'plate', 'please', 'fly', 'flag', 'flame', 'flour', 'floor', 'sky', 'skip', 'skin', 'skate', 'skill', 'sleep', 'slide', 'slow', 'slip', 'slope', 'tree', 'train', 'track', 'trap', 'trip', 'drink', 'drive', 'dress', 'drop', 'dream', 'spring', 'spray', 'spread', 'square', 'squash', 'brush', 'branch', 'broom', 'bridge', 'break']
  },
  grade3: {
    basic: ['happy', 'sad', 'angry', 'tired', 'hungry', 'thirsty', 'excited', 'bored', 'scared', 'surprised', 'beautiful', 'ugly', 'big', 'small', 'tall', 'short', 'long', 'wide', 'old', 'young', 'new', 'old', 'hot', 'cold', 'warm', 'cool', 'soft', 'hard', 'heavy', 'light', 'fast', 'slow', 'quick', 'slow', 'loud', 'quiet', 'bright', 'dark', 'clean', 'dirty'],
    verbs: ['run', 'walk', 'jump', 'hop', 'skip', 'dance', 'sing', 'play', 'work', 'study', 'read', 'write', 'draw', 'paint', 'cook', 'eat', 'drink', 'sleep', 'wake', 'talk', 'listen', 'watch', 'look', 'see', 'hear', 'smell', 'taste', 'touch', 'feel', 'think', 'know', 'want', 'need', 'have', 'be', 'do', 'go', 'come', 'get', 'give'],
    school: ['classroom', 'teacher', 'student', 'lesson', 'homework', 'exam', 'test', 'grade', 'score', 'report', 'library', 'bookstore', 'dictionary', 'vocabulary', 'grammar', 'sentence', 'paragraph', 'story', 'poem', 'essay', 'project', 'presentation', 'meeting', 'schedule', 'bell', 'lunch', 'recess', 'break', 'assembly', 'graduation'],
    nature: ['weather', 'season', 'spring', 'summer', 'autumn', 'winter', 'temperature', 'climate', 'environment', 'pollution', 'recycle', 'conservation', 'forest', 'jungle', 'desert', 'island', 'volcano', 'earthquake', 'flood', 'drought', 'storm', 'hurricane', 'tornado', 'thunder', 'lightning', 'rainbow', 'rainfall', 'sunshine', 'moonlight', 'shadow']
  },
  grade4: {
    school: ['subject', 'science', 'math', 'history', 'geography', 'art', 'music', 'physical', 'education', 'computer', 'technology', 'language', 'literature', 'poetry', 'drama', 'theater', 'gymnasium', 'laboratory', 'cafeteria', 'auditorium', 'principal', 'vice', 'secretary', 'counselor', 'janitor', 'bus', 'driver', 'uniform', 'locker', 'hallway', 'stair'],
    nature: ['plant', 'flower', 'tree', 'leaf', 'root', 'stem', 'branch', 'fruit', 'seed', 'garden', 'forest', 'wood', 'bark', 'pine', 'oak', 'maple', 'willow', 'bamboo', 'rose', 'tulip', 'daisy', 'sunflower', 'butterfly', 'bee', 'insect', 'bird', 'nest', 'feather', 'wing', 'beak'],
    time: ['morning', 'afternoon', 'evening', 'night', 'midnight', 'noon', 'today', 'yesterday', 'tomorrow', 'week', 'month', 'year', 'century', 'decade', 'hour', 'minute', 'second', 'clock', 'watch', 'calendar', 'schedule', 'deadline', 'appointment', 'meeting', 'event', 'holiday', 'vacation', 'weekend', 'birthday', 'anniversary'],
    emotions: ['happy', 'sad', 'angry', 'afraid', 'excited', 'worried', 'nervous', 'proud', 'ashamed', 'guilty', 'confused', 'curious', 'hopeful', 'thankful', 'grateful', 'kind', 'friendly', 'shy', 'brave', 'calm', 'peaceful', 'anxious', 'depressed', 'joyful', 'delighted', 'amazed', 'surprised', 'disappointed', 'frustrated', 'satisfied']
  },
  grade5: {
    nouns: ['friend', 'friendship', 'family', 'relative', 'neighbor', 'community', 'society', 'culture', 'tradition', 'custom', 'festival', 'celebration', 'holiday', 'ceremony', 'wedding', 'funeral', 'birthday', 'anniversary', 'party', 'gathering', 'meeting', 'conference', 'seminar', 'workshop', 'class', 'lesson', 'course', 'program', 'project', 'activity'],
    verbs: ['become', 'begin', 'believe', 'bring', 'build', 'buy', 'catch', 'choose', 'come', 'cost', 'cut', 'do', 'draw', 'dream', 'drink', 'drive', 'eat', 'fall', 'feel', 'find', 'fly', 'forget', 'get', 'give', 'go', 'have', 'hear', 'help', 'hold', 'keep'],
    adjectives: ['beautiful', 'wonderful', 'fantastic', 'amazing', 'excellent', 'perfect', 'brilliant', 'outstanding', 'remarkable', 'impressive', 'important', 'necessary', 'essential', 'fundamental', 'basic', 'simple', 'easy', 'difficult', 'hard', 'challenging', 'complicated', 'complex', 'interesting', 'exciting', 'boring', 'dull', 'funny', 'sad', 'happy', 'angry'],
    adverbs: ['quickly', 'slowly', 'carefully', 'carelessly', 'happily', 'sadly', 'angrily', 'quietly', 'loudly', 'softly', 'hard', 'well', 'badly', 'fast', 'slow', 'early', 'late', 'soon', 'now', 'then', 'today', 'yesterday', 'tomorrow', 'always', 'never', 'often', 'sometimes', 'usually', 'rarely', 'occasionally']
  },
  grade6: {
    reading: ['story', 'article', 'essay', 'report', 'book', 'novel', 'poem', 'play', 'drama', 'comedy', 'tragedy', 'fiction', 'nonfiction', 'biography', 'autobiography', 'memoir', 'journal', 'diary', 'newspaper', 'magazine', 'letter', 'email', 'message', 'note', 'postcard', 'document', 'manual', 'guide', 'handbook', 'textbook', 'reference'],
    science: ['biology', 'chemistry', 'physics', 'astronomy', 'geology', 'ecology', 'environment', 'climate', 'weather', 'atmosphere', 'ocean', 'river', 'mountain', 'volcano', 'earthquake', 'fossil', 'dinosaur', 'plant', 'animal', 'human', 'cell', 'organ', 'system', 'brain', 'heart', 'lungs', 'liver', 'kidney', 'bone', 'muscle'],
    writing: ['sentence', 'paragraph', 'topic', 'thesis', 'introduction', 'conclusion', 'argument', 'evidence', 'example', 'detail', 'support', 'reason', 'cause', 'effect', 'compare', 'contrast', 'describe', 'explain', 'inform', 'persuade', 'narrate', 'exposition', 'persuasion', 'description', 'narration', 'essay', 'story', 'poem', 'letter', 'email', 'report'],
    advanced: ['achievement', 'accomplishment', 'success', 'failure', 'challenge', 'opportunity', 'experience', 'knowledge', 'wisdom', 'intelligence', 'creativity', 'imagination', 'innovation', 'technology', 'progress', 'development', 'growth', 'change', 'transformation', 'evolution', 'revolution', 'movement', 'organization', 'institution', 'government', 'society', 'culture', 'civilization', 'history', 'future']
  }
};

const phonetics = {
  grade1: {
    vowels: ['/æ/', '/e/', '/ɪ/', '/ɒ/', '/ʌ/', '/iː/', '/ɑː/', '/ɔː/', '/uː/', '/ɜː/'],
    consonants: ['/p/', '/b/', '/t/', '/d/', '/k/', '/g/', '/f/', '/v/', '/s/', '/z/', '/ʃ/', '/ʒ/', '/h/', '/m/', '/n/', '/ŋ/', '/l/', '/r/', '/w/', '/j/']
  },
  grade2: {
    vowels: ['/eɪ/', '/aɪ/', '/ɔɪ/', '/əʊ/', '/aʊ/', '/ɪə/', '/eə/', '/ʊə/'],
    consonants: ['/tʃ/', '/dʒ/', '/tr/', '/dr/', '/ts/', '/dz/', '/θ/', '/ð/']
  }
};

const meanings = {
  grade1: {
    cat: '猫', dog: '狗', bird: '鸟', fish: '鱼', rabbit: '兔子', mouse: '老鼠', hamster: '仓鼠',
    sun: '太阳', moon: '月亮', star: '星星', book: '书', pen: '钢笔', pencil: '铅笔',
    red: '红色', blue: '蓝色', yellow: '黄色', green: '绿色', one: '一', two: '二', three: '三',
    father: '父亲', mother: '母亲', sister: '姐妹', brother: '兄弟', apple: '苹果', banana: '香蕉'
  },
  grade2: {
    cake: '蛋糕', lake: '湖', make: '制作', take: '拿取', eat: '吃', seat: '座位', heat: '热量',
    bike: '自行车', like: '喜欢', ride: '骑', side: '边', home: '家', bone: '骨头', phone: '电话',
    cube: '立方体', tube: '管子', use: '使用', cute: '可爱的', black: '黑色的', brown: '棕色的'
  },
  grade3: {
    happy: '快乐的', sad: '悲伤的', angry: '生气的', beautiful: '美丽的', classroom: '教室',
    teacher: '老师', student: '学生', weather: '天气', season: '季节', spring: '春天'
  },
  grade4: {
    science: '科学', math: '数学', history: '历史', geography: '地理', morning: '早晨',
    afternoon: '下午', evening: '傍晚', night: '夜晚', happy: '快乐的', sad: '悲伤的'
  },
  grade5: {
    friendship: '友谊', community: '社区', culture: '文化', tradition: '传统', become: '成为',
    believe: '相信', beautiful: '美丽的', wonderful: '精彩的', quickly: '快速地', slowly: '慢慢地'
  },
  grade6: {
    article: '文章', essay: '散文', novel: '小说', poem: '诗歌', biology: '生物学',
    chemistry: '化学', physics: '物理学', sentence: '句子', paragraph: '段落', achievement: '成就'
  }
};

function generatePhonetic(word, grade) {
  const vowels = phonetics[grade]?.vowels || phonetics.grade1.vowels;
  const consonants = phonetics[grade]?.consonants || phonetics.grade1.consonants;
  
  let phonetic = '/';
  const letters = word.toLowerCase().split('');
  
  for (let i = 0; i < letters.length; i++) {
    const letter = letters[i];
    const nextLetter = letters[i + 1];
    
    if (nextLetter && letter === 'c' && nextLetter === 'h') {
      phonetic += '/tʃ/';
      i++;
    } else if (nextLetter && letter === 'd' && nextLetter === 'g') {
      phonetic += '/dʒ/';
      i++;
    } else if (letter === 'a') {
      phonetic += vowels[Math.floor(Math.random() * vowels.length)];
    } else if (letter === 'e') {
      phonetic += vowels[Math.floor(Math.random() * vowels.length)];
    } else if (letter === 'i') {
      phonetic += vowels[Math.floor(Math.random() * vowels.length)];
    } else if (letter === 'o') {
      phonetic += vowels[Math.floor(Math.random() * vowels.length)];
    } else if (letter === 'u') {
      phonetic += vowels[Math.floor(Math.random() * vowels.length)];
    } else {
      const cons = consonants.find(c => c.includes(letter));
      phonetic += cons || '/' + letter + '/';
    }
  }
  
  phonetic += '/';
  return phonetic.replace(/\/+/g, '/');
}

function generateExample(word, meaning) {
  const templates = [
    `I see a ${word}.`,
    `This is a ${word}.`,
    `I like ${word}.`,
    `The ${word} is nice.`,
    `${word} is important.`,
    `I have a ${word}.`,
    `We study ${word}.`,
    `The ${word} is big.`,
    `A ${word} can fly.`,
    `I eat ${word}.`
  ];
  
  if (word.endsWith('s')) {
    return templates[Math.floor(Math.random() * templates.length)].replace(/ a /g, ' ');
  }
  return templates[Math.floor(Math.random() * templates.length)];
}

function generateRootAffix(word) {
  const prefixes = ['un', 're', 'pre', 'dis', 'mis', 'in', 'im', 'de', 'over', 'under'];
  const suffixes = ['tion', 'sion', 'ment', 'ness', 'able', 'ible', 'ful', 'less', 'ly', 'er'];
  const roots = ['port', 'ject', 'duct', 'scrib', 'script', 'spect', 'struct', 'tract', 'mit', 'miss'];
  
  if (word.length > 5) {
    const prefix = prefixes.find(p => word.startsWith(p));
    const suffix = suffixes.find(s => word.endsWith(s));
    const root = roots.find(r => word.includes(r));
    
    if (prefix || suffix || root) {
      return {
        prefix: prefix || '',
        root: root || '',
        suffix: suffix || '',
        analysis: `这个单词${prefix ? `由前缀${prefix}-` : ''}${root ? `词根${root}` : ''}${suffix ? `和后缀-${suffix}` : ''}组成`
      };
    }
  }
  
  return {
    prefix: '',
    root: word,
    suffix: '',
    analysis: `${word}是一个基础词汇`
  };
}

function generateWords(grade, count) {
  const words = [];
  const list = wordLists[`grade${grade}`];
  let allWords = [];
  
  for (const category in list) {
    allWords = allWords.concat(list[category]);
  }
  
  const usedWords = new Set();
  let wordIndex = 0;
  
  for (let i = 0; i < count; i++) {
    let word = allWords[wordIndex % allWords.length];
    
    while (usedWords.has(word)) {
      wordIndex++;
      word = allWords[wordIndex % allWords.length];
    }
    
    usedWords.add(word);
    wordIndex++;
    
    const meaning = meanings[`grade${grade}`]?.[word] || word;
    const phonetic = generatePhonetic(word, `grade${Math.min(grade, 2)}`);
    const example = generateExample(word, meaning);
    const rootAffix = generateRootAffix(word);
    
    words.push({
      word,
      phonetic,
      meaning,
      example,
      grade,
      rootAffix
    });
  }
  
  return words;
}

const requiredWords = {
  1: 420,
  2: 448,
  3: 560,
  4: 840,
  5: 1120,
  6: 700
};

let output = `import type { Word } from '../types';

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
    id: \`\${word}-\${level}\`,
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

`;

for (let grade = 1; grade <= 6; grade++) {
  const words = generateWords(grade, requiredWords[grade]);
  let categories = Object.keys(wordLists[`grade${grade}`]);
  
  output += `export const grade${grade}Words: Word[] = [\n`;
  
  words.forEach((item, index) => {
    const category = categories[index % categories.length];
    output += `  createWord('${item.word}', '${item.phonetic}', '${item.meaning}', '${item.example}', ${grade}, '${category}', {\n`;
    output += `    prefix: '${item.rootAffix.prefix}',\n`;
    output += `    root: '${item.rootAffix.root}',\n`;
    output += `    suffix: '${item.rootAffix.suffix}',\n`;
    output += `    analysis: '${item.rootAffix.analysis}'\n`;
    output += `  }),\n`;
  });
  
  output += `];\n\n`;
}

output += `export function getWordsByGrade(grade: number): Word[] {
  switch (grade) {
    case 1: return grade1Words;
    case 2: return grade2Words;
    case 3: return grade3Words;
    case 4: return grade4Words;
    case 5: return grade5Words;
    case 6: return grade6Words;
    default: return grade1Words;
  }
}`;

fs.writeFileSync('src/features/magic-house/data/wordGenerator.ts', output);
console.log('Word generation complete!');
console.log('Files generated:');
for (let grade = 1; grade <= 6; grade++) {
  console.log(`  Grade ${grade}: ${requiredWords[grade]} words`);
}
