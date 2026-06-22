<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Exercise } from '../types';

const props = defineProps<{
  exercises: Exercise[];
}>();

const emit = defineEmits<{
  (e: 'progress', progress: number): void;
  (e: 'complete'): void;
}>();

const currentIndex = ref(0);
const selectedAnswers = ref<Record<string, string>>({});
const showFeedback = ref<Record<string, boolean>>({});
const correctAnswers = ref<number>(0);
const answeredCount = ref(0);

const currentExercise = computed(() => props.exercises[currentIndex.value]);
const isLast = computed(() => currentIndex.value === props.exercises.length - 1);
const progress = computed(() => Math.round((answeredCount.value / props.exercises.length) * 100));

function selectAnswer(answer: string) {
  selectedAnswers.value[currentExercise.value.id] = answer;
}

function submitAnswer() {
  const exercise = currentExercise.value;
  const selected = selectedAnswers.value[exercise.id];
  
  if (!selected) return;
  
  showFeedback.value[exercise.id] = true;
  answeredCount.value++;
  
  if (selected === exercise.answer) {
    correctAnswers.value++;
  }
  
  emit('progress', progress.value);
  
  if (!isLast.value) {
    setTimeout(() => {
      currentIndex.value++;
    }, 1000);
  } else {
    setTimeout(() => {
      emit('complete');
    }, 1500);
  }
}

function isCorrect(exerciseId: string): boolean {
  return selectedAnswers.value[exerciseId] === props.exercises.find(e => e.id === exerciseId)?.answer;
}
</script>

<template>
  <div class="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-5 border border-orange-200">
    <div class="flex items-center justify-between mb-4">
      <div class="text-sm text-gray-600">
        练习 {{ currentIndex + 1 }} / {{ exercises.length }}
      </div>
      <div class="text-sm font-medium text-gray-700">
        得分: {{ correctAnswers }}/{{ answeredCount }}
      </div>
    </div>
    
    <div class="h-2 bg-white rounded-full overflow-hidden mb-6">
      <div 
        class="h-full bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full transition-all duration-300"
        :style="{ width: `${progress}%` }"
      ></div>
    </div>
    
    <div v-if="currentExercise" class="bg-white rounded-xl p-5">
      <div class="text-lg font-medium text-gray-800 mb-4">
        {{ currentExercise.question }}
      </div>
      
      <div v-if="currentExercise.type === 'choice'" class="space-y-3">
        <button
          v-for="(option, index) in currentExercise.options"
          :key="index"
          @click="selectAnswer(option)"
          :disabled="showFeedback[currentExercise.id]"
          :class="[
            'w-full p-3 rounded-lg text-left transition-all border-2',
            selectedAnswers[currentExercise.id] === option 
              ? (showFeedback[currentExercise.id] 
                ? (isCorrect(currentExercise.id) ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50')
                : 'border-purple-500 bg-purple-50')
              : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50',
            showFeedback[currentExercise.id] && option === currentExercise.answer ? 'border-green-500 bg-green-50' : ''
          ]"
        >
          <div class="flex items-center gap-3">
            <span :class="[
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
              selectedAnswers[currentExercise.id] === option 
                ? (showFeedback[currentExercise.id]
                  ? (isCorrect(currentExercise.id) ? 'bg-green-500 text-white' : 'bg-red-500 text-white')
                  : 'bg-purple-500 text-white')
                : 'bg-gray-200 text-gray-600'
            ]">
              {{ ['A', 'B', 'C', 'D'][index] }}
            </span>
            <span :class="[
              'flex-1',
              showFeedback[currentExercise.id] && option === currentExercise.answer ? 'text-green-600 font-medium' : '',
              showFeedback[currentExercise.id] && selectedAnswers[currentExercise.id] === option && !isCorrect(currentExercise.id) ? 'text-red-600' : ''
            ]">
              {{ option }}
            </span>
            <span v-if="showFeedback[currentExercise.id] && option === currentExercise.answer" class="text-green-500">✓</span>
            <span v-if="showFeedback[currentExercise.id] && selectedAnswers[currentExercise.id] === option && !isCorrect(currentExercise.id)" class="text-red-500">✗</span>
          </div>
        </button>
      </div>
      
      <div v-else-if="currentExercise.type === 'fill'" class="space-y-3">
        <input
          v-model="selectedAnswers[currentExercise.id]"
          :disabled="showFeedback[currentExercise.id]"
          type="text"
          :placeholder="currentExercise.hint"
          class="w-full p-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-all"
          @keyup.enter="submitAnswer"
        />
        <div v-if="showFeedback[currentExercise.id]" class="text-sm">
          <span :class="isCorrect(currentExercise.id) ? 'text-green-600' : 'text-red-600'">
            {{ isCorrect(currentExercise.id) ? '✅ 正确!' : `❌ 正确答案: ${currentExercise.answer}` }}
          </span>
        </div>
      </div>
      
      <button
        @click="submitAnswer"
        :disabled="!selectedAnswers[currentExercise.id] || showFeedback[currentExercise.id]"
        :class="[
          'w-full mt-4 py-3 rounded-lg font-medium transition-all',
          selectedAnswers[currentExercise.id] && !showFeedback[currentExercise.id]
            ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:shadow-md'
            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
        ]"
      >
        {{ isLast ? '提交并完成' : '下一题 →' }}
      </button>
    </div>
    
    <div v-if="answeredCount === exercises.length" class="text-center mt-4">
      <div class="text-2xl mb-2">🎉</div>
      <div class="text-lg font-bold text-gray-800">
        练习完成! 得分: {{ correctAnswers }}/{{ exercises.length }}
      </div>
    </div>
  </div>
</template>
