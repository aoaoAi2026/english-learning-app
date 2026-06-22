<template>
  <div class="learning-tree-container">
    <div class="tree-header">
      <h1 class="tree-title">🎄 魔法成长树</h1>
      <div class="tree-stats">
        <span class="stat-item">⭐ 魔法树叶: {{ magicLeaves }}</span>
        <span class="stat-item">📚 连续学习: 7天</span>
      </div>
    </div>

    <div class="tree-content">
      <!-- 左侧任务列表 -->
      <div class="tasks-sidebar">
        <div class="level-card current">
          <div class="level-icon">{{ grade1Data.icon }}</div>
          <div class="level-info">
            <div class="level-name">{{ grade1Data.name }}</div>
            <div class="level-desc">{{ grade1Data.desc }}</div>
          </div>
          <div class="level-progress-bar">
            <div class="level-progress-fill" :style="{ width: grade1Data.progress + '%' }"></div>
          </div>
          <p class="level-desc-full">{{ grade1Data.description }}</p>
          <div class="detail-progress">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: grade1Data.progress + '%' }"></div>
            </div>
            <span class="progress-text">进度: {{ completedTaskCount }}/{{ grade1Data.tasks.length }}</span>
          </div>
        </div>

        <div class="tasks-section">
          <h3>📋 学习任务</h3>
          <div
            v-for="task in grade1Data.tasks"
            :key="task.id"
            :class="['task-item', task.status, { active: currentTask?.id === task.id }]"
            @click="handleTaskClick(task)"
          >
            <span class="task-icon">{{ getTaskIcon(task.status) }}</span>
            <div class="task-info">
              <div class="task-name">{{ task.name }}</div>
              <div class="task-desc">{{ task.description }}</div>
            </div>
            <span v-if="task.status === 'available'" class="task-action">🎮</span>
            <span v-else-if="task.status === 'completed'" class="task-action review">📖</span>
            <span v-else class="task-locked">🔒</span>
          </div>
        </div>
      </div>

      <!-- 右侧学习内容 -->
      <div class="learn-main">
        <div v-if="currentTask" class="learn-panel">
          <div class="learn-header">
            <h2>📚 {{ currentTask?.name }}</h2>
            <span class="learned-badge" v-if="isLearned(currentLetterIndex)">✅ 已学习</span>
          </div>
          <div class="learn-progress">
            <div class="progress-info">
              <span>学习进度: {{ currentLetterIndex + 1 }} / {{ contentTotal }}</span>
              <span class="learned-count">✅ 已学习: {{ learnedItems.length }} / {{ contentTotal }}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: ((currentLetterIndex + 1) / contentTotal * 100) + '%' }"></div>
              <div class="learned-fill" :style="{ width: (learnedItems.length / contentTotal * 100) + '%' }"></div>
            </div>
          </div>
          <div class="learn-content">
          <!-- Task 1: 认识字母 A-Z -->
          <!-- Task 2: 字母发音练习 -->
          <div v-if="isTask1 || isTask2" class="letter-card">
            <div class="letter-main">
              <span class="letter-char">{{ currentLetter?.letter }}</span>
              <span class="letter-phonetic">{{ currentLetter?.namePronunciation }}</span>
            </div>
            <div class="letter-info">
              <div class="info-item">
                <span class="info-label">音标:</span>
                <span class="info-value">{{ currentLetter?.phonetic }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">口型:</span>
                <span class="info-value">{{ currentLetter?.mouthShape }}</span>
              </div>
              <div v-if="isTask2" class="info-item">
                <span class="info-label">类型:</span>
                <span class="info-value">{{ VOWEL_LETTERS.includes(currentLetter?.letter || '') ? '元音' : '辅音' }}</span>
              </div>
            </div>
            <div class="letter-words">
              <div class="word-item" v-for="(word, index) in currentLetter?.words" :key="index" @click="playWordSound(word.word)">
                <span class="word-emoji">{{ word.emoji }}</span>
                <span class="word-text">{{ word.word }}</span>
                <span class="word-phonetic">{{ word.phonetic }}</span>
                <span class="word-meaning">{{ word.meaning }}</span>
                <span class="word-play">🔊</span>
              </div>
            </div>
            <div class="letter-examples" v-if="currentLetter?.examples">
              <p class="examples-label">📖 例句:</p>
              <p v-for="(example, index) in currentLetter.examples" :key="index" class="example-text" @click="playSentenceSound(example)">{{ example }} 🔊</p>
            </div>
          </div>

          <!-- Task 3: 字母书写练习 -->
          <div v-if="isTask3" class="letter-card">
            <div class="letter-main">
              <span class="letter-char-large">{{ letterDataList[currentLetterIndex % letterDataList.length]?.letter }}</span>
            </div>
            <div class="letter-info">
              <div class="info-item">
                <span class="info-label">大写:</span>
                <span class="info-value">{{ letterDataList[currentLetterIndex % letterDataList.length]?.letter }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">小写:</span>
                <span class="info-value">{{ letterDataList[currentLetterIndex % letterDataList.length]?.letter.toLowerCase() }}</span>
              </div>
            </div>
            <div class="letter-words">
              <div class="word-item">
                <span class="word-emoji">✏️</span>
                <span class="word-text">书写顺序: 从上到下, 从左到右</span>
              </div>
              <div class="word-item">
                <span class="word-emoji">📝</span>
                <span class="word-text">练习: 多写几遍加深记忆</span>
              </div>
            </div>
          </div>

          <!-- Task 4: 简单单词认读 (按字母分组) -->
          <div v-if="isTask4" class="letter-card">
            <div class="letter-main">
              <span class="letter-char-large">{{ currentGroupLetter }}</span>
              <span class="word-text-large">字母 {{ currentGroupLetter }} 的单词</span>
            </div>
            <div class="letter-words-group">
              <div
                v-for="(word, wIndex) in currentGroupWords"
                :key="wIndex"
                class="word-item-large"
                @click="playWordSound(word.word)"
              >
                <span class="word-emoji-large">{{ word.emoji }}</span>
                <div class="word-details">
                  <div class="word-text-large">{{ word.word }}</div>
                  <div class="word-phonetic-small">{{ word.phonetic }}</div>
                  <div class="word-meaning-small">{{ word.meaning }}</div>
                </div>
                <span class="word-play-icon">🔊</span>
              </div>
            </div>
            <div class="learn-tip">
              💡 提示：本组有 {{ currentGroupWords.length }} 个单词，点击单词可以听发音
            </div>
          </div>
          </div>
          <div class="learn-actions">
            <button class="action-btn primary" @click="playCurrentSound">🔊 听发音</button>
            <button v-if="currentLetterIndex > 0" class="action-btn secondary" @click="prevLetter">
              ⬅️ 上一个
            </button>
            <button v-if="currentLetterIndex < contentTotal - 1" class="action-btn secondary" @click="nextLetter">
              ➡️ 下一个
            </button>
            <button v-else class="action-btn success" @click="startExam">
              🎯 开始考试
            </button>
          </div>
        </div>
        <div v-else class="welcome-panel">
          <div class="welcome-icon">📚</div>
          <h2>选择一个任务开始学习</h2>
          <p>从左侧选择一个学习任务，开始你的英语学习之旅！</p>
        </div>
      </div>
    </div>

    <div v-if="showExamModal" class="modal-overlay">
      <div class="exam-modal">
        <div class="modal-header">
          <h2>🎯 {{ examTitle }}</h2>
          <button class="close-btn" @click="confirmCloseExam">✕</button>
        </div>
        <div class="exam-progress">
          <span>第 {{ currentQuestionIndex + 1 }} / {{ examQuestions.length }} 题</span>
          <span class="exam-score">得分: {{ examScore }}/{{ examQuestions.length * 10 }}</span>
        </div>
        <div class="exam-content">
          <div class="question-area">
            <p class="question-text">{{ currentQuestion?.question }}</p>
            <button v-if="currentQuestion?.type === 'listen'" class="question-play-btn" @click="playQuestionSound">
              🔊 播放发音
            </button>
            <p v-if="showHint" class="question-hint">💡 {{ currentQuestion?.hint }}</p>
          </div>
          <div class="options-area">
            <button
              v-for="(option, index) in currentQuestion?.options"
              :key="index"
              :class="['option-btn', getOptionClass(option)]"
              @click="selectAnswer(option)"
              :disabled="answered"
            >
              {{ option }}
            </button>
          </div>
          <div v-if="answered" class="answer-feedback">
            <p :class="isCorrect ? 'feedback-correct' : 'feedback-wrong'">
              {{ isCorrect ? '✅ 回答正确！' : '❌ 回答错误！正确答案是: ' + currentQuestion?.correctAnswer }}
            </p>
            <button class="action-btn primary" @click="nextQuestion">
              {{ currentQuestionIndex < examQuestions.length - 1 ? '➡️ 下一题' : '🏆 查看结果' }}
            </button>
          </div>
        </div>
        <div v-if="!answered" class="exam-hint-btn">
          <button class="hint-btn" @click="showHint = true">💡 显示提示</button>
        </div>
      </div>
    </div>

    <div v-if="showResultModal" class="modal-overlay">
      <div class="result-modal">
        <div class="result-icon">{{ isExamPassed ? '🏆' : '😢' }}</div>
        <h2>{{ isExamPassed ? '🎉 恭喜通过！' : '💪 继续加油！' }}</h2>
        <div class="result-score">
          <p>📊 考试成绩: {{ examScore }}/{{ examQuestions.length * 10 }}</p>
          <p class="score-stars">{{ getStars(examScore) }}</p>
          <p v-if="isExamPassed">用时: {{ examTime }} 秒</p>
        </div>
        <div v-if="isExamPassed" class="result-reward">
          <p>🔓 解锁新任务：{{ nextTaskName }}</p>
          <p>🌟 获得奖励：魔法树叶 +5</p>
        </div>
        <div v-else class="result-tips">
          <p>需要 {{ grade1Data.tasks[0].requiredScore }} 分才能解锁下一关</p>
          <p>📖 复习建议：重点复习字母 F, J, Q, X</p>
        </div>
        <div class="result-actions">
          <button v-if="isExamPassed" class="action-btn success" @click="handleExamPass">
            🎊 继续学习
          </button>
          <button v-else class="action-btn primary" @click="restartExam">
            🔄 重新考试
          </button>
          <button class="action-btn secondary" @click="backToLearning">
            📚 返回学习
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { grade1Data, letterDataList, task1ExamQuestions, task2ExamQuestions, task3ExamQuestions, task4ExamQuestions, taskWordLists, type Task } from './data/grade1Data';

const VOWEL_LETTERS = ['A', 'E', 'I', 'O', 'U'];

const magicLeaves = ref(0);
const showLevelDetail = ref(false);
const showLearnModal = ref(false);
const showExamModal = ref(false);
const showResultModal = ref(false);

const currentTask = ref<Task | null>(null);
const currentLetterIndex = ref(0);
const examQuestions = ref<any[]>([]); // 考试题目
const currentQuestionIndex = ref(0);
const examScore = ref(0);
const selectedAnswer = ref('');
const answered = ref(false);
const isCorrect = ref(false);
const showHint = ref(false);
const examStartTime = ref(0);
const examTime = ref(0);

const isTask1 = computed(() => currentTask.value?.id === 1);
const isTask2 = computed(() => currentTask.value?.id === 2);
const isTask3 = computed(() => currentTask.value?.id === 3);
const isTask4 = computed(() => currentTask.value?.id === 4);

const letterData = computed(() => {
  if (isTask1.value) return letterDataList;
  if (isTask2.value) return letterDataList.filter(l => VOWEL_LETTERS.includes(l.letter));
  return letterDataList;
});

const currentLetter = computed(() => letterData.value[currentLetterIndex.value]);

// Task 4: 使用完整的单词数据，按字母分组
const wordGroups = computed(() => {
  if (isTask4.value && taskWordLists[4]) {
    const wordsByLetter: Record<string, typeof taskWordLists[4]> = {};
    taskWordLists[4].forEach(word => {
      const firstLetter = word.word.charAt(0).toUpperCase();
      if (!wordsByLetter[firstLetter]) {
        wordsByLetter[firstLetter] = [];
      }
      wordsByLetter[firstLetter].push(word);
    });
    return Object.entries(wordsByLetter).map(([letter, words]) => ({
      letter,
      words
    }));
  }
  return letterDataList.map(l => ({
    letter: l.letter,
    words: l.words
  })).filter(g => g.words.length > 0);
});

const currentWord = computed(() => {
  if (isTask4.value) {
    const group = wordGroups.value[currentLetterIndex.value];
    return group ? group.words[0] : null;
  }
  return null;
});

const currentGroupWords = computed(() => {
  if (isTask4.value) {
    const group = wordGroups.value[currentLetterIndex.value];
    return group ? group.words : [];
  }
  return [];
});

const currentGroupLetter = computed(() => {
  if (isTask4.value) {
    return wordGroups.value[currentLetterIndex.value]?.letter || '';
  }
  return '';
});

const contentTotal = computed(() => {
  if (isTask4.value) return wordGroups.value.length;
  return letterData.value.length;
});

// 已学习的字母/单词索引数组
const learnedItems = ref<number[]>([]);

// 判断当前项是否已学习
const isLearned = (index: number) => learnedItems.value.includes(index);

// 标记当前项为已学习
const markCurrentAsLearned = () => {
  const idx = currentLetterIndex.value;
  if (!learnedItems.value.includes(idx)) {
    learnedItems.value.push(idx);
  }
};

const currentQuestion = computed(() => examQuestions.value[currentQuestionIndex.value]);
const isExamPassed = computed(() => examScore.value >= (currentTask.value?.requiredScore || 70));
const nextTaskName = computed(() => {
  const taskIndex = grade1Data.tasks.findIndex(t => t.id === currentTask.value?.id);
  if (taskIndex < grade1Data.tasks.length - 1) {
    return grade1Data.tasks[taskIndex + 1].name;
  }
  return 'Grade 2';
});
const completedTaskCount = computed(() => grade1Data.tasks.filter(t => t.status === 'completed').length);
const examTitle = computed(() => `${currentTask.value?.name} - 考试`);

const getTaskIcon = (status: string) => {
  switch (status) {
    case 'completed': return '✅';
    case 'available': return '⏯️';
    default: return '🔒';
  }
};

const handleTaskClick = (task: Task) => {
  if (task.status === 'available' || task.status === 'completed') {
    currentTask.value = task;
    currentLetterIndex.value = 0;
    showLevelDetail.value = false;
    showLearnModal.value = true;
  }
};

const playCurrentSound = () => {
  if ('speechSynthesis' in window) {
    let text = '';
    if (isTask1.value || isTask2.value || isTask3.value) {
      const letter = currentLetter.value?.letter || '';
      text = letter;
    } else if (isTask4.value) {
      text = currentWord.value?.word || '';
    }
    if (text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.7;
      utterance.pitch = 1.1;
      utterance.volume = 1;
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    }
  }
};

const playWordSound = (word: string) => {
  if ('speechSynthesis' in window && word) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.75;
    utterance.pitch = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
  }
};

const playSentenceSound = (sentence: string) => {
  if ('speechSynthesis' in window && sentence) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
  }
};

