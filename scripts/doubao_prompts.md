# 🫘 豆包专用提示词库 — G1 ~ G6 单词数据生成

> 使用方式：把下面的"复制块"内容复制到豆包网页版对话 → 豆包会生成单词数据 → 把返回内容粘贴回对应文件的 WORDS 数组中

---

## 📋 豆包通用模板（每次对话前必读）

**豆包的职责**：按格式生成单词数据，只能输出 `mk(...)` 调用，不要多余解释。

**输出格式**（严格遵守，每个单词都是一行 mk 调用）：
```
mk('g{年级}-{话题}-{序号}','{单词}','/{英式音标}/','/{美式音标}/','{词性}','{中文释义}','{英文释义}',
  ['{例句1英文}','{例句1中文}'],
  ['{例句2英文}','{例句2中文}'],
  {年级},'{话题}',{难度},'{阶段}','{记忆技巧}',[{音标难点}],'{频次}',['{搭配1}','{搭配2}']),
```

**参数说明**：
- id: `g{年级}-{话题}-{3位序号}`，如 `g4-school-001`
- 音标用 `/.../` 包裹，如 `/ˈtiːtʃə/`
- 词性: `noun` / `verb` / `adjective` / `adverb` / `preposition` / `pronoun` / `conjunction` / `phrase`
- 难度 diff: 1-5（G1-G2 用1-2，G3-G4 用2-3，G5-G6 用3-4）
- 阶段 stage: `recognition` / `understanding` / `application`
- 音标难点 phoneticDiff: 如 `['ð', 'θ']`, `['tʃ']`, 没有则 `[]`
- 考试频次 examFreq: `high` / `medium` / `low`
- 搭配 collocations: 2-3 个常用词组

**输出要求**：
- 只输出单词数据块
- 每个 mk(...) 占一行（太长可换行但结构完整）
- 单词之间用逗号分隔
- **不要输出代码块标记（不要 ```）**
- **不要输出多余的文本说明**
- **总数准确**：按提示词要求的个数生成

---

## 🔖 G1 一年级 · 话题 family daily food

| 文件 | 话题 | 目标词数 |
|------|------|---------|
| grade1Words-part1.ts | family | 30 |
| grade1Words-part2.ts | daily | 30 |
| grade1Words-part3.ts | food | 30 |
| grade1Words-part4.ts | color + number | 30 |
| grade1Words-part5.ts | animal | 30 |

---

### 📌 grade1Words-part1.ts — family（30词，diff=1, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级家庭类英语单词，按下面格式输出，不要多余内容。

每个单词严格按下面的 mk 格式，逗号分隔：

mk('g1-family-001','father','/ˈfɑːðə/','/ˈfɑːðər/','noun','父亲','male parent',
  ['My father is tall.','我的爸爸很高。'],
  ['Father loves me.','爸爸爱我。'],
  1,'family',1,'recognition','fa-ther 两音节。',['f','ð'],'low',['my father','father and mother']),
mk('g1-family-002','mother','/ˈmʌðə/','/ˈmʌðər/','noun','母亲','female parent',
  ['My mother is kind.','我的妈妈很善良。'],
  ['Mother cooks dinner.','妈妈做晚饭。'],
  1,'family',1,'recognition','mo-ther 两音节。',['m','ð'],'low',['my mother','mother and child']),

继续生成到 g1-family-030，共30个单词。包括：father, mother, brother, sister, son, daughter, grandpa, grandma, uncle, aunt, cousin, baby, kid, parent, family, home, house, mom, dad, husband, wife, nephew, niece, relative, friend, neighbor, roommate, playmate, pen pal, sibling

不要改格式，不要加多余文字。直接输出 mk(...) 列表，不用开头结尾。
```

---

### 📌 grade1Words-part2.ts — daily（30词，diff=1, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级日常生活类英语单词，按下面格式输出，不要多余内容。

每个单词严格按下面的 mk 格式，逗号分隔：

mk('g1-daily-001','breakfast','/ˈbrekfəst/','/ˈbrekfəst/','noun','早餐','first meal of the day',
  ['I eat breakfast at seven.','我七点吃早餐。'],
  ['Breakfast is ready.','早餐准备好了。'],
  1,'daily',1,'recognition','break + fast 组合词。',['b','f'],'low',['eat breakfast','breakfast time']),
mk('g1-daily-002','lunch','/lʌntʃ/','/lʌntʃ/','noun','午餐','midday meal',
  ['Lunch is at noon.','午饭在中午。'],
  ['I have rice for lunch.','我午饭吃米饭。'],
  1,'daily',1,'recognition','lunch 像"朗吃"。',['l','tʃ'],'low',['have lunch','lunch time']),

继续生成到 g1-daily-030，共30个单词。包括：dinner, morning, afternoon, evening, night, today, tomorrow, yesterday, day, week, month, year, time, clock, watch, bed, sleep, wake, homework, housework, room, door, window, table, chair, desk, light, fan, TV

不要改格式，不要加多余文字。直接输出 mk(...) 列表。
```

---

### 📌 grade1Words-part3.ts — food（30词，diff=1, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级食物类英语单词，按下面格式输出，不要多余内容。

每个单词严格按下面的 mk 格式，逗号分隔：

mk('g1-food-001','rice','/raɪs/','/raɪs/','noun','米饭','the grain of a cereal plant',
  ['I eat rice every day.','我每天吃米饭。'],
  ['Rice is white.','米饭是白色的。'],
  1,'food',1,'recognition','rice 像"瑞斯"。',['r'],'low',['white rice','eat rice']),
mk('g1-food-002','bread','/bred/','/bred/','noun','面包','food made from flour',
  ['I like bread.','我喜欢面包。'],
  ['Bread is soft.','面包很软。'],
  1,'food',1,'recognition','bread 像"布瑞德"。',['b','d'],'low',['a piece of bread','bread and butter']),

继续生成到 g1-food-030，共30个单词。包括：noodle, cake, egg, fish, meat, chicken, beef, pork, apple, banana, orange, grape, peach, pear, watermelon, strawberry, tomato, potato, carrot, milk, water, juice, tea, coffee, soup, butter, cheese, cream, sugar, salt

不要改格式，不要加多余文字。直接输出 mk(...) 列表。
```

