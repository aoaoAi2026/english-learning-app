# 🌍 英语单词库生成执行计划（4700词目标）

---

## 📋 执行前必读（每次生成前请打开此文件阅读）

### 目标：把项目单词数从 1637 增加到 **4700+**

### 📁 文件位置
所有单词数据文件位于：
```
src/services/data/
```

### 📜 命名规则（严格遵守）
- **G1-G6**：`grade{年级}Words-part{1-10}.ts`（每个年级10个文件）
- **G7-G9**：`grade{年级}Words-part{1-15}.ts`（每个年级15个文件）

### ✅ 文件格式模板（**每个文件开头必须有**，不可省略）
```typescript
/// <reference types="vite/client" />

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
  examFreq: 'high'|'medium'|'low' = 'medium',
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

export const WORDS: WordEntry[] = [
  // —— 话题：{话题英文} ——
  mk('g{年级}-{话题}-{001}','{word}','/{phoneticUK}/','/{phoneticUS}/','{pos}','{中文释义}','{英文释义}',
    ['{英文例句1}','{中文翻译1}'],
    ['{英文例句2}','{中文翻译2}'],
    {年级},'{topic}',{diff},'{stage}','{记忆技巧}',[{音标难点}], '{high/medium/low}', ['{搭配1}', '{搭配2}']),
  // 继续添加...
]
```

### 🔑 关键参数说明

| 参数 | 取值 | 说明 |
|------|------|------|
| `id` | `g{年级}-{话题}-{3位序号}` | 例如 `g4-school-027` |
| `pos` (词性) | `noun`, `verb`, `adjective`, `adverb`, `pronoun`, `preposition`, `conjunction`, `phrase` | 严格用英文 |
| `defCN` | 中文释义，用 `;` 分隔多个意思 | 如 `公园;停车场` |
| `defEN` | 英文简单释义 | 如 `a public garden with trees and flowers` |
| `s1 / s2` | 两个例句 `[英文, 中文]` | 例句长度适中，5-20词 |
| `grade` | `1` 到 `9` | 必须与文件名年级一致 |
| `topic` | 英文话题标签（小写，短横线连接） | 见下方话题列表 |
| `diff` | `1`, `2`, `3`, `4`, `5` | 1最简单，5最复杂 |
| `stage` | `recognition`, `understanding`, `application`, `extension` | 学习阶段 |
| `tip` | 记忆技巧，用中文 | 例如 `com 表示共同，pare 表示准备` |
| `phoneticDiff` | 音标难点数组 | 例如 `['k', 's', 'ʃ']`，没有则 `[]` |
| `examFreq` | `high`, `medium`, `low` | 中考出现频次 |
| `collocations` | 常用搭配数组 | 例如 `['school uniform', 'school day']` |

### 📚 话题分类表（所有年级共用）
每个年级的单词都应该按以下话题分类填写：

| 话题标签 | 中文 | 说明 |
|----------|------|------|
| `family` | 家庭与亲属 | 家人、亲戚、家庭成员关系 |
| `daily` | 日常生活 | 起居、家务、日常物品与活动 |
| `food` | 食物饮料 | 吃的、喝的、餐厅、食材 |
| `school` | 学校生活 | 学科、校园、师生、学习用品、学业 |
| `hobby` | 兴趣爱好 | 爱好、游戏、音乐、阅读 |
| `sports` | 运动 | 各种运动项目、比赛 |
| `animal` | 动物 | 宠物、野生动物、农场动物 |
| `weather` | 天气季节 | 天气描述、季节、气候 |
| `color` | 颜色数字 | 颜色、数字、基本数量 |
| `body` | 身体部位 | 身体各部位、五官、器官 |
| `health` | 健康 | 健康、疾病、就医、运动与健康 |
| `travel` | 旅行交通 | 交通工具、地点、旅行用品、住宿 |
| `technology` | 科技 | 电子设备、互联网、科技发展 |
| `environment` | 环境 | 环保、自然、污染、能源 |
| `culture` | 文化节日 | 节日、风俗、文化背景知识 |
| `emotion` | 情感表达 | 感受、情绪、心理状态 |
| `social` | 社会交往 | 礼仪、问候、沟通、人际关系 |
| `place` | 场所地点 | 城市设施、公共场所 |
| `jobs` | 职业 | 职业名称、工作场所 |
| `appearance` | 外貌性格 | 外貌描述、性格形容 |
| `clothing` | 服装 | 衣物、饰品、穿着 |
| `action` | 动作行为 | 动作动词（跑、跳、说、做等） |
| `academic` | 学术词汇 | 高中/中考高频词汇，抽象概念 |
| `media` | 媒体 | 电视、广播、新闻、社交媒体 |
| `history` | 历史 | 历史事件、人物、时间相关 |
| `economy` | 经济金融 | 金钱、商业、经济概念 |
| `global` | 全球议题 | 国际合作、和平发展、多元文化 |
| `science` | 科学 | 科学概念、自然现象 |

