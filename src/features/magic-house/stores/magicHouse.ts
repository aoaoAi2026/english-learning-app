import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { DailyPlan, GradeProgress, Achievement } from '../types';
import { getWordsByGrade } from '../data/wordGenerator';
import { getGrammarByGrade } from '../data/grammarData';
import { getExercisesByGrade, getDailyExamByGrade } from '../data/exerciseData';

export const useMagicHouseStore = defineStore('magicHouse', () => {
  const currentGrade = ref(1);
  const currentTask = ref(1);
  const dailyPlan = ref<DailyPlan | null>(null);
  const magicLeaves = ref(100);
  const totalWords = ref(1000);
  const learnedWords = ref(0);
  const streakDays = ref(7);
  const completedExams = ref<string[]>([]);
  const todayCompleted = ref(false);

  const gradeProgress = ref<GradeProgress[]>([
    { grade: 1, gradeName: '字母萌芽期', emoji: '🌱', status: 'completed', progress: 100, tasks: [
      { taskId: 1, taskName: '字母认知', status: 'completed', progress: 100 },
      { taskId: 2, taskName: '字母进阶', status: 'completed', progress: 100 },
      { taskId: 3, taskName: '字母收尾', status: 'completed', progress: 100 },
      { taskId: 4, taskName: '单词积累', status: 'completed', progress: 100 }
    ]},
    { grade: 2, gradeName: '音标幼苗期', emoji: '🌿', status: 'in_progress', progress: 65, tasks: [
      { taskId: 1, taskName: '短元音学习', status: 'completed', progress: 100 },
      { taskId: 2, taskName: '长元音学习', status: 'completed', progress: 100 },
      { taskId: 3, taskName: '辅音发音', status: 'in_progress', progress: 50 },
      { taskId: 4, taskName: '字母组合', status: 'locked', progress: 0 }
    ]},
    { grade: 3, gradeName: '单词小屋苗', emoji: '🌳', status: 'locked', progress: 0, tasks: [
      { taskId: 1, taskName: '基础词汇', status: 'locked', progress: 0 },
      { taskId: 2, taskName: '拓展词汇', status: 'locked', progress: 0 },
      { taskId: 3, taskName: '动词词汇', status: 'locked', progress: 0 },
      { taskId: 4, taskName: '综合巩固', status: 'locked', progress: 0 }
    ]},
    { grade: 4, gradeName: '句子森林', emoji: '🌲', status: 'locked', progress: 0, tasks: [
      { taskId: 1, taskName: '学校主题', status: 'locked', progress: 0 },
      { taskId: 2, taskName: '自然主题', status: 'locked', progress: 0 },
      { taskId: 3, taskName: '时间情感', status: 'locked', progress: 0 },
      { taskId: 4, taskName: '情景对话', status: 'locked', progress: 0 }
    ]},
    { grade: 5, gradeName: '语法城堡', emoji: '🏰', status: 'locked', progress: 0, tasks: [
      { taskId: 1, taskName: '名词与复数', status: 'locked', progress: 0 },
      { taskId: 2, taskName: '动词时态', status: 'locked', progress: 0 },
      { taskId: 3, taskName: '比较级', status: 'locked', progress: 0 },
      { taskId: 4, taskName: '从句学习', status: 'locked', progress: 0 }
    ]},
    { grade: 6, gradeName: '阅读花园', emoji: '🌸', status: 'locked', progress: 0, tasks: [
      { taskId: 1, taskName: '阅读基础', status: 'locked', progress: 0 },
      { taskId: 2, taskName: '科普阅读', status: 'locked', progress: 0 },
      { taskId: 3, taskName: '写作基础', status: 'locked', progress: 0 },
      { taskId: 4, taskName: '短文写作', status: 'locked', progress: 0 }
    ]}
  ]);

  const achievements = ref<Achievement[]>([
    { id: 'a1', name: '单词新手', description: '累计学习50个单词', icon: '🌟', unlocked: true, unlockedAt: '2024-01-15' },
    { id: 'a2', name: '单词学徒', description: '累计学习100个单词', icon: '📚', unlocked: true, unlockedAt: '2024-01-20' },
    { id: 'a3', name: '单词能手', description: '累计学习300个单词', icon: '💪', unlocked: false },
    { id: 'a4', name: '单词达人', description: '累计学习500个单词', icon: '🏆', unlocked: false },
    { id: 'a5', name: '单词大师', description: '累计学习800个单词', icon: '👑', unlocked: false },
    { id: 'a6', name: '单词王者', description: '累计学习1000个单词', icon: '👑', unlocked: false },
    { id: 'a7', name: '学习新星', description: '连续学习7天', icon: '⭐', unlocked: true, unlockedAt: '2024-01-21' },
    { id: 'a8', name: '学习达人', description: '连续学习30天', icon: '🔥', unlocked: false },
    { id: 'a9', name: '一年级毕业', description: '完成一年级学习', icon: '🎓', unlocked: true, unlockedAt: '2024-01-25' },
    { id: 'a10', name: '二年级毕业', description: '完成二年级学习', icon: '🎓', unlocked: false }
  ]);

  const currentGradeInfo = computed(() => {
    return gradeProgress.value.find(g => g.grade === currentGrade.value);
  });

  const currentTaskInfo = computed(() => {
    const grade = gradeProgress.value.find(g => g.grade === currentGrade.value);
    return grade?.tasks.find(t => t.taskId === currentTask.value);
  });

  const todayWords = computed(() => {
    const words = getWordsByGrade(currentGrade.value);
    const dailyCount = currentGrade.value <= 2 ? 3 : currentGrade.value <= 4 ? 5 : 8;
    return words.slice(0, dailyCount);
  });

  const todayGrammar = computed(() => {
    const grammarList = getGrammarByGrade(currentGrade.value);
    return grammarList[0];
  });

  const todayExercises = computed(() => {
    return getExercisesByGrade(currentGrade.value);
  });

  const todayExam = computed(() => {
    return getDailyExamByGrade(currentGrade.value);
  });

  const magicLevel = computed(() => {
    const total = magicLeaves.value;
    if (total >= 1000) return { name: '单词王者', level: 6 };
    if (total >= 800) return { name: '单词大师', level: 5 };
    if (total >= 500) return { name: '单词达人', level: 4 };
    if (total >= 300) return { name: '单词能手', level: 3 };
    if (total >= 100) return { name: '单词学徒', level: 2 };
    return { name: '单词新手', level: 1 };
  });

  function setCurrentGrade(grade: number) {
    currentGrade.value = grade;
  }

  function setCurrentTask(taskId: number) {
    currentTask.value = taskId;
  }

  function generateDailyPlan(): DailyPlan {
    const plan: DailyPlan = {
      date: new Date().toISOString().split('T')[0],
      grade: currentGrade.value,
      taskId: currentTask.value,
      taskName: currentTaskInfo.value?.taskName || '',
      words: todayWords.value,
      grammar: todayGrammar.value,
      exercises: todayExercises.value,
      completed: false,
      progress: 0
    };
    dailyPlan.value = plan;
    return plan;
  }

  function addMagicLeaves(amount: number) {
    magicLeaves.value += amount;
  }

  function addLearnedWords(count: number) {
    learnedWords.value += count;
    checkAchievements();
  }

  function incrementStreak() {
    streakDays.value++;
    checkAchievements();
  }

  function resetStreak() {
    streakDays.value = 0;
  }

  function markTodayCompleted() {
    todayCompleted.value = true;
    addMagicLeaves(25);
    incrementStreak();
    if (dailyPlan.value) {
      dailyPlan.value.completed = true;
      dailyPlan.value.progress = 100;
    }
  }

  function completeExam(examId: string, score: number, total: number) {
    if (!completedExams.value.includes(examId)) {
      completedExams.value.push(examId);
    }
    const percentage = (score / total) * 100;
    if (percentage >= 80) {
      addMagicLeaves(50);
    }
    checkAchievements();
  }

  function updateTaskProgress(taskId: number, progress: number) {
    const grade = gradeProgress.value.find(g => g.grade === currentGrade.value);
    if (grade) {
      const task = grade.tasks.find(t => t.taskId === taskId);
      if (task) {
        task.progress = progress;
        task.status = progress === 100 ? 'completed' : progress > 0 ? 'in_progress' : 'locked';
        updateGradeProgress();
      }
    }
  }

  function updateGradeProgress() {
    const grade = gradeProgress.value.find(g => g.grade === currentGrade.value);
    if (grade) {
      const completedTasks = grade.tasks.filter(t => t.status === 'completed').length;
      grade.progress = Math.round((completedTasks / grade.tasks.length) * 100);
      if (grade.progress === 100) {
        grade.status = 'completed';
        unlockNextGrade();
      }
    }
  }

  function unlockNextGrade() {
    const nextGrade = gradeProgress.value.find(g => g.grade === currentGrade.value + 1);
    if (nextGrade && nextGrade.status === 'locked') {
      nextGrade.status = 'in_progress';
      nextGrade.tasks[0].status = 'in_progress';
    }
  }

  function checkAchievements() {
    achievements.value.forEach(a => {
      if (!a.unlocked) {
        if (a.id === 'a3' && learnedWords.value >= 300) a.unlocked = true;
        if (a.id === 'a4' && learnedWords.value >= 500) a.unlocked = true;
        if (a.id === 'a5' && learnedWords.value >= 800) a.unlocked = true;
        if (a.id === 'a6' && learnedWords.value >= 1000) a.unlocked = true;
        if (a.id === 'a8' && streakDays.value >= 30) a.unlocked = true;
        if (a.id === 'a10' && gradeProgress.value[1].status === 'completed') a.unlocked = true;
      }
    });
  }

  function signIn(): { leaves: number; streak: number } {
    if (!todayCompleted.value) {
      addMagicLeaves(5);
    }
    return { leaves: magicLeaves.value, streak: streakDays.value };
  }

  return {
    currentGrade,
    currentTask,
    dailyPlan,
    gradeProgress,
    magicLeaves,
    totalWords,
    learnedWords,
    streakDays,
    achievements,
    completedExams,
    todayCompleted,
    currentGradeInfo,
    currentTaskInfo,
    todayWords,
    todayGrammar,
    todayExercises,
    todayExam,
    magicLevel,
    setCurrentGrade,
    setCurrentTask,
    generateDailyPlan,
    addMagicLeaves,
    addLearnedWords,
    incrementStreak,
    resetStreak,
    markTodayCompleted,
    completeExam,
    updateTaskProgress,
    updateGradeProgress,
    unlockNextGrade,
    checkAchievements,
    signIn
  };
});