---

### 📌 grade1Words-part4.ts — color + number（30词，diff=1, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级颜色和数字类英语单词，按下面格式输出，不要多余内容。

每个单词严格按下面的 mk 格式，逗号分隔：

mk('g1-color-001','red','/red/','/red/','adjective','红色的','the color of blood',
  ['The apple is red.','这个苹果是红色的。'],
  ['I like red.','我喜欢红色。'],
  1,'color',1,'recognition','red 短音。',['r','d'],'low',['red apple','red color']),
mk('g1-color-002','yellow','/ˈjeləʊ/','/ˈjeloʊ/','adjective','黄色的','the color of the sun',
  ['The sun is yellow.','太阳是黄色的。'],
  ['Yellow is bright.','黄色很明亮。'],
  1,'color',1,'recognition','yel-low 两音节。',['j','l'],'low',['yellow sun','bright yellow']),
mk('g1-number-001','one','/wʌn/','/wʌn/','number','一','the number 1',
  ['I have one book.','我有一本书。'],
  ['One plus one is two.','一加一等于二。'],
  1,'color',1,'recognition','one 短音。',['w','n'],'low',['one book','number one']),

继续生成到共30个单词，颜色+数字混合。
颜色词包括：red, yellow, blue, green, black, white, pink, purple, orange, brown, gray, golden, silver, dark, light, colorful, pale, bright
数字词包括：one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, twenty, thirty, forty, fifty, hundred, thousand

不要改格式，不要加多余文字。直接输出 mk(...) 列表，颜色用 g1-color-xxx 编号，数字用 g1-number-xxx 编号。
```

---

### 📌 grade1Words-part5.ts — animal（30词，diff=1, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级动物类英语单词，按下面格式输出，不要多余内容。

每个单词严格按下面的 mk 格式，逗号分隔：

mk('g1-animal-001','cat','/kæt/','/kæt/','noun','猫','a small furry animal',
  ['The cat is sleeping.','这只猫在睡觉。'],
  ['I have a cat.','我有一只猫。'],
  1,'animal',1,'recognition','cat 像"凯特"。',['k','t'],'low',['a cat','my cat']),
mk('g1-animal-002','dog','/dɒɡ/','/dɔːɡ/','noun','狗','a pet animal',
  ['The dog is running.','这只狗在跑。'],
  ['I love my dog.','我爱我的狗。'],
  1,'animal',1,'recognition','dog 短音。',['d','ɡ'],'low',['a dog','pet dog']),

继续生成到 g1-animal-030，共30个单词。包括：cat, dog, bird, rabbit, mouse, horse, cow, pig, sheep, chicken, duck, tiger, lion, elephant, monkey, panda, bear, fox, deer, giraffe, snake, fish, turtle, frog, butterfly, ant, bee, spider, goat, wolf

不要改格式，不要加多余文字。直接输出 mk(...) 列表。
```

---

## 🔖 G1 剩余 part6-10 — 补充话题

### 📌 grade1Words-part6.ts — body + action（30词，diff=1, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级身体部位和动作类英语单词，按下面格式输出，不要多余内容。

身体部位：head, hair, face, eye, ear, nose, mouth, tooth, hand, foot, finger, toe, leg, arm, shoulder, knee, elbow, neck, back, stomach
基本动作：run, walk, jump, swim, eat, drink, read, write, play, sleep

id格式：身体部位用 g1-body-xxx，动作类用 g1-action-xxx

严格按下面的 mk 格式输出，逗号分隔，不要多余文字：

mk('g1-body-001','head','/hed/','/hed/','noun','头','the upper part of the body',
  ['My head is big.','我的头很大。'],
  ['Shake your head.','摇摇头。'],
  1,'body',1,'recognition','head 短音。',['h','d'],'low',['my head','head and shoulders']),
mk('g1-action-001','run','/rʌn/','/rʌn/','verb','跑','to move fast on foot',
  ['I run every morning.','我每天早上跑步。'],
  ['The dog can run fast.','这只狗跑得很快。'],
  1,'action',1,'recognition','run 短音。',['r','n'],'low',['run fast','go for a run']),

继续生成，总共30个单词。不要改格式。
```

---

### 📌 grade1Words-part7.ts — place + transport（30词，diff=1-2, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级地点和交通类英语单词，按下面格式输出。

地点：school, hospital, library, park, zoo, museum, shop, store, supermarket, restaurant, bank, hotel, station, airport, factory, farm, office, classroom, playground, garden
交通：car, bus, bike, taxi, train, plane, ship, boat, subway, truck

id格式：地点用 g1-place-xxx，交通用 g1-transport-xxx

严格按 mk 格式输出30个单词，逗号分隔，不要多余文字。

mk('g1-place-001','school','/skuːl/','/skuːl/','noun','学校','a place for learning',
  ['I go to school.','我去上学。'],
  ['Our school is big.','我们的学校很大。'],
  1,'place',1,'recognition','school 像"斯库尔"。',['sk','l'],'low',['go to school','my school']),
mk('g1-transport-001','car','/kɑː/','/kɑːr/','noun','汽车','a vehicle with four wheels',
  ['My dad drives a car.','我爸爸开车。'],
  ['This is a red car.','这是一辆红色的车。'],
  1,'transport',1,'recognition','car 短音。',['k','r'],'low',['by car','a red car']),

继续生成，共30个单词。不要改格式。
```

---

### 📌 grade1Words-part8.ts — emotion + clothing（30词，diff=1-2, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级情绪和衣物类英语单词，按下面格式输出。

情绪：happy, sad, angry, tired, hungry, thirsty, excited, bored, scared, afraid, proud, shy, nervous, worried, surprised
衣物：shirt, T-shirt, pants, trousers, jeans, shorts, skirt, dress, coat, jacket, hat, cap, shoe, sock, shoe, boot, glove, scarf, tie, belt

id格式：情绪用 g1-emotion-xxx，衣物用 g1-clothing-xxx