### 📖 音标书写规范
- 英式：`/ˈɡrænmʌðə/` → 主重音符号 `ˈ` 在重读音节前
- 美式：`/ˈɡrænmʌðər/`
- 长元音：`iː, uː, ɔː, ɑː, ɜː`
- 短元音：`ɪ, ʊ, ɒ, æ, ə, ʌ, e`
- 双元音：`eɪ, aɪ, ɔɪ, əʊ, aʊ, ɪə, eə, ʊə`
- 辅音：`p, b, t, d, k, g, f, v, θ, ð, s, z, ʃ, ʒ, tʃ, dʒ, m, n, ŋ, l, r, h, w, j`

---

## 🗓️ 每日执行任务清单

下面按天给出具体的生成任务。每天的任务都会指定：
- **年级**
- **话题**
- **写入文件**
- **目标单词数**

### 每天的固定操作步骤：
1. 打开今天要写的文件（文件名在任务中给出）
2. 如果文件是空的（只有上面的模板）：在文件中写入完整的模板 + 单词
3. 如果文件已有内容：在 `WORDS` 数组的末尾**继续追加** `mk(...)` 调用
4. **保持话题分组**：相同话题的单词放在一起，用注释 `// —— 话题：xxx ——` 分隔
5. 每个文件写入完成后，**运行 `npm run build` 检查是否有语法错误**

---

# 📅 Day 1 - 三年级基础词汇补充

> **目标**：约 100 个单词（G3）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade3Words-part1.ts` | `family` | 20 | diff=1-2, recognition |
| `grade3Words-part2.ts` | `daily` | 20 | diff=1-2, recognition |
| `grade3Words-part3.ts` | `food` | 20 | diff=1-2, recognition |
| `grade3Words-part4.ts` | `color` + `body` | 20 | diff=1, recognition |
| `grade3Words-part5.ts` | `animal` + `action` | 20 | diff=1-2, recognition |

### 🔍 每个话题推荐单词示例

**family**（家庭-三年级基础）：
father, mother, brother, sister, son, daughter, uncle, aunt, cousin, grandpa, grandma, wife, husband, baby, kid, parent, sibling, niece, nephew, relative

**daily**（日常生活-三年级基础）：
breakfast, lunch, dinner, morning, afternoon, evening, night, today, tomorrow, yesterday, homework, housework, home, house, room, bed, table, chair, door, window

**food**（食物-三年级基础）：
rice, noodle, bread, cake, egg, fish, meat, chicken, beef, pork, apple, banana, orange, grape, peach, milk, water, juice, tea, coffee

**color**（颜色）：
red, yellow, blue, green, black, white, pink, purple, orange, brown, gray, golden, silver, dark, light, colorful, pale, bright, shiny, dull

**body**（身体部位）：
head, hair, face, eye, ear, nose, mouth, tooth, hand, foot, finger, toe, leg, arm, shoulder, knee, elbow, neck, back, stomach

**animal**（动物）：
cat, dog, bird, rabbit, mouse, horse, cow, pig, sheep, chicken, duck, tiger, lion, elephant, monkey, panda, bear, fox, deer, giraffe

**action**（基本动作）：
run, walk, jump, swim, eat, drink, read, write, play, sleep, sit, stand, go, come, see, watch, listen, speak, sing, dance

### ⚠️ 注意
grade3Words.ts（旧文件）已经有 427 个单词了，可能有重复。新文件 part 里的单词**不要和旧文件重复**。优先写旧文件里没有的词。

---

# 📅 Day 2 - 四年级学校与日常

> **目标**：约 80-100 个单词（G4）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade4Words-part1.ts` | `school` | 25 | diff=2-3, understanding |
| `grade4Words-part2.ts` | `food` | 25 | diff=2-3, understanding |
| `grade4Words-part3.ts` | `hobby` + `sports` | 25 | diff=2-3, understanding |
| `grade4Words-part4.ts` | `weather` | 25 | diff=2, understanding |

### 🔍 每个话题推荐单词

**school**（学校-四年级）：
classroom, teacher, student, class, lesson, subject, math, English, Chinese, science, art, music, PE, book, notebook, pencil, pen, ruler, eraser, bag, backpack, desk, chair, chalk, blackboard, playground

**food**（食物-四年级进阶）：
sandwich, hamburger, pizza, pasta, salad, soup, dumpling, noodle, pancake, toast, butter, jam, cheese, cream, sugar, salt, pepper, oil, vinegar, flour, potato, tomato, carrot, cabbage, onion

**hobby**（兴趣-四年级）：
painting, drawing, singing, dancing, reading, writing, collecting, playing, hobby, puzzle, game, toy, doll, kite, balloon, bicycle, skateboard, badminton, tennis, swimming

**sports**（运动-四年级）：
basketball, football, soccer, volleyball, baseball, tennis, table tennis, badminton, swimming, running, race, jump, high jump, long jump, team, player, coach, match, score, win

**weather**（天气-四年级）：
sunny, rainy, cloudy, windy, snowy, foggy, stormy, warm, cool, cold, hot, temperature, degree, weather, forecast, season, spring, summer, autumn, winter

---

# 📅 Day 3 - 四年级扩展 + 五年级基础

