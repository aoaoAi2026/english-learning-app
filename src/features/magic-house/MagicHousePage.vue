<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useMagicHouseStore } from './stores/magicHouse';
import { getDailyContent, getTotalDays } from './data/dailyContent';
import { useAudio } from '@/composables/useAudio';
import GradeCard from './components/GradeCard.vue';
import WordCard from './components/WordCard.vue';
import ExamPanel from './components/ExamPanel.vue';
import RewardPanel from './components/RewardPanel.vue';

const store = useMagicHouseStore();
const { playText, isSpeaking } = useAudio();
const activeTab = ref<'home' | 'grade' | 'task' | 'study' | 'exam' | 'rewards'>('home');
const selectedGrade = ref<number | null>(null);
const selectedTask = ref<number | null>(null);
const selectedDay = ref<number | null>(null);
const showExamModal = ref(false);
const showRewardModal = ref(false);
const studyProgress = ref(0);
const showSignInModal = ref(!store.hasSignedIn);
const currentStudyStep = ref<'review' | 'learn' | 'listen' | 'spell' | 'game'>('review');

// 拼写练习状态
const spellAnswers = ref<Record<string, string>>({});
const spellResults = ref<Record<string, boolean>>({});
const spellChecked = ref(false);

// 游戏配对状态
const gameWords = ref<{ word: string; meaning: string; matched: boolean }[]>([]);
const gameMeanings = ref<{ meaning: string; matched: boolean }[]>([]);
const selectedWord = ref<string | null>(null);
const selectedMeaning = ref<string | null>(null);
const gameComplete = ref(false);
const matchedCount = ref(0);

// 新增游戏类型
const currentGameType = ref<'matching' | 'flashcard' | 'hangman' | 'listenGuess'>('matching');
const gameTypes = [
  { id: 'matching', name: '单词配对', emoji: '🔗', desc: '将单词与释义配对' },
  { id: 'flashcard', name: '闪卡记忆', emoji: '📇', desc: '快速记忆单词' },
  { id: 'hangman', name: '猜单词', emoji: '🪢', desc: '根据释义猜单词' },
  { id: 'listenGuess', name: '听音辨词', emoji: '👂', desc: '听发音猜单词' }
];

// 闪卡游戏状态
const flashCardIndex = ref(0);
const flashCardFlipped = ref(false);
const flashCardCorrect = ref(false);

// 猜单词游戏状态
const hangmanWord = ref('');
const hangmanGuesses = ref<string[]>([]);
const hangmanHints = ref(0);

// 听音辨词游戏状态
const listenGuessOptions = ref<string[]>([]);
const listenGuessAnswer = ref('');
const listenGuessSelected = ref<string | null>(null);
const listenGuessCorrect = ref(false);

const progressPercent = computed(() => {
 const completed = Object.values(store.dailyProgress).filter(Boolean).length;
 return Math.round((completed / 7) * 100);
});

const studySteps = [
 { id: 'signIn', label: '签到', emoji: '✅', duration: '1分钟' },
 { id: 'review', label: '复习旧词', emoji: '🔄', duration: '10分钟' },
 { id: 'learn', label: '学习新词', emoji: '📚', duration: '10分钟' },
 { id: 'listen', label: '听音跟读', emoji: '🎧', duration: '5分钟' },
 { id: 'spell', label: '拼写练习', emoji: '✍️', duration: '5分钟' },
 { id: 'game', label: '游戏巩固', emoji: '🎮', duration: '5分钟' },
 { id: 'exam', label: '今日测试', emoji: '📝', duration: '5分钟' }
];

const currentGradeDays = computed(() => {
 const grade = store.gradeProgress.find(g => g.grade === selectedGrade.value);
 if (!grade) return [];
 const days = [];
 const totalDays = getTotalDays(selectedGrade.value || 1);
 const dailyWordCount = store.getDailyWordCount(selectedGrade.value || 1);
 for (let i = 1; i <= totalDays; i++) {
 const content = getDailyContent(selectedGrade.value || 1, i);
 days.push({
 day: i,
 completed: i <= store.learnedWords / dailyWordCount,
 locked: false,
 title: content?.title || `Day ${i}`,
 isExam: content?.isExamDay || false
 });
 }
 return days;
});

const currentDayContent = computed(() => {
 if (!selectedGrade.value || !selectedDay.value) return null;
 return getDailyContent(selectedGrade.value, selectedDay.value);
});

onMounted(() => {
 store.generateDailyPlan();
});

function selectGrade(grade: number) {
 selectedGrade.value = grade;
 selectedTask.value = null;
 selectedDay.value = null;
 store.setCurrentGrade(grade);
 activeTab.value = 'task';
}

function selectTask(taskId: number) {
 selectedTask.value = taskId;
 store.setCurrentTask(taskId);
 activeTab.value = 'task';
}

function selectDay(day: number) {
 selectedDay.value = day;
 store.setCurrentDay(day);
 startStudy();
}

