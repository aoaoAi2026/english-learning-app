#!/usr/bin/env python3
"""
批量生成 1-9 年级单词数据文件
每个年级 10 个 part 文件，共 90 个文件
"""

import os

DATA_DIR = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

# 话题映射
TOPICS = {
    "numbers": "numbers",
    "colors": "colors",
    "family": "family",
    "animals": "animals",
    "body": "body",
    "food": "food",
    "school": "school",
    "verbs": "daily-routine",
    "places": "places",
    "adj": "adjectives",
    "weather": "weather",
    "clothes": "clothes",
    "emotions": "emotions",
    "transport": "transport",
    "hobbies": "hobbies",
    "tech": "technology",
    "env": "environment",
    "health": "health",
    "culture": "culture",
    "travel": "travel",
    "social": "social",
    "science": "science",
    "history": "history",
    "economy": "economy",
    "law": "law",
    "academic": "academic",
    "advanced_adj": "adjectives",
    "advanced_verbs": "verbs",
    "abstract": "abstract-concepts",
    "roots": "roots-affixes",
}

def build_header(grade, part_num):
    """生成文件头部"""
    const_name = f"GRADE{grade}_WORDS_P{part_num}"
    return f'''/// <reference types="vite/client" />

import type {{ WordEntry, ExampleSentence }} from '@/types'

function a(accent: 'uk' | 'us', w: string): string {{ return `speech:${{accent}}:${{w}}` }}
function ex(en: string, zh: string): ExampleSentence {{ return {{ en, zh, audioUrl: `speech:uk:${{encodeURIComponent(en)}}` }} }}

function mk(
  id: string, word: string, phoneticUK: string, phoneticUS: string,
  pos: string, defCN: string, defEN: string,
  s1: [string, string], s2: [string, string],
  grade: number, topic: string, diff: 1|2|3|4|5,
  stage: 'recognition'|'understanding'|'application'|'extension',
  tip: string, phoneticDiff: string[] = [],
  examFreq: 'high'|'medium'|'low' = 'low',
  collocations: string[] = []
): WordEntry {{
  return {{
    id, word, phoneticUK, phoneticUS,
    audioUrlUK: a('uk', word), audioUrlUS: a('us', word),
    partOfSpeech: pos, definitionCN: defCN, definitionEN: defEN,
    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],
    gradeLevel: grade, topicCategory: topic, difficulty: diff,
    examFrequency: examFreq, learning