严格按 mk 格式输出30个单词，逗号分隔，不要多余文字。
```

---

### 📌 grade1Words-part9.ts — weather + season（30词，diff=1-2, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级天气和季节类英语单词，按下面格式输出。

天气：sunny, rainy, cloudy, windy, snowy, foggy, warm, cool, cold, hot, temperature, degree, weather
季节：spring, summer, autumn, winter, season, day, night, noon, morning, afternoon, evening

严格按 mk 格式输出30个单词，逗号分隔，不要多余文字。id格式：g1-weather-xxx 或 g1-season-xxx
```

---

### 📌 grade1Words-part10.ts — 综合杂项（30词，diff=1-2, recognition, low）

**复制粘贴到豆包**：
```
帮我生成30个一年级常见高频英语单词（杂项），按下面格式输出。

包括常用小词：the, a, an, is, are, am, was, were, be, I, you, he, she, it, we, they, my, your, his, her, our, their, this, that, these, those, here, there, yes, no, not, in, on, at, under, over, near, behind, beside, between, among

严格按 mk 格式输出30个最核心的常用单词，逗号分隔，不要多余文字。id格式：g1-core-xxx
```

---

## 🔖 G2 二年级 · 10 个 part 文件

### 📌 grade2Words-part1.ts — family + daily（40词，diff=2, recognition/understanding, low）

**复制粘贴到豆包**：
```
帮我生成40个二年级家庭+日常类英语单词，按下面格式输出，不要多余内容。

话题范围：家庭成员扩展、日常起居、家务活动、日常物品
示例单词：grandparent, grandson, granddaughter, uncle, aunt, cousin, nephew, niece, relative, stepmother, stepfather, brother-in-law, sister-in-law, household, chore, tidy, clean, wash, iron, sweep, mop, vacuum, dust, organize, grocery, shopping, kitchen, bathroom, bedroom, living room, dining room, balcony, garage, garden, basement, cupboard, wardrobe, shelf, drawer, mirror

id格式：g2-family-xxx 或 g2-daily-xxx，编号从001到040

严格按 mk 格式，逗号分隔：

mk('g2-family-001','grandparent','/ˈɡrænpeərənt/','/ˈɡrænperənt/','noun','祖父母','grand father or mother',
  ['My grandparent lives nearby.','我的祖父母住在附近。'],
  ['I love my grandparent.','我爱我的祖父母。'],
  2,'family',2,'recognition','grand + parent 组合词。',['ɡr','æ','p'],'low',['visit grandparent','my grandparent']),

继续生成到40个单词。不要改格式，不要加多余文字。
```

---

### 📌 grade2Words-part2.ts — food + drink（40词，diff=2, recognition/understanding, low）

**复制粘贴到豆包**：
```
帮我生成40个二年级食物饮料类英语单词，按下面格式输出。

包括：breakfast, lunch, dinner, meal, snack, dessert, soup, salad, sandwich, hamburger, pizza, pasta, noodle, rice, bread, cake, pie, cookie, biscuit, chip, fry, butter, cheese, cream, milk, yogurt, juice, tea, coffee, water, lemonade, soda, coke, beer, wine, tomato, potato, carrot, onion, cabbage

id格式：g2-food-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part3.ts — school + subject（40词，diff=2, understanding, low/medium）

**复制粘贴到豆包**：
```
帮我生成40个二年级学校和学科类英语单词，按下面格式输出。

包括：classroom, playground, library, canteen, gym, office, principal, teacher, student, classmate, subject, lesson, textbook, notebook, homework, test, exam, score, grade, report, math, English, Chinese, science, art, music, PE, history, geography, biology, chemistry, physics, computer, IT, social studies, language, reading, writing, speaking, listening

id格式：g2-school-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part4.ts — hobby + sports（40词，diff=2, understanding, low/medium）

**复制粘贴到豆包**：
```
帮我生成40个二年级兴趣爱好和运动类英语单词，按下面格式输出。

包括：painting, drawing, singing, dancing, reading, writing, collecting, playing, hobby, puzzle, game, toy, doll, kite, balloon, bicycle, skateboard, badminton, tennis, swimming, basketball, football, soccer, volleyball, baseball, table tennis, badminton, running, race, jump, high jump, long jump, team, player, coach, match, score, win, lose, champion

id格式：g2-hobby-xxx 或 g2-sports-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part5.ts — animal + nature（40词，diff=2, understanding, low）

**复制粘贴到豆包**：
```
帮我生成40个二年级动物和自然类英语单词，按下面格式输出。

包括：wild animal, zoo, forest, jungle, mountain, river, lake, ocean, sea, island, beach, desert, flower, tree, plant, grass, leaf, root, stem, sun, moon, star, sky, cloud, rain, snow, wind, storm, lightning, thunder, earthquake, volcano, tiger, lion, elephant, giraffe, monkey, panda, bear, fox, deer, wolf, rabbit, snake, crocodile, dolphin, whale, shark, penguin, eagle, owl, butterfly, ant, bee, spider, worm

id格式：g2-animal-xxx 或 g2-nature-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part6.ts — body + health（40词，diff=2, understanding, low）

**复制粘贴到豆包**：
```
帮我生成40个二年级身体部位和健康类英语单词，按下面格式输出。

包括：head, hair, face, eye, ear, nose, mouth, tooth, tongue, lip, throat, chest, shoulder, arm, hand, finger, palm, nail, wrist, elbow, back, waist, stomach, leg, foot, toe, knee, ankle, skin, muscle, bone, brain, heart, lung, kidney, healthy, sick, ill, cough, fever, cold, flu, headache, stomachache, toothache, doctor, nurse, hospital, medicine, pill

id格式：g2-body-xxx 或 g2-health-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part7.ts — color + shape（40词，diff=2, understanding, low）

**复制粘贴到豆包**：
```
帮我生成40个二年级颜色和形状类英语单词，按下面格式输出。

包括：red, yellow, blue, green, black, white, pink, purple, orange, brown, gray, golden, silver, dark, light, colorful, pale, bright, shiny, dull, round, square, triangle, rectangle, star, heart, circle, line, straight, curved, flat, thick, thin, wide, narrow, big, small, large, tiny, huge

