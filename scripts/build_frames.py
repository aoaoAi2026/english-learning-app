import os

data_dir = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

# 每个 part 文件的基础框架
FRAME_G1_G3 = '''/// <reference types="vite/client" />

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
    examFrequency: examFreq, learningStage: stage,
    memoryTip: tip, phoneticDifficulty: phoneticDiff, collocations
  }}
}}

export const WORDS: WordEntry[] = [
  // 👉 在下面粘贴豆包/DeepSeek 生成的单词数据
  // 格式： mk('g{年级}-{话题}-{序号}','单词','/英式音标/','/美式音标/','词性','中文释义','英文释义',
  //          ['例句1英文','例句1中文'],
  //          ['例句2英文','例句2中文'],
  //          {年级},'话题',{难度},'{阶段}','记忆技巧',[{音标难点}],'{频次}',['搭配1','搭配2']),
]
'''

FRAME_G4_G6 = '''/// <reference types="vite/client" />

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
  examFreq: 'high'|'medium'|'low' = 'medium',
  collocations: string[] = []
): WordEntry {{
  return {{
    id, word, phoneticUK, phoneticUS,
    audioUrlUK: a('uk', word), audioUrlUS: a('us', word),
    partOfSpeech: pos, definitionCN: defCN, definitionEN: defEN,
    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],
    gradeLevel: grade, topicCategory: topic, difficulty: diff,
    examFrequency: examFreq, learningStage: stage,
    memoryTip: tip, phoneticDifficulty: phoneticDiff, collocations
  }}
}}

export const WORDS: WordEntry[] = [
  // 👉 在下面粘贴豆包/DeepSeek 生成的单词数据
]
'''

FRAME_G7_G9 = '''/// <reference types="vite/client" />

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
  examFreq: 'high'|'medium'|'low' = 'high',
  collocations: string[] = []
): WordEntry {{
  return {{
    id, word, phoneticUK, phoneticUS,
    audioUrlUK: a('uk', word), audioUrlUS: a('us', word),
    partOfSpeech: pos, definitionCN: defCN, definitionEN: defEN,
    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],
    gradeLevel: grade, topicCategory: topic, difficulty: diff,
    examFrequency: examFreq, learningStage: stage,
    memoryTip: tip, phoneticDifficulty: phoneticDiff, collocations
  }}
}}

export const WORDS: WordEntry[] = [
  // 👉 在下面粘贴豆包/DeepSeek 生成的单词数据
]
'''

# 生成 G1-G3 各 10 个 part 文件
for grade in [1, 2, 3]:
    for part in range(1, 11):
        filepath = os.path.join(data_dir, f"grade{grade}Words-part{part}.ts")
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(FRAME_G1_G3)
        print(f"Created: grade{grade}Words-part{part}.ts")

# 生成 G4-G6 各 10 个 part 文件
for grade in [4, 5, 6]:
    for part in range(1, 11):
        filepath = os.path.join(data_dir, f"grade{grade}Words-part{part}.ts")
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(FRAME_G4_G6)
        print(f"Created: grade{grade}Words-part{part}.ts")

# 生成 G7-G9 各 15 个 part 文件
for grade in [7, 8, 9]:
    for part in range(1, 16):
        filepath = os.path.join(data_dir, f"grade{grade}Words-part{part}.ts")
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(FRAME_G7_G9)
        print(f"Created: grade{grade}Words-part{part}.ts")

print("\n✅ 所有 part 文件已创建，内容框架已就位！")