const playQuestionSound = () => {
  if ('speechSynthesis' in window && currentQuestion.value) {
    speechSynthesis.cancel();
    const answer = currentQuestion.value.correctAnswer;
    const utterance = new SpeechSynthesisUtterance(answer);
    utterance.lang = 'en-US';
    utterance.rate = 0.7;
    utterance.pitch = 1.1;
    utterance.volume = 1;
    speechSynthesis.speak(utterance);
    setTimeout(() => {
      const utterance2 = new SpeechSynthesisUtterance(answer);
      utterance2.lang = 'en-US';
      utterance2.rate = 0.7;
      utterance2.pitch = 1.1;
      utterance2.volume = 1;
      speechSynthesis.speak(utterance2);
    }, 800);
  }
};

const confirmCloseExam = () => {
  if (confirm('确定要退出考试吗？进度将不会保存')) {
    closeExamModal();
  }
};

const closeExamModal = () => {
  showExamModal.value = false;
};

const nextLetter = () => {
  // 标记当前为已学习
  markCurrentAsLearned();
  if (currentLetterIndex.value < contentTotal.value - 1) {
    currentLetterIndex.value++;
    // 标记新的为正在学习
  }
};

const prevLetter = () => {
  if (currentLetterIndex.value > 0) {
    currentLetterIndex.value--;
  }
};

