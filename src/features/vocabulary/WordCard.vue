<template>
  <div class="word-card" :class="{ favorite: isFav }" @click="handleClick">
    <div class="word-header">
      <h3 class="word-title">
        <span v-if="wordEmoji" class="word-emoji">{{ wordEmoji }}</span>
        {{ word.word }}
      </h3>
      <button
        class="fav-btn"
        :class="{ active: isFav }"
        @click.stop="handleFavorite"
        title="收藏"
      >
        <svg v-if="isFav" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          />
        </svg>
        <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          />
        </svg>
      </button>
    </div>

    <div class="word-meta">
      <span class="meta-tag pos">{{ getPosName(word.partOfSpeech) }}</span>
      <span class="meta-diff" :title="'难度 ' + word.difficulty">
        <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= word.difficulty }"></span>
      </span>
      <span class="meta-tag grade">{{ word.gradeLevel }}年级</span>
      <span v-if="normalizeTopicLabel(word.topicCategory)" class="meta-tag topic">{{ normalizeTopicLabel(word.topicCategory) }}</span>
    </div>

    <div class="phonetic-row">
      <button class="phonetic-btn" @click.stop="playUK">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        <span class="phonetic-label">UK</span>
        <span class="phonetic-text">{{ word.phoneticUK }}</span>
      </button>
      <button class="phonetic-btn" @click.stop="playUS">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        <span class="phonetic-label">US</span>
        <span class="phonetic-text">{{ word.phoneticUS }}</span>
      </button>
    </div>

    <div v-if="wordAnalysis" class="word-roots">
      <div class="roots-grid">
        <template v-if="wordAnalysis.prefix">
          <div class="root-item prefix">
            <span class="root-label">前缀</span>
            <span class="root-value">{{ wordAnalysis.prefix.symbol }}</span>
            <span class="root-meaning">{{ wordAnalysis.prefix.meaning }}</span>
          </div>
        </template>
        <template v-if="wordAnalysis.root">
          <div class="root-item root">
            <span class="root-label">词根</span>
            <span class="root-value">{{ wordAnalysis.root.symbol }}</span>
            <span class="root-meaning">{{ wordAnalysis.root.meaning }}</span>
          </div>
        </template>
        <template v-if="wordAnalysis.suffix">
          <div class="root-item suffix">
            <span class="root-label">后缀</span>
            <span class="root-value">{{ wordAnalysis.suffix.symbol }}</span>
            <span class="root-meaning">{{ wordAnalysis.suffix.meaning }}</span>
          </div>
        </template>
      </div>
    </div>

    <div class="word-definition">{{ word.definitionCN }}</div>

    <div v-if="firstExample" class="word-example" @click.stop="playExample" title="点击朗读例句">
      <div class="example-header">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="example-play-icon">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        <span class="example-text">{{ firstExample.en }}</span>
      </div>
      <span class="example-cn">{{ firstExample.zh }}</span>
    </div>

    <div v-if="showTags && wordTags.length > 0" class="word-tags">
      <button
        v-for="t in allTags"
        :key="t"
        class="tag-btn"
        :class="{ active: wordTags.includes(t) }"
        @click.stop="$emit('toggle-tag', t)"
      >
        {{ t }}
      </button>
    </div>

    <div class="word-footer">
      <div class="mastery-info">
        <span class="mastery-label">掌握</span>
        <div class="mastery-dots">
          <span v-for="i in 5" :key="i" class="dot" :class="{ filled: i <= masteryLevel }"></span>
        </div>
        <span v-if="masteryLevel > 0" class="mastery-lv">L{{ masteryLevel }}</span>
      </div>
      <RouterLink :to="`/vocabulary/${word.id}`" class="detail-link" @click.stop>
        详情
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import type { WordEntry, WordAnalysis } from '@/types'
import { useVocabularyStore, useSettingsStore } from '@/stores'
import { playWord, playSentence } from '@/composables'
import { analyzeWord } from '@/utils/rootAffixAnalyzer'
import { getWordEmoji } from '@/utils/emojiMapper'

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

const wordAnalysis = ref<WordAnalysis | null>(null)

const isFav = computed(() => vocabStore.isFavorite(props.word.id))
const wordTags = computed(() => vocabStore.getFavoriteTags(props.word.id))
const allTags = computed(() => vocabStore.favoriteTags)
const masteryLevel = computed(() => vocabStore.getMasteryLevel(props.word.id))
const firstExample = computed(() => props.word.exampleSentences?.[0])
const wordEmoji = computed(() => getWordEmoji(props.word.word))

onMounted(async () => {
  wordAnalysis.value = await analyzeWord(props.word.word)
})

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

const TOPIC_LABEL: Record<string, string> = {
  '红色': '颜色', '蓝色': '颜色', '黄色': '颜色', '绿色': '颜色',
  '橙色': '颜色', '粉色': '颜色', '紫色': '颜色', '白色': '颜色',
  '黑色': '颜色', '棕色': '颜色',
  '家人': '家庭', 'family': '家庭',
  '动物': '动物', 'animal': '动物',
  '数字': '数字', 'number': '数字',
  '时间': '时间', 'time': '时间',
  '动作': '动作', 'action': '动作',
  '食物': '食物', 'food': '食物',
  '饮料': '饮料', 'drink': '饮料',
  '学校': '学校', 'school': '学校',
  '身体': '身体', 'body': '身体',
  '衣物': '衣物', 'clothing': '衣物', 'clothes': '衣物',
  'color': '颜色', 'colors': '颜色',
  'place': '场所', 'emotion': '情感', 'emotions': '情感',
  'weather': '天气', 'nature': '自然',
}

