<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import type { Exam } from '../types';

const props = defineProps<{
  exam: Exam;
  isModal?: boolean;
}>();

const emit = defineEmits<{
  (e: 'complete', score: number, total: number): void;
  (e: 'close'): void;
}>();

const currentIndex = ref(0);
const selectedAnswers = ref<Record<string, string>>({});
const timeLeft = ref(0);
const isSubmitted = ref(false);
let timer: ReturnType<typeof setInterval> | null = null;

const currentQuestion = computed(() => props.exam.questions[currentIndex.value]);
const isLast = computed(() => currentIndex.value === props.exam.questions.length - 1);
const answeredCount = computed(() => Object.keys(selectedAnswers.value).length);

onMounted(() => {
  timeLeft.value = props.exam.timeLimit * 60;
  timer = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--;
    } else {
      submitExam();
    }
  }, 1000);
});

onUnmounted(() => {
  if (timer) {
    clearInterval(timer);
  }
});

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function selectAnswer(answer: string) {
  selectedAnswers.value[currentQuestion.value.id] = answer;
}

function goToQuestion(index: number) {
  currentIndex.value = index;
}

function submitExam() {
  if (timer) {
    clearInterval(timer);
  }
  
  let score = 0;
  props.exam.questions.forEach(q => {
    if (selectedAnswers.value[q.id] === q.answer) {
      score += q.score;
    }
  });
  
  isSubmitted.value = true;
  emit('complete', score, props.exam.questions.length);
}

function getScorePercentage(): number {
  let correct = 0;
  props.exam.questions.forEach(q => {
    if (selectedAnswers.value[q.id] === q.answer) {
      correct++;
    }
  });
  return Math.round((correct / props.exam.questions.length) * 100);
}
</script>

