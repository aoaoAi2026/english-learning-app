<script setup lang="ts">
import type { GradeProgress } from '../types';

defineProps<{
  grade: GradeProgress;
  isSelected: boolean;
}>();

const emit = defineEmits<{
  (e: 'select', grade: number): void;
  (e: 'startStudy'): void;
}>();

function getStatusColor(status: string): string {
  switch (status) {
    case 'completed':
      return 'from-green-500 to-emerald-500';
    case 'in_progress':
      return 'from-purple-500 to-pink-500';
    default:
      return 'from-gray-300 to-gray-400';
  }
}

function getStatusText(status: string): string {
  switch (status) {
    case 'completed':
      return '已完成';
    case 'in_progress':
      return '进行中';
    default:
      return '未解锁';
  }
}

function getStatusBg(status: string): string {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-700';
    case 'in_progress':
      return 'bg-purple-100 text-purple-700';
    default:
      return 'bg-gray-100 text-gray-500';
  }
}
</script>

<template>
  <div 
    :class="[
      'relative rounded-xl p-4 border-2 transition-all cursor-pointer',
      grade.status === 'locked' ? 'border-gray-200 bg-gray-50 opacity-70' : 'border-purple-200 bg-white hover:shadow-md',
      isSelected ? 'ring-2 ring-purple-500' : ''
    ]"
    @click="grade.status !== 'locked' && emit('select', grade.grade)"
  >
    <div class="flex items-start justify-between mb-3">
      <div class="flex items-center gap-3">
        <div class="text-3xl">{{ grade.emoji }}</div>
        <div>
          <div class="font-bold text-gray-800">Grade {{ grade.grade }}</div>
          <div class="text-sm text-gray-500">{{ grade.gradeName }}</div>
        </div>
      </div>
      <span :class="['px-2 py-1 rounded-full text-xs font-medium', getStatusBg(grade.status)]">
        {{ getStatusText(grade.status) }}
      </span>
    </div>
    
    <div class="mb-3">
      <div class="flex justify-between text-xs text-gray-500 mb-1">
        <span>任务进度</span>
        <span>{{ grade.progress }}%</span>
      </div>
      <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div 
          :class="['h-full rounded-full transition-all duration-500 bg-gradient-to-r', getStatusColor(grade.status)]"
          :style="{ width: `${grade.progress}%` }"
        ></div>
      </div>
    </div>
    
    <div class="flex flex-wrap gap-1.5">
      <span 
        v-for="task in grade.tasks" 
        :key="task.taskId"
        :class="[
          'px-2 py-1 rounded-lg text-xs',
          task.status === 'completed' ? 'bg-green-100 text-green-700' : 
          task.status === 'in_progress' ? 'bg-blue-100 text-blue-700' : 
          'bg-gray-100 text-gray-400'
        ]"
      >
        {{ task.taskName }}
      </span>
    </div>
    
    <button 
      v-if="grade.status === 'in_progress'"
      @click.stop="emit('startStudy')"
      class="mt-3 w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg text-sm font-medium hover:shadow-md transition-all"
    >
      📚 开始学习
    </button>
    
    <div v-if="grade.status === 'locked'" class="mt-3 text-center text-xs text-gray-400">
      完成前一年级解锁
    </div>
  </div>
</template>
