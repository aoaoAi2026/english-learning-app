import type { Exercise, Exam } from '../types';

export const grade1Exercises: Exercise[] = [
  {
    id: 'e1-1',
    type: 'choice',
    question: '选择正确的单词：猫',
    options: ['cat', 'dog', 'sun'],
    answer: 'cat',
    hint: '猫的英文是cat'
  },
  {
    id: 'e1-2',
    type: 'choice',
    question: '选择正确的单词：狗',
    options: ['cat', 'dog', 'book'],
    answer: 'dog',
    hint: '狗的英文是dog'
  },
  {
    id: 'e1-3',
    type: 'fill',
    question: '我有一本书。I have a ____.',
    answer: 'book',
    hint: '书的英文是book'
  },
  {
    id: 'e1-4',
    type: 'choice',
    question: '选择正确的单词：红色',
    options: ['red', 'blue', 'yellow'],
    answer: 'red',
    hint: '红色的英文是red'
  },
  {
    id: 'e1-5',
    type: 'fill',
    question: '这是一只猫。This is a ____.',
    answer: 'cat',
    hint: '猫的英文是cat'
  }
];

export const grade2Exercises: Exercise[] = [
  {
    id: 'e2-1',
    type: 'choice',
    question: '选择含有短元音/æ/的单词',
    options: ['cat', 'cake', 'car'],
    answer: 'cat',
    hint: '/æ/是短元音'
  },
  {
    id: 'e2-2',
    type: 'choice',
    question: '选择含有长元音/iː/的单词',
    options: ['sit', 'see', 'set'],
    answer: 'see',
    hint: '/iː/是长元音'
  },
  {
    id: 'e2-3',
    type: 'fill',
    question: 'She ____ a student. (is/am/are)',
    answer: 'is',
    hint: 'she用is'
  },
  {
    id: 'e2-4',
    type: 'choice',
    question: '选择正确的复数形式：cat',
    options: ['cat', 'cats', 'catss'],
    answer: 'cats',
    hint: '一般名词加s'
  },
  {
    id: 'e2-5',
    type: 'fill',
    question: 'I ____ happy. (is/am/are)',
    answer: 'am',
    hint: 'I用am'
  }
];

export const grade3Exercises: Exercise[] = [
  {
    id: 'e3-1',
    type: 'choice',
    question: '选择正确的动词形式：He ____ books.',
    options: ['read', 'reads', 'reading'],
    answer: 'reads',
    hint: 'he后面动词加s'
  },
  {
    id: 'e3-2',
    type: 'fill',
    question: 'She ____ to school every day. (go/goes)',
    answer: 'goes',
    hint: 'she后面动词要变化'
  },
  {
    id: 'e3-3',
    type: 'choice',
    question: '选择正确的比较级：tall',
    options: ['tall', 'taller', 'tallest'],
    answer: 'taller',
    hint: '比较级加er'
  },
  {
    id: 'e3-4',
    type: 'fill',
    question: 'I ____ swim. (can/cans)',
    answer: 'can',
    hint: 'can后面加动词原形'
  },
  {
    id: 'e3-5',
    type: 'choice',
    question: '选择正确的句子：',
    options: ['He can to swim.', 'He can swim.', 'He cans swim.'],
    answer: 'He can swim.',
    hint: 'can后面不加to'
  }
];

export const grade4Exercises: Exercise[] = [
  {
    id: 'e4-1',
    type: 'choice',
    question: '选择正确的将来时：I ____ tomorrow.',
    options: ['go', 'will go', 'went'],
    answer: 'will go',
    hint: 'tomorrow用将来时'
  },
  {
    id: 'e4-2',
    type: 'fill',
    question: 'She ____ to the park tomorrow. (will go/go)',
    answer: 'will go',
    hint: 'tomorrow用will'
  },
  {
    id: 'e4-3',
    type: 'choice',
    question: '选择正确的现在完成时：I ____ my homework.',
    options: ['finish', 'finished', 'have finished'],
    answer: 'have finished',
    hint: '现在完成时用have/has+过去分词'
  },
  {
    id: 'e4-4',
    type: 'fill',
    question: '____ quiet! (Be/Is)',
    answer: 'Be',
    hint: '祈使句用动词原形'
  },
  {
    id: 'e4-5',
    type: 'choice',
    question: '选择正确的祈使句：',
    options: ['Don\'t run.', 'Not run.', 'No run.'],
    answer: 'Don\'t run.',
    hint: '否定祈使句用Don\'t'
  }
];

