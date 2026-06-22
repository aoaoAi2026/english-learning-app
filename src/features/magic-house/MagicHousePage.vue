<script setup lang="ts">import { ref, onMounted } from 'vue';
import { useMagicHouseStore } from './stores/magicHouse';
import GradeCard from './components/GradeCard.vue';
import WordCard from './components/WordCard.vue';
import GrammarPanel from './components/GrammarPanel.vue';
import ExercisePanel from './components/ExercisePanel.vue';
import ExamPanel from './components/ExamPanel.vue';
import RewardPanel from './components/RewardPanel.vue';
const store = useMagicHouseStore();
const activeTab = ref<'home' | 'study' | 'exam' | 'rewards'>('home');
const selectedGrade = ref<number | null>(null);
const showExamModal = ref(false);
const showRewardModal = ref(false);
const studyProgress = ref(0);
onMounted(() => {
 store.generateDailyPlan();
});
function selectGrade(grade: number) {
 selectedGrade.value = grade;
 store.setCurrentGrade(grade);
}
function startStudy() {
 activeTab.value = 'study';
 studyProgress.value = 0;
}
function updateProgress(progress: number) {
 studyProgress.value = progress;
}
function openExam() {
 showExamModal.value = true;
}
function openRewards() {
 showRewardModal.value = true;
}
function handleExamComplete(score: number, total: number) {
 if (store.todayExam) {
 store.completeExam(store.todayExam.id, score, total);
 }
 showExamModal.value = false;
 const passingScore = store.todayExam?.passingScore ?? 0;
 if (score >= passingScore) {
 store.markTodayCompleted();
 }
}
function handleDailyComplete() {
 store.markTodayCompleted();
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

      <div v-else-if="activeTab === 'study'" class="space-y-6">
        <div class="bg-white rounded-2xl shadow-lg p-6">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h2 class="text-lg font-bold text-gray-800">
                {{ store.currentGradeInfo?.emoji }} {{ store.currentGradeInfo?.gradeName }}
              </h2>
              <p class="text-sm text-gray-500">任务{{ store.currentTask }}: {{ store.currentTaskInfo?.taskName }}</p>
            </div>
            <div class="text-right">
              <div class="text-sm text-gray-500">今日进度</div>
              <div class="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {{ studyProgress }}%
              </div>
            </div>
          </div>
          <div class="h-3 bg-gray-200 rounded-full overflow-hidden mb-6">
            <div 
              class="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-full transition-all duration-500"
              :style="{ width: `${studyProgress}%` }"
            ></div>
          </div>

          <div class="space-y-8">
            <section>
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
            </section>

            <section>
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                📚 语法学习
              </h3>
              <GrammarPanel v-if="store.todayGrammar" :grammar="store.todayGrammar" />
            </section>

            <section>
              <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                ✍️ 练习巩固
              </h3>
              <ExercisePanel 
                :exercises="store.todayExercises" 
                @progress="updateProgress"
                @complete="handleDailyComplete"
              />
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
