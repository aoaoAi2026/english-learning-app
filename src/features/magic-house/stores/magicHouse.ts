import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import type { DailyPlan, GradeProgress, Achievement, Word } from '../types';
import { getWordsByGrade } from '../data/wordGenerator';
import { getGrammarByGrade } from '../data/grammarData';
import { getExercisesByGrade, getDailyExamByGrade } from '../data/exerciseData';

// localStorage key
const STORAGE_KEY = 'magicHouseData';

// 从 localStorage 加载数据
function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to load magic house data:', error);
  }
  return null;
}

// 保存数据到 localStorage
function saveToStorage(data: any) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save magic house data:', error);
  }
}

export const useMagicHouseStore = defineStore('magicHouse', () => {
  const savedData = loadFromStorage();
  
  const currentGrade = ref(savedData?.currentGrade ?? 1);
  const currentTask = ref(savedData?.currentTask ?? 1);
  const currentDay = ref(savedData?.currentDay ?? 1);
  const dailyPlan = ref<DailyPlan | null>(null);
  const magicLeaves = ref(savedData?.magicLeaves ?? 100);
  const totalLeavesEarned = ref(savedData?.totalLeavesEarned ?? 100); // 累计获得的叶子
  const totalWords = ref(savedData?.totalWords ?? 1000);
  const learnedWords = ref(savedData?.learnedWords ?? 0);
  const streakDays = ref(savedData?.streakDays ?? 7);
  const completedExams = ref<string[]>(savedData?.completedExams ?? []);
  const totalExamsCompleted = ref(savedData?.totalExamsCompleted ?? 0); // 完成的测试次数
  const perfectScoreCount = ref(savedData?.perfectScoreCount ?? 0); // 满分次数
  const todayCompleted = ref(savedData?.todayCompleted ?? false);
  const hasSignedIn = ref(savedData?.hasSignedIn ?? false);
  const reviewedWords = ref<Word[]>(savedData?.reviewedWords ?? []);
  const learnedToday = ref<Word[]>(savedData?.learnedToday ?? []);
  const dailyProgress = ref(savedData?.dailyProgress ?? {
    signIn: false,
    review: false,
    learn: false,
    listen: false,
    spell: false,
    game: false,
    exam: false
  });

  const gradeProgress = ref<GradeProgress[]>([
    { grade: 1, gradeName: '字母萌芽期', emoji: '🌱', status: 'in_progress', progress: 0, tasks: [
      { taskId: 1, taskName: '字母认知', status: 'in_progress', progress: 0 },
      { taskId: 2, taskName: '字母进阶', status: 'in_progress', progress: 0 },
      { taskId: 3, taskName: '字母收尾', status: 'in_progress', progress: 0 },
      { taskId: 4, taskName: '单词积累', status: 'in_progress', progress: 0 }
    ]},
    { grade: 2, gradeName: '音标幼苗期', emoji: '🌿', status: 'in_progress', progress: 0, tasks: [
      { taskId: 1, taskName: '短元音学习', status: 'in_progress', progress: 0 },
      { taskId: 2, taskName: '长元音学习', status: 'in_progress', progress: 0 },
      { taskId: 3, taskName: '辅音发音', status: 'in_progress', progress: 0 },
      { taskId: 4, taskName: '字母组合', status: 'in_progress', progress: 0 }
    ]},
    { grade: 3, gradeName: '单词小屋苗', emoji: '🌳', status: 'in_progress', progress: 0, tasks: [
      { taskId: 1, taskName: '基础词汇', status: 'in_progress', progress: 0 },
      { taskId: 2, taskName: '拓展词汇', status: 'in_progress', progress: 0 },
      { taskId: 3, taskName: '动词词汇', status: 'in_progress', progress: 0 },
      { taskId: 4, taskName: '综合巩固', status: 'in_progress', progress: 0 }
    ]},
    { grade: 4, gradeName: '句子森林', emoji: '🌲', status: 'in_progress', progress: 0, tasks: [
      { taskId: 1, taskName: '学校主题', status: 'in_progress', progress: 0 },
      { taskId: 2, taskName: '自然主题', status: 'in_progress', progress: 0 },
      { taskId: 3, taskName: '时间情感', status: 'in_progress', progress: 0 },
      { taskId: 4, taskName: '情景对话', status: 'in_progress', progress: 0 }
    ]},
    { grade: 5, gradeName: '语法城堡', emoji: '🏰', status: 'in_progress', progress: 0, tasks: [
      { taskId: 1, taskName: '名词与复数', status: 'in_progress', progress: 0 },
      { taskId: 2, taskName: '动词时态', status: 'in_progress', progress: 0 },
      { taskId: 3, taskName: '比较级', status: 'in_progress', progress: 0 },
      { taskId: 4, taskName: '从句学习', status: 'in_progress', progress: 0 }
    ]},
    { grade: 6, gradeName: '阅读花园', emoji: '🌸', status: 'in_progress', progress: 0, tasks: [
      { taskId: 1, taskName: '阅读基础', status: 'in_progress', progress: 0 },
      { taskId: 2, taskName: '科普阅读', status: 'in_progress', progress: 0 },
      { taskId: 3, taskName: '写作基础', status: 'in_progress', progress: 0 },
      { taskId: 4, taskName: '短文写作', status: 'in_progress', progress: 0 }
    ]}
  ]);

  const achievements = ref<Achievement[]>(savedData?.achievements ?? [
    // 单词学习成就 (a系列)
    { id: 'a1', name: '单词新手', description: '累计学习50个单词', icon: '🌟', unlocked: false },
    { id: 'a2', name: '单词学徒', description: '累计学习100个单词', icon: '📚', unlocked: false },
    { id: 'a3', name: '单词能手', description: '累计学习300个单词', icon: '💪', unlocked: false },
    { id: 'a4', name: '单词达人', description: '累计学习500个单词', icon: '🏆', unlocked: false },
    { id: 'a5', name: '单词大师', description: '累计学习800个单词', icon: '👑', unlocked: false },
    { id: 'a6', name: '单词王者', description: '累计学习1000个单词', icon: '👑', unlocked: false },
    { id: 'a7', name: '词汇富翁', description: '累计学习1500个单词', icon: '💰', unlocked: false },
    { id: 'a8', name: '词汇巨匠', description: '累计学习2000个单词', icon: '💎', unlocked: false },
    
    // 连续学习成就 (b系列)
    { id: 'b1', name: '学习新星', description: '连续学习3天', icon: '⭐', unlocked: false },
    { id: 'b2', name: '学习坚持者', description: '连续学习7天', icon: '🔥', unlocked: false },
    { id: 'b3', name: '学习达人', description: '连续学习14天', icon: '🎯', unlocked: false },
    { id: 'b4', name: '学习专家', description: '连续学习30天', icon: '🏅', unlocked: false },
    { id: 'b5', name: '学习大师', description: '连续学习60天', icon: '🎖️', unlocked: false },
    { id: 'b6', name: '学习传奇', description: '连续学习100天', icon: '🌟', unlocked: false },
    
    // 年级毕业成就 (c系列)
    { id: 'c1', name: '一年级毕业', description: '完成一年级全部学习', icon: '🎓', unlocked: false },
    { id: 'c2', name: '二年级毕业', description: '完成二年级全部学习', icon: '🎓', unlocked: false },
    { id: 'c3', name: '三年级毕业', description: '完成三年级全部学习', icon: '🎓', unlocked: false },
    { id: 'c4', name: '四年级毕业', description: '完成四年级全部学习', icon: '🎓', unlocked: false },
    { id: 'c5', name: '五年级毕业', description: '完成五年级全部学习', icon: '🎓', unlocked: false },
    { id: 'c6', name: '六年级毕业', description: '完成六年级全部学习', icon: '🎓', unlocked: false },
    { id: 'c7', name: '小学毕业', description: '完成全部年级学习', icon: '🏆', unlocked: false },
    
    // 测试成就 (d系列)
    { id: 'd1', name: '测试新手', description: '完成10次测试', icon: '📝', unlocked: false },
    { id: 'd2', name: '测试达人', description: '完成50次测试', icon: '📝', unlocked: false },
    { id: 'd3', name: '满分学霸', description: '获得10次满分', icon: '💯', unlocked: false },
    { id: 'd4', name: '满分王者', description: '获得50次满分', icon: '💯', unlocked: false },
    
    // 特殊成就 (e系列)
    { id: 'e1', name: '早起鸟', description: '在早上6-8点完成学习', icon: '🐦', unlocked: false },
    { id: 'e2', name: '夜猫子', description: '在晚上20-22点完成学习', icon: '🦉', unlocked: false },
    { id: 'e3', name: '周末学霸', description: '周末完成学习任务', icon: '📅', unlocked: false },
    { id: 'e4', name: '魔法屋探索者', description: '解锁所有年级', icon: '🗺️', unlocked: false },
    
    // 叶子成就 (f系列)
    { id: 'f1', name: '叶子收集者', description: '累计获得100片魔法叶', icon: '🍃', unlocked: false },
    { id: 'f2', name: '叶子富翁', description: '累计获得500片魔法叶', icon: '🍃', unlocked: false },
    { id: 'f3', name: '叶子大亨', description: '累计获得1000片魔法叶', icon: '🍃', unlocked: false }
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
    const dailyCount = getDailyWordCount(currentGrade.value);
    const startIndex = (currentDay.value - 1) * dailyCount;
    const result: typeof words = [];
    
    for (let i = 0; i < dailyCount; i++) {
      const idx = (startIndex + i) % words.length;
      if (words[idx]) {
        result.push(words[idx]);
      }
    }
    
    return result;
  });

  const reviewWords = computed(() => {
    const allWords = getWordsByGrade(currentGrade.value);
    const learnedIndices = learnedToday.value.map(w => allWords.findIndex(w2 => w2.id === w.id)).filter(i => i >= 0);
    const reviewIndices: number[] = [];
    learnedIndices.forEach(idx => {
      if (idx > 0 && !reviewIndices.includes(idx - 1)) reviewIndices.push(idx - 1);
      if (idx > 1 && !reviewIndices.includes(idx - 2)) reviewIndices.push(idx - 2);
    });
    return reviewIndices.slice(0, 8).map(i => allWords[i]).filter(Boolean);
  });

  function getDailyWordCount(grade: number): number {
    switch (grade) {
      case 1: return 5;
      case 2: return 4;
      case 3: return 5;
      case 4: return 6;
      case 5: return 8;
      case 6: return 5;
      default: return 5;
    }
  }

  const todayGrammar = computed(() => {
    const grammarList = getGrammarByGrade(currentGrade.value);
    return grammarList[0];
  });

  const todayExercises = computed(() => {
    return getExercisesByGrade(currentGrade.value);
  });

  const todayExam = computed(() => {
    return getDailyExamByGrade(currentGrade.value, currentDay.value);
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

  function setCurrentDay(day: number) {
    currentDay.value = day;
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
    totalLeavesEarned.value += amount;
    checkAchievements();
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
    const now = new Date();
    const hour = now.getHours();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 6 = Saturday
    
    achievements.value.forEach(a => {
      if (!a.unlocked) {
        // 单词学习成就
        if (a.id === 'a1' && learnedWords.value >= 50) a.unlocked = true;
        if (a.id === 'a2' && learnedWords.value >= 100) a.unlocked = true;
        if (a.id === 'a3' && learnedWords.value >= 300) a.unlocked = true;
        if (a.id === 'a4' && learnedWords.value >= 500) a.unlocked = true;
        if (a.id === 'a5' && learnedWords.value >= 800) a.unlocked = true;
        if (a.id === 'a6' && learnedWords.value >= 1000) a.unlocked = true;
        if (a.id === 'a7' && learnedWords.value >= 1500) a.unlocked = true;
        if (a.id === 'a8' && learnedWords.value >= 2000) a.unlocked = true;
        
        // 连续学习成就
        if (a.id === 'b1' && streakDays.value >= 3) a.unlocked = true;
        if (a.id === 'b2' && streakDays.value >= 7) a.unlocked = true;
        if (a.id === 'b3' && streakDays.value >= 14) a.unlocked = true;
        if (a.id === 'b4' && streakDays.value >= 30) a.unlocked = true;
        if (a.id === 'b5' && streakDays.value >= 60) a.unlocked = true;
        if (a.id === 'b6' && streakDays.value >= 100) a.unlocked = true;
        
        // 年级毕业成就
        if (a.id === 'c1' && gradeProgress.value[0]?.status === 'completed') a.unlocked = true;
        if (a.id === 'c2' && gradeProgress.value[1]?.status === 'completed') a.unlocked = true;
        if (a.id === 'c3' && gradeProgress.value[2]?.status === 'completed') a.unlocked = true;
        if (a.id === 'c4' && gradeProgress.value[3]?.status === 'completed') a.unlocked = true;
        if (a.id === 'c5' && gradeProgress.value[4]?.status === 'completed') a.unlocked = true;
        if (a.id === 'c6' && gradeProgress.value[5]?.status === 'completed') a.unlocked = true;
        if (a.id === 'c7' && gradeProgress.value.every(g => g.status === 'completed')) a.unlocked = true;
        
        // 测试成就
        if (a.id === 'd1' && totalExamsCompleted.value >= 10) a.unlocked = true;
        if (a.id === 'd2' && totalExamsCompleted.value >= 50) a.unlocked = true;
        if (a.id === 'd3' && perfectScoreCount.value >= 10) a.unlocked = true;
        if (a.id === 'd4' && perfectScoreCount.value >= 50) a.unlocked = true;
        
        // 特殊成就
        if (a.id === 'e1' && hour >= 6 && hour <= 8 && todayCompleted.value) a.unlocked = true;
        if (a.id === 'e2' && hour >= 20 && hour <= 22 && todayCompleted.value) a.unlocked = true;
        if (a.id === 'e3' && (dayOfWeek === 0 || dayOfWeek === 6) && todayCompleted.value) a.unlocked = true;
        if (a.id === 'e4' && gradeProgress.value.every(g => g.status !== 'locked')) a.unlocked = true;
        
        // 叶子成就
        if (a.id === 'f1' && totalLeavesEarned.value >= 100) a.unlocked = true;
        if (a.id === 'f2' && totalLeavesEarned.value >= 500) a.unlocked = true;
        if (a.id === 'f3' && totalLeavesEarned.value >= 1000) a.unlocked = true;
      }
    });
  }

  function signIn(): { leaves: number; streak: number } {
    if (!hasSignedIn.value) {
      hasSignedIn.value = true;
      dailyProgress.value.signIn = true;
      addMagicLeaves(5);
    }
    return { leaves: magicLeaves.value, streak: streakDays.value };
  }

  function markReviewCompleted() {
    dailyProgress.value.review = true;
  }

  function markLearnCompleted() {
    dailyProgress.value.learn = true;
  }

  function markListenCompleted() {
    dailyProgress.value.listen = true;
  }

  function markSpellCompleted() {
    dailyProgress.value.spell = true;
  }

  function markGameCompleted() {
    dailyProgress.value.game = true;
  }

  function markExamCompleted() {
    dailyProgress.value.exam = true;
  }

  function addLearnedToday(word: Word) {
    if (!learnedToday.value.find(w => w.id === word.id)) {
      learnedToday.value.push(word);
      addLearnedWords(1);
    }
  }

  function addReviewedToday(word: Word) {
    if (!reviewedWords.value.find(w => w.id === word.id)) {
      reviewedWords.value.push(word);
    }
  }

  function resetDailyProgress() {
    dailyProgress.value = {
      signIn: false,
      review: false,
      learn: false,
      listen: false,
      spell: false,
      game: false,
      exam: false
    };
    learnedToday.value = [];
    reviewedWords.value = [];
    hasSignedIn.value = false;
    todayCompleted.value = false;
  }

  return {
    currentGrade,
    currentTask,
    currentDay,
    dailyPlan,
    gradeProgress,
    magicLeaves,
    totalLeavesEarned,
    totalWords,
    learnedWords,
    streakDays,
    achievements,
    completedExams,
    totalExamsCompleted,
    perfectScoreCount,
    todayCompleted,
    hasSignedIn,
    dailyProgress,
    reviewedWords,
    learnedToday,
    currentGradeInfo,
    currentTaskInfo,
    todayWords,
    todayGrammar,
    todayExercises,
    todayExam,
    reviewWords,
    magicLevel,
    setCurrentGrade,
    setCurrentTask,
    setCurrentDay,
    generateDailyPlan,
    addMagicLeaves,
    addLearnedWords,
    incrementStreak,
    resetStreak,
    markTodayCompleted,
    completeExam,
    updateTaskProgress,
    signIn,
    markReviewCompleted,
    markLearnCompleted,
    markListenCompleted,
    markSpellCompleted,
    markGameCompleted,
    markExamCompleted,
    addLearnedToday,
    addReviewedToday,
    resetDailyProgress,
    updateGradeProgress,
    unlockNextGrade,
    checkAchievements,
    getDailyWordCount
  };
  
  // 自动保存数据到 localStorage
  watch(
    [
      currentGrade,
      currentTask,
      currentDay,
      magicLeaves,
      totalLeavesEarned,
      totalWords,
      learnedWords,
      streakDays,
      completedExams,
      totalExamsCompleted,
      perfectScoreCount,
      todayCompleted,
      hasSignedIn,
      dailyProgress,
      reviewedWords,
      learnedToday,
      achievements
    ],
    () => {
      saveToStorage({
        currentGrade: currentGrade.value,
        currentTask: currentTask.value,
        currentDay: currentDay.value,
        magicLeaves: magicLeaves.value,
        totalLeavesEarned: totalLeavesEarned.value,
        totalWords: totalWords.value,
        learnedWords: learnedWords.value,
        streakDays: streakDays.value,
        completedExams: completedExams.value,
        totalExamsCompleted: totalExamsCompleted.value,
        perfectScoreCount: perfectScoreCount.value,
        todayCompleted: todayCompleted.value,
        hasSignedIn: hasSignedIn.value,
        dailyProgress: dailyProgress.value,
        reviewedWords: reviewedWords.value,
        learnedToday: learnedToday.value,
        achievements: achievements.value
      });
    },
    { deep: true }
  );
});
