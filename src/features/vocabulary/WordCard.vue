<template>
  <div class="word-card" :class="{ favorite: isFav }" @click="handleClick">
    <div class="word-top">
      <div class="word-title-row">
        <h3 class="word-text">{{ word.word }}</h3>
        <button
          class="fav-btn"
          :class="{ active: isFav }"
          @click.stop="handleFavorite"
          :title="isFav ? '取消收藏' : '加入收藏'"
        >
          {{ isFav ? '⭐' : '☆' }}
        </button>
      </div>
      <div class="word-meta">
        <span class="word-pos">{{ getPosName(word.partOfSpeech) }}</span>
        <span class="word-diff" title="难度">{{ '★'.repeat(word.difficulty) }}</span>
        <span v-if="word.examFrequency" class="word-freq">{{ getFreqName(word.examFrequency) }}</span>
        <span class="word-grade">{{ word.gradeLevel }}年级</span>
        <span class="word-topic">{{ word.topicCategory }}</span>
      </div>
    </div>

    <div class="phonetic-row">
      <button class="phonetic-btn" @click.stop="playUK" title="播放英音">
        🇬🇧 {{ word.phoneticUK }}
      </button>
      <button class="phonetic-btn" @click.stop="playUS" title="播放美音">
        🇺🇸 {{ word.phoneticUS }}
      </button>
    </div>

    <p class="word-definition">{{ word.definitionCN }}</p>

    <div v-if="firstExample" class="word-example">
      <p class="example-en">"{{ firstExample.en }}"</p>
      <p class="example-zh">{{ firstExample.zh }}</p>
    </div>

    <div v-if="showTags && wordTags.length > 0" class="word-tags">
      <button
        v-for="t in allTags"
        :key="t"
        class="tag-pill"
        :class="{ active: wordTags.includes(t) }"
        @click.stop="$emit('toggle-tag', t)"
      >
        {{ t }}
      </button>
    </div>

    <div class="word-footer">
      <div class="mastery-row">
        <span class="mastery-label">掌握度</span>
        <div class="mastery-stars">
          <span
            v-for="i in 5"
            :key="i"
            class="mastery-star"
            :class="{ filled: i <= masteryLevel }"
            :title="'L' + i"
          >
            {{ i <= masteryLevel ? '●' : '○' }}
          </span>
        </div>
        <span class="mastery-level" v-if="masteryLevel > 0">L{{ masteryLevel }}</span>
      </div>
      <RouterLink :to="`/vocabulary/${word.id}`" class="detail-link" @click.stop>
        学习详情 →
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { WordEntry } from '@/types'
import { useVocabularyStore, useSettingsStore } from '@/stores'
import { playWord } from '@/composables'

const props = withDefaults(
  defineProps<{
    word: WordEntry
    showTags?: boolean
  }>(),
  { showTags: false }
)

const emit = defineEmits<{
  click: [id: string]
  favorite: [id: string]
  'toggle-tag': [tag: string]
}>()

const vocabStore = useVocabularyStore()
const settingsStore = useSettingsStore()

const isFav = computed(() => vocabStore.isFavorite(props.word.id))
const wordTags = computed(() => vocabStore.getFavoriteTags(props.word.id))
const allTags = computed(() => vocabStore.favoriteTags)
const masteryLevel = computed(() => vocabStore.getMasteryLevel(props.word.id))
const firstExample = computed(() => props.word.exampleSentences?.[0])

function getPosName(pos: string): string {
  const map: Record<string, string> = {
    noun: 'n.',
    verb: 'v.',
    adjective: 'adj.',
    adverb: 'adv.',
    pronoun: 'pron.',
    preposition: 'prep.',
    conjunction: 'conj.',
    article: 'art.',
    numeral: 'num.',
    interjection: 'int.'
  }
  return map[pos] || pos
}

function getFreqName(freq: string): string {
  const map: Record<string, string> = {
    high: '高频',
    medium: '中频',
    low: '低频'
  }
  return map[freq] || freq
}

function playUK() {
  playWord(props.word, 'uk', settingsStore.settings.speechRate)
}

function playUS() {
  playWord(props.word, 'us', settingsStore.settings.speechRate)
}

function handleClick() {
  emit('click', props.word.id)
}

function handleFavorite() {
  emit('favorite', props.word.id)
}
</script>

<style scoped>
.word-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 16px;
  transition: all 0.2s;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.word-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.12);
}

.word-card.favorite {
  border-color: rgba(251, 191, 36, 0.4);
  background: linear-gradient(
    135deg,
    var(--bg-primary),
    rgba(251, 191, 36, 0.03)
  );
}

.word-top {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.word-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.word-text {
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  margin: 0;
}

.fav-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--bg-secondary);
  font-size: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  color: var(--text-secondary);
}

.fav-btn.active {
  background: rgba(251, 191, 36, 0.15);
  color: #f59e0b;
}

.fav-btn:hover {
  transform: scale(1.1);
}

.word-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 11px;
  color: var(--text-secondary);
}

.word-pos {
  background: var(--bg-secondary);
  padding: 2px 8px;
  border-radius: 10px;
  color: var(--text-secondary);
}

.word-diff {
  color: #f59e0b;
  letter-spacing: 1px;
}

.word-freq {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  padding: 2px 6px;
  border-radius: 8px;
}

.word-grade,
.word-topic {
  color: var(--text-secondary);
  opacity: 0.8;
}

.phonetic-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.phonetic-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  background: var(--bg-secondary);
  border-radius: 8px;
  font-size: 12px;
  color: var(--text-secondary);
  transition: background 0.2s;
}

.phonetic-btn:hover {
  background: var(--border);
  color: var(--text-primary);
}

.word-definition {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.55;
  margin: 0;
}

.word-example {
  padding: 8px 12px;
  background: var(--bg-secondary);
  border-radius: 8px;
}

.example-en {
  font-size: 13px;
  color: var(--text-primary);
  font-style: italic;
  margin: 0 0 3px;
}

.example-zh {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0;
}

.word-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag-pill {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 10px;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  transition: all 0.2s;
}

.tag-pill.active {
  background: var(--accent);
  color: white;
}

.word-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 6px;
  border-top: 1px dashed var(--border);
  margin-top: 4px;
}

.mastery-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-secondary);
}

.mastery-stars {
  display: inline-flex;
  gap: 2px;
  font-size: 12px;
}

.mastery-star.filled {
  color: #10b981;
}

.mastery-star {
  color: var(--border);
}

.mastery-level {
  color: #10b981;
  font-weight: 600;
}

.detail-link {
  font-size: 13px;
  color: var(--accent);
  font-weight: 500;
}

.detail-link:hover {
  color: var(--accent-hover);
}
</style>