> **目标**：约 100-120 个单词（G4 剩余 + G5 基础）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade4Words-part5.ts` | `animal` + `place` | 30 | diff=2-3, understanding |
| `grade4Words-part6.ts` | `body` + `health` | 30 | diff=2-3, understanding |
| `grade5Words-part1.ts` | `jobs` + `daily` | 30 | diff=2-3, application |
| `grade5Words-part2.ts` | `hobby` + `emotion` | 30 | diff=2-3, application |

**animal**（动物扩展）：
wolf, tiger, lion, elephant, giraffe, kangaroo, monkey, snake, crocodile, dolphin, whale, shark, penguin, eagle, owl, butterfly, ant, bee, spider, worm

**place**（地点）：
school, hospital, library, park, zoo, museum, shop, store, supermarket, restaurant, bank, hotel, station, airport, factory, farm, office, classroom, playground, garden

**body**（身体-四年级）：
skin, muscle, bone, brain, heart, lung, stomach, liver, kidney, eye, ear, nose, mouth, tooth, tongue, lip, throat, chest, shoulder, waist

**health**（健康）：
healthy, sick, ill, cough, fever, cold, flu, headache, stomachache, toothache, doctor, nurse, hospital, medicine, pill, injection, rest, exercise, sleep, diet

**jobs**（职业-五年级）：
teacher, student, doctor, nurse, worker, farmer, driver, pilot, cook, chef, waiter, waitress, actor, actress, singer, dancer, writer, painter, artist, policeman, policewoman, engineer, scientist, musician, athlete

**emotion**（情感）：
happy, sad, angry, tired, hungry, thirsty, excited, bored, scared, afraid, proud, shy, nervous, worried, surprised, confused, pleased, glad, upset, curious

---

# 📅 Day 4 - 五年级旅行与社会

> **目标**：约 100-120 个单词（G5）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade5Words-part3.ts` | `travel` | 30 | diff=3, application |
| `grade5Words-part4.ts` | `social` + `appearance` | 30 | diff=3, application |
| `grade5Words-part5.ts` | `school` + `academic` | 30 | diff=3, application |

**travel**（旅行-五年级）：
travel, trip, journey, tour, visit, vacation, holiday, weekend, airport, station, train, plane, bus, taxi, subway, ticket, passport, luggage, suitcase, map, guide, hotel, motel, inn, restaurant, cafe, beach, mountain, river, lake

**social**（社会交往）：
hello, hi, goodbye, bye, sorry, please, thank, excuse, welcome, introduce, meet, greet, invite, accept, refuse, apologize, thank you, you are welcome, never mind, no problem

**appearance**（外貌-五年级）：
tall, short, fat, thin, slim, heavy, strong, weak, young, old, beautiful, pretty, handsome, cute, lovely, ugly, clean, dirty, tidy, messy

**school**（学校-五年级进阶）：
classroom, playground, library, canteen, gym, office, principal, teacher, student, classmate, subject, lesson, textbook, notebook, homework, test, exam, score, grade, report

---

# 📅 Day 5 - 六年级入门

> **目标**：约 100-120 个单词（G6）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade6Words-part1.ts` | `travel` | 30 | diff=3-4, application |
| `grade6Words-part2.ts` | `health` + `sports` | 30 | diff=3-4, application |
| `grade6Words-part3.ts` | `emotion` + `social` | 30 | diff=3-4, application |
| `grade6Words-part4.ts` | `culture` + `history` | 30 | diff=3-4, application |

**travel**（旅行-六年级进阶）：
adventure, abroad, foreign, country, nation, capital, city, town, village, island, coast, beach, mountain, valley, forest, desert, ocean, river, lake, waterfall, sightseeing, tour guide, tourist, destination, journey, voyage, trip

**health**（健康-六年级）：
exercise, fitness, diet, nutrition, vitamin, protein, calorie, sleep, rest, relax, stress, tired, energy, strong, weak, muscle, bone, healthy, unhealthy, habit, lifestyle, disease, illness, prevention, treatment

**sports**（运动-六年级进阶）：
competition, tournament, champion, medal, athlete, player, team, coach, referee, victory, defeat, score, goal, record, training, practice, warm up, cool down, marathon, swimming, gymnastics

**culture**（文化-六年级基础）：
festival, holiday, celebration, tradition, custom, culture, Spring Festival, Christmas, Halloween, Thanksgiving, birthday, wedding, ceremony, anniversary, party, gathering, reunion, dance, song, music

**history**（历史-六年级基础）：
history, ancient, modern, past, future, century, year, month, week, day, date, time, period, age, dynasty, emperor, king, queen, prince, princess, hero, legend, story, event, war

---

# 📅 Day 6 - 六年级完成 + 七年级科技与环境

> **目标**：约 120-150 个单词（G6 剩余 + G7 基础）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade6Words-part5.ts` | `school` + `academic` | 30 | diff=3-4, application |
| `grade6Words-part6.ts` | `jobs` + `economy` | 30 | diff=3-4, application |
| `grade7Words-part1.ts` | `technology` | 40 | diff=3-4, application |
| `grade7Words-part2.ts` | `environment` | 40 | diff=3-4, application |

**technology**（科技-七年级）：
computer, laptop, desktop, tablet, smartphone, phone, mobile, internet, website, online, offline, email, message, chat, video, camera, screen, keyboard, mouse, software, hardware, program, app, application, system, network, password, user, data, file, download, upload, click, tap, save, delete, copy, paste, print, digital

