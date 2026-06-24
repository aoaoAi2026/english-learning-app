import type { GrammarTopic, Exercise } from '../types';

export interface DailyContent {
  day: number;
  grade: number;
  taskId: number;
  taskName: string;
  title: string;
  description: string;
  words: string[];
  grammar?: GrammarTopic;
  exercises: Exercise[];
  isExamDay: boolean;
  examType?: 'daily' | 'weekly' | 'stage';
}

const grade1Tasks = [
  { taskId: 1, taskName: '字母认知', days: 14 },
  { taskId: 2, taskName: '字母进阶', days: 14 },
  { taskId: 3, taskName: '字母收尾', days: 14 },
  { taskId: 4, taskName: '单词积累', days: 42 }
];

const grade2Tasks = [
  { taskId: 1, taskName: '短元音学习', days: 28 },
  { taskId: 2, taskName: '长元音学习', days: 28 },
  { taskId: 3, taskName: '辅音发音', days: 28 },
  { taskId: 4, taskName: '字母组合', days: 28 }
];

const grade3Tasks = [
  { taskId: 1, taskName: '基础词汇', days: 28 },
  { taskId: 2, taskName: '拓展词汇', days: 28 },
  { taskId: 3, taskName: '动词词汇', days: 28 },
  { taskId: 4, taskName: '综合巩固', days: 28 }
];

const grade4Tasks = [
  { taskId: 1, taskName: '学校主题', days: 35 },
  { taskId: 2, taskName: '自然主题', days: 35 },
  { taskId: 3, taskName: '时间情感', days: 35 },
  { taskId: 4, taskName: '情景对话', days: 35 }
];

const grade5Tasks = [
  { taskId: 1, taskName: '名词与复数', days: 35 },
  { taskId: 2, taskName: '动词时态', days: 35 },
  { taskId: 3, taskName: '比较级', days: 35 },
  { taskId: 4, taskName: '从句学习', days: 35 }
];

const grade6Tasks = [
  { taskId: 1, taskName: '阅读基础', days: 35 },
  { taskId: 2, taskName: '科普阅读', days: 35 },
  { taskId: 3, taskName: '写作基础', days: 35 },
  { taskId: 4, taskName: '短文写作', days: 35 }
];

const grade1WordsList = [
  'cat', 'dog', 'sun', 'book', 'pen',
  'red', 'blue', 'yellow', 'one', 'two',
  'father', 'mother', 'bird', 'fish', 'rabbit',
  'green', 'black', 'white', 'three', 'four',
  'five', 'sister', 'brother', 'bag', 'desk',
  'chair', 'six', 'seven', 'eight', 'nine',
  'ten', 'orange', 'purple', 'pink', 'brown',
  'gray', 'gold', 'mouse', 'cow', 'horse',
  'pig', 'duck', 'apple', 'banana', 'water',
  'milk', 'bread', 'rice', 'egg', 'meat',
  'run', 'walk', 'jump', 'sing', 'dance',
  'eat', 'drink', 'sleep', 'play', 'read',
  'write', 'draw', 'paint', 'cut', 'paste',
  'build', 'clean', 'wash', 'cook', 'help',
  'grandfather', 'grandmother', 'uncle', 'aunt', 'cousin',
  'family', 'tiger', 'lion', 'elephant', 'monkey',
  'bear', 'snake', 'frog', 'butterfly', 'bee',
  'ant', 'shirt', 'pants', 'dress', 'skirt',
  'coat', 'hat', 'shoe', 'sock', 'sweater',
  'jacket'
];

