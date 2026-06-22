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
  mk('vb-spo-3-00000', 'run', '/rʌn/', '/rʌn/', 'verb', '跑；奔跑', 'to move fast on foot', ['I run every morning.', '我每天早晨跑步。'], ['She runs fast.', '她跑得很快。'], 3, 'sports', 1, 'recognition', '读"润"。', [], 'high', ['run fast', 'run away', 'every day']),
  mk('vb-dai-3-00001', 'walk', '/wɔːk/', '/wɔːk/', 'verb', '走；步行', 'to move on foot slowly', ['I walk to school.', '我步行上学。'], ['We walk in the park.', '我们在公园散步。'], 3, 'daily-routine', 1, 'recognition', '读"沃克"。', ['w'], 'high', ['walk to school', 'go for a walk']),
  mk('vb-spo-3-00002', 'jump', '/dʒʌmp/', '/dʒʌmp/', 'verb', '跳', 'to push off the ground', ['The rabbit can jump.', '兔子会跳。'], ['Jump over the rope.', '跳过绳子。'], 3, 'sports', 1, 'recognition', '读"扎姆普"。', ['dʒ'], 'high', ['jump up', 'jump rope']),
  mk('vb-spo-3-00003', 'swim', '/swɪm/', '/swɪm/', 'verb', '游泳', 'to move in water', ['I swim in summer.', '我夏天游泳。'], ['Fish swim in water.', '鱼在水里游。'], 3, 'sports', 1, 'recognition', '读"斯威姆"。', ['sw'], 'high', ['swim fast', 'go swimming']),
  mk('vb-rea-3-00004', 'read', '/riːd/', '/riːd/', 'verb', '阅读', 'to look at written words', ['I read a book every night.', '我每晚读书。'], ['She likes to read.', '她喜欢阅读。'], 3, 'reading', 1, 'recognition', '读"瑞德"，ea发长音。', ['r'], 'high', ['read a book', 'read aloud']),
  mk('vb-sch-3-00005', 'write', '/raɪt/', '/raɪt/', 'verb', '写', 'to mark letters on paper', ['I write my homework.', '我写作业。'], ['She writes a letter.', '她写信。'], 3, 'school', 1, 'recognition', '读"莱特"，wr 只发 r。', ['r'], 'high', ['write a letter', 'write down']),
  mk('vb-hob-3-00006', 'draw', '/drɔː/', '/drɔː/', 'verb', '画；绘制', 'to make lines/pictures', ['I draw a cat.', '我画一只猫。'], ['She draws well.', '她画得很好。'], 3, 'hobbies', 1, 'recognition', '读"卓"，aw发长音。', ['dr'], 'high', ['draw a picture', 'draw well']),
  mk('vb-gam-3-00007', 'play', '/pleɪ/', '/pleɪ/', 'verb', '玩；打（球）；弹奏', 'to have fun or make music', ['The kids play in the yard.', '孩子们在院子里玩。'], ['I play the piano.', '我弹钢琴。'], 3, 'games', 1, 'recognition', '读"普雷"。', ['pl'], 'high', ['play games', 'play the piano']),
  mk('vb-foo-3-00008', 'eat', '/iːt/', '/iːt/', 'verb', '吃', 'to put food in mouth', ['I eat breakfast at seven.', '我七点吃早饭。'], ['We eat lunch together.', '我们一起吃午饭。'], 3, 'food', 1, 'recognition', '读"伊特"，ea长音。', ['iː'], 'high', ['eat breakfast', 'eat lunch']),
  mk('vb-foo-3-00009', 'drink', '/drɪŋk/', '/drɪŋk/', 'verb', '喝', 'to swallow liquid', ['I drink milk every day.', '我每天喝牛奶。'], ['She drinks tea.', '她喝茶。'], 3, 'food', 1, 'recognition', 'dr + ink。', ['dr', 'ŋ'], 'high', ['drink milk', 'drink water']),
  mk('vb-dai-3-00010', 'wake', '/weɪk/', '/weɪk/', 'verb', '醒；唤醒', 'to stop sleeping', ['I wake at seven.', '我七点醒。'], ['Wake up!', '醒醒！'], 3, 'daily-routine', 1, 'recognition', 'w + ake。', ['w'], 'high', ['wake up', 'wake early']),
  mk('vb-foo-3-00011', 'cook', '/kʊk/', '/kʊk/', 'verb', '烹饪', 'to make food by heat', ['Mom cooks dinner.', '妈妈做晚饭。'], ['I cook eggs.', '我煮鸡蛋。'], 3, 'food', 1, 'recognition', 'c + ook。', ['k'], 'high', ['cook dinner', 'cook eggs']),
  mk('vb-foo-4-00012', 'bake', '/beɪk/', '/beɪk/', 'verb', '烘焙', 'to cook in oven', ['She bakes a cake.', '她烤蛋糕。'], ['I bake cookies.', '我烤饼干。'], 4, 'food', 2, 'recognition', 'b + ake。', ['b'], 'medium', ['bake a cake', 'bake cookies']),
  mk('vb-foo-4-00013', 'fry', '/fraɪ/', '/fraɪ/', 'verb', '煎；炸', 'to cook in hot oil', ['She fries fish.', '她煎鱼。'], ['Fry the eggs.', '煎鸡蛋。'], 4, 'food', 2, 'recognition', 'f + ry。', ['f'], 'medium', ['fry fish', 'deep fry']),
  mk('vb-foo-4-00014', 'boil', '/bɔɪl/', '/bɔɪl/', 'verb', '煮沸', 'to heat to bubbling', ['Boil the water.', '把水烧开。'], ['Water boils at 100°C.', '水在100度沸腾。'], 4, 'food', 2, 'recognition', 'b + oil。', ['b', 'ɔɪ'], 'medium', ['boil water', 'boil eggs']),
  mk('vb-foo-3-00015', 'cut', '/kʌt/', '/kʌt/', 'verb', '切；割', 'to divide with knife', ['I cut the apple.', '我切苹果。'], ['Be careful when you cut.', '切东西时小心。'], 3, 'food', 1, 'recognition', '读"卡特"。', ['k', 't'], 'high', ['cut the apple', 'cut off']),
  mk('vb-foo-4-00016', 'chop', '/tʃɒp/', '/tʃɑːp/', 'verb', '砍；切', 'to cut with force', ['Chop the wood.', '劈柴。'], ['She chops vegetables.', '她切菜。'], 4, 'food', 2, 'recognition', 'ch + op。', ['tʃ'], 'medium', ['chop vegetables', 'chop wood']),
  mk('vb-foo-5-00017', 'slice', '/slaɪs/', '/slaɪs/', 'verb', '切薄片', 'to cut thin pieces', ['Slice the bread.', '切面包片。'], ['Slice the tomato.', '切番茄片。'], 5, 'food', 2, 'application', 'sl + ice。', ['sl'], 'medium', ['slice bread', 'slice tomato']),
  mk('vb-foo-4-00018', 'mix', '/mɪks/', '/mɪks/', 'verb', '混合', 'to combine things', ['Mix the flour and eggs.', '把面粉和鸡蛋混合。'], ['Mix well.', '搅拌均匀。'], 4, 'food', 2, 'application', 'm + ix。', ['m', 'ks'], 'medium', ['mix well', 'mix together']),
  mk('vb-foo-5-00019', 'stir', '/stɜː/', '/stɜːr/', 'verb', '搅拌', 'to move with spoon', ['Stir the soup.', '搅拌汤。'], ['Stir gently.', '轻轻搅拌。'], 5, 'food', 2, 'application', 'st + ir。', ['st'], 'medium', ['stir the soup', 'stir gently']),
  mk('vb-foo-4-00020', 'pour', '/pɔː/', '/pɔːr/', 'verb', '倒；倾倒', 'to flow liquid', ['Pour the milk in a cup.', '把牛奶倒进杯子。'], ['Pour slowly.', '慢慢倒。'], 4, 'food', 2, 'application', 'p + our。', ['p'], 'medium', ['pour milk', 'pour slowly']),
]