**environment**（环境-七年级）：
environment, nature, natural, pollution, pollute, protect, save, recycle, reduce, reuse, waste, garbage, trash, plastic, paper, glass, metal, energy, power, electricity, water, air, land, forest, tree, plant, animal, wildlife, species, endangered, global warming, climate, temperature, ozone, carbon dioxide, oxygen, hydrogen, rainforest, jungle, desert, ocean, sea, river, lake, mountain, hill, valley, island

---

# 📅 Day 7 - 七年级社会与媒体

> **目标**：约 120-150 个单词（G7）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade7Words-part3.ts` | `social` + `emotion` | 40 | diff=3-4, application |
| `grade7Words-part4.ts` | `media` + `culture` | 40 | diff=3-4, application |
| `grade7Words-part5.ts` | `science` + `academic` | 40 | diff=4, extension |

**social**（社会-七年级进阶）：
society, social, community, people, citizen, public, private, group, team, organization, club, member, friend, friendship, relationship, neighbor, neighborhood, relative, family, acquaintance, stranger, guest, host, visitor, customer, client, audience, crowd

**emotion**（情感-七年级进阶）：
emotion, feeling, mood, happy, sad, angry, upset, worried, nervous, anxious, calm, peaceful, relaxed, excited, thrilled, delighted, pleased, satisfied, proud, humble, shy, confident, brave, courageous, fear, afraid, scared, terrified, hope, hopeful

**media**（媒体）：
media, newspaper, magazine, journal, news, report, journalist, reporter, editor, article, headline, story, event, television, TV, radio, broadcast, program, channel, advertisement, ad, commercial, poster, billboard, internet, website, social media, facebook, twitter, instagram, youtube, online, offline, video, audio, podcast, streaming, download, upload, click, browse, search, find, page, link, website, homepage

**science**（科学-七年级）：
science, scientist, experiment, research, discovery, invention, theory, hypothesis, data, analysis, conclusion, result, test, laboratory, lab, chemistry, physics, biology, mathematics, math, astronomy, geology, medicine, engineering, technology

---

# 📅 Day 8 - 七年级经济与职业

> **目标**：约 120-150 个单词（G7）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade7Words-part6.ts` | `economy` | 40 | diff=4, extension |
| `grade7Words-part7.ts` | `jobs` + `place` | 40 | diff=3-4, application |
| `grade7Words-part8.ts` | `travel` + `global` | 40 | diff=4, extension |

**economy**（经济-七年级）：
economy, economic, business, trade, commerce, market, shop, store, company, corporation, industry, factory, product, production, produce, manufacture, sale, sell, buy, purchase, price, cost, value, money, currency, cash, credit, bank, account, loan, debt, profit, loss, income, expense, investment, capital, tax, salary, wage, payment, bill, receipt, budget, finance, financial, insurance

**jobs**（职业-七年级进阶）：
engineer, scientist, doctor, nurse, teacher, professor, lawyer, accountant, architect, designer, artist, painter, musician, singer, dancer, actor, actress, writer, author, journalist, reporter, photographer, pilot, driver, sailor, soldier, officer, police, firefighter, manager, director, boss, employee, worker, laborer, farmer, businessman, businesswoman

**global**（全球议题-七年级）：
global, world, international, nation, country, region, continent, city, town, village, capital, border, boundary, immigration, emigration, population, people, citizen, resident, foreigner, visitor, tourist, immigrant, refugee, peace, war, conflict, cooperation, development, poverty, wealth, economy, environment, climate, pollution

---

# 📅 Day 9 - 八年级历史与文化（高重量）

> **目标**：约 130-150 个单词（G8）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade8Words-part1.ts` | `history` + `culture` | 50 | diff=4-5, extension |
| `grade8Words-part2.ts` | `academic` + `school` | 50 | diff=4-5, extension |
| `grade8Words-part3.ts` | `media` + `social` | 40 | diff=4, extension |

**history**（历史-八年级）：
history, historical, historic, ancient, medieval, modern, century, decade, year, period, age, era, time, past, present, future, event, incident, accident, war, battle, fight, conflict, revolution, independence, freedom, liberty, democracy, republic, empire, kingdom, king, queen, prince, princess, emperor, empress, ruler, leader, government, state, nation, country, people, citizen, subject, colony, territory, province, region, district, city, town, village, capital, border, boundary, frontier

**culture**（文化-八年级进阶）：
culture, cultural, tradition, traditional, custom, habit, practice, ritual, ceremony, celebration, festival, holiday, anniversary, wedding, birthday, party, gathering, reunion, dance, song, music, art, painting, sculpture, architecture, literature, book, story, novel, poem, poetry, drama, play, theater, film, movie, music, song, dance, opera, ballet, concert, performance, show, exhibition, museum, gallery, library

**academic**（学术词汇-八年级）：
academic, curriculum, subject, course, lesson, class, lecture, seminar, workshop, assignment, homework, project, task, exercise, practice, test, exam, quiz, examination, score, grade, mark, point, result, degree, diploma, certificate, qualification, achievement, accomplishment, knowledge, understanding, wisdom, skill, ability, talent, gift, potential, capability

**注意**：grade8Words.ts（旧文件）已有 201 个单词，避免重复。

---

# 📅 Day 10 - 八年级经济与全球议题

> **目标**：约 130-150 个单词（G8）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade8Words-part4.ts` | `economy` | 50 | diff=4-5, extension |
| `grade8Words-part5.ts` | `global` + `environment` | 50 | diff=4-5, extension |
| `grade8Words-part6.ts` | `travel` + `place` | 40 | diff=4, extension |