id格式：g2-color-xxx 或 g2-shape-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part8.ts — transport + place（40词，diff=2, understanding, low/medium）

**复制粘贴到豆包**：
```
帮我生成40个二年级交通和地点类英语单词，按下面格式输出。

包括：car, bus, bike, taxi, train, plane, ship, boat, subway, truck, van, lorry, scooter, motorcycle, helicopter, rocket, airport, station, platform, ticket, passenger, driver, pilot, captain, road, street, path, bridge, tunnel, highway, pavement, sidewalk, crossing, traffic, stop sign, traffic light, corner, crossroads, roundabout, parking

id格式：g2-transport-xxx 或 g2-place-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part9.ts — emotion + personality（40词，diff=2, understanding, low/medium）

**复制粘贴到豆包**：
```
帮我生成40个二年级情绪和性格描述类英语单词，按下面格式输出。

包括：happy, sad, angry, tired, hungry, thirsty, excited, bored, scared, afraid, proud, shy, nervous, worried, surprised, confused, pleased, glad, upset, curious, brave, clever, smart, kind, friendly, nice, lovely, cute, beautiful, pretty, handsome, funny, interesting, helpful, polite, honest, hard-working, careful, patient, strong

id格式：g2-emotion-xxx 或 g2-personality-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade2Words-part10.ts — action verb（40词，diff=2, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个二年级动作动词类英语单词，按下面格式输出。

包括：run, walk, jump, swim, eat, drink, read, write, play, sleep, sit, stand, go, come, see, watch, listen, speak, sing, dance, look, hear, say, tell, talk, ask, answer, think, know, want, like, love, hate, make, do, take, give, get, find, put, bring, carry, buy, sell, pay, cost, spend, save, need, try, start, stop, begin, finish, open, close, push, pull, turn

id格式：g2-action-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

## 🔖 G3 三年级 · 10 个 part 文件（扩展旧内容，避免重复）

### 📌 grade3Words-part1.ts — family（40词，diff=2, understanding, low/medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级家庭关系扩展类英语单词，按下面格式输出。不要和已有单词重复（grade3Words.ts已有427词，检查后再写）。

话题：家庭成员扩展、家庭活动、家庭物品、亲戚关系
包括：great-grandfather, great-grandmother, grandchild, grandfather, grandmother, grandson, granddaughter, twin, only child, adopted, adopt, foster, care, relation, relative, kin, ancestor, descendant, cousin, nephew, niece, uncle, aunt, in-law, stepmother, stepfather, stepbrother, stepsister, half brother, half sister, family tree, family reunion, household, home, housework, chore, tidy, organize, clean, wash

id格式：g3-family-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part2.ts — school + academic（40词，diff=2, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级学校和学业类英语单词，按下面格式输出。

包括：classroom, playground, library, canteen, gym, office, teacher, student, classmate, desk, chair, chalk, blackboard, whiteboard, marker, eraser, pen, pencil, ruler, book, notebook, textbook, workbook, assignment, homework, test, exam, score, grade, report, subject, lesson, schedule, timetable, break, recess, bell, uniform, backpack, bag

id格式：g3-school-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part3.ts — food + cooking（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级食物和烹饪类英语单词，按下面格式输出。

包括：breakfast, lunch, dinner, meal, main course, dessert, appetizer, recipe, ingredient, cook, chef, bake, fry, boil, steam, slice, chop, stir, mix, pour, taste, flavor, sweet, salty, sour, bitter, spicy, delicious, tasty, yummy, hungry, full, appetite, menu, order, serve, dish, plate, bowl, cup

id格式：g3-food-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part4.ts — hobby + sports（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级兴趣爱好和运动类英语单词，按下面格式输出。

包括：basketball, football, soccer, volleyball, baseball, tennis, table tennis, badminton, swimming, running, race, jump, high jump, long jump, team, player, coach, referee, victory, defeat, score, goal, record, training, practice, warm up, cool down, marathon, gymnastics, hobby, interest, game, match, tournament, champion, medal, athlete, sportsmanship, playground, stadium

id格式：g3-hobby-xxx 或 g3-sports-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part5.ts — animal + pet（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级动物和宠物类英语单词，按下面格式输出。

包括：cat, dog, bird, rabbit, mouse, hamster, turtle, fish, goldfish, parrot, canary, horse, pony, cow, pig, sheep, goat, chicken, duck, goose, tiger, lion, elephant, giraffe, monkey, panda, bear, fox, deer, wolf, zebra, kangaroo, penguin, dolphin, whale, shark, eagle, owl, bat, lizard, snake, crocodile, hippopotamus, rhinoceros

id格式：g3-animal-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part6.ts — weather + season（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级天气和季节类英语单词，按下面格式输出。

包括：weather, forecast, sunny, rainy, cloudy, windy, snowy, foggy, stormy, warm, cool, cold, hot, temperature, degree, season, spring, summer, autumn, winter, month, January, February, March, April, May, June, July, August, September, October, November, December, week, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, today, tomorrow, yesterday, day, night

id格式：g3-weather-xxx 或 g3-season-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part7.ts — body + health（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级身体和健康类英语单词，按下面格式输出。

包括：healthy, sick, ill, cough, fever, cold, flu, headache, stomachache, toothache, doctor, nurse, hospital, medicine, pill, injection, rest, exercise, sleep, diet, fitness, nutrition, vitamin, protein, calorie, energy, strong, weak, muscle, bone, brain, heart, lung, stomach, kidney, liver, injury, hurt, pain, ache, sick, ill, patient, recovery, treatment, doctor, nurse, dentist, surgeon

id格式：g3-body-xxx 或 g3-health-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part8.ts — place + travel（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级地点和旅行类英语单词，按下面格式输出。

包括：school, hospital, library, park, zoo, museum, shop, store, supermarket, restaurant, bank, hotel, station, airport, factory, farm, office, classroom, playground, garden, mountain, hill, valley, river, lake, sea, ocean, beach, island, forest, jungle, desert, cave, waterfall, cliff, shore, coast, harbor, bridge, road, path, street, avenue, lane, highway, pavement, sidewalk, crossing, corner