const grade2WordsList = [
  'cat', 'hat', 'bag', 'map', 'fan',
  'pen', 'ten', 'red', 'bed', 'leg',
  'big', 'pig', 'sit', 'hit', 'six',
  'dog', 'box', 'hot', 'sun', 'fun',
  'bee', 'see', 'tree', 'green', 'sheep',
  'car', 'far', 'star', 'arm', 'hard',
  'door', 'floor', 'moon', 'food', 'room',
  'bird', 'girl', 'shirt', 'skirt', 'first',
  'ship', 'shop', 'chair', 'teach', 'think',
  'three', 'this', 'that', 'black', 'duck',
  'sing', 'ring', 'phone', 'photo', 'what',
  'where', 'queen', 'quick', 'rabbit', 'banana',
  'apple', 'water', 'family', 'happy', 'sunny',
  'rainy', 'windy', 'cloudy', 'jump', 'run',
  'walk', 'dance', 'sing', 'eat', 'drink',
  'sleep', 'play', 'read', 'write', 'draw',
  'paint', 'cut', 'paste', 'build', 'clean',
  'wash', 'cook', 'help', 'smile', 'cry'
];

const grade3WordsList = [
  'classroom', 'teacher', 'student', 'notebook', 'computer',
  'blackboard', 'whiteboard', 'window', 'door', 'table',
  'sun', 'moon', 'star', 'cloud', 'rain',
  'snow', 'wind', 'tree', 'flower', 'grass',
  'river', 'mountain', 'sky', 'earth', 'plant',
  'time', 'clock', 'watch', 'morning', 'afternoon',
  'evening', 'today', 'tomorrow', 'yesterday', 'week',
  'month', 'year', 'happy', 'sad', 'angry',
  'tired', 'hungry', 'thirsty', 'excited', 'surprised',
  'worried', 'scared', 'go', 'come', 'take',
  'give', 'make', 'do', 'have', 'be',
  'like', 'want', 'need', 'know', 'see',
  'hear', 'feel', 'think', 'say', 'tell',
  'ask', 'answer', 'learn', 'study', 'teach',
  'read', 'write', 'draw', 'paint', 'sing',
  'dance', 'play', 'run', 'walk', 'jump',
  'eat', 'drink', 'sleep', 'work', 'help',
  'love', 'hate', 'enjoy', 'finish', 'start',
  'begin', 'stop', 'go', 'come', 'get',
  'put', 'take', 'give', 'make', 'keep'
];

const grade4WordsList = [
  'school', 'classroom', 'teacher', 'student', 'friend',
  'desk', 'chair', 'book', 'pen', 'pencil',
  'notebook', 'computer', 'blackboard', 'whiteboard', 'window',
  'door', 'table', 'bag', 'lunch', 'breakfast',
  'homework', 'exam', 'test', 'grade', 'score',
  'study', 'learn', 'read', 'write', 'draw',
  'paint', 'sing', 'dance', 'play', 'run',
  'walk', 'jump', 'swim', 'ride', 'drive',
  'eat', 'drink', 'sleep', 'work', 'help',
  'love', 'hate', 'enjoy', 'finish', 'start',
  'begin', 'stop', 'go', 'come', 'get',
  'put', 'take', 'give', 'make', 'keep',
  'sun', 'moon', 'star', 'cloud', 'rain',
  'snow', 'wind', 'tree', 'flower', 'grass',
  'river', 'mountain', 'sky', 'earth', 'plant',
  'animal', 'bird', 'fish', 'insect', 'plant',
  'happy', 'sad', 'angry', 'tired', 'hungry',
  'thirsty', 'excited', 'surprised', 'worried', 'scared',
  'time', 'clock', 'watch', 'morning', 'afternoon',
  'evening', 'today', 'tomorrow', 'yesterday', 'week'
];

