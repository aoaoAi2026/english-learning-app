<template>
  <div class="card word-card">
    <div class="word-header">
      <div class="word-title-wrap">
        <h3 class="word-title">{{ word.word }}</h3>
        <div class="phonetic-row">
          <button class="phonetic-btn" @click="playUK" :aria-label="'播放英音'">
            <span>🇬🇧</span>
            <span>{{ word.phoneticUK }}</span>
          </button>
          <button class="phonetic-btn" @click="playUS" :aria-label="'播放美音'">
            <span>🇺🇸</span>
            <span>{{ word.phoneticUS }}</span>
          </button>
        </div>
      </div>
      <Badge :text="word.partOfSpeech" color="secondary" />
    </div>

    <p class="word-definition">{{ word.definitionCN }}</p>

    <div v-if="firstExample" class="word-example">
      <p class="example-en">{{ firstExample.en }}</p>
      <p class="example-zh">{{ firstExample.zh }}</p>
    </div>

    <div class="word-actions">
      <BaseButton variant="primary" size="sm" @click="handleFollow">
        <span>🎤</span>
        <span>跟读</span>
      </BaseButton>
      <RouterLink :to="`/vocabulary/${word.id}`" class="detail-link">
        详情 →
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { WordEntry } from '@/types'
import { playWord, playText } from '@/composables'
import { useSettingsStore } from '@/stores'
import BaseButton from './BaseButton.vue'
import Badge from './Badge.vue'

const props = defineProps<{
  word: WordEntry
}>()

const settingsStore = useSettingsStore()

const firstExample = computed(() => props.word.exampleSentences?.[0])

function playUK() {
  playWord(props.word, 'uk', settingsStore.settings.speechRate)
}

function playUS() {
  playWord(props.word, 'us', settingsStore.settings.speechRate)
}

function handleFollow() {
  const accent = settingsStore.settings.accentType
  playText(props.word.word, settingsStore.settings.speechRate, accent)
}
</script>

<style scoped>
.word-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.word-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.word-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.word-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
}

.phonetic-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.phonetic-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: var(--bg-secondary);
  border-radius: 6px;
  font-size: 13px;
  color: var(--text-secondary);
  transition: background 0.2s;
}

.phonetic-btn:hover {
  background: var(--border);
  color: var(--text-primary);
}

.word-definition {
  font-size: 15px;
  color: var(--text-primary);
  line-height: 1.6;
}

.word-example {
  padding: 10px 12px;
  background: var(--bg-secondary);
  border-radius: 8px;
}

.example-en {
  font-size: 14px;
  color: var(--text-primary);
  font-style: italic;
  margin-bottom: 4px;
}

.example-zh {
  font-size: 13px;
  color: var(--text-secondary);
}

.word-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 4px;
}

.detail-link {
  font-size: 14px;
  color: var(--accent);
  font-weight: 500;
  transition: color 0.2s;
}

.detail-link:hover {
  color: var(--accent-hover);
}
</style>
