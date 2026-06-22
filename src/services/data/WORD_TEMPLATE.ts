/// <reference types="vite/client" />

/**
 * 单词数据文件模板
 *
 * 规范说明：
 * 1. 每个文件不超过 500 行
 * 2. 每个文件约 80-110 个单词
 * 3. 使用统一的 mk() 函数创建单词
 * 4. ID 格式: g{年级}-{话题简称}-{三位序号}
 * 5. 话题简称使用英文短横线格式
 *
 * 话题分类对照表：
 * - family: 家庭成员
 * - daily-routine: 日常起居
 * - food: 食物饮料
 * - school: 学校生活
 * - subjects: 学科课程
 * - sports: 体育运动
 * - hobbies: 兴趣爱好
 * - weather: 天气季节
 * - animals: 动物
 * - environment: 环境保护
 * - technology: 科技
 * - travel: 旅行
 * - health: 健康
 * - clothing: 服装
 * - housework: 家务
 * - emotions: 情感表达
 * - appearance: 外貌
 * - social: 社交
 * - music: 音乐
 * - reading: 阅读
 * - games: 游戏
 * - careers: 职业
 * - money: 金钱
 * - culture: 文化
 * - festivals: 节日
 * - geography: 地理
 * - media: 媒体
 * - global: 全球议题
 */

import type { WordEntry, ExampleSentence } from '@/types'

function a(accent: 'uk' | 'us', word: string): string {
  return `speech:${accent}:${word}`
}

function ex(en: string, zh: string): ExampleSentence {
  return { en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }
}

/**
 * mk 函数 - 创建单词条目
 *
 * @param id - 唯一标识符，格式: g{年级}-{话题}-{序号}
 * @param word - 单词本身
 * @param phoneticUK - 英式音标
 * @param phoneticUS - 美式音标
 * @param pos - 词性: noun, verb, adjective, adverb, pronoun, preposition, conjunction, etc.
 * @param defCN - 中文释义
 * @param defEN - 英文释义
 * @param s1 - 例句1 [英文, 中文]
 * @param s2 - 例句2 [英文, 中文]
 * @param grade - 年级 (3-9)
 * @param topic - 话题分类（使用英文短横线格式）
 * @param diff - 难度 1-5 (1=最简单, 5=最难)
 * @param stage - 学习阶段: recognition, understanding, application, extension
 * @param tip - 记忆技巧
 * @param phoneticDiff - 语音难点音标列表，如 ['ð', 'θ', 'r'] 等
 * @param examFreq - 考试频次: high, medium, low
 * @param collocations - 常用搭配列表
 */
function mk(
  id: string,
  word: string,
  phoneticUK: string,
  phoneticUS: string,
  pos: string,
  defCN: string,
  defEN: string,
  s1: [string, string],
  s2: [string, string],
  grade: number,
  topic: string,
  diff: 1 | 2 | 3 | 4 | 5,
  stage: 'recognition' | 'understanding' | 'application' | 'extension',
  tip: string,
  phoneticDiff: string[] = [],
  examFreq: 'high' | 'medium' | 'low' = 'medium',
  collocations: string[] = []
): WordEntry {
  return {
    id,
    word,
    phoneticUK,
    phoneticUS,
    audioUrlUK: a('uk', word),
    audioUrlUS: a('us', word),
    partOfSpeech: pos,
    definitionCN: defCN,
    definitionEN: defEN,
    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],
    gradeLevel: grade,
    topicCategory: topic,
    difficulty: diff,
    examFrequency: examFreq,
    learningStage: stage,
    memoryTip: tip,
    phoneticDifficulty: phoneticDiff,
    collocations,
  }
}

// ========================
// 话题: [在此填写话题名称]
// ========================

export const WORDS: WordEntry[] = [
  // 单词条目从这里开始

  // === 基础词汇 ===

  // 示例:
  mk(
    'g4-family-001',
    'grandmother',
    '/ˈɡrænmʌðə/',
    '/ˈɡrænmʌðər/',
    'noun',
    '祖母；奶奶',
    'female grandparent',
    ['My grandmother makes delicious food.', '我的奶奶做美味的食物。'],
    ['I visit my grandmother every weekend.', '我每个周末去看望奶奶。'],
    4,
    'family',
    1,
    'recognition',
    'grand + mother，组合词好记。',
    ['ɡr', 'ð'],
    'high',
    ['my grandmother', 'visit grandmother']
  ),
]