**economy**（经济-八年级进阶）：
economic, economy, finance, financial, business, trade, commerce, industry, industrial, agriculture, agricultural, manufacturing, production, product, service, market, marketing, sale, sell, buy, purchase, consumer, customer, client, demand, supply, price, cost, value, profit, loss, income, expense, investment, capital, money, currency, cash, credit, bank, loan, debt, tax, salary, wage, payment, bill, receipt, budget, insurance, economy, recession, depression, inflation, deflation, currency, exchange rate, import, export, global trade, international trade

**global**（全球议题-八年级）：
global, world, international, cooperation, development, globalization, developing country, developed country, third world, first world, climate change, global warming, pollution, environment, sustainability, sustainable development, renewable energy, solar energy, wind energy, hydroelectric, nuclear energy, fossil fuel, coal, oil, gas, natural gas, petroleum, gasoline, diesel, energy, power, electricity, conservation, recycling, waste management, garbage, trash, pollution, carbon dioxide, greenhouse effect, ozone layer, deforestation, desertification, overpopulation, poverty, hunger, famine, disease, epidemic, pandemic, health care, medical treatment, public health, vaccine, vaccination

---

# 📅 Day 11 - 八年级剩余 + 九年级学术词汇

> **目标**：约 150-180 个单词（G8 剩余 + G9 基础）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade8Words-part7.ts` | `technology` + `science` | 40 | diff=4-5, extension |
| `grade8Words-part8.ts` | `health` + `emotion` | 40 | diff=4-5, extension |
| `grade8Words-part9.ts` | `academic` + `jobs` | 40 | diff=5, extension |
| `grade9Words-part1.ts` | `academic` | 50 | diff=5, extension |

**注意**：grade9Words.ts（旧文件）已有 141 个单词，新文件 part 中避免重复。

**academic**（学术词汇-九年级）：
academic, abstract, analyze, analysis, approach, argument, assumption, category, concept, conclusion, consequence, context, contrast, contribute, contribution, criteria, criterion, data, debate, define, definition, demonstrate, demonstration, derive, description, design, determine, develop, development, device, diagram, dimension, discipline, discuss, discussion, display, document, effect, effective, efficiency, efficient, element, emphasize, emphasis, enable, encounter, encourage, enhance, enhancement, environment, establish, establishment, estimate, evaluation, examine, example, exception, exhibit, exhibition, exist, existence, expand, expansion, expect, expectation, experiment, experimental, expert, explain, explanation, explore, exploration, express, expression, extend, extension, extent, external, extract, facility, factor, failure, feature, figure, file, final, finally, finance, financial, find, finding, firm, focus, follow, following, format, former, formula, form, function, fundamental, further, gain, generate, generation, global, goal, government, gradual, graduate, guarantee, guideline

---

# 📅 Day 12 - 九年级科技与创新

> **目标**：约 150-180 个单词（G9）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade9Words-part2.ts` | `technology` + `science` | 50 | diff=5, extension |
| `grade9Words-part3.ts` | `academic` | 50 | diff=5, extension |
| `grade9Words-part4.ts` | `history` + `culture` | 50 | diff=5, extension |

**technology**（科技-九年级）：
technology, technological, technique, technical, technician, technology, invent, invention, inventor, innovate, innovation, innovative, innovator, discover, discovery, discoverer, research, researcher, investigation, investigator, experiment, experimental, laboratory, science, scientific, scientist, analyze, analysis, analysis, data, statistic, statistics, computer, compute, calculation, calculator, mathematics, math, formula, equation, variable, function, algorithm, program, programmer, programming, software, hardware, system, network, internet, website, online, digital, electronic, device, machine, machinery, mechanic, mechanical, engineer, engineering, architecture, architect, construction, building, structure, design, designer, model, prototype, manufacture, manufacturing, production, produce, product, industry, industrial, factory, plant, equipment, facility, machine, tool, instrument, device, apparatus, gadget, appliance, mechanism, machinery

**注意**：advancedWords.ts（旧文件）已有 71 个单词，新文件避免重复。

---

# 📅 Day 13 - 九年级经济与全球