// 根据任务ID获取对应的考试题库
const getExamQuestionsForTask = (taskId: number) => {
  switch (taskId) {
    case 1:
      return [...task1ExamQuestions];
    case 2:
      return [...task2ExamQuestions];
    case 3:
      return [...task3ExamQuestions];
    case 4:
      return [...task4ExamQuestions];
    default:
      return [...task1ExamQuestions];
  }
};

const startExam = () => {
  console.log('startExam clicked, taskId:', currentTask.value?.id);

  // Load exam questions based on current task ID
  const taskId = currentTask.value?.id || 1;
  const questions = JSON.parse(JSON.stringify(getExamQuestionsForTask(taskId)));

  // Shuffle options
  questions.forEach((q: { options: string[] }) => {
    q.options = [...q.options].sort(() => Math.random() - 0.5);
  });

  examQuestions.value = questions;
  console.log('Exam started with', examQuestions.value.length, 'questions for task', taskId);

  showLearnModal.value = false;
  showExamModal.value = true;
  currentQuestionIndex.value = 0;
  examScore.value = 0;
  examStartTime.value = Date.now();
  answered.value = false;
  isCorrect.value = false;
  showHint.value = false;
  selectedAnswer.value = '';
};

const getOptionClass = (option: string) => {
  if (!answered.value) return '';
  if (option === currentQuestion.value.correctAnswer) return 'correct';
  if (option === selectedAnswer.value && !isCorrect.value) return 'wrong';
  return '';
};