id格式：g3-place-xxx 或 g3-travel-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part9.ts — color + number（40词，diff=2-3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级颜色和数字类英语单词，按下面格式输出。

数字：hundred, thousand, million, billion, dozen, score, first, second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth, eleventh, twelfth, thirteenth, fourteenth, fifteenth, sixteenth, seventeenth, eighteenth, nineteenth, twentieth, thirtieth, fortieth, fiftieth, sixtieth, seventieth, eightieth, ninetieth, hundredth, thousandth, once, twice, triple, double, half, quarter, third, fourth, fifth

颜色扩展：light blue, dark green, pale yellow, deep purple, golden, silver, reddish, yellowish, greyish, colorful, monochrome, rainbow, hue, shade, tint

id格式：g3-color-xxx 或 g3-number-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade3Words-part10.ts — time + action verb（40词，diff=3, understanding, medium）

**复制粘贴到豆包**：
```
帮我生成40个三年级时间和动作动词类英语单词，按下面格式输出。

时间：clock, watch, time, hour, minute, second, morning, noon, afternoon, evening, night, day, week, month, year, decade, century, today, yesterday, tomorrow, soon, later, early, late, now, then, already, yet, still, just, only, even, often, always, sometimes, never, usually, occasionally, frequently

动作动词扩展：climb, crawl, creep, glide, slide, slip, stretch, bend, lean, kneel, squat, crouch, stand, sit, lie, walk, run, jog, sprint, dash, march, wander, stroll, hike, pace, step, tiptoe

id格式：g3-time-xxx 或 g3-action-xxx，编号从001到040

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

## 🔖 G4 四年级 · 10 个 part 文件

### 📌 grade4Words-part1.ts — school + academic（50词，diff=3, understanding/application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级学校学业类英语单词，按下面格式输出。

包括：classroom, playground, library, canteen, gym, office, principal, teacher, student, classmate, subject, lesson, textbook, notebook, homework, project, task, assignment, exercise, practice, test, exam, quiz, score, grade, mark, point, result, degree, diploma, certificate, qualification, achievement, knowledge, understanding, wisdom, skill, ability, talent, gift, potential, capability, curriculum, schedule, timetable, break, recess, bell, uniform, backpack, bag, stationery, pencil case, folder

id格式：g4-school-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part2.ts — food + cooking（50词，diff=3, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级食物和烹饪类英语单词，按下面格式输出。

包括：appetizer, starter, main course, side dish, dessert, snack, beverage, drink, ingredient, recipe, cook, chef, bake, fry, boil, steam, roast, grill, toast, stir, mix, whisk, knead, chop, slice, dice, grate, peel, core, pit, season, flavor, spice, herb, sugar, salt, pepper, oil, vinegar, butter, cheese, milk, cream, flour, egg, bread, cake, cookie, biscuit, pie, tart, dough, paste, sauce, dressing, topping, filling, seasoning, marinade, batter

id格式：g4-food-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part3.ts — travel + transport（50词，diff=3, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级旅行和交通类英语单词，按下面格式输出。

包括：travel, trip, journey, tour, voyage, visit, vacation, holiday, weekend, airport, station, train, bus, taxi, subway, plane, ship, boat, ticket, passport, visa, luggage, suitcase, bag, backpack, map, guide, hotel, motel, inn, restaurant, cafe, beach, mountain, river, lake, sightseeing, tour guide, tourist, destination, passenger, driver, pilot, captain, crew, flight, departure, arrival, delay, cancel, reservation, booking, route, direction, distance, transportation, vehicle

id格式：g4-travel-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part4.ts — hobby + sports（50词，diff=3, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级兴趣和运动类英语单词，按下面格式输出。

包括：painting, drawing, singing, dancing, reading, writing, collecting, playing, hobby, puzzle, game, toy, doll, kite, balloon, bicycle, skateboard, badminton, tennis, swimming, basketball, football, soccer, volleyball, baseball, table tennis, running, race, jump, high jump, long jump, team, player, coach, referee, victory, defeat, score, goal, record, training, practice, warm up, cool down, marathon, gymnastics, athlete, tournament, champion, medal, trophy

id格式：g4-hobby-xxx 或 g4-sports-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part5.ts — animal + pet（50词，diff=3, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级动物和宠物类英语单词，按下面格式输出。

包括：mammal, reptile, bird, fish, insect, amphibian, domestic, wild, zoo, farm, jungle, forest, ocean, aquarium, cage, den, nest, burrow, hive, aquarium, habitat, species, extinct, endangered, predator, prey, herd, flock, shoal, swarm, pack, colony, pride, school, pouch, fin, wing, feather, scale, shell, claw, horn, tusk, trunk, mane, tail, beak, tongue, gill, paw, hoof, fur, hair, skin, scale, hide

id格式：g4-animal-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part6.ts — emotion + social（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级情绪和社会交往类英语单词，按下面格式输出。

包括：happy, sad, angry, tired, hungry, thirsty, excited, bored, scared, afraid, proud, shy, nervous, worried, surprised, confused, pleased, glad, upset, curious, brave, courageous, fear, fright, horror, terror, anxiety, stress, worry, concern, hope, hopeful, hopeless, despair, joy, sorrow, grief, sadness, pleasure, delight, happiness, enjoyment, satisfaction, disappointment, loneliness, love, friendship, kindness, cruelty, mercy, compassion, sympathy, empathy, respect, tolerance, patience, patience, anger, rage, fury

id格式：g4-emotion-xxx 或 g4-social-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part7.ts — body + health（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级身体和健康类英语单词，按下面格式输出。

包括：healthy, sick, ill, cough, fever, cold, flu, headache, stomachache, toothache, backache, sore throat, runny nose, sneeze, doctor, nurse, hospital, clinic, pharmacy, drugstore, medicine, pill, tablet, capsule, injection, shot, vaccine, vaccination, symptom, disease, illness, sickness, injury, wound, pain, ache, treatment, recovery, healing, rest, exercise, fitness, diet, nutrition, vitamin, protein, calorie, sleep, energy, strength, weakness, muscle, bone, brain, heart, lung, stomach, kidney, liver

id格式：g4-body-xxx 或 g4-health-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part8.ts — science + nature（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级科学和自然类英语单词，按下面格式输出。

包括：science, scientist, experiment, research, discovery, invention, theory, hypothesis, data, analysis, conclusion, result, test, laboratory, lab, chemistry, physics, biology, mathematics, math, astronomy, geology, medicine, engineering, technology, nature, natural, environment, forest, tree, plant, flower, grass, leaf, root, stem, animal, wildlife, species, endangered, global warming, climate, temperature, ozone, carbon dioxide, oxygen, hydrogen, rainforest, jungle, desert, ocean, sea, river, lake, mountain, hill, valley, island, beach, coast, shore

id格式：g4-science-xxx 或 g4-nature-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part9.ts — technology + media（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级科技和媒体类英语单词，按下面格式输出。

包括：computer, laptop, desktop, tablet, smartphone, phone, mobile, internet, website, online, offline, email, message, chat, video, camera, screen, keyboard, mouse, software, hardware, program, app, application, system, network, password, user, data, file, download, upload, click, tap, save, delete, copy, paste, print, digital, technology, telephone, television, TV, radio, broadcast, program, channel, advertisement, ad, commercial, newspaper, magazine, journalist, reporter, editor, article, headline, story, media

id格式：g4-technology-xxx 或 g4-media-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade4Words-part10.ts — culture + festival（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个四年级文化和节日类英语单词，按下面格式输出。

包括：festival, holiday, celebration, tradition, traditional, custom, habit, practice, ritual, ceremony, wedding, birthday, anniversary, party, gathering, reunion, dance, song, music, art, painting, sculpture, architecture, literature, book, story, novel, poem, poetry, drama, play, theater, film, movie, music, song, dance, opera, ballet, concert, performance, show, exhibition, museum, gallery, library, culture, cultural, history, historical, ancient, modern

id格式：g4-culture-xxx 或 g4-festival-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

## 🔖 G5 五年级 · 10 个 part 文件

### 📌 grade5Words-part1.ts — jobs + work（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个五年级职业和工作类英语单词，按下面格式输出。

包括：engineer, scientist, doctor, nurse, teacher, professor, lawyer, accountant, architect, designer, artist, painter, musician, singer, dancer, actor, actress, writer, author, journalist, reporter, photographer, pilot, driver, sailor, soldier, officer, police, firefighter, manager, director, boss, employee, worker, laborer, farmer, businessman, businesswoman, secretary, assistant, waiter, waitress, chef, cook, baker, butcher, tailor, carpenter, mechanic, electrician, plumber, miner, worker, factory, industry, industrial, manufacture, production, product, service

id格式：g5-jobs-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part2.ts — science + experiment（50词，diff=3-4, application, medium）

**复制粘贴到豆包**：
```
帮我生成50个五年级科学实验类英语单词，按下面格式输出。