> **目标**：约 150-180 个单词（G9）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade9Words-part5.ts` | `economy` | 50 | diff=5, extension |
| `grade9Words-part6.ts` | `global` | 50 | diff=5, extension |
| `grade9Words-part7.ts` | `environment` + `science` | 50 | diff=5, extension |

**economy**（经济-九年级）：
economy, economic, economical, economics, economist, finance, financial, financing, business, businessman, businesswoman, trade, trading, trader, commerce, commercial, market, marketing, marketplace, shop, shopping, store, consumer, consumption, customer, client, purchase, buying, selling, sale, price, pricing, cost, expense, expenditure, income, revenue, profit, profitable, loss, value, valuable, valuation, money, currency, cash, payment, banking, bank, account, accounting, accountant, bookkeeping, bookkeeper, loan, debt, credit, debit, interest, mortgage, investment, investing, investor, capital, capitalism, socialist, communism, communism, tax, taxation, taxing, taxable, salary, wage, wages, payroll, pension, insurance, premium, compensation, allowance, subsidy, grant, funding, fund, budget, budgeting, inflation, deflation, recession, depression, economic recovery, economic growth, economic development, globalization, global economy, international trade, import, export, importing, exporting, trade barrier, tariff, quota, protectionism, free trade, trade agreement, trade war, trade dispute, trade negotiation, trade organization, WTO, World Trade Organization, trade deficit, trade surplus, balance of trade, balance of payments, currency exchange, exchange rate, foreign exchange, forex, currency market, stock market, stock exchange, share, stock, bond, debt security, equity, capital market, money market, bond market, derivative, futures, options, commodity, commodity market, agricultural commodity, energy commodity, metal commodity, mineral, mining, miner, oil, petroleum, gasoline, gas, natural gas, coal, fossil fuel, energy industry, power generation, electricity, electric power, power plant, power station, renewable energy, solar energy, wind energy, hydroelectric power, nuclear energy, nuclear power, atomic energy

---

# 📅 Day 14 - 九年级抽象与学术表达

> **目标**：约 150-180 个单词（G9）

| 文件 | 话题 | 目标词数 | 难度 |
|------|------|---------|------|
| `grade9Words-part8.ts` | `academic`（抽象动词组1） | 50 | diff=5, extension |
| `grade9Words-part9.ts` | `academic`（抽象动词组2） | 50 | diff=5, extension |
| `grade9Words-part10.ts` | `emotion` + `social` | 50 | diff=5, extension |

**抽象动词组1**（中考高频学术动词）：
accelerate, accommodate, accomplish, accumulate, acknowledge, acquire, adapt, adjust, administer, admire, adopt, advance, advise, advocate, affect, affirm, aggregate, allocate, alter, analyze, announce, anticipate, appeal, apply, appoint, appreciate, approach, appropriate, approve, argue, arise, arrange, articulate, assert, assess, assign, assist, associate, assume, attach, attain, attempt, attend, attribute, audit, authorize, avoid, award, aware, back, balance, base, behave, benefit, bias, bind, birth, blame, boost, border, borrow, both, bottom, break, brief, brilliant, bring, broad, budget, build, burden, business, busy, buy, calculate, call, calm, campaign, cancel, capable, capacity, capture, career, careful, carry, case, cash, catch, cause, caution, cease, celebrate, center, central, ceremony, certain, challenge, chance, change, character, charge, chart, cheap, check, chemical, chief, child, choice, choose, citizen, city, civil, claim, class, classic, clear, client, climate, climb, clock, close, clothing, cloud, club, coach, coal, coast, code, coffee, cold, collapse, collect, college, color, column, combine, come, comfort, command, comment, commercial, commission, commit, common, communicate, community, company, compare, compete, complete, complex, comply, computer, concept, concern, conclude, conduct, confirm, conflict, confuse, connect, consider, consist, constant, construct, consult, consume, contact, contain, contemporary, content, contest, context, continue, contract, contrast, contribute, control, convention, conversation, convince, cooperate, coordinate, copy, corner, correct, cost, council, counter, country, couple, course, court, cover, create, crime, crisis, critical, cross, crowd, cultural, culture, current, customer, cut, cycle, damage, danger, dark, data, date, daughter, day, dead, deal, death, debate, debt, decade, decide, decision, declare, decline, dedicate, defend, define, definite, degree, delay, delegate, deliberate, deliver, demand, demonstrate, denial, denote, dense, deny, depart, department, depend, depict, deploy, depth, derive, describe, design, desire, despite, destroy, detail, determine, develop, device, devote, diagnose, diagram, differ, difficult, digest, digital, dimension, direct, dirty, disaster, discipline, disclose, discount, discover, discuss, disease, dismiss, disorder, display, dispute, distant, distinct, distinguish, distribute, district, divide, document, domestic, dominate, donate, double, doubt, draft, drag, dramatic, draw, dream, drive, drop, due, during, duty, each, early, earn, earth, east, easy, eat, economic, edge, education, effect, effort, eight, either, elect, electricity, electronic, elegant, element, else, email, emerge, emphasis, emphasize, employ, empty, enable, encounter, encourage, end, ending, enemy, energy, engage, engine, engineer, enjoy, enormous, enough, ensure, enter, entire, environment, equal, equip, error, escape, especially, establish, estate, estimate, evaluate, even, event, ever, every, everybody, everyone, everything, evidence, evolution, evolve, exact, example, examine, excellent, except, exchange, excite, executive, exercise, exist, expand, expect, expensive, experience, experiment, expert, explain, explore, express, extend, extreme, eye, face, fact, factor, fail, fair, faith, fall, false, fame, family, famous, far, farm, fashion, fast, father, favorite, fear, feature, federal, fee, feel, female, few, field, fight, figure, file, fill, film, final, finance, find, fine, finger, finish, fire, firm, first, fish, five, fix, flag, flat, flight, floor, flow, fly, focus, follow, food, foot, for, force, foreign, forest, forget, form, formal, former, forward, four, fourth, frame, free, freedom, freeze, frequency, fresh, friend, from, front, full, fund, future, gain, game, garden, gas, gate, gather, general, generate, generation, gentle, get, girl, give, glad, glass, global, go, goal, good, government, grab, grade, graduate, grand, grant, grass, great, green, ground, group, grow, growth, guard, guess, guide, habit, hair, half, hall, hand, handle, hang, happen, happy, hard, harm, hat, hate, have, head, health, hear, heart, heat, heavy, help, her, here, high, hill, him, his, history, hit, hold, home, hope, hospital, host, hot, hour, house, how, however, huge, human, hundred, husband, idea, ideal, identify, if, ignore, ill, image, imagine, immediate, impact, implement, implication, imply, important, improve, in, include, income, increase, indeed, indicate, individual, industry, infant, infect, influence, information, initial, injury, inside, insist, instance, institute, institution, instruction, insurance, integrate, integrity, intellectual, intelligence, intend, intensity, intent, intention, interact, interest, interface, internal, international, internet, interpret, interview, introduce, introduction, invade, invent, invention, inventor, invest, investigate, investment, investor, involve, issue, item, itself, job, join, joint, journal, journalist, journey, joy, judge, jump, just, justice, keep, key, kid, kill, kind, king, kingdom, kitchen, knee, knife, knock, know, knowledge, lab, lack, lady, land, language, large, last, late, laugh, law, lawyer, lay, lead, leader, leadership, learn, leave, left, leg, legal, length, less, let, letter, level, library, lie, life, light, like, line, list, listen, little, live, local, log, long, look, lose, loss, lost, lot, love, low, machine, magazine, main, maintain, major, make, male, man, manage, management, manager, many, map, market, marriage, marry, mass, master, match, material, matter, maximum, may, maybe, mean, measure, media, medical, meet, meeting, member, memory, mental, mention, message, method, middle, might, mile, military, million, mind, minimum, minister, minor, minute, miss, mission, mistake, mix, model, modern, moment, money, month, moon, more, morning, most, mother, motion, motor, mountain, mouth, move, movement, movie, much, music, must, my, name, nation, national, native, natural, nature, near, necessary, need, negative, neither, nerve, net, network, never, new, news, newspaper, next, nice, night, nine, no, nobody, noise, none, nor, normal, north, northern, not, note, nothing, notice, novel, now, number, nurse, nut, object, observe, obtain, obvious, occasion, occur, ocean, of, off, offer, office, officer, official, often, oil, old, on, once, one, online, only, open, operate, operation, opinion, opportunity, oppose, option, or, order, organization, organize, origin, original, other, otherwise, ought, out, outside, over, overall, own, pace, pack, package, page, pain, paint, painter, painting, pair, paper, parent, park, part, particular, particularly, partner, party, pass, passage, past, patient, pattern, pay, peace, peaceful, people, per, percent, perfect, perform, performance, perhaps, period, permit, person, personal, perspective, phase, phone, photograph, phrase, physical, pick, picture, piece, place, plan, plant, plastic, plate, play, pleasant, please, pleasure, plenty, plus, point, police, policy, political, politics, pollute, pollution, poor, popular, population, position, positive, possess, possible, post, potential, power, powerful, practice, prefer, prepare, present, presentation, president, press, pressure, pretty, prevent, previous, price, primary, principle, print, prison, private, probably, problem, process, produce, product, production, profession, professional, professor, profit, program, project, promise, promote, property, propose, protect, protection, prove, provide, public, publish, pull, purpose, push, put, quality, question, quick, quiet, quite, race, radio, raise, range, rapid, rate, rather, reach, react, reaction, read, ready, real, reality, realize, really, reason, reasonable, recall, recent, record, recording, recover, red, reduce, reduction, refer, reference, reflect, reflection, reform, regard, region, regular, relate, relation, relationship, relative, relax, relaxation, release, remain, remember, remove, repeat, replace, reply, report, reporter, represent, representative, republic, require, research, researcher, resource, respond, response, rest, result, return, reveal, review, revolution, reward, right, rise, risk, river, road, rock, role, room, root, rough, round, route, rule, ruler, run, rush, sad, safe, same, save, say, scale, scene, school, science, scientist, score, screen, sea, search, season, seat, second, section, see, seek, seem, sell, send, sense, separate, series, serious, serve, service, set, settle, seven, several, shape, share, sharp, she, shift, ship, shock, shoe, shoot, shop, shopping, short, should, shoulder, shout, show, side, sight, sign, signal, signature, significance, significant, similar, simple, simply, since, sing, singer, single, sink, sit, site, situation, size, skill, skin, sleep, slow, small, smell, smile, smoke, smooth, snake, snow, so, social, society, soft, soil, soldier, solid, solution, solve, some, somebody, someone, something, sometimes, son, song, soon, sort, sound, source, south, southern, space, speak, speaker, special, specific, speech, speed, spend, spirit, sport, spring, square, stage, stair, stamp, stand, standard, star, start, state, statement, station, stay, step, still, stock, stone, stop, store, story, straight, strange, stranger, stream, street, strength, stress, stretch, strike, string, strong, structure, struggle, student, study, stuff, style, subject, success, successful, such, suddenly, sugar, suggest, suit, summer, sun, supply, support, suppose, sure, surface, surprise, survey, survive, system, table, take, talk, tall, target, task, tax, teach, teacher, team, technology, television, tell, temperature, ten, tend, tennis, term, terminal, terrible, test, text, than, thank, that, the, their, them, themselves, then, there, therefore, they, thick, thin, thing, think, third, this, those, though, thought, thousand, threat, three, through, throughout, throw, thus, time, tiny, title, to, today, together, tomorrow, tonight, too, top, total, touch, tough, toward, towards, town, trade, tradition, traditional, traffic, train, transfer, transform, transport, travel, treat, treatment, tree, trial, trip, trouble, true, truth, try, turn, two, type, typical, under, understand, understanding, unit, until, up, upon, urban, use, used, useful, user, usual, usually, value, variety, various, vary, vast, vehicle, version, very, victim, view, village, visit, visitor, voice, volume, vote, wait, walk, wall, want, war, warm, wash, waste, watch, water, wave, way, we, weak, wealth, weapon, wear, weather, week, weekend, weigh, weight, welcome, well, west, western, wet, what, whatever, when, where, whether, which, while, white, who, whole, whom, whose, why, wide, wife, will, win, wind, window, wish, with, within, without, woman, women, wonder, wood, wooden, word, work, worker, working, workplace, works, world, worry, worse, worst, worth, would, write, writer, writing, wrong, yard, year, yes, yesterday, yet, you, young, your, yours, yourself, youth

---

# 📅 Day 15 - 检查与补全（总审查日）

> **目标**：统计 + 补空，确保总单词数达到 4700+

| 任务 | 说明 |
|------|------|
| 1. 统计每个 part 文件的单词数 | 运行以下命令：`python scripts/count_words.py` |
| 2. 检查是否有文件为空或单词数不足 | 每个 part 文件应有 30-80 个单词 |
| 3. 检查是否有单词重复（跨年级或同年级内） | 特别注意 family/school 等常见话题 |
| 4. 补齐单词缺口 | 若总单词数 < 4700，在对应年级的 part 文件中追加单词 |
| 5. 检查构建 | 运行 `npm run build`，确保 0 错误 |

---

## 📝 质量检查清单（每个文件写完后检查）

- [ ] 每个单词都有唯一的 id（格式：`g{年级}-{话题}-{3位序号}`）
- [ ] phoneticUK 和 phoneticUS 都有，用 `/.../` 包裹
- [ ] 例句英文 + 中文翻译齐备
- [ ] 词性用英文（noun, verb, adjective 等）
- [ ] difficulty 取值 1-5，符合年级水平
- [ ] examFrequency 取值 high/medium/low
- [ ] learningStage 取值 recognition/understanding/application/extension
- [ ] 最后一行 `]` 正确（闭合 WORDS 数组）
- [ ] 文件结尾没有多余逗号（数组最后一项后不应有逗号）
- [ ] 数组里的所有 `mk(...)` 调用之间用逗号分隔
- [ ] 运行 `npm run build` 无错误

---

## 🔍 示例：一个完整的 grade4Words-part1.ts 文件

```typescript
/// <reference types="vite/client" />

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
  examFreq: 'high'|'medium'|'low' = 'medium',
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