const selectAnswer = (option: string) => {
  if (answered.value) return;
  selectedAnswer.value = option;
  isCorrect.value = option === currentQuestion.value.correctAnswer;
  if (isCorrect.value) {
    examScore.value += currentQuestion.value.score;
  }
  answered.value = true;
};

const nextQuestion = () => {
  if (currentQuestionIndex.value < examQuestions.value.length - 1) {
    currentQuestionIndex.value++;
    selectedAnswer.value = '';
    answered.value = false;
    isCorrect.value = false;
    showHint.value = false;
  } else {
    examTime.value = Math.floor((Date.now() - examStartTime.value) / 1000);
    showExamModal.value = false;
    showResultModal.value = true;
  }
};

const getStars = (score: number) => {
  if (score >= 90) return '⭐⭐⭐⭐⭐';
  if (score >= 70) return '⭐⭐⭐⭐';
  if (score >= 50) return '⭐⭐⭐';
  if (score >= 30) return '⭐⭐';
  return '⭐';
};

const handleExamPass = () => {
  if (currentTask.value) {
    const task = grade1Data.tasks.find(t => t.id === currentTask.value?.id);
    if (task) {
      task.status = 'completed';
    }
    
    const taskIndex = grade1Data.tasks.findIndex(t => t.id === currentTask.value?.id);
    if (taskIndex < grade1Data.tasks.length - 1) {
      const nextTask = grade1Data.tasks[taskIndex + 1];
      if (nextTask) {
        nextTask.status = 'available';
      }
    }
    
    grade1Data.progress = Math.min(100, (completedTaskCount.value + 1) / grade1Data.tasks.length * 100);
    magicLeaves.value += 5;
  }
  
  showResultModal.value = false;
  showLevelDetail.value = true;
};