function startStudy() {
 if (!store.hasSignedIn) {
 showSignInModal.value = true;
 return;
 }
 activeTab.value = 'study';
 studyProgress.value = 0;
 currentStudyStep.value = 'review';
}

function goBackToHome() {
 activeTab.value = 'home';
 selectedGrade.value = null;
 selectedTask.value = null;
 selectedDay.value = null;
}

function openExam() {
 if (!store.hasSignedIn) {
 showSignInModal.value = true;
 return;
 }
 showExamModal.value = true;
}

function openRewards() {
 showRewardModal.value = true;
}

function handleSignIn() {
 store.signIn();
 showSignInModal.value = false;
}

function handleExamComplete(score: number, total: number) {
 if (store.todayExam) {
 store.completeExam(store.todayExam.id, score, total);
 }
 showExamModal.value = false;
 const passingScore = store.todayExam?.passingScore ?? 0;
 if (score >= passingScore) {
 store.markTodayCompleted();
 store.markExamCompleted();
 }
}

function completeReview() {
 store.markReviewCompleted();
 currentStudyStep.value = 'learn';
}

function completeLearn() {
 store.markLearnCompleted();
 currentStudyStep.value = 'listen';
}

function completeListen() {
 store.markListenCompleted();
 currentStudyStep.value = 'spell';
 // 重置拼写状态
 spellAnswers.value = {};
 spellResults.value = {};
 spellChecked.value = false;
}

// 检查拼写答案
function checkSpells() {
 spellChecked.value = true;
 spellResults.value = {};
 let correctCount = 0;
 
 store.todayWords.forEach(word => {
   const userAnswer = spellAnswers.value[word.id]?.toLowerCase().trim();
   const correctAnswer = word.word.toLowerCase().trim();
   const isCorrect = userAnswer === correctAnswer;
   spellResults.value[word.id] = isCorrect;
   if (isCorrect) correctCount++;
 });
 
 // 如果全部正确，自动进入下一步
 if (correctCount === store.todayWords.length) {
   setTimeout(() => {
     completeSpell();
   }, 1500);
 }
}

function completeSpell() {
 store.markSpellCompleted();
 currentStudyStep.value = 'game';
 initGame();
}

// 选择单词
function selectGameWord(word: string) {
 if (gameWords.value.find(w => w.word === word)?.matched) return;
 selectedWord.value = word;
 checkMatch();
}

// 选择释义
function selectGameMeaning(meaning: string) {
 if (gameMeanings.value.find(m => m.meaning === meaning)?.matched) return;
 selectedMeaning.value = meaning;
 checkMatch();
}

// 检查配对是否正确
function checkMatch() {
 if (!selectedWord.value || !selectedMeaning.value) return;
 
 const wordObj = gameWords.value.find(w => w.word === selectedWord.value);
 const meaningObj = gameMeanings.value.find(m => m.meaning === selectedMeaning.value);
 
 if (wordObj && meaningObj && wordObj.meaning === meaningObj.meaning) {
   // 配对正确
   wordObj.matched = true;
   meaningObj.matched = true;
   matchedCount.value++;
   
   // 检查是否全部完成
   if (matchedCount.value === store.todayWords.length) {
     gameComplete.value = true;
     setTimeout(() => {
       completeGame();
     }, 1000);
   }
 }
 
 // 重置选择
 selectedWord.value = null;
 selectedMeaning.value = null;
}

function completeGame() {
 store.markGameCompleted();
 openExam();
}

// 切换游戏类型
function switchGameType(type: string) {
 currentGameType.value = type as any;
 initCurrentGame();
}

// 初始化当前游戏
function initCurrentGame() {
 switch (currentGameType.value) {
 case 'matching':
 initMatchingGame();
 break;
 case 'flashcard':
 initFlashcardGame();
 break;
 case 'hangman':
 initHangmanGame();
 break;
 case 'listenGuess':
 initListenGuessGame();
 break;
 }
}

// 初始化配对游戏
function initMatchingGame() {
 const words = store.todayWords.map(w => ({
 word: w.word,
 meaning: w.meaning,
 matched: false
 }));
 
 gameWords.value = [...words].sort(() => Math.random() - 0.5);
 gameMeanings.value = words.map(w => ({ meaning: w.meaning, matched: false }))
 .sort(() => Math.random() - 0.5);
 selectedWord.value = null;
 selectedMeaning.value = null;
 gameComplete.value = false;
 matchedCount.value = 0;
}

// 初始化闪卡游戏
function initFlashcardGame() {
 flashCardIndex.value = 0;
 flashCardFlipped.value = false;
 flashCardCorrect.value = false;
 gameComplete.value = false;
}

// 翻转动画卡
function flipFlashcard() {
 flashCardFlipped.value = !flashCardFlipped.value;
}

// 闪卡下一个
function nextFlashcard() {
 if (flashCardIndex.value < store.todayWords.length - 1) {
 flashCardIndex.value++;
 flashCardFlipped.value = false;
 flashCardCorrect.value = false;
 } else {
 gameComplete.value = true;
 setTimeout(() => {
 completeGame();
 }, 1000);
 }
}

