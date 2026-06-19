<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText } from '@/composables/useAudio'
import { getAllPhonicsLevels, getTotalPhonicsRules, searchPhonicsRules } from '@/services/phonicsService'
import type { PhonicsLevel, PhonicsRule } from '@/types'

const levels = ref<PhonicsLevel[]>(getAllPhonicsLevels())
const activeLevel = ref(0)
const searchKeyword = ref('')

const totalRules = getTotalPhonicsRules()

const currentLevel = computed(() => levels.value[activeLevel.value])

const searchResults = computed(() => {
  if (!searchKeyword.value.trim()) return []
  return searchPhonicsRules(searchKeyword.value)
})

function setLevel(index: number) {
  activeLevel.value = index
}

function playWord(word: string) {
  playText(word, 0.9, 'en')
}

function playRule(rule: PhonicsRule) {
  playText(rule.rule, 0.9, 'en')
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🔤 自然拼读</h1>
      <p class="text-slate-500">从字母发音到组合规则，系统掌握 {{ totalRules }} 条拼读规则</p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-4">
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="🔍 搜索字母、发音规则 或 例词..."
        class="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-400"
      />
      <div v-if="searchKeyword.trim()" class="mt-3 text-xs text-slate-500">
        找到 {{ searchResults.length }} 条相关规则
      </div>
    </div>

    <div v-if="searchKeyword.trim() && searchResults.length > 0" class="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-4">
      <h2 class="text-lg font-bold text-yellow-800 mb-4">📌 搜索结果</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="rule in searchResults"
          :key="rule.id"
          class="p-4 bg-white border border-yellow-200 rounded-xl hover:border-yellow-400 shadow-sm transition-all"
        >
          <div class="flex items-center justify-between mb-2">
            <button
              @click="playRule(rule)"
              class="text-xl font-bold text-yellow-700 hover:text-yellow-900 cursor-pointer"
            >
              {{ rule.rule }}
              <span class="text-sm text-yellow-600 ml-2">🔊</span>
            </button>
            <span class="text-sm text-slate-500">{{ rule.sound }}</span>
          </div>
          <p class="text-sm text-slate-600 mb-2">{{ rule.description }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="(ex, idx) in rule.examples"
              :key="idx"
              @click="playWord(ex.word)"
              class="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors"
            >
              {{ ex.word }} ({{ ex.zh }}) 🔊
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-2 flex-wrap mb-6">
      <button
        v-for="(lv, idx) in levels"
        :key="lv.level"
        @click="setLevel(idx)"
        class="px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
        :class="activeLevel === idx ? 'bg-purple-500 text-white shadow' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'"
      >
        Level {{ lv.level }}：{{ lv.title.split(' ')[0] }}
      </button>
    </div>

    <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <div class="flex items-baseline justify-between mb-1">
        <h2 class="text-xl font-bold text-slate-800">
          Level {{ currentLevel.level }}：{{ currentLevel.title }}
        </h2>
        <span class="text-xs text-slate-400">{{ currentLevel.rules.length }} 条规则</span>
      </div>
      <p class="text-sm text-slate-500 mb-6">{{ currentLevel.subtitle }}</p>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="rule in currentLevel.rules"
          :key="rule.id"
          class="p-4 border border-slate-200 rounded-xl hover:border-purple-300 hover:shadow-sm transition-all"
        >
          <div class="flex items-baseline justify-between mb-3">
            <button
              @click="playRule(rule)"
              class="text-2xl font-bold text-purple-700 hover:text-purple-900 cursor-pointer"
            >
              {{ rule.rule }}
              <span class="text-xs text-purple-500 ml-2">🔊</span>
            </button>
            <span class="text-sm text-slate-500">{{ rule.sound }}</span>
          </div>
          <p class="text-sm text-slate-600 mb-3">{{ rule.description }}</p>
          <ul class="space-y-1">
            <li
              v-for="(ex, idx) in rule.examples" :key="idx"
              @click="playWord(ex.word)"
              class="flex items-center justify-between text-sm cursor-pointer hover:bg-purple-50 px-2 py-1 rounded transition-colors"
            >
              <span class="text-slate-700 font-medium">{{ ex.word }}</span>
              <span class="text-xs text-slate-400">{{ ex.zh }} 🔊</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <div class="bg-purple-50 rounded-2xl p-4 text-center">
      <p class="text-xs text-purple-700">💡 小贴士：点击任意单词或规则可听发音，多多跟读练习口腔肌肉</p>
    </div>
  </div>
</template>
