export interface Word {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  rootAffix: {
    prefix: string;
    root: string;
    suffix: string;
    analysis: string;
  };
  level: number;
  category: string;
}

export interface GrammarTopic {
  id: string;
  name: string;
  description: string;
  examples: string[];
  rules: string[];
}

export interface Exercise {
  id: string;
  type: 'choice' | 'fill' | 'writing' | 'listening';
  question: string;
  options?: string[];
  answer: string;
  hint?: string;
}

export interface DailyPlan {
  date: string;
  grade: number;
  taskId: number;
  taskName: string;
  words: Word[];
  grammar?: GrammarTopic;
  exercises: Exercise[];
  completed: boolean;
  progress: number;
}

export interface ExamQuestion {
  id: string;
  type: 'choice' | 'fill' | 'writing' | 'listening';
  question: string;
  options?: string[];
  answer: string;
  hint?: string;
  score: number;
}

export interface Exam {
  id: string;
  type: 'daily' | 'weekly' | 'stage';
  grade: number;
  taskId?: number;
  questions: ExamQuestion[];
  timeLimit: number;
  passingScore: number;
}

export interface GradeProgress {
  grade: number;
  gradeName: string;
  emoji: string;
  status: 'completed' | 'in_progress' | 'locked';
  progress: number;
  tasks: TaskProgress[];
}

export interface TaskProgress {
  taskId: number;
  taskName: string;
  status: 'completed' | 'in_progress' | 'locked';
  progress: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface MagicHouseState {
  currentGrade: number;
  currentTask: number;
  dailyPlan: DailyPlan | null;
  gradeProgress: GradeProgress[];
  magicLeaves: number;
  totalWords: number;
  learnedWords: number;
  streakDays: number;
  achievements: Achievement[];
  completedExams: string[];
}