const restartExam = () => {
  showResultModal.value = false;
  startExam();
};

const backToLearning = () => {
  showResultModal.value = false;
  showLearnModal.value = true;
  currentLetterIndex.value = 0;
};
</script>

<style scoped>
.learning-tree-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.tree-header {
  text-align: center;
  margin-bottom: 30px;
}

.tree-title {
  font-size: 2rem;
  color: white;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.tree-stats {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 10px;
}

.stat-item {
  background: rgba(255,255,255,0.2);
  padding: 8px 16px;
  border-radius: 20px;
  color: white;
  font-weight: bold;
}

.tree-main {
  display: flex;
  justify-content: center;
}

.level-card {
  display: flex;
  align-items: center;
  gap: 15px;
  background: white;
  padding: 20px 30px;
  border-radius: 15px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}

.level-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.3);
}

.level-card.current {
  border: 3px solid #4CAF50;
}

.level-icon {
  font-size: 2.5rem;
}

.level-info {
  flex: 1;
}

.level-name {
  font-weight: bold;
  font-size: 1.3rem;
}

.level-desc {
  font-size: 0.9rem;
  color: #666;
}

.level-progress-bar {
  width: 100px;
  height: 8px;
  background: #eee;
  border-radius: 4px;
  overflow: hidden;
}