包括：experiment, lab, laboratory, test tube, beaker, flask, microscope, telescope, magnifying glass, thermometer, barometer, compass, magnet, battery, wire, circuit, switch, bulb, current, voltage, electricity, electronic, device, machine, mechanism, mechanical, engineer, physics, chemistry, biology, reaction, chemical, physical, solution, mixture, compound, element, atom, molecule, particle, mass, weight, volume, density, pressure, force, energy, power, heat, temperature, light, sound, motion, speed, velocity, gravity, friction, magnetism, magnetic, electricity, static electricity, circuit, conductor, insulator

id格式：g5-science-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part3.ts — history + culture（50词，diff=3-4, application, medium/high）

**复制粘贴到豆包**：
```
帮我生成50个五年级历史和文化类英语单词，按下面格式输出。

包括：history, historical, historic, ancient, medieval, modern, century, decade, year, period, age, era, time, past, present, future, event, incident, accident, war, battle, fight, conflict, revolution, independence, freedom, liberty, democracy, republic, empire, kingdom, king, queen, prince, princess, emperor, empress, ruler, leader, government, state, nation, country, people, citizen, subject, colony, territory, province, region, district, city, town, village, capital, border, boundary, frontier

id格式：g5-history-xxx 或 g5-culture-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part4.ts — environment + nature（50词，diff=3-4, application, medium/high）

**复制粘贴到豆包**：
```
帮我生成50个五年级环境和自然类英语单词，按下面格式输出。

包括：environment, nature, natural, pollution, pollute, protect, save, recycle, reduce, reuse, waste, garbage, trash, plastic, paper, glass, metal, energy, power, electricity, water, air, land, forest, tree, plant, animal, wildlife, species, endangered, global warming, climate, temperature, ozone, carbon dioxide, oxygen, hydrogen, rainforest, jungle, desert, ocean, sea, river, lake, mountain, hill, valley, island, beach, coast, shore

id格式：g5-environment-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part5.ts — technology + computer（50词，diff=4, application, medium/high）

**复制粘贴到豆包**：
```
帮我生成50个五年级科技和电脑类英语单词，按下面格式输出。

包括：computer, laptop, desktop, tablet, smartphone, phone, mobile, internet, website, online, offline, email, message, chat, video, camera, screen, keyboard, mouse, software, hardware, program, app, application, system, network, password, user, data, file, download, upload, click, tap, save, delete, copy, paste, print, digital, technology, electronic, device, machine, machinery, mechanic, mechanical, engineer, engineering, technology, technological, technique, technical, technician, technology

id格式：g5-technology-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part6.ts — economy + money（50词，diff=4, application/extension, medium/high）

**复制粘贴到豆包**：
```
帮我生成50个五年级经济和金钱类英语单词，按下面格式输出。

包括：economic, economy, finance, financial, financing, business, businessman, businesswoman, trade, trading, trader, commerce, commercial, market, marketing, marketplace, shop, shopping, store, consumer, consumption, customer, client, purchase, buying, selling, sale, price, pricing, cost, expense, expenditure, income, revenue, profit, profitable, loss, value, valuable, valuation, money, currency, cash, payment, banking, bank, account, accounting, accountant, bookkeeping, bookkeeper, loan, debt, credit, debit, interest, mortgage, investment, investing, investor, capital, capitalism, socialist, communism

