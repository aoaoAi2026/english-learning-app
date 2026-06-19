<script setup lang="ts">
import { ref, computed } from 'vue'
import { playText } from '@/composables/useAudio'
import { getAllPrefixes, getAllSuffixes, getAllRoots, getTotalCounts, searchRootAffixes } from '@/services/rootsService'
import type { RootAffixKind, RootAffixEntry } from '@/types'

const prefixes = ref<RootAffixEntry[]>(getAllPrefixes())
const suffixes = ref<RootAffixEntry[]>(getAllSuffixes())
const roots = ref<RootAffixEntry[]>(getAllRoots())
const activeTab = ref<RootAffixKind>('prefix')
const expandedId = ref<string | null>(null)
const searchKeyword = ref('')

const totalCounts = getTotalCounts()

const currentItems = computed(() => {
  if (activeTab.value === 'prefix') return prefixes.value
  if (activeTab.value === 'suffix') return suffixes.value
  return roots.value
})

const searchResults = computed(() => {
  if (!searchKeyword.value.trim()) return []
  return searchRootAffixes(searchKeyword.value)
})

function toggle(id: string) {
  expandedId.value = expandedId.value === id ? null : id
}

function speak(word: string) {
  playText(word, 0.9, 'en')
}

function getKindName(kind: RootAffixKind): string {
  if (kind === 'prefix') return `前缀 (${prefixes.value.length})`
  if (kind === 'suffix') return `后缀 (${suffixes.value.length})`
  return `词根 (${roots.value.length})`
}

function cardColor(kind: RootAffixKind): string {
  if (kind === 'prefix') return 'from-emerald-100 to-teal-100 border-emerald-200'
  if (kind === 'suffix') return 'from-sky-100 to-blue-100 border-sky-200'
  return 'from-violet-100 to-purple-100 border-violet-200'
}

function headerColor(kind: RootAffixKind): string {
  if (kind === 'prefix') return 'bg-emerald-500 text-white'
  if (kind === 'suffix') return 'bg-sky-500 text-white'
  return 'bg-violet-500 text-white'
}

function getTabColor(kind: RootAffixKind): string {
  if (kind === 'prefix') return 'bg-emerald-500 text-white'
  if (kind === 'suffix') return 'bg-sky-500 text-white'
  return 'bg-violet-500 text-white'
}

function getResultColor(kind: RootAffixKind): string {
  if (kind === 'prefix') return 'border-emerald-300 bg-emerald-50 hover:border-emerald-500'
  if (kind === 'suffix') return 'border-sky-300 bg-sky-50 hover:border-sky-500'
  return 'border-violet-300 bg-violet-50 hover:border-violet-500'
}

function getResultTextColor(kind: RootAffixKind): string {
  if (kind === 'prefix') return 'text-emerald-700'
  if (kind === 'suffix') return 'text-sky-700'
  return 'text-violet-700'
}
</script>

