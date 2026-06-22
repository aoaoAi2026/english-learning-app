<script setup lang="ts">
import type { Achievement } from '../types';

defineProps<{
  achievements: Achievement[];
  magicLeaves: number;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const unlockedCount = (achievements: Achievement[]) => achievements.filter(a => a.unlocked).length;
</script>

<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
      <div class="sticky top-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 flex items-center justify-between">
        <h3 class="text-lg font-bold">🏆 成就中心</h3>
        <button @click="emit('close')" class="text-white/80 hover:text-white text-2xl">&times;</button>
      </div>
      
      <div class="p-4">
        <div class="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 mb-4">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm text-gray-500">魔法屋叶</div>
              <div class="text-3xl font-bold text-yellow-600">{{ magicLeaves }}</div>
            </div>
            <div class="text-5xl">🌟</div>
          </div>
        </div>
        
        <div class="mb-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm text-gray-600">成就解锁进度</span>
            <span class="text-sm font-medium text-purple-600">{{ unlockedCount(achievements) }}/{{ achievements.length }}</span>
          </div>
          <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              class="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all"
              :style="{ width: `${(unlockedCount(achievements) / achievements.length) * 100}%` }"
            ></div>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-3">
          <div 
            v-for="achievement in achievements" 
            :key="achievement.id"
            :class="[
              'relative rounded-xl p-4 border-2 transition-all',
              achievement.unlocked 
                ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300' 
                : 'bg-gray-50 border-gray-200 opacity-70'
            ]"
          >
            <div class="flex items-center gap-3">
              <div :class="[
                'w-12 h-12 rounded-full flex items-center justify-center text-2xl',
                achievement.unlocked ? 'bg-green-200' : 'bg-gray-200'
              ]">
                {{ achievement.unlocked ? achievement.icon : '🔒' }}
              </div>
              <div class="flex-1">
                <div :class="[
                  'font-bold',
                  achievement.unlocked ? 'text-green-700' : 'text-gray-500'
                ]">
                  {{ achievement.name }}
                </div>
                <div class="text-xs text-gray-500">{{ achievement.description }}</div>
              </div>
            </div>
            <div 
              v-if="achievement.unlocked" 
              class="absolute top-2 right-2"
            >
              <span class="text-green-500">✓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