// 初始化猜单词游戏
function initHangmanGame() {
 const words = store.todayWords.filter(w => w.word.length > 3);
 if (words.length === 0) {
 hangmanWord.value = store.todayWords[0]?.word || '';
 } else {
 hangmanWord.value = words[Math.floor(Math.random() * words.length)].word;
 }
 hangmanGuesses.value = [];
 hangmanHints.value = 0;
 gameComplete.value = false;
}

// 获取猜单词显示
function getHangmanDisplay() {
 return hangmanWord.value.split('').map(char => {
 if (hangmanGuesses.value.includes(char.toLowerCase())) {
 return char;
 }
 return '_';
 }).join(' ');
}

// 猜字母
function guessLetter(letter: string) {
 if (hangmanGuesses.value.includes(letter)) return;
 hangmanGuesses.value.push(letter);
 
 const allGuessed = hangmanWord.value.split('').every(char => 
 hangmanGuesses.value.includes(char.toLowerCase())
 );
 if (allGuessed) {
 gameComplete.value = true;
 setTimeout(() => {
 completeGame();
 }, 1000);
 }
}

// 获取提示
function getHangmanHint() {
 if (hangmanHints.value >= 2) return;
 
 const word = hangmanWord.value.toLowerCase();
 const unguessed = word.split('').filter(char => !hangmanGuesses.value.includes(char));
 if (unguessed.length > 0) {
 hangmanGuesses.value.push(unguessed[0]);
 hangmanHints.value++;
 }
}

// 初始化听音辨词游戏
function initListenGuessGame() {
 const currentWord = store.todayWords[Math.floor(Math.random() * store.todayWords.length)];
 listenGuessAnswer.value = currentWord.word;
 
 const allWords = store.todayWords.map(w => w.word);
 const options = [listenGuessAnswer.value];
 
 while (options.length < 4) {
 const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
 if (!options.includes(randomWord)) {
 options.push(randomWord);
 }
 }
 
 listenGuessOptions.value = options.sort(() => Math.random() - 0.5);
 listenGuessSelected.value = null;
 listenGuessCorrect.value = false;
 gameComplete.value = false;
}

// 播放单词发音
function playListenWord() {
 playText(listenGuessAnswer.value, 0.8, 'us');
}

// 选择听音辨词答案
function selectListenGuess(word: string) {
 listenGuessSelected.value = word;
 listenGuessCorrect.value = word === listenGuessAnswer.value;
 
 if (listenGuessCorrect.value) {
 setTimeout(() => {
 gameComplete.value = true;
 setTimeout(() => {
 completeGame();
 }, 1000);
 }, 1500);
 }
}

// 听音辨词下一题
function nextListenGuess() {
 initListenGuessGame();
}

// 初始化游戏配对（保持原有函数兼容）
function initGame() {
 initCurrentGame();
}

function goToStep(step: string) {
 if (step === 'review') currentStudyStep.value = 'review';
 if (step === 'learn') currentStudyStep.value = 'learn';
 if (step === 'listen') currentStudyStep.value = 'listen';
 if (step === 'spell') currentStudyStep.value = 'spell';
 if (step === 'game') {
 currentStudyStep.value = 'game';
 initGame();
 }
}
</script>

