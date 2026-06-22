# 任务：豆包 + DeepSeek 共同负责 - 八年级单词文件

## 项目路径
`e:\internal_safe\english-learning-app\english-learning-app\src\services\data\`

## 任务说明
八年级总共需要约1000词。现有 grade8Words.ts 有189词/840行（超标），需要拆分并补充至1000词。

---

## 第一步：拆分现有文件

### 原文件 `grade8Words.ts` 分析
当前有约189个单词，分布在以下话题：
- academic (学业): ~20词
- 需要拆分到不超过500行的多个文件

### 操作
1. 将 `grade8Words.ts` 重命名为 `grade8Words-part1.ts`（已有~110词/约500行）
2. 创建 `grade8Words-part2.ts`，包含剩余的约79词

---

## 文件3: grade8Words-part3.ts（约100词）

### 话题分配
- history: 25词
- culture: 25词
- traditions: 20词
- civilization: 15词
- heritage: 15词

### 单词示例参考
```
history相关: history, ancient, modern, century, era, period, dynasty, empire, civilization, revolution, war, battle, treaty, independence, freedom, colony, kingdom, reign, rule, conquer, defeat, discover, explore, settle, colonize
culture相关: culture, cultural, tradition, custom, ritual, ceremony, festival, celebration, practice, belief, value, norm, habit, lifestyle, heritage, identity, diversity, multicultural, society, ethnic, racial, religious, spiritual
traditions相关: tradition, traditional, custom, practice, ritual, ceremony, wedding, funeral, birthday, harvest, harvest festival, dragon boat, mid-autumn, spring festival, lunar new year, easter, christmas, halloween, thanksgiving, valentine
civilization相关: civilization, ancient, modern, primitive, developed, developing, society, community, urban, rural, city, town, village, settlement, architecture, monument, temple, pyramid, palace, castle, statue, sculpture
heritage相关: heritage, cultural heritage, world heritage, site, monument, preserve, protect, conservation, museum, gallery, artifact, relic, treasure, ancient, historical, significant, valuable, rare, unique, traditional
```

---

## 文件4: grade8Words-part4.ts（约100词）

### 话题分配
- law: 20词
- rights: 20词
- justice: 15词
- government: 20词
- politics: 25词

### 单词示例参考
```
law相关: law, legal, illegal, crime, criminal, police, judge, jury, court, trial, evidence, witness, suspect, guilty, innocent, evidence, prove, convict, sentence, punish, fine, prison, jail, arrest, detain
rights相关: rights, human rights, civil rights, freedom, liberty, equality, justice, fair, unfair, discriminate, discrimination, equal, unequal, majority, minority, protected, entitled, deserve, claim, vote, speak, choose
justice相关: justice, fair, unfair, judge, court, trial, innocent, guilty, verdict, judgment, sentence, punish, reward, compensate, apology, forgiveness, revenge, mercy, law, legal, illegal, evidence, witness
government相关: government, state, nation, country, republic, democracy, monarchy, president, prime minister, congress, parliament, assembly, council, ministry, department, agency, official, minister, secretary, senator, representative, citizen
politics相关: politics, political, politician, party, campaign, election, vote, ballot, candidate, campaign, slogan, policy, reform, movement, protest, demonstration, strike, lobby, influence, power, authority, leadership, democracy
```

---

## 文件5: grade8Words-part5.ts（约100词）

### 话题分配
- economy: 25词
- business: 25词
- trade: 20词
- finance: 15词
- market: 15词

### 单词示例参考
```
economy相关: economy, economic, economic growth, development, inflation, deflation, recession, depression, crisis, boom, bust, GDP, GNP, industry, agriculture, manufacturing, service, commerce, market, supply, demand, cost, price, value
business相关: business, company, corporation, enterprise, startup, firm, industry, sector, market, competition, competitor, monopoly, partnership, shareholder, profit, loss, revenue, expense, cost, investment, capital, asset, liability, debt, credit
trade相关: trade, import, export, tariff, quota, agreement, deal, negotiation, market, global, international, domestic, foreign, balance, deficit, surplus, merchant, retailer, wholesaler, distributor, supplier, customer, client, consumer
finance相关: finance, financial, bank, investment, stock, share, bond, fund, portfolio, savings, deposit, loan, interest, dividend, profit, return, risk, asset, liability, equity, capital, market, trade, transaction
market相关: market, supply, demand, price, cost, value, competition, monopoly, brand, product, consumer, customer, client, retail, wholesale, advertise, promotion, campaign, discount, bargain, deal, offer, price
```

---

## 文件6: grade8Words-part6.ts（约100词）

### 话题分配
- global issues: 25词
- international relations: 25词
- cooperation: 20词
- conflict: 15词
- sustainability: 15词

### 单词示例参考
```
global issues相关: global, international, worldwide, universal, common, shared, issue, problem, challenge, crisis, threat, risk, concern, poverty, hunger, disease, war, conflict, terrorism, pollution, climate, warming, overpopulation, inequality, discrimination
international relations相关: international, diplomatic, relations, treaty, agreement, alliance, organization, UN, NATO, EU, ASEAN, summit, conference, negotiation, mediation, ambassador, embassy, consulate, foreign, policy, alliance, partnership, cooperation
cooperation相关: cooperation, collaborate, cooperation, teamwork, partnership, alliance, joint, collective, mutual, shared, combine, unite, integrate, merge, connect, network, support, assist, aid, help, contribute, participate, involve, engage
conflict相关: conflict, war, battle, fight, dispute, argument, disagreement, tension, crisis, confrontation, enemy, opponent, rival, threat, attack, defense, strike, protest, demonstration, riot, violence, weapon, military, army, navy
sustainability相关: sustainable, sustainability, renewable, recyclable, reusable, biodegradable, eco-friendly, green, conservation, preserve, protect, reduce, reuse, recycle, carbon footprint, emission, fossil fuel, solar, wind, hydropower, organic, ethical
```

---

## 文件7: grade8Words-part7.ts（约100词）

### 话题分配
- abstract concepts: 30词
- philosophy: 20词
- psychology: 25词
- ethics: 25词

### 单词示例参考
```
abstract concepts相关: concept, idea, notion, thought, belief, opinion, view, perspective, attitude, value, principle, virtue, vice, truth, reality, illusion, existence, essence, nature, spirit, soul, mind, consciousness, subconscious, perception, awareness, imagination, creativity, inspiration
philosophy相关: philosophy, philosophical, philosopher, thought, idea, theory, concept, existence, reality, truth, knowledge, wisdom, ethics, morality, logic, reason, argument, debate, perspective, worldview, meaning, purpose, essence, nature, ideal
psychology相关: psychology, psychological, mind, mental, cognitive, emotional, behavior, personality, character, trait, attitude, perception, memory, learning, motivation, emotion, feeling, attitude, conscious, subconscious, aware, intelligent, intelligent, intelligent
ethics相关: ethics, moral, immoral, ethical, unethical, principle, value, virtue, vice, honesty, integrity, justice, fairness, equality, rights, responsibility, duty, obligation, conscience, empathy, compassion, kindness, generosity, cruelty
```

---

## 文件8: grade8Words-part8.ts（约100词）

### 话题分配
- literature: 25词
- art: 25词
- architecture: 20词
- literary terms: 30词

### 单词示例参考
```
literature相关: literature, literary, novel, fiction, nonfiction, poetry, prose, drama, classic, contemporary, author, writer, poet, playwright, character, protagonist, antagonist, hero, heroine, villain, plot, setting, theme, genre, fiction
art相关: art, artistic, artist, painting, drawing, sculpture, gallery, museum, exhibition, masterpiece, impressionism, expressionism, abstract, realistic, portrait, landscape, still life, canvas, brush, palette, frame, display, exhibit, collection
architecture相关: architecture, architect, building, structure, design, style, classical, gothic, modern, contemporary, skyscraper, tower, temple, palace, castle, monument, bridge, dome, column, arch, foundation, blueprint, construct
literary terms相关: narrative, narrator, protagonist, antagonist, character, plot, setting, theme, conflict, climax, resolution, metaphor, simile, personification, imagery, symbol, irony, satire, allegory, rhyme, rhythm, verse, stanza, tone, mood
```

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
2. **ID必须唯一**，格式 `g8-{话题}-{三位序号}`，序号从001开始
3. **音标格式**: `/ˈ.../` 使用国际音标
4. **难度分配**: G8以3-4级为主，少量5级
5. **例句要有学术性**，适合初中生
6. **记忆技巧可包含词根词缀分析**
7. **考试频次**: 高频词用 'high'
8. **学习阶段**: 多用 'application' 和 'extension'

---

## 请创建以下6个文件
1. 拆分 `grade8Words.ts` → `grade8Words-part1.ts`（保留~110词）
2. 创建 `grade8Words-part2.ts`（剩余~79词）
3. 创建 `grade8Words-part3.ts`
4. 创建 `grade8Words-part4.ts`
5. 创建 `grade8Words-part5.ts`
6. 创建 `grade8Words-part6.ts`
7. 创建 `grade8Words-part7.ts`
8. 创建 `grade8Words-part8.ts`

**八年级总计目标: ~1000词**