function normalizeTopicLabel(raw: string | null | undefined): string {
  if (!raw) return ''
  return TOPIC_LABEL[raw] || TOPIC_LABEL[raw.trim().toLowerCase()] || raw
}

function playUK() {
  playWord(props.word, 'uk', settingsStore.settings.speechRate)
}

function playUS() {
  playWord(props.word, 'us', settingsStore.settings.speechRate)
}

function playExample() {
  if (firstExample.value) {
    playSentence(firstExample.value.en, 0.9)
  }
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
  border-radius: var(--radius-lg);
  padding: 18px;
  border: 1px solid var(--border);
  transition: border-color var(--anim-fast) ease,
    box-shadow var(--anim-fast) ease, transform var(--anim-fast) ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.word-card:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-card);
  transform: translateY(-1px);
}

.word-card.favorite {
  border-color: var(--warning);
  background: rgba(217, 119, 6, 0.03);
}

/* 顶部标题和收藏 */
.word-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.word-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text);
  margin: 0;
  letter-spacing: -0.01em;
  display: flex;
  align-items: center;
  gap: 8px;
}

.word-emoji {
  font-size: 24px;
  line-height: 1;
}

.fav-btn {
  width: 28px;
  height: 28px;
  border-radius: var(--radius);
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition: all var(--anim-fast) ease;
  flex-shrink: 0;
}

.fav-btn:hover {
  background: var(--bg-secondary);
  color: var(--warning);
}

.fav-btn.active {
  color: var(--warning);
}

/* 元信息 */
.word-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.meta-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: var(--radius);
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-secondary);
}

.meta-tag.grade {
  background: rgba(37, 99, 235, 0.08);
  color: var(--primary);
}

.meta-tag.topic {
  background: rgba(22, 163, 74, 0.08);
  color: var(--success);
}

.meta-diff {
  display: inline-flex;
  gap: 2px;
}

.meta-diff .star {
  width: 8px;
  height: 8px;
  background: var(--bg-tertiary);
  border-radius: 1px;
}

.meta-diff .star.filled {
  background: var(--warning);
}

/* 音标按钮 */
.phonetic-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.phonetic-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  font-size: 13px;
  color: var(--text-secondary);
  transition: all var(--anim-fast) ease;
}

.phonetic-btn:hover {
  background: var(--bg-tertiary);
  color: var(--text);
}

.phonetic-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.phonetic-text {
  font-family: ui-monospace, SFMono-Regular, monospace;
  color: var(--text);
}

/* 词根词缀 */
.word-roots {
  background: var(--bg-secondary);
  border-radius: var(--radius);
  padding: 10px 12px;
}

.roots-grid {
  display: grid;
  gap: 6px;
}

.root-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.root-label {
  color: var(--text-muted);
  font-size: 11px;
  min-width: 28px;
  font-weight: 500;
}

.root-value {
  font-weight: 600;
  color: var(--text);
  padding: 2px 8px;
  border-radius: var(--radius);
  font-family: ui-monospace, SFMono-Regular, monospace;
  font-size: 12px;
  background: var(--bg-primary);
  border: 1px solid var(--border);
}

.root-item.prefix .root-value {
  background: rgba(217, 119, 6, 0.08);
  color: var(--warning);
  border-color: rgba(217, 119, 6, 0.15);
}

.root-item.root .root-value {
  background: rgba(22, 163, 74, 0.08);
  color: var(--success);
  border-color: rgba(22, 163, 74, 0.15);
}

.root-item.suffix .root-value {
  background: rgba(37, 99, 235, 0.08);
  color: var(--primary);
  border-color: rgba(37, 99, 235, 0.15);
}

.root-meaning {
  color: var(--text-secondary);
  font-size: 12px;
}

/* 释义 */
.word-definition {
  font-size: 14px;
  color: var(--text);
  line-height: 1.6;
}

/* 例句 */
.word-example {
  padding: 10px 12px;
  background: var(--bg-secondary);
  border-radius: var(--radius);
  border-left: 3px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  transition: all var(--anim-fast) ease;
}

.word-example:hover {
  background: var(--bg-tertiary);
  border-left-color: var(--primary);
}

.example-header {
  display: flex;
  align-items: center;
  gap: 6px;
}

.example-play-icon {
  flex-shrink: 0;
  color: var(--primary);
  opacity: 0.7;
}

.word-example:hover .example-play-icon {
  opacity: 1;
}

.example-text {
  font-size: 13px;
  color: var(--text);
  font-style: italic;
}

.example-cn {
  font-size: 12px;
  color: var(--text-secondary);
  margin-left: 18px;
}

/* 标签 */
.word-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag-btn {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: var(--radius);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  transition: all var(--anim-fast) ease;
  border: 1px solid transparent;
}

.tag-btn:hover {
  background: var(--bg-tertiary);
}

.tag-btn.active {
  background: var(--primary);
  color: #fff;
}

/* 底部信息 */
.word-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}

.mastery-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mastery-label {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 500;
}

.mastery-dots {
  display: inline-flex;
  gap: 3px;
}

.mastery-dots .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bg-tertiary);
  transition: background var(--anim-fast) ease;
}

.mastery-dots .dot.filled {
  background: var(--success);
}

.mastery-lv {
  font-size: 11px;
  color: var(--success);
  font-weight: 600;
}

.detail-link {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: var(--radius);
  transition: all var(--anim-fast) ease;
}

.detail-link:hover {
  background: var(--bg-secondary);
  color: var(--primary);
}

/* 响应式 */
@media (max-width: 640px) {
  .word-card {
    padding: 14px;
    gap: 10px;
  }

  .word-title {
    font-size: 18px;
  }
}
</style>