id格式：g5-economy-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part7.ts — food + restaurant（50词，diff=3-4, application, medium/high）

**复制粘贴到豆包**：
```
帮我生成50个五年级食物和餐厅类英语单词，按下面格式输出。

包括：menu, order, serve, dish, plate, bowl, cup, glass, fork, knife, spoon, chopsticks, napkin, tablecloth, reservation, booking, waiter, waitress, chef, cook, kitchen, restaurant, cafe, cafeteria, diner, fast food, take away, take out, tip, bill, check, receipt, recipe, ingredient, cook, bake, fry, boil, steam, slice, chop, stir, mix, pour, taste, flavor, sweet, salty, sour, bitter, spicy, delicious, tasty, yummy, hungry, full, appetite, breakfast, lunch, dinner, meal, main course, dessert, appetizer

id格式：g5-food-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part8.ts — travel + tourism（50词，diff=3-4, application, medium/high）

**复制粘贴到豆包**：
```
帮我生成50个五年级旅行和旅游类英语单词，按下面格式输出。

包括：travel, trip, journey, tour, voyage, visit, vacation, holiday, weekend, airport, station, train, bus, taxi, subway, plane, ship, boat, ticket, passport, visa, luggage, suitcase, bag, backpack, map, guide, hotel, motel, inn, restaurant, cafe, beach, mountain, river, lake, sightseeing, tour guide, tourist, destination, passenger, driver, pilot, captain, crew, flight, departure, arrival, delay, cancel, reservation, booking, route, direction, distance, transportation, vehicle, tour, tourism, tourist, traveler, visitor, sightseeing, excursion, expedition, adventure

id格式：g5-travel-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part9.ts — academic vocabulary（50词，diff=4, extension, high）

**复制粘贴到豆包**：
```
帮我生成50个五年级学术词汇（中考高频），按下面格式输出。

包括：academic, abstract, analyze, analysis, approach, argument, assumption, category, concept, conclusion, consequence, context, contrast, contribute, contribution, criteria, criterion, data, debate, define, definition, demonstrate, demonstration, derive, describe, design, determine, develop, development, device, diagram, dimension, discipline, discuss, discussion, display, document, effect, effective, efficiency, efficient, element, emphasize, emphasis, enable, encounter, encourage, enhance, enhancement

id格式：g5-academic-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade5Words-part10.ts — action verb + emotion（50词，diff=4, extension, high）

**复制粘贴到豆包**：
```
帮我生成50个五年级动作动词和情绪扩展类英语单词，按下面格式输出。

高级动作动词：accelerate, accommodate, accomplish, accumulate, acknowledge, acquire, adapt, adjust, administer, admire, adopt, advance, advise, advocate, affect, affirm, aggregate, allocate, alter, announce, anticipate, appeal, apply, appoint, appreciate, approach, appropriate, approve, argue, arise, arrange, articulate, assert, assess, assign, assist, associate, assume, attach, attain, attempt, attend, attribute, audit, authorize, avoid, award

情绪扩展：elated, euphoric, melancholy, gloomy, depressed, desperate, anxious, panicked, terrified, horrified, astonished, amazed, astounded, overwhelmed, overjoyed, heartbroken, delighted, contented, fulfilled, frustrated, irritated, annoyed, offended, insulted, cheated, betrayed, relieved, relaxed, calm, peaceful, tranquil, serene, composed, collected, steady, stable, balanced, poised

id格式：g5-action-xxx 或 g5-emotion-xxx，编号从001到050

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

## 🔖 G6 六年级 · 10 个 part 文件

### 📌 grade6Words-part1.ts — academic vocabulary（60词，diff=4, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级学术词汇（中考高频），按下面格式输出。

包括：environment, environmental, economy, economic, development, developing, developed, society, social, community, people, citizen, public, private, group, team, organization, club, member, friend, friendship, relationship, neighbor, neighborhood, relative, family, acquaintance, stranger, guest, host, visitor, customer, client, audience, crowd, technology, technological, technique, technical, technician, technology, invent, invention, inventor, innovate, innovation, innovative, innovator, discover, discovery, discoverer, research, researcher, investigation, investigator, experiment, experimental, laboratory, science, scientific, scientist, analyze, analysis, data, statistic

id格式：g6-academic-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part2.ts — history + culture（60词，diff=4, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级历史和文化类英语单词，按下面格式输出。

包括：history, historical, historic, ancient, medieval, modern, century, decade, year, period, age, era, time, past, present, future, event, incident, accident, war, battle, fight, conflict, revolution, independence, freedom, liberty, democracy, republic, empire, kingdom, king, queen, prince, princess, emperor, empress, ruler, leader, government, state, nation, country, people, citizen, subject, colony, territory, province, region, district, city, town, village, capital, border, boundary, frontier, culture, cultural, tradition, traditional, custom, habit, practice, ritual, ceremony, celebration, festival, holiday, anniversary, wedding, birthday, party, gathering, reunion, dance, song, music

id格式：g6-history-xxx 或 g6-culture-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part3.ts — science + technology（60词，diff=4, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级科学和科技类英语单词，按下面格式输出。

包括：computer, laptop, desktop, tablet, smartphone, phone, mobile, internet, website, online, offline, email, message, chat, video, camera, screen, keyboard, mouse, software, hardware, program, app, application, system, network, password, user, data, file, download, upload, click, tap, save, delete, copy, paste, print, digital, technology, telephone, television, TV, radio, broadcast, program, channel, advertisement, ad, commercial, newspaper, magazine, journalist, reporter, editor, article, headline, story, event, television, media, science, scientist, experiment, research, discovery, invention, theory, hypothesis, data, analysis, conclusion, result, test, laboratory, chemistry, physics, biology, mathematics, math, astronomy, geology

id格式：g6-science-xxx 或 g6-technology-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part4.ts — environment + nature（60词，diff=4, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级环境和自然类英语单词，按下面格式输出。