<template>
  <div v-if="isModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      <div class="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
        <h3 class="text-lg font-bold text-gray-800">📝 {{ exam.type === 'daily' ? '每日测试' : exam.type === 'weekly' ? '周测' : '阶段测试' }}</h3>
        <button @click="emit('close')" class="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
      </div>
      <div class="p-6">
        <div class="space-y-6">
          <div class="flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
            <div class="flex items-center gap-4">
              <div class="text-center">
                <div class="text-2xl font-bold text-gray-800">{{ answeredCount }}/{{ exam.questions.length }}</div>
                <div class="text-xs text-gray-500">已答/总数</div>
              </div>
              <div class="h-8 w-px bg-gray-300"></div>
              <div class="text-center">
                <div class="text-2xl font-bold" :class="timeLeft < 60 ? 'text-red-500' : 'text-gray-800'">
                  {{ formatTime(timeLeft) }}
                </div>
                <div class="text-xs text-gray-500">剩余时间</div>
              </div>
            </div>
            <button
              @click="submitExam"
              :disabled="answeredCount === 0"
              :class="[
                'px-6 py-2 rounded-lg font-medium transition-all',
                answeredCount > 0
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-md'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              ]"
            >
              提交试卷
            </button>
          </div>

          <div v-if="!isSubmitted" class="space-y-4">
            <div class="flex gap-1 flex-wrap">
              <button
                v-for="(q, index) in exam.questions"
                :key="q.id"
                @click="goToQuestion(index)"
                :class="[
                  'w-10 h-10 rounded-lg text-sm font-medium transition-all',
                  currentIndex === index ? 'bg-purple-500 text-white' :
                  selectedAnswers[q.id] ? 'bg-green-100 text-green-700' :
                  'bg-gray-100 text-gray-600 hover:bg-gray-200'
                ]"
              >
                {{ index + 1 }}
              </button>
            </div>

            <div class="bg-gray-50 rounded-xl p-5">
              <div class="flex items-start gap-3 mb-4">
                <span class="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {{ currentIndex + 1 }}
                </span>
                <div class="flex-1">
                  <div class="text-sm text-gray-500 mb-1">
                    {{ currentQuestion.type === 'choice' ? '选择题' : currentQuestion.type === 'fill' ? '填空题' : currentQuestion.type === 'writing' ? '写作题' : '听力题' }}
                  </div>
                  <div class="text-lg font-medium text-gray-800">
                    {{ currentQuestion.question }}
                  </div>
                </div>
                <span class="text-sm text-gray-400">{{ currentQuestion.score }}分</span>
              </div>

              <div v-if="currentQuestion.type === 'choice'" class="space-y-2">
                <button
                  v-for="(option, index) in currentQuestion.options"
                  :key="index"
                  @click="selectAnswer(option)"
                  :class="[
                    'w-full p-3 rounded-lg text-left transition-all border-2',
                    selectedAnswers[currentQuestion.id] === option
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  ]"
                >
                  <div class="flex items-center gap-3">
                    <span :class="[
                      'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                      selectedAnswers[currentQuestion.id] === option
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    ]">
                      {{ ['A', 'B', 'C', 'D'][index] }}
                    </span>
                    <span>{{ option }}</span>
                  </div>
                </button>
              </div>

              <div v-else-if="currentQuestion.type === 'fill'" class="space-y-3">
                <input
                  v-model="selectedAnswers[currentQuestion.id]"
                  type="text"
                  :placeholder="currentQuestion.hint"
                  class="w-full p-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div class="flex justify-between mt-4">
                <button
                  v-if="currentIndex > 0"
                  @click="currentIndex--"
                  class="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  ← 上一题
                </button>
                <div v-else></div>
                <button
                  v-if="!isLast"
                  @click="currentIndex++"
                  class="px-4 py-2 text-purple-600 hover:text-purple-800 font-medium"
                >
                  下一题 →
                </button>
              </div>
            </div>
          </div>

          <div v-else class="text-center py-8">
            <div :class="['text-6xl mb-4', getScorePercentage() >= 80 ? 'text-green-500' : getScorePercentage() >= 60 ? 'text-yellow-500' : 'text-red-500']">
              {{ getScorePercentage() >= 80 ? '🎉' : getScorePercentage() >= 60 ? '👍' : '💪' }}
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-2">
              {{ getScorePercentage() >= exam.passingScore * 10 ? '恭喜通过!' : '继续加油!' }}
            </h3>
            <p class="text-gray-600 mb-4">
              得分: {{ getScorePercentage() }}% ({{ answeredCount }}/{{ exam.questions.length }} 题正确)
            </p>
            <div class="flex justify-center gap-4">
              <button
                @click="emit('close')"
                class="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300"
              >
                返回首页
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="space-y-6">
    <div class="flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
      <div class="flex items-center gap-4">
        <div class="text-center">
          <div class="text-2xl font-bold text-gray-800">{{ answeredCount }}/{{ exam.questions.length }}</div>
          <div class="text-xs text-gray-500">已答/总数</div>
        </div>
        <div class="h-8 w-px bg-gray-300"></div>
        <div class="text-center">
          <div class="text-2xl font-bold" :class="timeLeft < 60 ? 'text-red-500' : 'text-gray-800'">
            {{ formatTime(timeLeft) }}
          </div>
          <div class="text-xs text-gray-500">剩余时间</div>
        </div>
      </div>
      <button
        @click="submitExam"
        :disabled="answeredCount === 0"
        :class="[
          'px-6 py-2 rounded-lg font-medium transition-all',
          answeredCount > 0
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-md'
            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
        ]"
      >
        提交试卷
      </button>
    </div>

    <div v-if="!isSubmitted" class="space-y-4">
      <div class="flex gap-1 flex-wrap">
        <button
          v-for="(q, index) in exam.questions"
          :key="q.id"
          @click="goToQuestion(index)"
          :class="[
            'w-10 h-10 rounded-lg text-sm font-medium transition-all',
            currentIndex === index ? 'bg-purple-500 text-white' :
            selectedAnswers[q.id] ? 'bg-green-100 text-green-700' :
            'bg-gray-100 text-gray-600 hover:bg-gray-200'
          ]"
        >
          {{ index + 1 }}
        </button>
      </div>

      <div class="bg-gray-50 rounded-xl p-5">
        <div class="flex items-start gap-3 mb-4">
          <span class="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
            {{ currentIndex + 1 }}
          </span>
          <div class="flex-1">
            <div class="text-sm text-gray-500 mb-1">
              {{ currentQuestion.type === 'choice' ? '选择题' : currentQuestion.type === 'fill' ? '填空题' : currentQuestion.type === 'writing' ? '写作题' : '听力题' }}
            </div>
            <div class="text-lg font-medium text-gray-800">
              {{ currentQuestion.question }}
            </div>
          </div>
          <span class="text-sm text-gray-400">{{ currentQuestion.score }}分</span>
        </div>

        <div v-if="currentQuestion.type === 'choice'" class="space-y-2">
          <button
            v-for="(option, index) in currentQuestion.options"
            :key="index"
            @click="selectAnswer(option)"
            :class="[
              'w-full p-3 rounded-lg text-left transition-all border-2',
              selectedAnswers[currentQuestion.id] === option
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 hover:border-purple-300'
            ]"
          >
            <div class="flex items-center gap-3">
              <span :class="[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                selectedAnswers[currentQuestion.id] === option
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 text-gray-600'
              ]">
                {{ ['A', 'B', 'C', 'D'][index] }}
              </span>
              <span>{{ option }}</span>
            </div>
          </button>
        </div>

        <div v-else-if="currentQuestion.type === 'fill'" class="space-y-3">
          <input
            v-model="selectedAnswers[currentQuestion.id]"
            type="text"
            :placeholder="currentQuestion.hint"
            class="w-full p-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <div class="flex justify-between mt-4">
          <button
            v-if="currentIndex > 0"
            @click="currentIndex--"
            class="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            ← 上一题
          </button>
          <div v-else></div>
          <button
            v-if="!isLast"
            @click="currentIndex++"
            class="px-4 py-2 text-purple-600 hover:text-purple-800 font-medium"
          >
            下一题 →
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-8">
      <div :class="['text-6xl mb-4', getScorePercentage() >= 80 ? 'text-green-500' : getScorePercentage() >= 60 ? 'text-yellow-500' : 'text-red-500']">
        {{ getScorePercentage() >= 80 ? '🎉' : getScorePercentage() >= 60 ? '👍' : '💪' }}
      </div>
      <h3 class="text-2xl font-bold text-gray-800 mb-2">
        {{ getScorePercentage() >= exam.passingScore * 10 ? '恭喜通过!' : '继续加油!' }}
      </h3>
      <p class="text-gray-600 mb-4">
        得分: {{ getScorePercentage() }}% ({{ answeredCount }}/{{ exam.questions.length }} 题正确)
      </p>
    </div>
  </div>
</template>