export const grade5Exercises: Exercise[] = [
  {
    id: 'e5-1',
    type: 'choice',
    question: '选择正确的过去进行时：I ____ when he came.',
    options: ['read', 'was reading', 'readed'],
    answer: 'was reading',
    hint: '过去进行时用was/were+动词ing'
  },
  {
    id: 'e5-2',
    type: 'fill',
    question: 'She said she ____ come. (will/would)',
    answer: 'would',
    hint: '间接引语用would'
  },
  {
    id: 'e5-3',
    type: 'choice',
    question: '选择正确的定语从句：The book ____ I bought is good.',
    options: ['who', 'which', 'what'],
    answer: 'which',
    hint: '指物用which'
  },
  {
    id: 'e5-4',
    type: 'fill',
    question: 'I know ____ he is happy. (that/what)',
    answer: 'that',
    hint: '宾语从句用that引导'
  },
  {
    id: 'e5-5',
    type: 'choice',
    question: '选择正确的句子：',
    options: ['The girl who is my sister.', 'The girl who singing is my sister.', 'The girl who is singing is my sister.'],
    answer: 'The girl who is singing is my sister.',
    hint: '定语从句要有谓语动词'
  }
];

export const grade6Exercises: Exercise[] = [
  {
    id: 'e6-1',
    type: 'choice',
    question: '选择正确的条件从句：If it ____, we will stay.',
    options: ['rain', 'rains', 'will rain'],
    answer: 'rains',
    hint: '主将从现'
  },
  {
    id: 'e6-2',
    type: 'fill',
    question: 'The book ____ written by him. (is/was)',
    answer: 'was',
    hint: '被动语态用be+过去分词'
  },
  {
    id: 'e6-3',
    type: 'choice',
    question: '选择正确的被动语态：The letter ____ sent.',
    options: ['is', 'has', 'has been'],
    answer: 'has been',
    hint: '现在完成时被动'
  },
  {
    id: 'e6-4',
    type: 'fill',
    question: 'I like ____ books. (read/reading)',
    answer: 'reading',
    hint: 'like后面用动词ing'
  },
  {
    id: 'e6-5',
    type: 'choice',
    question: '选择正确的非谓语动词：She wants ____ to school.',
    options: ['go', 'to go', 'going'],
    answer: 'to go',
    hint: 'want后面用to do'
  }
];

