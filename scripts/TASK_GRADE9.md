# 任务：DeepSeek负责 - 九年级单词文件（任务量最大）

## 项目路径
`e:\internal_safe\english-learning-app\english-learning-app\src\services\data\`

## 任务说明
九年级总共需要约1500词。现有 grade9Words.ts 有140词/596行（超标），需要拆分并大量补充至1500词。

---

## 第一步：拆分现有文件

### 原文件 `grade9Words.ts` 分析
当前有约140个单词，需要拆分到不超过500行的多个文件

### 操作
1. 将 `grade9Words.ts` 重命名为 `grade9Words-part1.ts`（已有~110词/约500行）
2. 创建 `grade9Words-part2.ts`，包含剩余的约30词

---

## 文件3: grade9Words-part3.ts（约100词）

### 话题分配 - 学术词汇 (Academic Vocabulary)
- study skills: 25词
- research: 25词
- academic writing: 25词
- presentation: 25词

### 单词示例参考
```
study skills相关: study, learn, memorize, review, revise, practice, prepare, research, analyze, examine, investigate, explore, understand, comprehend, master, acquire, develop, improve, enhance, strengthen, focus, concentrate, organize, plan, schedule
research相关: research, investigate, survey, poll, interview, questionnaire, data, statistics, evidence, findings, results, conclusion, hypothesis, theory, experiment, analyze, examine, evaluate, assess, study, observe, collect, gather, record, document
academic writing相关: essay, article, paper, thesis, dissertation, paragraph, sentence, phrase, word, introduction, conclusion, body, paragraph, summary, abstract, reference, citation, bibliography, footnote, appendix, draft, revise, edit, proofread, submit
presentation相关: present, presentation, speech, talk, lecture, conference, seminar, workshop, demonstrate, explain, describe, illustrate, show, display, exhibit, present, deliver, express, convey, communicate, argue, persuade, convince, inform, illustrate
```

---

## 文件4: grade9Words-part4.ts（约100词）

### 话题分配 - 高级形容词 (Advanced Adjectives)
- personality traits: 25词
- descriptive: 25词
- evaluative: 25词
- comparative: 25词

### 单词示例参考
```
personality traits相关: ambitious, confident, ambitious, reliable, responsible, honest, loyal, generous, kind, caring, compassionate, empathetic, sympathetic, optimistic, pessimistic, pessimistic, stubborn, stubborn, stubborn
descriptive相关: brilliant, brilliant, intelligent, clever, smart, wise, knowledgeable, educated, skilled, talented, gifted, capable, competent, efficient, effective, productive, creative, imaginative, innovative, original, unique, distinctive, remarkable, outstanding, exceptional, extraordinary
evaluative相关: excellent, outstanding, remarkable, exceptional, impressive, magnificent, splendid, superb, wonderful, fantastic, terrible, awful, dreadful, horrible, miserable, disappointing, frustrating, annoying, confusing, puzzling, complicated, complex, simple, straightforward, obvious, evident, clear
comparative相关: superior, inferior, senior, junior, prior, former, latter, eventual, ultimate, supreme, supreme, paramount, predominant, dominant, prevailing, prevalent, widespread, common, rare, scarce, occasional, frequent, rare, unique
```

---

## 文件5: grade9Words-part5.ts（约100词）

### 话题分配 - 高级动词 (Advanced Verbs)
- cognitive verbs: 30词
- communication verbs: 25词
- change verbs: 25词
- movement verbs: 20词

### 单词示例参考
```
cognitive verbs相关: analyze, evaluate, assess, examine, investigate, explore, study, research, consider, contemplate, ponder, reflect, speculate, hypothesize, theorize, deduce, infer, conclude, assume, presume, suppose, suspect, doubt, recognize, identify, determine, establish, confirm, verify, prove
communication verbs相关: communicate, express, convey, articulate, articulate, state, declare, announce, proclaim, assert, claim, affirm, deny, admit, confess, reject, accept, approve, disapprove, confirm, contradict, refute, argue, debate, discuss, negotiate
change verbs相关: transform, convert, modify, alter, adjust, adapt, adopt, evolve, develop, progress, improve, enhance, increase, decrease, reduce, raise, lower, expand, expand, contract, shrink, grow, decline, vary, shift, switch, replace, substitute
movement verbs相关: migrate, immigrate, emigrate, relocate, transfer, transport, circulate, distribute, spread, disperse, scatter, gather, collect, accumulate, assemble, converge, diverge, proceed, advance, retreat, withdraw, depart, arrive, approach, enter, exit
```

---

## 文件6: grade9Words-part6.ts（约100词）

### 话题分配 - 抽象概念 (Abstract Concepts)
- time concepts: 25词
- quantity concepts: 25词
- quality concepts: 25词
- relationship concepts: 25词

### 单词示例参考
```
time concepts相关: moment, instant, second, minute, hour, day, week, month, year, decade, century, millennium, era, epoch, period, phase, stage, term, semester, duration, interval, span, sequence, progress, process, development
quantity concepts相关: amount, quantity, number, total, sum, whole, part, portion, proportion, percentage, rate, ratio, degree, extent, scale, scope, range, variety, diversity, multiplicity, majority, minority, countless, numerous, abundant, scarce
quality concepts相关: quality, characteristic, feature, attribute, property, trait, aspect, element, component, factor, criterion, standard, measure, benchmark, gauge, indicator, symptom, sign, mark, indication, demonstration, evidence, proof
relationship concepts相关: relationship, connection, link, bond, association, correlation, relation, interaction, correlation, dependency, independence, interdependence, correlation, proportion, ratio, network, system, structure, framework, pattern, order, arrangement, organization
```

---

## 文件7: grade9Words-part7.ts（约100词）

### 话题分配 - 学术词根词缀 (Academic Roots & Affixes)
- Latin roots: 30词
- Greek roots: 30词
- Common prefixes: 20词
- Common suffixes: 20词

### 单词示例参考
```
Latin roots: dict (说), duct (引导), tract (拉), pend (悬挂), port (携带), struct (建造), spec (看), scrib/script (写), mit/miss (发送), ced/cess (走), ven/vent (来), ject (投掷), fact/fect (做), flu (流), rupt (破), vert/vers (转), pos (放置), tain/ten (拿), cap (拿), sent (感觉)
Greek roots: bio (生命), geo (土地), graph (写), phon (声音), chron (时间), therm (热), ast/aster (星), hydro (水), aero (空气), auto (自己), log (说/学习), logo (词语), meter (测量), scope (看), graph (写)
Common prefixes: pre-, post-, re-, un-, dis-, in-/im-/ir-/il-, en-/em-, inter-, trans-, super-, sub-, semi-, anti-, auto-, bi-, co-/com-/con-, counter-, over-, under-, out-, mis-
Common suffixes: -tion/-sion, -ness, -ment, -ity, -er/-or, -able/-ible, -ful, -less, -ous, -ive, -al, -ly, -ize/-ise, -en, -ship, -hood
```

---

## 文件8: grade9Words-part8.ts（约100词）

### 话题分配 - 短语动词 (Phrasal Verbs)
- motion phrasal verbs: 25词
- communication phrasal verbs: 25词
- cognitive phrasal verbs: 25词
- emotional phrasal verbs: 25词

### 单词示例参考
```
motion phrasal verbs相关: come up, go on, move on, move forward, step up, stand out, stand by, fall through, fall behind, catch up, keep up, bring up, set up, break up, break down, break out, cut down, cut off, turn down, turn up, pick up, look up, make up, work out, carry out
communication phrasal verbs相关: speak up, speak out, speak for, speak to, talk over, talk down, bring up, point out, rule out, find out, figure out, sort out, work out, single out, pick out, try out, check out, point out, make out, bring out
cognitive phrasal verbs相关: think over, think through, figure out, work out, come up with, look into, go into, bring up, deal with, handle, manage, cope with, get over, get across, put across, put across, make clear, bring home
emotional phrasal verbs相关: calm down, cheer up, break down, come apart, fall apart, get over, hold back, let down, open up, speak up, stand up, stick up, warm up, cool down, wind down, break through, break free
```

---

## 文件9: grade9Words-part9.ts（约100词）

### 话题分配 - 介词短语 (Prepositional Phrases)
- time phrases: 25词
- place phrases: 25词
- manner phrases: 25词
- reason phrases: 25词

### 单词示例参考
```
time phrases相关: at first, at last, in the end, by the time, for the time being, from now on, in the meantime, on the spot, all of a sudden, in a flash, in no time, at any moment, at the same time, in turn, from time to time, once in a while, day and night, night and day, sooner or later, at dawn, at noon, at midnight, in the morning/afternoon/evening, on Monday morning, in summer/winter, on the weekend
place phrases相关: in front of, at the back of, on the corner of, in the middle of, at the edge of, on the edge of, in the center of, at the center of, on the outskirts of, in the suburbs, in the vicinity of, in the neighborhood of, on behalf of, on the part of, in the course of, in the process of, in the field of, in the area of, in the world of
manner phrases相关: in a way, in a manner, in a sense, in a way, by all means, by any means, by no means, in any case, at any rate, in any event, on the whole, as a whole, for the most part, in general, generally speaking, roughly speaking, strictly speaking, technically speaking, legally speaking, morally speaking
reason phrases相关: because of, due to, owing to, thanks to, as a result, in result, consequently, therefore, thus, hence, for this reason, for that reason, on account of, on the grounds of, in view of, with a view to, for the sake of, for purposes of, with the purpose of, with the intention of, in order to, so as to
```

---

## 文件10-15: grade9Words-part10.ts ~ part15.ts

### 任务说明
继续创建6个文件，每个约100词，话题分配：

**part10**: 复合句连接词 (Complex Sentence Connectors)
- cause-effect: 25词
- contrast: 25词
- condition: 25词
- purpose: 25词

**part11**: 谚语和习惯用语 (Proverbs & Idioms)
- common proverbs: 50词
- everyday idioms: 50词

**part12**: 话题词汇 - 社会问题 (Social Issues)
- social problems: 30词
- solutions: 30词
- community: 20词
- citizenship: 20词

**part13**: 话题词汇 - 科技发展 (Technology Development)
- emerging tech: 30词
- digital world: 30词
- innovation: 20词
- future: 20词

**part14**: 话题词汇 - 健康与医学 (Health & Medicine)
- medical terms: 30词
- treatment: 25词
- prevention: 25词
- healthcare: 20词

**part15**: 话题词汇 - 自然与科学 (Nature & Science)
- natural phenomena: 25词
- scientific terms: 25词
- ecology: 25词
- astronomy: 25词

---

## 格式要求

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

## 注意事项

1. **每个文件不超过500行**
2. **ID必须唯一**，格式 `g9-{话题}-{三位序号}`，序号从001开始
3. **音标格式**: `/ˈ.../` 使用国际音标
4. **难度分配**: G9以4-5级为主（中考冲刺难度）
5. **例句要有学术性和实用性**
6. **记忆技巧可包含词根词缀分析**
7. **考试频次**: 高频词用 'high'
8. **学习阶段**: 多用 'application' 和 'extension'
9. **增加 rootAffix 属性**（可选，用于词根词缀单词）

---

## 请创建以下13个文件
1. 拆分 `grade9Words.ts` → `grade9Words-part1.ts`（保留~110词）
2. 创建 `grade9Words-part2.ts`（剩余~30词）
3. 创建 `grade9Words-part3.ts`
4. 创建 `grade9Words-part4.ts`
5. 创建 `grade9Words-part5.ts`
6. 创建 `grade9Words-part6.ts`
7. 创建 `grade9Words-part7.ts`
8. 创建 `grade9Words-part8.ts`
9. 创建 `grade9Words-part9.ts`
10. 创建 `grade9Words-part10.ts`
11. 创建 `grade9Words-part11.ts`
12. 创建 `grade9Words-part12.ts`
13. 创建 `grade9Words-part13.ts`
14. 创建 `grade9Words-part14.ts`
15. 创建 `grade9Words-part15.ts`

**九年级总计目标: ~1500词**
