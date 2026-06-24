<script setup lang="ts">
import { ref } from 'vue';
import { useAudio } from '@/composables/useAudio';
import type { Word } from '../types';

const props = defineProps<{
  word: Word;
  compact?: boolean;
}>();

const { isSpeaking, playText } = useAudio();
const showDetail = ref(false);

function speakWord() {
  playText(props.word.word, 0.8, 'us');
}

function speakExample() {
  if (props.word.example) {
    playText(props.word.example, 0.8, 'us');
  }
}
</script>

<template>
  <div 
    :class="[
      'relative rounded-xl p-4 border-2 transition-all',
      compact ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 hover:shadow-md cursor-pointer' : 'bg-white border-gray-200',
      showDetail && !compact ? 'border-purple-400 shadow-lg' : ''
    ]"
    @click="!compact && (showDetail = !showDetail)"
  >
    <div class="flex items-center justify-between">
      <div class="flex-1">
        <div class="flex items-center gap-2">
          <span class="text-xl font-bold text-gray-800">{{ word.word }}</span>
          <button 
            @click.stop="speakWord"
            :class="[
              'w-8 h-8 rounded-full flex items-center justify-center transition-all',
              isSpeaking ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-purple-100'
            ]"
          >
            🔊
          </button>
        </div>
        <div class="text-sm text-gray-500">{{ word.phonetic }}</div>
        <div class="text-sm font-medium text-gray-700">{{ word.meaning }}</div>
      </div>
      <div v-if="compact" class="text-2xl">📖</div>
    </div>
    
    <div v-if="!compact" class="mt-4 space-y-3">
      <div v-if="showDetail" class="space-y-2">
        <div class="bg-yellow-50 rounded-lg p-3">
          <div class="flex items-center justify-between mb-1">
            <div class="text-xs text-yellow-600 font-medium">📝 例句</div>
            <button 
              v-if="word.example"
              @click.stop="speakExample"
              :class="[
                'w-6 h-6 rounded-full flex items-center justify-center transition-all text-xs',
                isSpeaking ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200'
              ]"
            >
              🔊
            </button>
          </div>
          <div class="text-sm text-gray-700">{{ word.example }}</div>
        </div>
        
        <div class="bg-blue-50 rounded-lg p-3">
          <div class="text-xs text-blue-600 font-medium mb-2">🧠 词根词缀分析</div>
          <div class="grid grid-cols-3 gap-2 text-xs">
            <div class="bg-blue-100 rounded px-2 py-1 text-center">
              <div class="text-blue-600 font-medium">前缀</div>
              <div class="text-blue-800">{{ word.rootAffix.prefix || '-' }}</div>
            </div>
            <div class="bg-blue-100 rounded px-2 py-1 text-center">
              <div class="text-blue-600 font-medium">词根</div>
              <div class="text-blue-800">{{ word.rootAffix.root || '-' }}</div>
            </div>
            <div class="bg-blue-100 rounded px-2 py-1 text-center">
              <div class="text-blue-600 font-medium">后缀</div>
              <div class="text-blue-800">{{ word.rootAffix.suffix || '-' }}</div>
            </div>
          </div>
          <div class="mt-2 text-xs text-blue-700">
            {{ word.rootAffix.analysis }}
          </div>
        </div>
        
        <div class="flex items-center justify-between text-xs text-gray-500">
          <span>等级: Level {{ word.level }}</span>
          <span>分类: {{ word.category }}</span>
        </div>
      </div>
      
      <button 
        v-if="!showDetail"
        @click.stop="showDetail = true"
        class="text-sm text-purple-600 hover:text-purple-700 font-medium"
      >
        查看详情 →
      </button>
      <button 
        v-else
        @click.stop="showDetail = false"
        class="text-sm text-gray-500 hover:text-gray-700 font-medium"
      >
        收起详情
      </button>
    </div>
  </div>
</template>