.level-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4CAF50, #8BC34A);
  border-radius: 4px;
  transition: width 0.5s ease;
}

.level-detail-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
}

.level-detail {
  background: white;
  border-radius: 20px;
  padding: 30px;
  width: 90%;
  max-width: 450px;
  max-height: 80vh;
  overflow-y: auto;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.detail-icon {
  font-size: 2.5rem;
}

.detail-header h2 {
  flex: 1;
  margin: 0;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
  padding: 5px 10px;
  color: #666;
}

.close-btn:hover {
  color: #333;
}

.detail-desc {
  color: #666;
  line-height: 1.5;
}

.detail-progress {
  margin: 20px 0;
}

.progress-bar {
  height: 12px;
  background: #eee;
  border-radius: 6px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 6px;
  transition: width 0.5s ease;
}

.progress-text {
  font-size: 0.9rem;
  color: #666;
  margin-top: 8px;
}

.detail-tasks h3 {
  margin: 20px 0 10px;
  color: #333;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.task-item.available {
  background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
}

.task-item.available:hover {
  background: linear-gradient(135deg, #c8e6c9, #a5d6a7);
  transform: translateX(5px);
}

.task-item.completed {
  background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
  cursor: pointer;
}

.task-item.completed:hover {
  background: linear-gradient(135deg, #c8e6c9, #a5d6a7);
  transform: translateX(5px);
}

.task-item.locked {
  background: #f5f5f5;
  opacity: 0.5;
  cursor: not-allowed;
}

.task-icon {
  font-size: 1.3rem;
}

.task-info {
  flex: 1;
}

.task-name {
  font-weight: bold;
}

.task-desc {
  font-size: 0.85rem;
  color: #666;
  margin-top: 3px;
}

.task-action {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
}

.task-action.review {
  background: linear-gradient(135deg, #4CAF50, #8BC34A);
}

.task-completed {
  color: #4CAF50;
  font-weight: bold;
}

.task-locked {
  color: #999;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 200;
}

.learn-modal, .exam-modal {
  background: white;
  border-radius: 20px;
  padding: 30px;
  width: 90%;
  max-width: 500px;
  max-height: 85vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.modal-header h2 {
  margin: 0;
}

.modal-progress {
  margin-bottom: 20px;
}

.modal-progress span {
  font-size: 0.9rem;
  color: #666;
}

.learn-content {
  text-align: center;
}

.letter-card {
  background: linear-gradient(135deg, #f5f7fa, #e4e8ec);
  border-radius: 15px;
  padding: 25px;
}

.letter-main {
  margin-bottom: 20px;
}

.letter-char {
  font-size: 5rem;
  font-weight: bold;
  color: #667eea;
  display: block;
}

.letter-char-large {
  font-size: 7rem;
  font-weight: bold;
  color: #8BC34A;
  display: block;
  margin-bottom: 10px;
}

.letter-emoji-large {
  font-size: 6rem;
  display: block;
  margin-bottom: 10px;
}

.word-text-large {
  font-size: 2.5rem;
  font-weight: bold;
  color: #4CAF50;
  display: block;
  margin-top: 10px;
}

.letter-phonetic {
  font-size: 1.5rem;
  color: #666;
}

.letter-info {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 20px;
}

.info-item {
  text-align: center;
}

.info-label {
  font-size: 0.85rem;
  color: #888;
  display: block;
}

.info-value {
  font-weight: bold;
  color: #333;
}

.letter-words {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}

.word-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  padding: 12px 15px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.word-item:hover {
  background: #f0f7ff;
  transform: translateX(3px);
}

.word-play {
  font-size: 1rem;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.word-item:hover .word-play {
  opacity: 1;
}

.word-emoji {
  font-size: 1.5rem;
}

.word-text {
  font-weight: bold;
  color: #333;
}

.word-phonetic {
  color: #888;
  font-size: 0.9rem;
}

.word-meaning {
  margin-left: auto;
  color: #666;
}

.letter-examples {
  text-align: left;
}

.examples-label {
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.example-text {
  color: #666;
  margin: 5px 0;
  font-style: italic;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
}
/* Task 4: 按字母分组的单词列表 */
.letter-words-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 20px 0;
}

.word-item-large {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: linear-gradient(135deg, #f8f9ff 0%, #e8f0ff 100%);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.word-item-large:hover {
  transform: translateY(-2px);
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.word-emoji-large {
  font-size: 2.5rem;
  flex-shrink: 0;
}

.word-details {
  flex: 1;
  text-align: left;
}

.word-text-large {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}

.word-phonetic-small {
  font-size: 0.9rem;
  color: #888;
  font-style: italic;
}

.word-meaning-small {
  font-size: 1rem;
  color: #667eea;
  margin-top: 2px;
}

.word-play-icon {
  font-size: 1.5rem;
  color: #667eea;
}


.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  font-size: 0.9rem;
}

.learned-count {
  color: #4CAF50;
  font-weight: bold;
}

.progress-bar {
  position: relative;
  width: 100%;
  height: 12px;
  background: #e0e0e0;
  border-radius: 6px;
  overflow: hidden;
}

.progress-fill {
  position: absolute;
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

.learned-fill {
  position: absolute;
  height: 100%;
  background: linear-gradient(90deg, rgba(76, 175, 80, 0.4) 0%, rgba(76, 175, 80, 0.6) 100%);
  pointer-events: none;
  transition: width 0.3s ease;
}
.learn-tip {
  margin-top: 15px;
  padding: 10px;
  background: #fff8dc;
  border-radius: 8px;
  font-size: 0.9rem;
  color: #8b6914;
  text-align: center;
}

/* 已学习标记 */
.learned-badge {
  background: #4CAF50;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: bold;
  margin-right: 10px;
}


.example-text:hover {
  background: #f0f7ff;
  color: #333;
}

.modal-actions {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.action-btn {
  flex: 1;
  padding: 15px;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.action-btn.secondary {
  background: #f0f0f0;
  color: #333;
}

.action-btn.success {
  background: linear-gradient(135deg, #4CAF50, #8BC34A);
  color: white;
}

.action-btn:hover {
  transform: translateY(-2px);
}

.exam-progress {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.exam-score {
  font-weight: bold;
  color: #667eea;
}

.exam-content {
  text-align: center;
}

.question-area {
  margin-bottom: 25px;
}

.question-text {
  font-size: 1.2rem;
  color: #333;
}

.question-hint {
  color: #888;
  font-size: 0.9rem;
  margin-top: 10px;
}

.question-play-btn {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-size: 1rem;
  cursor: pointer;
  margin: 15px 0;
  transition: all 0.2s ease;
}

.question-play-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.options-area {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.option-btn {
  padding: 15px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
}

.option-btn:hover:not(:disabled) {
  border-color: #667eea;
  background: #f5f7fa;
}

.option-btn.correct {
  border-color: #4CAF50;
  background: #e8f5e9;
}

.option-btn.wrong {
  border-color: #f44336;
  background: #ffebee;
}

.option-btn:disabled {
  cursor: not-allowed;
}

.answer-feedback {
  margin-top: 20px;
}

.feedback-correct {
  color: #4CAF50;
  font-weight: bold;
  font-size: 1.1rem;
}

.feedback-wrong {
  color: #f44336;
  font-weight: bold;
  font-size: 1.1rem;
}

.exam-hint-btn {
  margin-top: 20px;
  text-align: center;
}

.hint-btn {
  background: none;
  border: 1px dashed #667eea;
  color: #667eea;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
}

.result-modal {
  background: white;
  border-radius: 25px;
  padding: 40px;
  width: 90%;
  max-width: 400px;
  text-align: center;
}

.result-icon {
  font-size: 5rem;
  margin-bottom: 20px;
}

.result-modal h2 {
  margin: 0 0 20px;
  font-size: 1.8rem;
}

.result-score {
  margin-bottom: 20px;
}

.result-score p {
  margin: 8px 0;
}

.score-stars {
  font-size: 1.5rem;
}

.result-reward {
  background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 20px;
}

.result-reward p {
  margin: 5px 0;
  color: #2e7d32;
}

.result-tips {
  background: #fff3e0;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 20px;
}

.result-tips p {
  margin: 5px 0;
  color: #e65100;
}

.result-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.result-actions .action-btn {
  width: 100%;
}

/* 页面布局 */
.tree-content {
  display: flex;
  gap: 20px;
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

/* 左侧任务列表 */
.tasks-sidebar {
  width: 350px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tasks-sidebar .level-card {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
}

.tasks-sidebar .level-icon {
  font-size: 2rem;
  margin-bottom: 10px;
}

.tasks-sidebar .level-name {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.tasks-sidebar .level-desc {
  font-size: 0.9rem;
  opacity: 0.9;
  margin-bottom: 10px;
}

.tasks-sidebar .level-desc-full {
  font-size: 0.85rem;
  opacity: 0.85;
  margin: 15px 0;
  line-height: 1.5;
}

.tasks-sidebar .level-progress-bar {
  height: 8px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
}

.tasks-sidebar .level-progress-fill {
  height: 100%;
  background: white;
  border-radius: 4px;
}

.tasks-section {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.tasks-section h3 {
  margin-bottom: 15px;
  color: #333;
}

.tasks-section .task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 15px;
  margin-bottom: 8px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.tasks-section .task-item:hover {
  background: #f5f7ff;
}

.tasks-section .task-item.active {
  background: #e8f0ff;
  border-color: #667eea;
}

.tasks-section .task-icon {
  font-size: 1.2rem;
}

.tasks-section .task-info {
  flex: 1;
}

.tasks-section .task-name {
  font-weight: bold;
  color: #333;
}

.tasks-section .task-desc {
  font-size: 0.8rem;
  color: #888;
  margin-top: 2px;
}

.tasks-section .task-action {
  color: #667eea;
  font-weight: bold;
}

.tasks-section .task-action.review {
  color: #4CAF50;
}

.tasks-section .task-locked {
  color: #aaa;
}

/* 右侧学习内容 */
.learn-main {
  flex: 1;
  min-height: 500px;
}

.learn-panel {
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.learn-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.learn-header h2 {
  margin: 0;
  color: #333;
}

.learn-progress {
  margin-bottom: 25px;
}

.learn-content {
  min-height: 300px;
}

.learn-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

/* 欢迎面板 */
.welcome-panel {
  background: white;
  border-radius: 16px;
  padding: 60px 40px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  text-align: center;
}

.welcome-icon {
  font-size: 4rem;
  margin-bottom: 20px;
}

.welcome-panel h2 {
  color: #333;
  margin-bottom: 10px;
}

.welcome-panel p {
  color: #888;
  font-size: 1.1rem;
}

/* 调整原有样式 */
.learn-modal {
  max-width: 600px;
}

@media (max-width: 900px) {
  .tree-content {
    flex-direction: column;
  }
  
  .tasks-sidebar {
    width: 100%;
  }
}
</style>