export const WORDS: WordEntry[] = [
  // —— 话题：school ——
  mk('g4-school-001','classroom','/ˈklɑːsruːm/','/ˈklæsruːm/','noun','教室','a room in a school where classes are held',
    ['Our classroom is clean and bright.','我们的教室干净明亮。'],
    ['We study in the classroom every day.','我们每天在教室里学习。'],
    4,'school',2,'application','class + room = 教室。',['kl','r'],'high', ['in the classroom', 'clean the classroom']),
  mk('g4-school-002','teacher','/ˈtiːtʃə/','/ˈtiːtʃər/','noun','教师','a person who teaches',
    ['My teacher is very kind.','我的老师非常友善。'],
    ['The teacher writes on the blackboard.','老师在黑板上写字。'],
    4,'school',2,'application','teach + er = 教的人→老师。',['tʃ'],'high', ['my teacher', 'English teacher']),
  mk('g4-school-003','student','/ˈstjuːdnt/','/ˈstuːdnt/','noun','学生','a person who studies',
    ['I am a student.','我是一个学生。'],
    ['The students are listening carefully.','学生们在认真听讲。'],
    4,'school',2,'application','stu-dent 两音节。',['st','d'],'high', ['a good student', 'student life']),
  // ...继续添加更多单词
]
```

---

## 🧪 测试命令

写好每个文件后，在项目根目录运行：
```bash
npm run build
```
**必须通过**（0 错误，0 警告也最好）。如果报错：
- 检查数组末尾逗号是否多余
- 检查是否拼写错误
- 检查引号是否配对
- 检查 `mk(...)` 参数个数是否正确

---

## 📊 总单词数统计

运行后运行统计脚本（如有）或手动数数：
```
目标：4700 个单词
当前：1637 个单词
需新增：约 3063 个单词
```

**祝生成顺利！** 🚀