export const dailyExams: Exam[] = [
  {
    id: 'daily-1',
    type: 'daily',
    grade: 1,
    timeLimit: 5,
    passingScore: 4,
    questions: [
      { id: 'dq1-1', type: 'choice', question: '猫的英文是？', options: ['cat', 'dog', 'sun'], answer: 'cat', hint: '猫的英文是cat', score: 1 },
      { id: 'dq1-2', type: 'choice', question: '狗的英文是？', options: ['cat', 'dog', 'book'], answer: 'dog', hint: '狗的英文是dog', score: 1 },
      { id: 'dq1-3', type: 'fill', question: 'I have a ____. (书)', answer: 'book', hint: '书的英文是book', score: 1 },
      { id: 'dq1-4', type: 'choice', question: '红色的英文是？', options: ['red', 'blue', 'yellow'], answer: 'red', hint: '红色的英文是red', score: 1 },
      { id: 'dq1-5', type: 'choice', question: '选择正确的句子：', options: ['I am a student.', 'I is a student.', 'I are a student.'], answer: 'I am a student.', hint: 'I用am', score: 1 }
    ]
  },
  {
    id: 'daily-2',
    type: 'daily',
    grade: 2,
    timeLimit: 5,
    passingScore: 4,
    questions: [
      { id: 'dq2-1', type: 'choice', question: '含有短元音/æ/的单词是？', options: ['cat', 'cake', 'car'], answer: 'cat', hint: '/æ/是短元音', score: 1 },
      { id: 'dq2-2', type: 'choice', question: '含有长元音/iː/的单词是？', options: ['sit', 'see', 'set'], answer: 'see', hint: '/iː/是长元音', score: 1 },
      { id: 'dq2-3', type: 'fill', question: 'She ____ a girl. (is/am/are)', answer: 'is', hint: 'she用is', score: 1 },
      { id: 'dq2-4', type: 'choice', question: 'cat的复数是？', options: ['cat', 'cats', 'catss'], answer: 'cats', hint: '一般名词加s', score: 1 },
      { id: 'dq2-5', type: 'choice', question: '选择正确的句子：', options: ['He read books.', 'He reads books.', 'He reading books.'], answer: 'He reads books.', hint: 'he后面动词加s', score: 1 }
    ]
  },
  {
    id: 'daily-3',
    type: 'daily',
    grade: 3,
    timeLimit: 5,
    passingScore: 4,
    questions: [
      { id: 'dq3-1', type: 'choice', question: 'He ____ to school every day.', options: ['go', 'goes', 'going'], answer: 'goes', hint: 'he后面动词加es', score: 1 },
      { id: 'dq3-2', type: 'choice', question: 'tall的比较级是？', options: ['tall', 'taller', 'tallest'], answer: 'taller', hint: '比较级加er', score: 1 },
      { id: 'dq3-3', type: 'fill', question: 'I ____ swim. (can/cans)', answer: 'can', hint: 'can后面加动词原形', score: 1 },
      { id: 'dq3-4', type: 'choice', question: '选择正确的句子：', options: ['He can swim.', 'He can to swim.', 'He cans swim.'], answer: 'He can swim.', hint: 'can后面不加to', score: 1 },
      { id: 'dq3-5', type: 'choice', question: 'big的最高级是？', options: ['big', 'bigger', 'biggest'], answer: 'biggest', hint: '最高级加est', score: 1 }
    ]
  },
  {
    id: 'daily-4',
    type: 'daily',
    grade: 4,
    timeLimit: 5,
    passingScore: 4,
    questions: [
      { id: 'dq4-1', type: 'choice', question: 'I ____ to park tomorrow.', options: ['go', 'will go', 'went'], answer: 'will go', hint: 'tomorrow用将来时', score: 1 },
      { id: 'dq4-2', type: 'choice', question: '选择正确的现在完成时：', options: ['I finished.', 'I have finished.', 'I will finish.'], answer: 'I have finished.', hint: '现在完成时用have/has+过去分词', score: 1 },
      { id: 'dq4-3', type: 'fill', question: '____ quiet! (Be/Is/Are)', answer: 'Be', hint: '祈使句用动词原形', score: 1 },
      { id: 'dq4-4', type: 'choice', question: '否定祈使句：', options: ['Not run.', 'No run.', 'Don\'t run.'], answer: 'Don\'t run.', hint: '否定祈使句用Don\'t', score: 1 },
      { id: 'dq4-5', type: 'fill', question: 'She ____ reading. (is/are/am)', answer: 'is', hint: 'she用is', score: 1 }
    ]
  },
  {
    id: 'daily-5',
    type: 'daily',
    grade: 5,
    timeLimit: 5,
    passingScore: 4,
    questions: [
      { id: 'dq5-1', type: 'choice', question: 'I ____ when he came.', options: ['read', 'was reading', 'readed'], answer: 'was reading', hint: '过去进行时用was/were+动词ing', score: 1 },
      { id: 'dq5-2', type: 'fill', question: 'I know ____ he is happy. (that/what)', answer: 'that', hint: '宾语从句用that引导', score: 1 },
      { id: 'dq5-3', type: 'choice', question: 'The book ____ I bought is good.', options: ['who', 'which', 'what'], answer: 'which', hint: '指物用which', score: 1 },
      { id: 'dq5-4', type: 'choice', question: '选择正确的句子：', options: ['He said he will come.', 'He said he would come.', 'He said he comes.'], answer: 'He said he would come.', hint: '间接引语用would', score: 1 },
      { id: 'dq5-5', type: 'fill', question: 'The girl ____ is singing is my sister. (who/which)', answer: 'who', hint: '指人用who', score: 1 }
    ]
  },
  {
    id: 'daily-6',
    type: 'daily',
    grade: 6,
    timeLimit: 5,
    passingScore: 4,
    questions: [
      { id: 'dq6-1', type: 'choice', question: 'If it ____, we will stay.', options: ['rain', 'rains', 'will rain'], answer: 'rains', hint: '主将从现', score: 1 },
      { id: 'dq6-2', type: 'fill', question: 'The book ____ written by him. (is/was)', answer: 'was', hint: '被动语态用be+过去分词', score: 1 },
      { id: 'dq6-3', type: 'choice', question: 'The letter ____ sent.', options: ['is', 'has', 'has been'], answer: 'has been', hint: '现在完成时被动', score: 1 },
      { id: 'dq6-4', type: 'fill', question: 'I like ____ books. (read/reading)', answer: 'reading', hint: 'like后面用动词ing', score: 1 },
      { id: 'dq6-5', type: 'choice', question: 'She wants ____ to school.', options: ['go', 'to go', 'going'], answer: 'to go', hint: 'want后面用to do', score: 1 }
    ]
  }
];

export function getExercisesByGrade(grade: number): Exercise[] {
  switch (grade) {
    case 1:
      return grade1Exercises;
    case 2:
      return grade2Exercises;
    case 3:
      return grade3Exercises;
    case 4:
      return grade4Exercises;
    case 5:
      return grade5Exercises;
    case 6:
      return grade6Exercises;
    default:
      return [];
  }
}

export function getDailyExamByGrade(grade: number, day: number = 1): Exam | undefined {
  // 根据年级获取题库
  const exercises = getExercisesByGrade(grade);
  
  if (exercises.length === 0) {
    // 如果没有题库，返回默认测试
    return dailyExams.find(e => e.grade === grade);
  }
  
  // 每天选择5道题目，但根据天数确保每天题目不同
  const shuffled = [...exercises].sort(() => (day * 37 + Math.random()) % 100 - 50);
  const selectedQuestions = shuffled.slice(0, 5).map((ex, index) => ({
    id: `dq${grade}-${day}-${index + 1}`,
    type: ex.type as 'choice' | 'fill',
    question: ex.question,
    options: ex.options,
    answer: ex.answer,
    hint: ex.hint,
    score: 1
  }));
  
  return {
    id: `daily-${grade}-${day}`,
    type: 'daily',
    grade,
    timeLimit: 5,
    passingScore: 4,
    questions: selectedQuestions
  };
}