包括：environment, nature, natural, pollution, pollute, protect, protection, save, recycle, reduce, reuse, waste, garbage, trash, plastic, paper, glass, metal, energy, power, electricity, water, air, land, forest, tree, plant, flower, grass, leaf, root, stem, animal, wildlife, species, endangered, global warming, climate, temperature, ozone, carbon dioxide, oxygen, hydrogen, nitrogen, rainforest, jungle, desert, ocean, sea, river, lake, mountain, hill, valley, island, beach, coast, shore, cliff, rock, stone, sand, earth, soil, mud, water, liquid, solid, gas, mineral, metal, gold, silver, copper, iron, steel, aluminum

id格式：g6-environment-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part5.ts — economy + business（60词，diff=4-5, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级经济和商业类英语单词，按下面格式输出。

包括：economic, economy, finance, financial, business, trade, commerce, commercial, market, marketing, shop, shopping, store, consumer, consumption, customer, client, purchase, buy, sell, sale, price, cost, value, money, currency, cash, pay, payment, bank, account, loan, debt, credit, interest, investment, capital, tax, salary, wage, income, expense, profit, loss, budget, insurance, industry, industrial, factory, manufacture, production, product, service, company, corporation, business, company, firm, enterprise, entrepreneur, entrepreneurship, management, manager, director, executive, employee, employer, worker, labor, workforce, personnel, staff, team, organization

id格式：g6-economy-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part6.ts — health + medicine（60词，diff=4-5, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级健康和医学类英语单词，按下面格式输出。

包括：health, healthy, unhealthy, sickness, illness, disease, virus, bacteria, germ, infection, symptom, fever, temperature, cough, cold, flu, headache, stomachache, toothache, backache, pain, ache, hurt, injury, wound, doctor, nurse, hospital, clinic, pharmacy, drugstore, medicine, drug, pill, tablet, capsule, injection, shot, vaccine, vaccination, treatment, therapy, surgery, operation, recovery, healing, rest, exercise, fitness, diet, nutrition, vitamin, protein, calorie, sleep, energy, strength, weakness, muscle, bone, brain, heart, lung, stomach, kidney, liver, blood, vein, artery, nerve, cell, tissue, organ, system, body, health

id格式：g6-health-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part7.ts — advanced action verbs（60词，diff=5, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级高级动作动词英语单词，按下面格式输出。

包括：accelerate, accommodate, accomplish, accumulate, acknowledge, acquire, adapt, adjust, administer, admire, adopt, advance, advise, advocate, affect, affirm, aggregate, allocate, alter, analyze, announce, anticipate, appeal, apply, appoint, appreciate, approach, appropriate, approve, argue, arise, arrange, articulate, assert, assess, assign, assist, associate, assume, attach, attain, attempt, attend, attribute, audit, authorize, avoid, award, aware, back, balance, base, behave, benefit, bias, bind, birth, blame, boost, border, borrow, both, bottom, break, brief, brilliant, bring, broad, budget, build, burden

id格式：g6-action-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part8.ts — places + geography（60词，diff=4-5, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级地点和地理类英语单词，按下面格式输出。

包括：school, hospital, library, park, zoo, museum, shop, store, supermarket, restaurant, bank, hotel, station, airport, factory, farm, office, classroom, playground, garden, mountain, hill, valley, river, lake, sea, ocean, beach, island, forest, jungle, desert, cave, waterfall, cliff, shore, coast, harbor, bridge, road, path, street, avenue, lane, highway, pavement, sidewalk, crossing, corner, crossroads, roundabout, junction, intersection, traffic, vehicle, bus stop, train station, subway station, bus terminal, railway, railroad, port, pier, dock, harbor, canal, tunnel, bridge, dam, reservoir, lake, pond, pool, river, stream, creek, brook, spring, fountain, waterfall, rapid, cataract, delta, estuary, mouth, source, origin, headwater

id格式：g6-place-xxx 或 g6-geography-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part9.ts — academic + abstract nouns（60词，diff=5, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级学术抽象名词类英语单词，按下面格式输出。

包括：achievement, advancement, agreement, analysis, announcement, appointment, appreciation, approach, approval, argument, arrangement, assessment, assignment, assistance, associate, association, assumption, attachment, attempt, attendance, attention, attraction, authority, availability, awareness, balance, basis, behavior, belief, benefit, bias, birth, blame, boost, border, bottom, breakthrough, breath, briefing, brilliance, broadness, budget, building, bureaucracy, business, calculation, call, calmness, campaign, capability, capacity, capture, career, carefulness, carry, case, cash, catch, cause, caution, cease, celebration, center, centrality, ceremony, certainty, challenge, chance, change, character, charge, chart, cheapness, check, chemical, chief, child, choice, choose, citizen, city, civilization, claim, class, classic

id格式：g6-academic-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

### 📌 grade6Words-part10.ts — 综合杂项 + 高频动词（60词，diff=4-5, extension, high）

**复制粘贴到豆包**：
```
帮我生成60个六年级最常用但还没有覆盖的高频英语单词（杂项，高频动词），按下面格式输出。

包括：buy, sell, pay, cost, spend, save, need, try, start, stop, begin, finish, open, close, push, pull, turn, switch, press, hold, keep, continue, break, damage, destroy, repair, fix, build, construct, create, make, do, take, give, get, find, put, bring, carry, send, receive, accept, refuse, reject, allow, permit, forbid, prohibit, promise, suggest, propose, recommend, advise, demand, request, require, want, wish, hope, expect, plan, intend, prepare, decide, determine, choose, select, pick, prefer, like, love, hate, dislike, enjoy, miss, regret, remember, forget, remind, recognize, identify, notice, observe, watch, look, see, hear, listen, feel, touch, taste, smell

id格式：g6-core-xxx，编号从001到060

严格按 mk 格式输出，逗号分隔，不要多余文字。
```

---

## ✅ 验证方法（完成后检查）

1. 打开项目根目录，运行：
```powershell
npm run build
```

2. 如果报错，根据报错行号检查：
   - 数组末尾逗号是否多余？
   - 引号是否配对？
   - mk(...) 括号是否完整？

3. 运行统计：
```powershell
python scripts/count_words.py
```

4. G1-G6 每个年级约 300-600 词就算达标

---

## 📌 提示词使用完毕 — G7-G9 请使用 DeepSeek 提示词库文件 scripts/deepseek_prompts.md
