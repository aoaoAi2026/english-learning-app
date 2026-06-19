<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText } from '@/composables/useAudio'
import { getAllPhoneticsGroups, getPhoneticsComparisons, searchPhoneticsSymbols, countTotalPhoneticsSymbols } from '@/services/phoneticsService'
import type { PhoneticsGroup, PhoneticsSymbol, PhoneticsComparison } from '@/types'

const groups = ref<PhoneticsGroup[]>(getAllPhoneticsGroups())
const comparisons = ref<PhoneticsComparison[]>(getPhoneticsComparisons())
const selectedSymbol = ref<PhoneticsSymbol | null>(null)
const searchKeyword = ref('')

const totalSymbols = countTotalPhoneticsSymbols()

const searchResults = computed(() => {
  if (!searchKeyword.value.trim()) return []
  return searchPhoneticsSymbols(searchKeyword.value)
})

function selectSymbol(symbol: PhoneticsSymbol) {
  selectedSymbol.value = symbol
  if (symbol.examples && symbol.examples.length > 0) {
    playText(symbol.examples[0].word, 0.9, 'en')
  }
}

function playWord(word: string) {
  playText(word, 0.9, 'en')
}

function getGroupColor(index: number): string {
  const colors = [
    'border-blue-400 bg-blue-50 hover:border-blue-500',
    'border-green-400 bg-green-50 hover:border-green-500',
    'border-orange-400 bg-orange-50 hover:border-orange-500',
    'border-purple-400 bg-purple-50 hover:border-purple-500',
    'border-pink-400 bg-pink-50 hover:border-pink-500',
    'border-cyan-400 bg-cyan-50 hover:border-cyan-500',
    'border-amber-400 bg-amber-50 hover:border-amber-500'
  ]
  return colors[index % colors.length]
}


</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🔣 国际音标</h1>
      <p class="text-slate-500">{{ totalSymbols }} 个国际音标表 · 点击音标听发音，查看口型示意</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-4">
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="🔍 搜索音标、例词 或 关键词..."
        class="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400"
      />
      <div v-if="searchKeyword.trim()" class="mt-3 text-xs text-slate-500">
        找到 {{ searchResults.length }} 个相关音标
      </div>
    </div>

    <div v-if="searchKeyword.trim() && searchResults.length > 0" class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 mb-4 border-2 border-blue-200">
      <h2 class="text-lg font-bold text-blue-800 mb-4">📌 搜索结果</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
        <button
          v-for="s in searchResults"
          :key="s.id"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center bg-white hover:bg-blue-100 border-blue-300 hover:border-blue-500 shadow-sm"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.name }}</p>
        </button>
      </div>
    </div>

    <section
      v-for="(group, groupIndex) in groups"
      :key="group.id"
      class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4"
    >
      <h2 class="text-lg font-bold text-slate-800 mb-1">{{ group.title }} - {{ group.symbols.length }} 个</h2>
      <p class="text-sm text-slate-500 mb-4">{{ group.subtitle }}</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
        <button
          v-for="s in group.symbols"
          :key="s.id"
          @click="selectSymbol(s)"
          class="p-3 rounded-xl border-2 transition-all text-center"
          :class="selectedSymbol?.id === s.id ? getGroupColor(groupIndex) + ' shadow' : 'border-slate-200 hover:' + getGroupColor(groupIndex)"
        >
          <p class="text-lg font-bold text-slate-800">{{ s.symbol }}</p>
          <p class="text-xs text-slate-500 mt-1">{{ s.name }}</p>
        </button>
      </div>
    </section>

    <div v-if="selectedSymbol" class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 mb-4 border-2 border-blue-200">
      <div class="flex items-baseline justify-between mb-3">
        <h3 class="text-3xl font-bold text-blue-700">{{ selectedSymbol.symbol }}</h3>
        <span class="text-sm text-slate-500">{{ selectedSymbol.name }}</span>
      </div>
      <p class="text-sm text-slate-700 mb-3 bg-white rounded-lg p-3">
        <span class="font-semibold text-blue-600">发音说明：</span>{{ selectedSymbol.description }}
      </p>
      <p class="text-sm text-slate-700 mb-3 bg-white rounded-lg p-3">
        <span class="font-semibold text-blue-600">口型示意：</span>{{ selectedSymbol.mouth }}
      </p>
      <div class="mb-3">
        <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">例词</h4>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
          <button
            v-for="(ex, idx) in selectedSymbol.examples"
            :key="idx"
            @click="playWord(ex.word)"
            class="p-3 bg-white hover:bg-blue-100 rounded-xl text-left transition-colors shadow-sm"
          >
            <p class="font-bold text-slate-800">{{ ex.word }} 🔊</p>
            <p class="text-xs text-slate-500">{{ ex.phonetic }} · {{ ex.zh }}</p>
          </button>
        </div>
      </div>
      <button
        @click="playText(selectedSymbol.examples[0]?.word || '', 0.9, 'en')"
        class="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-semibold"
      >
        🔊 再听一次
      </button>
    </div>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <h2 class="text-lg font-bold text-slate-800 mb-4">🎯 中国学生难点专项对比</h2>
      <div class="space-y-4">
        <div
          v-for="comp in comparisons"
          :key="comp.id"
          class="border border-slate-200 rounded-xl p-4"
        >
          <h3 class="text-sm font-bold text-slate-700 mb-3">{{ comp.title }}</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
            <button
              v-for="s in comp.sounds"
              :key="s.id"
              @click="selectSymbol(s)"
              class="flex items-center justify-between p-3 bg-slate-50 hover:bg-blue-50 rounded-xl text-left transition-colors"
            >
              <div>
                <p class="font-bold text-slate-800">{{ s.symbol }} · {{ s.name }}</p>
                <p class="text-xs text-slate-500">{{ s.mouth }}</p>
              </div>
              <span class="text-xs text-slate-400">🔊</span>
            </button>
          </div>
          <p class="text-xs text-slate-500 bg-yellow-50 p-3 rounded-lg">💡 {{ comp.tip }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