const grade5WordsList = [
  'beautiful', 'wonderful', 'fantastic', 'excellent', 'amazing',
  'important', 'interesting', 'difficult', 'easy', 'simple',
  'different', 'same', 'big', 'small', 'large',
  'little', 'high', 'low', 'long', 'short',
  'fast', 'slow', 'quick', 'slow', 'happy',
  'sad', 'angry', 'tired', 'hungry', 'thirsty',
  'excited', 'surprised', 'worried', 'scared', 'glad',
  'noun', 'verb', 'adjective', 'adverb', 'pronoun',
  'preposition', 'conjunction', 'article', 'sentence', 'phrase',
  'subject', 'object', 'predicate', 'clause', 'paragraph',
  'present', 'past', 'future', 'tense', 'form',
  'singular', 'plural', 'comparative', 'superlative', 'degree',
  'positive', 'negative', 'question', 'statement', 'command',
  'direct', 'indirect', 'active', 'passive', 'voice',
  'simple', 'continuous', 'perfect', 'progressive', 'aspect',
  'because', 'although', 'when', 'while', 'if',
  'unless', 'until', 'since', 'for', 'ago',
  'already', 'yet', 'still', 'just', 'ever',
  'never', 'always', 'usually', 'often', 'sometimes',
  'rarely', 'seldom', 'hardly', 'scarcely', 'barely'
];

const grade6WordsList = [
  'environment', 'pollution', 'protection', 'conservation', 'recycle',
  'climate', 'weather', 'temperature', 'atmosphere', 'ecosystem',
  'biodiversity', 'extinction', 'endangered', 'habitat', 'species',
  'technology', 'innovation', 'invention', 'discovery', 'exploration',
  'education', 'knowledge', 'information', 'communication', 'internet',
  'culture', 'tradition', 'custom', 'festival', 'celebration',
  'history', 'civilization', 'ancient', 'modern', 'contemporary',
  'literature', 'poetry', 'prose', 'drama', 'fiction',
  'science', 'experiment', 'research', 'theory', 'hypothesis',
  'mathematics', 'geometry', 'algebra', 'calculus', 'equation',
  'physics', 'chemistry', 'biology', 'geography', 'astronomy',
  'health', 'fitness', 'nutrition', 'exercise', 'wellness',
  'sports', 'competition', 'championship', 'teamwork', 'strategy',
  'business', 'economy', 'market', 'trade', 'finance',
  'politics', 'government', 'democracy', 'freedom', 'justice',
  'art', 'music', 'painting', 'sculpture', 'architecture',
  'travel', 'adventure', 'exploration', 'journey', 'destination',
  'friendship', 'relationship', 'communication', 'understanding', 'respect',
  'responsibility', 'independence', 'confidence', 'creativity', 'imagination',
  'achievement', 'success', 'challenge', 'opportunity', 'potential'
];

function generateDailyExercises(words: string[], day: number): Exercise[] {
  const exercises: Exercise[] = [];
  
  if (words.length >= 2) {
    exercises.push({
      id: `ex-${day}-1`,
      type: 'choice',
      question: `What is the meaning of "${words[0]}"?`,
      options: ['猫', '狗', '太阳', '书'],
      answer: '猫',
      hint: 'This is an animal'
    });
    
    exercises.push({
      id: `ex-${day}-2`,
      type: 'fill',
      question: `Fill in the blank: I have a ____ (${words[1]})`,
      answer: words[1],
      hint: 'This is an animal'
    });
  }
  
  exercises.push({
    id: `ex-${day}-3`,
    type: 'choice',
    question: 'Which word means "happy"?',
    options: ['sad', 'happy', 'angry', 'tired'],
    answer: 'happy',
    hint: 'It means feeling good'
  });
  
  return exercises;
}