<template>
  <div class="magic-house-container min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
    <header class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
            🏠
          </div>
          <div>
            <h1 class="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              魔法成长屋
            </h1>
            <p class="text-xs text-gray-500">小学英语阶梯学习</p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2 bg-yellow-100 px-3 py-1.5 rounded-full">
            <span class="text-yellow-600">🌟</span>
            <span class="font-semibold text-yellow-700">{{ store.magicLeaves }}</span>
          </div>
          <div class="flex items-center gap-2 bg-orange-100 px-3 py-1.5 rounded-full">
            <span class="text-orange-600">🔥</span>
            <span class="font-semibold text-orange-700">{{ store.streakDays }}天</span>
          </div>
          <button 
            @click="openRewards"
            class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all hover:scale-105"
          >
            🏆 成就
          </button>
        </div>
      </div>
    </header>

    <div v-if="!store.hasSignedIn && activeTab === 'home'" class="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4">
      <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-xl">📅</span>
          <span class="font-medium">今日学习尚未开始</span>
        </div>
        <button 
          @click="showSignInModal = true"
          class="bg-white text-purple-600 px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-50 transition-all"
        >
          立即签到 →
        </button>
      </div>
    </div>

    <nav class="bg-white/60 backdrop-blur-sm border-b border-gray-100">
      <div class="max-w-6xl mx-auto px-4">
        <div class="flex gap-1 py-2">
          <button 
            @click="activeTab = 'home'"
            :class="[
              'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all',
              activeTab === 'home' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-100'
            ]"
          >
            🏠 首页
          </button>
          <button 
            @click="startStudy"
            :class="[
              'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all',
              activeTab === 'study' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-100'
            ]"
          >
            📚 今日学习
          </button>
          <button 
            @click="openExam"
            :class="[
              'flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all',
              activeTab === 'exam' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-100'
            ]"
          >
            ✏️ 每日测试
          </button>
        </div>
      </div>
    </nav>

    <main class="max-w-6xl mx-auto px-4 py-6">
      <div v-if="activeTab === 'home'" class="space-y-6">
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-bold text-gray-800">我的学习进度</h2>
            <div class="text-sm text-gray-500">{{ store.magicLevel.name }}</div>
          </div>
          <div class="grid grid-cols-4 gap-4">
            <div class="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-4 text-center">
              <div class="text-3xl mb-1">📚</div>
              <div class="text-2xl font-bold text-green-600">{{ store.learnedWords }}</div>
              <div class="text-xs text-gray-500">已学单词</div>
            </div>
            <div class="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-xl p-4 text-center">
              <div class="text-3xl mb-1">🎯</div>
              <div class="text-2xl font-bold text-blue-600">{{ store.totalWords }}</div>
              <div class="text-xs text-gray-500">总词汇量</div>
            </div>
            <div class="bg-gradient-to-br from-purple-50 to-pink-100 rounded-xl p-4 text-center">
              <div class="text-3xl mb-1">🌟</div>
              <div class="text-2xl font-bold text-purple-600">{{ store.magicLeaves }}</div>
              <div class="text-xs text-gray-500">魔法屋叶</div>
            </div>
            <div class="bg-gradient-to-br from-orange-50 to-red-100 rounded-xl p-4 text-center">
              <div class="text-3xl mb-1">🔥</div>
              <div class="text-2xl font-bold text-orange-600">{{ store.streakDays }}</div>
              <div class="text-xs text-gray-500">连续学习</div>
            </div>
          </div>
          <div class="mt-4">
            <div class="flex justify-between text-sm text-gray-500 mb-2">
              <span>学习进度</span>
              <span>{{ Math.round((store.learnedWords / store.totalWords) * 100) }}%</span>
            </div>
            <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                class="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full transition-all duration-500"
                :style="{ width: `${(store.learnedWords / store.totalWords) * 100}%` }"
              ></div>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-2xl shadow-lg p-6">
          <h2 class="text-lg font-bold text-gray-800 mb-4">学习阶梯</h2>
          <div class="space-y-3">
            <GradeCard 
              v-for="grade in store.gradeProgress" 
              :key="grade.grade"
              :grade="grade"
              :isSelected="selectedGrade === grade.grade"
              @select="selectGrade"
              @startStudy="startStudy"
            />
          </div>
        </div>

        <div v-if="store.todayWords.length > 0" class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-bold text-gray-800">今日单词</h2>
            <button 
              @click="startStudy"
              class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all"
            >
              开始学习 →
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            <WordCard 
              v-for="word in store.todayWords" 
              :key="word.id" 
              :word="word"
              :compact="true"
            />
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'grade'" class="space-y-6">
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center gap-4 mb-6">
            <button 
              @click="goBackToHome"
              class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              ←
            </button>
            <div>
              <h2 class="text-lg font-bold text-gray-800">
                {{ store.currentGradeInfo?.emoji }} {{ store.currentGradeInfo?.gradeName }}
              </h2>
              <p class="text-sm text-gray-500">选择学习任务</p>
            </div>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              v-for="task in store.currentGradeInfo?.tasks"
              :key="task.taskId"
              @click="selectTask(task.taskId)"
              :class="[
                'p-6 rounded-xl border-2 transition-all text-left',
                task.status === 'completed' 
                  ? 'border-green-300 bg-green-50' 
                  : task.status === 'in_progress' 
                    ? 'border-purple-300 bg-purple-50'
                    : 'border-gray-200 bg-gray-50'
              ]"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="font-bold text-gray-800">任务{{ task.taskId }}</span>
                <span v-if="task.status === 'completed'" class="text-green-500">✅</span>
                <span v-else-if="task.status === 'in_progress'" class="text-purple-500">📚</span>
                <span v-else class="text-gray-400">🔒</span>
              </div>
              <div class="text-gray-600 mb-3">{{ task.taskName }}</div>
              <div class="w-full bg-gray-200 rounded-full h-2">
                <div 
                  class="h-full rounded-full transition-all"
                  :class="task.status === 'completed' ? 'bg-green-500' : 'bg-purple-500'"
                  :style="{ width: `${task.progress}%` }"
                ></div>
              </div>
              <div class="text-xs text-gray-500 mt-1">{{ task.progress }}% 完成</div>
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'task'" class="space-y-6">
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center gap-4 mb-6">
            <button 
              @click="goBackToHome"
              class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              ←
            </button>
            <div>
              <h2 class="text-lg font-bold text-gray-800">
                {{ store.currentGradeInfo?.emoji }} {{ store.currentGradeInfo?.gradeName }}
              </h2>
              <p class="text-sm text-gray-500">共{{ currentGradeDays.length }}天学习内容</p>
            </div>
          </div>
          
          <div class="mb-4">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">📅 学习天数</h3>
            <div class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-3">
              <button
                v-for="day in currentGradeDays"
                :key="day.day"
                @click="day.locked ? null : selectDay(day.day)"
                :class="[
                  'aspect-square rounded-xl flex flex-col items-center justify-center transition-all relative',
                  day.completed 
                    ? 'bg-green-100 text-green-700 border-2 border-green-300' 
                    : day.locked 
                      ? 'bg-gray-100 text-gray-400 border-2 border-gray-200 cursor-not-allowed'
                      : day.isExam
                        ? 'bg-gradient-to-br from-yellow-100 to-orange-100 text-gray-800 border-2 border-yellow-300 hover:shadow-lg hover:scale-105'
                        : 'bg-gradient-to-br from-purple-100 to-pink-100 text-gray-800 border-2 border-purple-300 hover:shadow-lg hover:scale-105'
                ]"
                :title="day.title"
              >
                <span class="text-xl font-bold">{{ day.day }}</span>
                <span class="text-xs opacity-70">Day {{ day.day }}</span>
                <span v-if="day.completed" class="text-lg">✅</span>
                <span v-else-if="day.isExam" class="text-lg">📝</span>
                <span v-else-if="day.locked" class="text-lg">🔒</span>
                <span 
                  v-if="day.isExam && !day.completed" 
                  class="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 text-white text-xs rounded-full flex items-center justify-center"
                >
                  测
                </span>
              </button>
            </div>
          </div>

          <div v-if="currentDayContent" class="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
            <div class="flex items-center gap-3 mb-2">
              <span class="text-xl">📖</span>
              <h3 class="font-bold text-gray-800">{{ currentDayContent.title }}</h3>
            </div>
            <p class="text-gray-600 text-sm">{{ currentDayContent.description }}</p>
            <div v-if="currentDayContent.words.length > 0" class="mt-3">
              <div class="text-xs text-gray-500 mb-2">今日单词：</div>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="word in currentDayContent.words" 
                  :key="word"
                  class="bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700 shadow-sm"
                >
                  {{ word }}
                </span>
              </div>
            </div>
          </div>

          <div v-if="store.todayWords.length > 0" class="mt-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">📖 今日学习内容预览</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <WordCard 
                v-for="word in store.todayWords" 
                :key="word.id" 
                :word="word"
                :compact="false"
              />
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'study'" class="space-y-6">
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-lg font-bold text-gray-800">
                {{ store.currentGradeInfo?.emoji }} {{ store.currentGradeInfo?.gradeName }}
              </h2>
              <p class="text-sm text-gray-500">第{{ selectedDay }}天学习</p>
            </div>
            <div class="text-right">
              <div class="text-sm text-gray-500">今日进度</div>
              <div class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {{ progressPercent }}%
              </div>
            </div>
          </div>

          <div v-if="currentDayContent" class="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
            <div class="flex items-center gap-3">
              <span class="text-2xl">{{ currentDayContent.isExamDay ? '📝' : '📚' }}</span>
              <div>
                <h3 class="font-bold text-gray-800">{{ currentDayContent.title }}</h3>
                <p class="text-sm text-gray-600">{{ currentDayContent.description }}</p>
              </div>
            </div>
          </div>
          <div class="h-3 bg-gray-200 rounded-full overflow-hidden mb-6">
            <div 
              class="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full transition-all duration-500"
              :style="{ width: `${progressPercent}%` }"
            ></div>
          </div>

          <div class="flex flex-wrap justify-center gap-2 mb-6">
            <button
              v-for="step in studySteps"
              :key="step.id"
              @click="goToStep(step.id)"
              :class="[
                'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all',
                (() => {
                  const completed = step.id === 'signIn' ? store.hasSignedIn : 
                    step.id === 'review' ? store.dailyProgress.review :
                    step.id === 'learn' ? store.dailyProgress.learn :
                    step.id === 'listen' ? store.dailyProgress.listen :
                    step.id === 'spell' ? store.dailyProgress.spell :
                    step.id === 'game' ? store.dailyProgress.game :
                    store.dailyProgress.exam;
                  const active = currentStudyStep === step.id || (step.id === 'exam' && showExamModal);
                  if (completed) {
                    return 'bg-green-100 text-green-700';
                  } else if (active) {
                    return 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg';
                  }
                  return 'bg-gray-100 text-gray-500';
                })()
              ]"
            >
              <span>{{ step.emoji }}</span>
              <span>{{ step.label }}</span>
              <span class="text-xs opacity-70">({{ step.duration }})</span>
            </button>
          </div>

          <div class="space-y-8">
            <section v-if="currentStudyStep === 'review'">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                🔄 复习旧词
              </h3>
              <div v-if="store.reviewWords.length > 0" class="space-y-4">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <WordCard 
                    v-for="word in store.reviewWords" 
                    :key="word.id" 
                    :word="word"
                    :compact="false"
                  />
                </div>
                <button 
                  @click="completeReview"
                  class="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  ✅ 完成复习，继续学习新词
                </button>
              </div>
              <div v-else class="text-center py-8 text-gray-500">
                <div class="text-4xl mb-2">🎉</div>
                <p>太棒了！今天没有需要复习的单词</p>
                <button 
                  @click="completeReview"
                  class="mt-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all"
                >
                  继续学习新词
                </button>
              </div>
            </section>

            <section v-else-if="currentStudyStep === 'learn'">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                📖 今日单词
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <WordCard 
                  v-for="word in store.todayWords" 
                  :key="word.id" 
                  :word="word"
                  :compact="false"
                />
              </div>
              <button 
                @click="completeLearn"
                class="w-full mt-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                🎧 完成学习，开始听音跟读
              </button>
            </section>

            <section v-else-if="currentStudyStep === 'listen'">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                🎧 听音跟读
              </h3>
              <div class="space-y-4">
                <div 
                  v-for="word in store.todayWords" 
                  :key="word.id"
                  class="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 flex items-center justify-between"
                >
                  <div class="flex items-center gap-4">
                    <button 
                      @click="playText(word.word, 0.8, 'us')"
                      class="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                    >
                      🔊
                    </button>
                    <div>
                      <div class="font-bold text-gray-800 text-xl">{{ word.word }}</div>
                      <div class="text-gray-500 text-sm">{{ word.phonetic }}</div>
                    </div>
                  </div>
                  <button class="bg-white border-2 border-blue-500 text-blue-500 px-4 py-2 rounded-full hover:bg-blue-50 transition-colors">
                    🎤 跟读
                  </button>
                </div>
              </div>
              <button 
                @click="completeListen"
                class="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                ✍️ 完成跟读，开始拼写练习
              </button>
            </section>

            <section v-else-if="currentStudyStep === 'spell'">
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                ✍️ 拼写练习
              </h3>
              <div class="space-y-4">
                <div 
                  v-for="word in store.todayWords" 
                  :key="word.id"
                  :class="[
                    'rounded-xl p-4 transition-all',
                    spellChecked 
                      ? (spellResults[word.id] 
                        ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300' 
                        : 'bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300')
                      : 'bg-gradient-to-r from-purple-50 to-pink-50'
                  ]"
                >
                  <div class="flex items-center justify-between mb-2">
                    <div class="text-gray-600">{{ word.meaning }}</div>
                    <button 
                      @click="playText(word.word, 0.8, 'us')"
                      class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors"
                    >
                      🔊
                    </button>
                  </div>
                  <div class="flex items-center justify-between mb-2">
                    <div class="text-sm text-gray-500 flex-1">{{ word.example }}</div>
                    <button 
                      v-if="word.example"
                      @click.stop="playText(word.example, 0.8, 'us')"
                      :class="[
                        'w-7 h-7 rounded-full flex items-center justify-center transition-all text-sm flex-shrink-0 ml-2',
                        isSpeaking ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
                      ]"
                    >
                      🔊
                    </button>
                  </div>
                  <input 
                    type="text"
                    v-model="spellAnswers[word.id]"
                    :disabled="spellChecked && spellResults[word.id]"
                    placeholder="输入单词拼写..."
                    :class="[
                      'w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all',
                      spellChecked 
                        ? (spellResults[word.id] 
                          ? 'border-green-400 bg-green-50' 
                          : 'border-red-400 bg-red-50')
                        : 'border-gray-200 focus:border-purple-500'
                    ]"
                  />
                  <div v-if="spellChecked && !spellResults[word.id]" class="mt-2 text-sm text-red-600">
                    正确答案: <span class="font-bold">{{ word.word }}</span>
                  </div>
                  <div v-if="spellChecked && spellResults[word.id]" class="mt-2 text-sm text-green-600">
                    ✅ 正确！
                  </div>
                </div>
              </div>
              <div class="flex gap-3 mt-4">
                <button 
                  v-if="!spellChecked"
                  @click="checkSpells"
                  class="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  ✅ 检查答案
                </button>
                <button 
                  v-if="spellChecked"
                  @click="completeSpell"
                  class="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  🎮 继续游戏巩固
                </button>
              </div>
            </section>

            <section v-else-if="currentStudyStep === 'game'">
              <!-- 游戏类型选择 -->
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  🎮 游戏巩固
                </h3>
                <div class="flex gap-2">
                  <button
                    v-for="game in gameTypes"
                    :key="game.id"
                    @click="switchGameType(game.id)"
                    :class="[
                      'flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                      currentGameType === game.id
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                    ]"
                  >
                    <span>{{ game.emoji }}</span>
                    <span>{{ game.name }}</span>
                  </button>
                </div>
              </div>

              <!-- 单词配对游戏 -->
              <div v-if="currentGameType === 'matching'" class="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6">
                <div class="text-center mb-4">
                  <div class="text-4xl mb-2">🎯</div>
                  <p class="text-gray-500">配对进度: {{ matchedCount }} / {{ store.todayWords.length }}</p>
                </div>
                
                <!-- 单词列 -->
                <div class="mb-4">
                  <div class="text-sm text-gray-500 mb-2 font-medium">单词</div>
                  <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                    <button 
                      v-for="item in gameWords" 
                      :key="item.word"
                      @click="selectGameWord(item.word)"
                      :disabled="item.matched"
                      :class="[
                        'px-4 py-3 rounded-lg transition-all text-left',
                        item.matched 
                          ? 'bg-green-100 text-green-600 border-2 border-green-300'
                          : (selectedWord === item.word 
                            ? 'bg-purple-100 text-purple-700 border-2 border-purple-400 shadow-md'
                            : 'bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-sm')
                      ]"
                    >
                      <div class="font-bold">{{ item.word }}</div>
                      <div v-if="item.matched" class="text-xs">✅ 已配对</div>
                    </button>
                  </div>
                </div>
                
                <!-- 释义列 -->
                <div>
                  <div class="text-sm text-gray-500 mb-2 font-medium">释义</div>
                  <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                    <button 
                      v-for="item in gameMeanings" 
                      :key="item.meaning"
                      @click="selectGameMeaning(item.meaning)"
                      :disabled="item.matched"
                      :class="[
                        'px-4 py-3 rounded-lg transition-all text-left',
                        item.matched 
                          ? 'bg-green-100 text-green-600 border-2 border-green-300'
                          : (selectedMeaning === item.meaning 
                            ? 'bg-blue-100 text-blue-700 border-2 border-blue-400 shadow-md'
                            : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-sm')
                      ]"
                    >
                      <div class="text-sm">{{ item.meaning }}</div>
                      <div v-if="item.matched" class="text-xs">✅ 已配对</div>
                    </button>
                  </div>
                </div>
                
                <!-- 游戏完成提示 -->
                <div v-if="gameComplete" class="mt-4 text-center">
                  <div class="text-4xl mb-2">🎉</div>
                  <div class="text-lg font-bold text-green-600">全部配对完成！</div>
                </div>
              </div>

              <!-- 闪卡记忆游戏 -->
              <div v-else-if="currentGameType === 'flashcard'" class="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
                <div class="text-center mb-4">
                  <div class="text-4xl mb-2">📇</div>
                  <p class="text-gray-500">进度: {{ flashCardIndex + 1 }} / {{ store.todayWords.length }}</p>
                </div>
                
                <div 
                  v-if="store.todayWords[flashCardIndex]"
                  class="bg-white rounded-xl p-8 shadow-lg cursor-pointer"
                  @click="flipFlashcard"
                >
                  <div class="text-center">
                    <div v-if="!flashCardFlipped" class="space-y-4">
                      <div class="text-4xl font-bold text-gray-800">{{ store.todayWords[flashCardIndex].word }}</div>
                      <div class="text-gray-500 text-sm">点击卡片查看释义</div>
                    </div>
                    <div v-else class="space-y-4">
                      <div class="text-2xl text-gray-600">{{ store.todayWords[flashCardIndex].meaning }}</div>
                      <div class="text-sm text-gray-500">{{ store.todayWords[flashCardIndex].phonetic }}</div>
                      <div class="text-sm text-yellow-600 bg-yellow-50 px-4 py-2 rounded-lg">
                        {{ store.todayWords[flashCardIndex].example }}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div v-if="flashCardFlipped" class="mt-4 flex justify-center gap-4">
                  <button 
                    @click.stop="nextFlashcard"
                    class="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all"
                  >
                    ➡️ 下一个
                  </button>
                </div>
                
                <div v-if="gameComplete" class="mt-4 text-center">
                  <div class="text-4xl mb-2">🎉</div>
                  <div class="text-lg font-bold text-green-600">闪卡记忆完成！</div>
                </div>
              </div>

              <!-- 猜单词游戏 -->
              <div v-else-if="currentGameType === 'hangman'" class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                <div class="text-center mb-4">
                  <div class="text-4xl mb-2">🪢</div>
                  <p class="text-gray-500">根据释义猜单词</p>
                </div>
                
                <div class="bg-white rounded-xl p-6 shadow-lg">
                  <div class="text-center mb-4">
                    <div class="text-3xl font-mono tracking-widest text-gray-800">
                      {{ getHangmanDisplay() || '???' }}
                    </div>
                    <div class="mt-2 text-sm text-gray-500">
                      提示次数: {{ hangmanHints }} / 2
                    </div>
                  </div>
                  
                  <div class="grid grid-cols-7 gap-2 mb-4">
                    <button
                      v-for="letter in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')"
                      :key="letter"
                      @click="guessLetter(letter.toLowerCase())"
                      :disabled="hangmanGuesses.includes(letter.toLowerCase())"
                      :class="[
                        'py-2 rounded-lg font-medium text-sm transition-all',
                        hangmanGuesses.includes(letter.toLowerCase())
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-white border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 text-gray-700'
                      ]"
                    >
                      {{ letter }}
                    </button>
                  </div>
                  
                  <div class="flex justify-center gap-3">
                    <button 
                      @click="getHangmanHint"
                      :disabled="hangmanHints >= 2"
                      :class="[
                        'px-4 py-2 rounded-full text-sm font-medium transition-all',
                        hangmanHints >= 2
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
                      ]"
                    >
                      💡 获取提示
                    </button>
                    <button 
                      @click="initHangmanGame"
                      class="px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all"
                    >
                      🔄 换一个单词
                    </button>
                  </div>
                </div>
                
                <div v-if="gameComplete" class="mt-4 text-center">
                  <div class="text-4xl mb-2">🎉</div>
                  <div class="text-lg font-bold text-green-600">猜单词完成！</div>
                  <div class="text-sm text-gray-500 mt-1">答案: {{ hangmanWord }}</div>
                </div>
              </div>

              <!-- 听音辨词游戏 -->
              <div v-else-if="currentGameType === 'listenGuess'" class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                <div class="text-center mb-4">
                  <div class="text-4xl mb-2">👂</div>
                  <p class="text-gray-500">听发音选择正确的单词</p>
                </div>
                
                <div class="bg-white rounded-xl p-6 shadow-lg">
                  <div class="text-center mb-6">
                    <button 
                      @click="playListenWord"
                      :class="[
                        'w-20 h-20 rounded-full flex items-center justify-center text-4xl transition-all',
                        isSpeaking ? 'bg-purple-500 text-white scale-110' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'
                      ]"
                    >
                      🔊
                    </button>
                    <div class="mt-2 text-sm text-gray-500">点击播放发音</div>
                  </div>
                  
                  <div class="grid grid-cols-2 gap-3">
                    <button
                      v-for="option in listenGuessOptions"
                      :key="option"
                      @click="selectListenGuess(option)"
                      :disabled="listenGuessSelected !== null"
                      :class="[
                        'py-4 rounded-xl font-medium transition-all',
                        listenGuessSelected === option
                          ? (listenGuessCorrect 
                            ? 'bg-green-100 text-green-700 border-2 border-green-400'
                            : 'bg-red-100 text-red-700 border-2 border-red-400')
                          : 'bg-gray-50 text-gray-700 border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50'
                      ]"
                    >
                      {{ option }}
                    </button>
                  </div>
                  
                  <div v-if="listenGuessSelected && !listenGuessCorrect" class="mt-4 text-center">
                    <button 
                      @click="nextListenGuess"
                      class="px-6 py-2 rounded-full bg-blue-100 text-blue-600 font-medium hover:bg-blue-200 transition-all"
                    >
                      🔄 再试一次
                    </button>
                  </div>
                </div>
                
                <div v-if="gameComplete" class="mt-4 text-center">
                  <div class="text-4xl mb-2">🎉</div>
                  <div class="text-lg font-bold text-green-600">听音辨词完成！</div>
                </div>
              </div>

              <!-- 跳过按钮 -->
              <button 
                v-if="!gameComplete"
                @click="completeGame"
                class="w-full mt-4 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
              >
                ⏭️ 跳过游戏，开始今日测试
              </button>
            </section>
          </div>
        </div>
      </div>

      <div v-else-if="activeTab === 'exam'" class="bg-white rounded-2xl shadow-lg p-6">
        <div class="text-center mb-6">
          <div class="text-4xl mb-2">📝</div>
          <h2 class="text-xl font-bold text-gray-800">每日测试</h2>
          <p class="text-gray-500">测试今日学习内容</p>
        </div>
        <ExamPanel 
          v-if="store.todayExam"
          :exam="store.todayExam"
          @complete="handleExamComplete"
        />
      </div>
    </main>

    <div v-if="showSignInModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
        <div class="text-6xl mb-4">🎉</div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">欢迎回来！</h2>
        <p class="text-gray-500 mb-6">今天是您连续学习的第 {{ store.streakDays }} 天</p>
        <div class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
          <div class="text-sm text-gray-500 mb-2">签到奖励</div>
          <div class="flex items-center justify-center gap-2">
            <span class="text-yellow-500 text-2xl">🌟</span>
            <span class="text-xl font-bold text-gray-800">+5 魔法屋叶</span>
          </div>
        </div>
        <button 
          @click="handleSignIn"
          class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all"
        >
          ✅ 签到
        </button>
      </div>
    </div>

    <ExamPanel 
      v-if="showExamModal && store.todayExam"
      :exam="store.todayExam"
      :isModal="true"
      @complete="handleExamComplete"
      @close="showExamModal = false"
    />

    <RewardPanel 
      v-if="showRewardModal"
      :achievements="store.achievements"
      :magicLeaves="store.magicLeaves"
      @close="showRewardModal = false"
    />

    <footer class="bg-white/80 backdrop-blur-md border-t border-gray-100 mt-8">
      <div class="max-w-6xl mx-auto px-4 py-4 text-center text-sm text-gray-500">
        🎮 魔法成长屋 - 小学英语阶梯学习 | 让学习充满魔力
      </div>
    </footer>
  </div>
</template>

<style scoped>
.magic-house-container {
  min-height: 100vh;
}
</style>
