# 单词扩充任务总清单

## 项目信息
- **项目路径**: `e:\internal_safe\english-learning-app\english-learning-app\src\services\data\`
- **目标单词总数**: 4700词
- **现有单词数**: 约1272词
- **需要新增**: 约3428词

---

## 任务分配

### 豆包 (Douban) 负责
1. **四年级单词** (约330词)
   - `grade4Words.ts` - 110词
   - `grade4Words-part2.ts` - 110词
   - `grade5Words.ts` - 110词
   - 参考: `scripts/TASK_DOUBAN_GRADE4_5.md`

2. **八年级单词部分** (约450词)
   - `grade8Words-part3.ts` - 100词
   - `grade8Words-part4.ts` - 100词
   - `grade8Words-part5.ts` - 100词
   - `grade8Words-part6.ts` - 100词
   - 参考: `scripts/TASK_GRADE8.md`

---

### DeepSeek 负责
1. **五年级单词** (约330词)
   - `grade5Words-part2.ts` - 110词
   - `grade5Words-part3.ts` - 110词
   - 参考: `scripts/TASK_DOUBAN_GRADE4_5.md`

2. **六年级单词** (约400词)
   - `grade6Words.ts` - 100词
   - `grade6Words-part2.ts` - 100词
   - `grade6Words-part3.ts` - 100词
   - `grade6Words-part4.ts` - 100词
   - 参考: `scripts/TASK_DEEPSEEK_GRADE6_7.md`

3. **七年级单词** (约200词)
   - `grade7Words.ts` - 100词
   - `grade7Words-part2.ts` - 100词
   - 参考: `scripts/TASK_DEEPSEEK_GRADE6_7.md`

4. **八年级单词部分** (约450词)
   - `grade8Words-part7.ts` - 100词
   - `grade8Words-part8.ts` - 100词
   - 参考: `scripts/TASK_GRADE8.md`

5. **九年级单词** (约1360词，共15个文件)
   - `grade9Words-part2.ts` - 30词（剩余）
   - `grade9Words-part3.ts` ~ part15.ts - 每个约100词
   - 参考: `scripts/TASK_GRADE9.md`

---

## 文件清单（共40个新文件）

### 四年级 (2个新文件)
- [ ] `grade4Words.ts`
- [ ] `grade4Words-part2.ts`

### 五年级 (3个新文件)
- [ ] `grade5Words.ts`
- [ ] `grade5Words-part2.ts`
- [ ] `grade5Words-part3.ts`

### 六年级 (4个新文件)
- [ ] `grade6Words.ts`
- [ ] `grade6Words-part2.ts`
- [ ] `grade6Words-part3.ts`
- [ ] `grade6Words-part4.ts`

### 七年级 (2个新文件)
- [ ] `grade7Words.ts`
- [ ] `grade7Words-part2.ts`

### 八年级 (8个新文件)
- [ ] 拆分 `grade8Words.ts` → `grade8Words-part1.ts`
- [ ] `grade8Words-part2.ts`
- [ ] `grade8Words-part3.ts`
- [ ] `grade8Words-part4.ts`
- [ ] `grade8Words-part5.ts`
- [ ] `grade8Words-part6.ts`
- [ ] `grade8Words-part7.ts`
- [ ] `grade8Words-part8.ts`

### 九年级 (14个新文件)
- [ ] 拆分 `grade9Words.ts` → `grade9Words-part1.ts`
- [ ] `grade9Words-part2.ts`
- [ ] `grade9Words-part3.ts`
- [ ] `grade9Words-part4.ts`
- [ ] `grade9Words-part5.ts`
- [ ] `grade9Words-part6.ts`
- [ ] `grade9Words-part7.ts`
- [ ] `grade9Words-part8.ts`
- [ ] `grade9Words-part9.ts`
- [ ] `grade9Words-part10.ts`
- [ ] `grade9Words-part11.ts`
- [ ] `grade9Words-part12.ts`
- [ ] `grade9Words-part13.ts`
- [ ] `grade9Words-part14.ts`
- [ ] `grade9Words-part15.ts`

### 模板文件
- [ ] `WORD_TEMPLATE.ts` (已创建)

### 任务说明
- [ ] `TASK_DOUBAN_GRADE4_5.md` (已创建)
- [ ] `TASK_DEEPSEEK_GRADE6_7.md` (已创建)
- [ ] `TASK_GRADE8.md` (已创建)
- [ ] `TASK_GRADE9.md` (已创建)
- [ ] `TASK_UPDATE_WORDSERVICE.md` (已创建)

---

## 格式规范

每个单词文件必须包含：

```typescript
/// <reference types="vite/client" />

import type { WordEntry, ExampleSentence } from '@/types'

function a(accent: 'uk' | 'us', word: string): string {
  return `speech:${accent}:${word}`
}

function ex(en: string, zh: string): ExampleSentence {
  return { en, zh, audioUrl: `speech:uk:${encodeURIComponent(en)}` }
}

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

export const GRADE_X_WORDS: WordEntry[] = [
  // 单词条目...
]
```

---

## 质量检查清单

- [ ] 每个文件不超过500行
- [ ] 每个文件约80-110个单词
- [ ] ID唯一，格式正确 (`g{年级}-{话题}-{序号}`)
- [ ] 音标使用国际音标格式 `/.../`
- [ ] 例句真实可用，避免机器翻译痕迹
- [ ] 记忆技巧实用有效
- [ ] 语音难点标注正确
- [ ] 考试频次合理分配

---

## 统计命令

创建完成后，运行以下命令验证：

```powershell
powershell -ExecutionPolicy Bypass -File "e:\internal_safe\english-learning-app\english-learning-app\scripts\count_words.ps1"
```

目标：总单词数 ≥ 4700

---

## 完成后

1. 运行统计命令确认单词数量
2. 运行 `npm run typecheck` 检查类型错误
3. 运行 `npm run lint` 检查代码规范