<template>
  <div class="p-4 md:p-8 max-w-6xl mx-auto">
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-slate-800 mb-2">🌳 词根词缀</h1>
      <p class="text-slate-500">
        掌握 {{ totalCounts.prefixes + totalCounts.suffixes + totalCounts.roots }} 个核心词根词缀，快速扩展词汇量
        （{{ totalCounts.prefixes }} 前缀 · {{ totalCounts.suffixes }} 后缀 · {{ totalCounts.roots }} 词根）
      </p>
    </header>

    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-4">
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="🔍 搜索词根、词缀、含义 或 例词..."
        class="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-violet-400"
      />
      <div v-if="searchKeyword.trim()" class="mt-3 text-xs text-slate-500">
        找到 {{ searchResults.length }} 条相关结果
      </div>
    </div>

    <div v-if="searchKeyword.trim() && searchResults.length > 0" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-4">
      <h2 class="text-lg font-bold text-slate-800 mb-4">📌 搜索结果</h2>
      <div class="space-y-3">
        <div
          v-for="item in searchResults"
          :key="item.id"
          class="p-4 rounded-xl border-2 transition-all cursor-pointer"
          :class="[getResultColor(item.kind)]"
          @click="toggle(item.id)"
        >
          <div class="flex items-start gap-4">
            <div
              class="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow"
              :class="headerColor(item.kind)"
            >
              {{ item.symbol.slice(0, 6) }}
            </div>
            <div class="flex-1">
              <p class="font-bold text-slate-800">{{ item.symbol }} · {{ item.meaning }}</p>
              <p class="text-xs text-slate-500 mt-0.5">{{ item.origin }}</p>
              <div v-if="expandedId === item.id" class="mt-3">
                <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">核心例词</h4>
                <div class="flex flex-wrap gap-2 mb-3">
                  <button
                    v-for="(ex, idx) in item.examples"
                    :key="idx"
                    @click.stop="speak(ex.word)"
                    class="px-2 py-1 bg-white text-slate-700 text-sm rounded-lg border border-slate-200 hover:bg-slate-100"
                  >
                    {{ ex.word }} 🔊
                  </button>
                </div>
                <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">相关派生词</h4>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="(rw, idx) in item.relatedWords"
                    :key="idx"
                    @click.stop="speak(rw)"
                    class="px-2 py-1 bg-white text-slate-700 text-xs rounded-lg border border-slate-200 hover:bg-slate-100"
                  >
                    {{ rw }} 🔊
                  </button>
                </div>
              </div>
            </div>
            <span class="text-xs" :class="getResultTextColor(item.kind)">{{ item.kind === 'prefix' ? '前缀' : item.kind === 'suffix' ? '后缀' : '词根' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-2 mb-6 bg-white rounded-2xl p-2 shadow-sm border border-slate-100">
      <button
        v-for="tab in (['prefix', 'suffix', 'root'] as RootAffixKind[])"
        :key="tab"
        @click="activeTab = tab"
        class="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
        :class="activeTab === tab ? getTabColor(tab) : 'text-slate-500 hover:bg-slate-50'"
      >
        {{ getKindName(tab) }}
      </button>
    </div>

    <div class="space-y-3">
      <div
        v-for="item in currentItems"
        :key="item.id"
        class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-shadow hover:shadow-md"
      >
        <div
          @click="toggle(item.id)"
          class="p-4 cursor-pointer flex items-center gap-4"
          :class="[cardColor(item.kind), expandedId === item.id ? 'rounded-none' : '']"
        >
          <div class="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow"
            :class="headerColor(item.kind)"
          >
            {{ item.symbol.slice(0, 6) }}
          </div>
          <div class="flex-1">
            <p class="font-bold text-slate-800">{{ item.symbol }} <span class="text-slate-500 text-sm font-normal">{{ item.meaning }}</span></p>
            <p class="text-xs text-slate-500 mt-0.5">来源：{{ item.origin }}</p>
          </div>
          <span class="text-slate-500 text-xl transition-transform" :class="{ 'rotate-180': expandedId === item.id }">⌄</span>
        </div>

        <div v-if="expandedId === item.id" class="p-5 bg-white border-t border-slate-100">
          <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">核心例词</h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
            <button
              v-for="(ex, idx) in item.examples"
              :key="idx"
              @click="speak(ex.word)"
              class="p-3 bg-slate-50 hover:bg-blue-50 rounded-xl cursor-pointer transition-colors text-left"
            >
              <p class="font-semibold text-slate-800">{{ ex.word }} 🔊</p>
              <p class="text-xs text-slate-500">{{ ex.meaning }}</p>
            </button>
          </div>

          <h4 class="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide">相关派生词</h4>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="(rw, idx) in item.relatedWords"
              :key="idx"
              @click="speak(rw)"
              class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-lg"
            >
              {{ rw }} 🔊
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-6 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-5 text-center">
      <p class="text-sm text-indigo-700">
        💡 小贴士：记忆词根词缀是扩展词汇的高效方法。一个核心词根往往能衍生出 20-50 个相关单词！
      </p>
    </div>
  </div>
</template>