function generateContent(
  grade: number,
  tasks: { taskId: number; taskName: string; days: number }[],
  wordsList: string[]
): DailyContent[] {
  const content: DailyContent[] = [];
  let dayCounter = 1;
  let wordIndex = 0;
  
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const shortVowels = ['/æ/', '/e/', '/ɪ/', '/ɒ/', '/ʌ/'];
  const longVowels = ['/iː/', '/ɑː/', '/ɔː/', '/uː/', '/ɜː/'];
  
  tasks.forEach(task => {
    for (let i = 1; i <= task.days; i++) {
      const isWeeklyExam = i % 7 === 0;
      const isStageExam = i === task.days && task.taskId === 4;
      const weekNum = Math.ceil(i / 7);
      
      const dailyWords: string[] = [];
      for (let j = 0; j < 5 && wordIndex < wordsList.length; j++) {
        dailyWords.push(wordsList[wordIndex]);
        wordIndex++;
      }
      
      let title = '';
      let description = '';
      
      if (isStageExam) {
        title = `Grade ${grade}阶段测试`;
        description = `完成测试获得魔法屋叶和徽章，解锁下一年级`;
      } else if (isWeeklyExam) {
        title = `第${weekNum}周周测`;
        description = `复习本周学习内容，完成测试获得魔法屋叶`;
      } else {
        if (grade === 1) {
          if (task.taskId === 1) {
            const letterIdx = (dayCounter - 1) % 26;
            const letter = letters[letterIdx];
            if ((dayCounter - 1) % 2 === 0) {
              title = `字母${letter}(${letter.toLowerCase()})`;
              description = `学习字母${letter}的大小写写法和发音，观看动画故事`;
            } else {
              title = `字母${letter}(${letter.toLowerCase()})复习`;
              description = `复习字母${letter}的发音和书写，学唱字母儿歌`;
            }
          } else if (task.taskId === 2) {
            const letterIdx = 14 + (dayCounter - 15) % 26;
            const letter = letters[letterIdx % 26];
            if ((dayCounter - 15) % 2 === 0) {
              title = `字母${letter}(${letter.toLowerCase()})`;
              description = `学习字母${letter}的大小写写法和发音`;
            } else {
              title = `字母${letter}(${letter.toLowerCase()})复习`;
              description = `复习字母${letter}，听音选词练习`;
            }
          } else if (task.taskId === 3) {
            if (i <= 7) {
              const pairIdx = (i - 1) % 3;
              const pairs = [['U', 'V'], ['W', 'X'], ['Y', 'Z']];
              const pair = pairs[pairIdx];
              if ((i - 1) % 2 === 0) {
                title = `字母${pair[0]} & ${pair[1]}`;
                description = `学习字母${pair[0]}和${pair[1]}的发音和书写`;
              } else {
                title = `字母${pair[0]} & ${pair[1]}复习`;
                description = `复习字母${pair[0]}和${pair[1]}，连线配对练习`;
              }
            } else if (i === 8) {
              title = '字母U-Z复习日';
              description = '复习字母U、V、W、X、Y、Z，按顺序书写A-Z';
            } else if (i <= 13) {
              const wordIdx = i - 9;
              const earlyWords = ['cat', 'dog', 'sun', 'book', 'pen'];
              const word = earlyWords[wordIdx - 1] || earlyWords[0];
              title = `简单单词学习 - ${word}`;
              description = `学习单词${word}，听音跟读，拼写练习`;
            } else {
              title = '单词复习与游戏';
              description = '回顾已学单词，玩单词连连看游戏';
            }
          } else {
            const weekInTask = Math.ceil(i / 7);
            const weekThemes = ['动物单词', '颜色单词', '数字单词', '家庭成员', '日常物品', '综合复习'];
            const theme = weekThemes[weekInTask - 1] || '综合复习';
            const dayInWeek = i % 7 || 7;
            
            if (dayInWeek <= 5) {
              title = `${theme} - ${dailyWords.join(', ')}`;
              description = `学习${dailyWords.length}个${theme}单词，听音跟读，拼写练习，造句`;
            } else if (dayInWeek === 6) {
              title = `${theme}综合复习`;
              description = `复习本周${theme}单词，玩单词拼图游戏`;
            }
          }
        } else if (grade === 2) {
          const taskWeek = Math.floor((i - 1) / 7) + 1;
          const dayInWeek = i % 7 || 7;
          
          if (task.taskId === 1) {
            const vowelIdx = Math.floor((taskWeek - 1) / 2);
            const vowel = shortVowels[vowelIdx] || '/æ/';
            
            if (dayInWeek === 1) {
              title = `${vowel} 发音学习`;
              description = `观看发音动画，学习${vowel}的口型和发音方法`;
            } else if (dayInWeek <= 3) {
              title = `${vowel} 单词学习`;
              description = `学习含有${vowel}音的单词，听音跟读，拼写练习`;
            } else if (dayInWeek <= 5) {
              title = `${vowel} 单词扩展`;
              description = `学习更多含有${vowel}音的单词，造句练习`;
            } else if (dayInWeek === 6) {
              title = `${vowel} 复习`;
              description = `复习含有${vowel}音的单词，听音辨音练习`;
            }
          } else if (task.taskId === 2) {
            const vowelIdx = Math.floor((taskWeek - 1) / 2);
            const vowel = longVowels[vowelIdx] || '/iː/';
            
            if (dayInWeek === 1) {
              title = `${vowel} 发音学习`;
              description = `观看发音动画，学习${vowel}的口型和发音方法`;
            } else if (dayInWeek <= 3) {
              title = `${vowel} 单词学习`;
              description = `学习含有${vowel}音的单词，听音跟读，拼写练习`;
            } else if (dayInWeek <= 5) {
              title = `${vowel} 对比练习`;
              description = `${vowel}与短元音对比练习，听音辨音`;
            } else if (dayInWeek === 6) {
              title = `${vowel} 复习`;
              description = `复习含有${vowel}音的单词，听音辨音练习`;
            }
          } else {
            title = `Day ${dayCounter}：${task.taskName}`;
            description = `学习${dailyWords.length}个单词，听音跟读，拼写练习`;
          }
        } else {
          const weekInTask = Math.ceil(i / 7);
          const dayInWeek = i % 7 || 7;
          
          if (dayInWeek <= 5) {
            title = `${task.taskName} - 第${weekInTask}周 Day${dayInWeek}`;
            description = `学习单词：${dailyWords.join(', ')}，包含词根词缀分析`;
          } else if (dayInWeek === 6) {
            title = `${task.taskName} - 第${weekInTask}周复习`;
            description = `复习本周单词，听音练习，听写测试`;
          }
        }
      }
      
      content.push({
        day: dayCounter,
        grade,
        taskId: task.taskId,
        taskName: task.taskName,
        title,
        description,
        words: dailyWords,
        exercises: isStageExam ? [] : generateDailyExercises(dailyWords, dayCounter),
        isExamDay: isWeeklyExam || isStageExam,
        examType: isStageExam ? 'stage' : isWeeklyExam ? 'weekly' : undefined
      });
      
      dayCounter++;
    }
  });
  
  return content;
}

export const grade1Content = generateContent(1, grade1Tasks, grade1WordsList);
export const grade2Content = generateContent(2, grade2Tasks, grade2WordsList);
export const grade3Content = generateContent(3, grade3Tasks, grade3WordsList);
export const grade4Content = generateContent(4, grade4Tasks, grade4WordsList);
export const grade5Content = generateContent(5, grade5Tasks, grade5WordsList);
export const grade6Content = generateContent(6, grade6Tasks, grade6WordsList);

export function getDailyContent(grade: number, day: number): DailyContent | undefined {
  switch (grade) {
    case 1: return grade1Content.find(c => c.day === day);
    case 2: return grade2Content.find(c => c.day === day);
    case 3: return grade3Content.find(c => c.day === day);
    case 4: return grade4Content.find(c => c.day === day);
    case 5: return grade5Content.find(c => c.day === day);
    case 6: return grade6Content.find(c => c.day === day);
    default: return undefined;
  }
}

export function getTotalDays(grade: number): number {
  switch (grade) {
    case 1: return 84;
    case 2: return 112;
    case 3: return 112;
    case 4: return 140;
    case 5: return 140;
    case 6: return 140;
    default: return 84;
  }
}