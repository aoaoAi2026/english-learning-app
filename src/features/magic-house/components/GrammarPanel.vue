<script setup lang="ts">
import { useAudio } from '@/composables/useAudio';
import type { GrammarTopic } from '../types';

const { playText, isSpeaking } = useAudio();

defineProps<{
  grammar: GrammarTopic;
}>();
</script>

<template>
  <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
    <div class="flex items-center gap-2 mb-4">
      <span class="text-xl">📚</span>
      <h4 class="font-bold text-gray-800">{{ grammar.name }}</h4>
    </div>
    
    <p class="text-sm text-gray-600 mb-4">{{ grammar.description }}</p>
    
    <div class="space-y-4">
      <div class="bg-white rounded-lg p-4">
        <div class="text-xs font-medium text-blue-600 mb-2">💡 示例</div>
        <div class="space-y-1">
          <div 
            v-for="(example, index) in grammar.examples" 
            :key="index"
            class="text-sm text-gray-700 bg-blue-50 px-3 py-2 rounded-lg flex items-center justify-between gap-2"
          >
            <span class="flex-1">{{ example }}</span>
            <button 
              @click.stop="playText(example, 0.8, 'us')"
              :class="[
                'w-6 h-6 rounded-full flex items-center justify-center transition-all text-xs flex-shrink-0',
                isSpeaking ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
              ]"
            >
              🔊
            </button>
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-lg p-4">
        <div class="text-xs font-medium text-green-600 mb-2">📋 规则</div>
        <ul class="space-y-1">
          <li 
            v-for="(rule, index) in grammar.rules" 
            :key="index"
            class="text-sm text-gray-700 flex items-start gap-2"
          >
            <span class="text-green-500 mt-1">✓</span>
            <span>{{ rule }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
