from pathlib import Path
import re

data_dir = Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\services\data")
files = sorted(data_dir.glob("grade*Words-part*.ts"))

# 正确的文件骨架模板
HEADER_G13 = '''/// <reference types="vite/client" />

import type { WordEntry, ExampleSentence } from '@/types'

function a(accent: 'uk' | 'us', w: string): string { return `speech:${accent}:${w}` }
function ex(en: string, zh: string): ExampleSentence { return { en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` } }

function mk(
  id: string, word: string, phoneticUK: string, phoneticUS: string,
  pos: string, defCN: string, defEN: string,
  s1: [string, string], s2: [string, string],
  grade: number, topic: string, diff: 1|2|3|4|5,
  stage: 'recognition'|'understanding'|'application'|'extension',
  tip: string, phoneticDiff: string[] = [],
  examFreq: 'high'|'medium'|'low' = 'low',
  collocations: string[] = []
): WordEntry {
  return {
    id, word, phoneticUK, phoneticUS,
    audioUrlUK: a('uk', word), audioUrlUS: a('us', word),
    partOfSpeech: pos, definitionCN: defCN, definitionEN: defEN,
    exampleSentences: [ex(s1[0], s1[1]), ex(s2[0], s2[1])],
    gradeLevel: grade, topicCategory: topic, difficulty: diff,
    examFrequency: examFreq, learningStage: stage,
    memoryTip: tip, phoneticDifficulty: phoneticDiff, collocations
  }
}
'''

HEADER_G46 = HEADER_G13.replace("'low'", "'medium'")
HEADER_G79 = HEADER_G13.replace("'low'", "'high'")

def make_placeholder(grade: int, part: int, diff: int, freq: str) -> str:
    return f"""export const WORDS: WordEntry[] = [
  // ⚠️ 待补充：请复制 scripts/ 目录下的提示词让豆包/DeepSeek 生成单词后粘贴到这里
  mk('g{grade}-placeholder-{part:02d}','placeholder','/ˈpleɪshəʊldə/','/ˈpleɪshoʊldər/','noun',' 占位符 ','a temporary substitute',
  ['This is a placeholder.',' 这是一个占位符。'],
  ['Replace with real words.',' 替换为实际单词。'],
  {grade},'placeholder',{diff},'recognition',' 占位单词，等待补充。',['p','h'],'{freq}',['as a placeholder']),
]
"""

fixed = 0
for f in files:
    content = f.read_text(encoding="utf-8")
    
    m = re.search(r"grade(\d+)Words-part(\d+)", f.name)
    grade = int(m.group(1))
    part = int(m.group(2))
    
    if grade <= 3:
        header = HEADER_G13
        diff, freq = 1, 'high'
    elif grade <= 6:
        header = HEADER_G46
        diff, freq = 2, 'medium'
    else:
        header = HEADER_G79
        diff, freq = 4, 'medium'
    
    # 重新生成完整文件内容
    new_content = header + make_placeholder(grade, part, diff, freq)
    
    if content.strip() != new_content.strip():
        f.write_text(new_content, encoding="utf-8")
        fixed += 1
        print(f"✓ 重建: {f.name}")

print(f"\n共重建 {fixed} 个文件")
