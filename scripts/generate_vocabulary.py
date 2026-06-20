#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
批量生成 vocabulary 数据文件。

用法：
  python3 scripts/generate_vocabulary.py          # 生成全部
  python3 scripts/generate_vocabulary.py --check  # 只检查重复
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Iterable

ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "src" / "services" / "data"

HEADER = '''/// <reference types="vite/client" />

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

'''


# ---------------- 已存在词汇收集 ----------------
def collect_existing_words(extra_paths: Iterable[Path] = ()) -> set[str]:
    """扫描 DATA_DIR 下所有 *.ts，收集已存在的 word（小写）。"""
    seen: set[str] = set()
    for p in sorted(DATA_DIR.glob("*.ts")):
        if p.name in ("index.ts",):
            continue
        if any(k in p.name.lower() for k in ("grammar", "phonics", "phonetics", "roots")):
            continue
        try:
            text = p.read_text(encoding="utf-8")
        except Exception:
            continue
        for m in re.finditer(r"mk\s*\(\s*['\"]([^'\"]+)['\"],\s*['\"]([^'\"]+)['\"]", text):
            seen.add(m.group(2).strip().lower())
        for m in re.finditer(r"word:\s*['\"]([^'\"]+)['\"]", text):
            seen.add(m.group(1).strip().lower())
    for p in extra_paths:
        try:
            text = p.read_text(encoding="utf-8")
        except Exception:
            continue
        for m in re.finditer(r"mk\s*\(\s*['\"]([^'\"]+)['\"],\s*['\"]([^'\"]+)['\"]", text):
            seen.add(m.group(2).strip().lower())
        for m in re.finditer(r"word:\s*['\"]([^'\"]+)['\"]", text):
            seen.add(m.group(1).strip().lower())
    return seen


# ---------------- 词汇数据定义器 ----------------
# 每一条元组格式:
#   (word, uk, us, pos, cn, en,
#    [s1_en, s1_zh], [s2_en, s2_zh],
#    grade, topic, diff, stage, tip, [phoneticDiff...], examFreq?, [collocations...])
#
# 为了紧凑，我们允许省略最后两三个字段（它们有默认值）。

TS_FIXUPS = str.maketrans({"'": "\\'", "\n": " ", "\\": "\\\\"})


def ts_str(s: str) -> str:
    return "'" + (s or "").translate(TS_FIXUPS) + "'"


def ts_list(items: list[str]) -> str:
    return "[" + ", ".join(ts_str(x) for x in items) + "]"


def render_entry(idx: int, e: tuple) -> str:
    (word, uk, us, pos, cn, en, s1, s2, grade, topic, diff, stage, tip) = e[:13]
    phonetic_diff: list[str] = list(e[13]) if len(e) > 13 else []
    exam_freq: str = e[14] if len(e) > 14 else "medium"
    collocations: list[str] = list(e[15]) if len(e) > 15 else []

    s1_en, s1_zh = s1[0], s1[1]
    s2_en, s2_zh = s2[0], s2[1]

    id_ = f"vb-{topic[:3]}-{grade}-{idx:05d}"

    # 组装参数：最后三个参数如果同时为空/默认值，就省略
    parts = [
        ts_str(id_), ts_str(word), ts_str(uk), ts_str(us),
        ts_str(pos), ts_str(cn), ts_str(en),
        f"[{ts_str(s1_en)}, {ts_str(s1_zh)}]",
        f"[{ts_str(s2_en)}, {ts_str(s2_zh)}]",
        str(grade), ts_str(topic), str(diff), ts_str(stage),
        ts_str(tip),
    ]
    # 可选项：只有当 phonetic_diff 非空时才加
    if phonetic_diff:
        parts.append(ts_list(phonetic_diff))
        if exam_freq != "medium" or collocations:
            parts.append(ts_str(exam_freq))
            if collocations:
                parts.append(ts_list(collocations))
    else:
        if exam_freq != "medium" or collocations:
            parts.append("[]")  # 需要占位 phoneticDiff
            parts.append(ts_str(exam_freq))
            if collocations:
                parts.append(ts_list(collocations))

    return "  mk(" + ", ".join(parts) + "),"


def render_bundle(title: str, var_name: str, entries: list[tuple]) -> str:
    body = "\n".join(render_entry(i, e) for i, e in enumerate(entries))
    return HEADER + f"export const {var_name}: WordEntry[] = [\n{body}\n]\n"


# ---------------- 大规模词汇定义 ----------------
# 注意: 为了让脚本本身可管理，我们按话题/年级分组，使用函数返回元组列表。

def basic_verbs() -> list[tuple]:
    data = [
        # 高频动词 (G3)
        ("run", "/rʌn/", "/rʌn/", "verb", "跑；奔跑", "to move fast on foot",
         ["I run every morning.", "我每天早晨跑步。"], ["She runs fast.", "她跑得很快。"],
         3, "sports", 1, "recognition", "读'润'。", [], "high",
         ["run fast", "run away", "every day"]),
        ("walk", "/wɔːk/", "/wɔːk/", "verb", "走；步行", "to move on foot slowly",
         ["I walk to school.", "我步行上学。"], ["We walk in the park.", "我们在公园散步。"],
         3, "daily-routine", 1, "recognition", "读'沃克'。", ["w"], "high",
         ["walk to school", "go for a walk"]),
        ("jump", "/dʒʌmp/", "/dʒʌmp/", "verb", "跳", "to push off the ground",
         ["The rabbit can jump.", "兔子会跳。"], ["Jump over the rope.", "跳过绳子。"],
         3, "sports", 1, "recognition", "读'扎姆普'。", ["dʒ"], "high",
         ["jump up", "jump rope"]),
        ("swim", "/swɪm/", "/swɪm/", "verb", "游泳", "to move in water",
         ["I swim in summer.", "我夏天游泳。"], ["Fish swim in water.", "鱼在水里游。"],
         3, "sports", 1, "recognition", "读'斯威姆'。", ["sw"], "high",
         ["swim fast", "go swimming"]),
        ("read", "/riːd/", "/riːd/", "verb", "阅读", "to look at written words",
         ["I read a book every night.", "我每晚读书。"], ["She likes to read.", "她喜欢阅读。"],
         3, "reading", 1, "recognition", "读'瑞德'，ea发长音。", ["r"], "high",
         ["read a book", "read aloud"]),
        ("write", "/raɪt/", "/raɪt/", "verb", "写", "to mark letters on paper",
         ["I write my homework.", "我写作业。"], ["She writes a letter.", "她写信。"],
         3, "school", 1, "recognition", "读'莱特'，wr 只发 r。", ["r"], "high",
         ["write a letter", "write down"]),
        ("draw", "/drɔː/", "/drɔː/", "verb", "画；绘制", "to make lines/pictures",
         ["I draw a cat.", "我画一只猫。"], ["She draws well.", "她画得很好。"],
         3, "hobbies", 1, "recognition", "读'卓'，aw发长音。", ["dr"], "high",
         ["draw a picture", "draw well"]),
        ("paint", "/peɪnt/", "/peɪnt/", "verb", "(用颜料)绘画", "to cover with colored liquid",
         ["I paint a picture.", "我画一幅画。"], ["She paints a wall.", "她刷一面墙。"],
         4, "hobbies", 2, "recognition", "paint = p + aint。", ["p", "nt"], "medium",
         ["paint a picture", "oil paint"]),
        ("sing", "/sɪŋ/", "/sɪŋ/", "verb", "唱歌", "to make music with voice",
         ["I sing a song.", "我唱一首歌。"], ["Birds sing in the morning.", "鸟儿早晨歌唱。"],
         3, "music", 1, "recognition", "读'辛'。", ["s"], "high",
         ["sing a song", "sing well"]),
        ("dance", "/dɑːns/", "/dæns/", "verb", "跳舞", "to move body to music",
         ["I like to dance.", "我喜欢跳舞。"], ["They dance at the party.", "他们在派对跳舞。"],
         3, "music", 1, "recognition", "读'丹斯'。", ["d", "ns"], "high",
         ["dance to music", "dance well"]),
        ("play", "/pleɪ/", "/pleɪ/", "verb", "玩；打（球）；弹奏", "to have fun or make music",
         ["The kids play in the yard.", "孩子们在院子里玩。"], ["I play the piano.", "我弹钢琴。"],
         3, "games", 1, "recognition", "读'普雷'。", ["pl"], "high",
         ["play games", "play the piano"]),
        ("eat", "/iːt/", "/iːt/", "verb", "吃", "to put food in mouth",
         ["I eat breakfast at seven.", "我七点吃早饭。"], ["We eat lunch together.", "我们一起吃午饭。"],
         3, "food", 1, "recognition", "读'伊特'，ea长音。", ["iː"], "high",
         ["eat breakfast", "eat lunch"]),
        ("drink", "/drɪŋk/", "/drɪŋk/", "verb", "喝", "to swallow liquid",
         ["I drink milk every day.", "我每天喝牛奶。"], ["She drinks tea.", "她喝茶。"],
         3, "food", 1, "recognition", "dr + ink。", ["dr", "ŋ"], "high",
         ["drink milk", "drink water"]),
        ("sleep", "/sliːp/", "/sliːp/", "verb", "睡觉", "to rest in night",
         ["I sleep at nine.", "我九点睡觉。"], ["She sleeps well.", "她睡得很好。"],
         3, "daily-routine", 1, "recognition", "sl + eep，长音。", ["sl", "iːp"], "high",
         ["go to sleep", "sleep well"]),
        ("wake", "/weɪk/", "/weɪk/", "verb", "醒；唤醒", "to stop sleeping",
         ["I wake at seven.", "我七点醒。"], ["Wake up!", "醒醒！"],
         3, "daily-routine", 1, "recognition", "w + ake。", ["w"], "high",
         ["wake up", "wake early"]),
        ("wash", "/wɒʃ/", "/wɑːʃ/", "verb", "洗", "to clean with water",
         ["I wash my hands.", "我洗手。"], ["Wash the dishes.", "洗碗。"],
         3, "daily-routine", 1, "recognition", "w + ash。", ["w", "ʃ"], "high",
         ["wash hands", "wash clothes"]),
        ("clean", "/kliːn/", "/kliːn/", "verb", "打扫；干净的", "to make tidy",
         ["I clean my room.", "我打扫房间。"], ["Keep hands clean.", "保持手干净。"],
         3, "daily-routine", 1, "recognition", "读'克林'。", ["kl"], "high",
         ["clean the room", "keep clean"]),
        ("cook", "/kʊk/", "/kʊk/", "verb", "烹饪", "to make food by heat",
         ["Mom cooks dinner.", "妈妈做晚饭。"], ["I cook eggs.", "我煮鸡蛋。"],
         3, "food", 1, "recognition", "c + ook。", ["k"], "high",
         ["cook dinner", "cook eggs"]),
        ("bake", "/beɪk/", "/beɪk/", "verb", "烘焙", "to cook in oven",
         ["She bakes a cake.", "她烤蛋糕。"], ["I bake cookies.", "我烤饼干。"],
         4, "food", 2, "recognition", "b + ake。", ["b"], "medium",
         ["bake a cake", "bake cookies"]),
        ("fry", "/fraɪ/", "/fraɪ/", "verb", "煎；炸", "to cook in hot oil",
         ["She fries fish.", "她煎鱼。"], ["Fry the eggs.", "煎鸡蛋。"],
         4, "food", 2, "recognition", "f + ry。", ["f"], "medium",
         ["fry fish", "deep fry"]),
        ("boil", "/bɔɪl/", "/bɔɪl/", "verb", "煮沸", "to heat to bubbling",
         ["Boil the water.", "把水烧开。"], ["Water boils at 100°C.", "水在100度沸腾。"],
         4, "food", 2, "recognition", "b + oil。", ["b", "ɔɪ"], "medium",
         ["boil water", "boil eggs"]),
        ("cut", "/kʌt/", "/kʌt/", "verb", "切；割", "to divide with knife",
         ["I cut the apple.", "我切苹果。"], ["Be careful when you cut.", "切东西时小心。"],
         3, "food", 1, "recognition", "读'卡特'。", ["k", "t"], "high",
         ["cut the apple", "cut off"]),
        ("chop", "/tʃɒp/", "/tʃɑːp/", "verb", "砍；切", "to cut with force",
         ["Chop the wood.", "劈柴。"], ["She chops vegetables.", "她切菜。"],
         4, "food", 2, "recognition", "ch + op。", ["tʃ"], "medium",
         ["chop vegetables", "chop wood"]),
        ("slice", "/slaɪs/", "/slaɪs/", "verb", "切薄片", "to cut thin pieces",
         ["Slice the bread.", "切面包片。"], ["Slice the tomato.", "切番茄片。"],
         5, "food", 2, "application", "sl + ice。", ["sl"], "medium",
         ["slice bread", "slice tomato"]),
        ("mix", "/mɪks/", "/mɪks/", "verb", "混合", "to combine things",
         ["Mix the flour and eggs.", "把面粉和鸡蛋混合。"], ["Mix well.", "搅拌均匀。"],
         4, "food", 2, "application", "m + ix。", ["m", "ks"], "medium",
         ["mix well", "mix together"]),
        ("stir", "/stɜː/", "/stɜːr/", "verb", "搅拌", "to move with spoon",
         ["Stir the soup.", "搅拌汤。"], ["Stir gently.", "轻轻搅拌。"],
         5, "food", 2, "application", "st + ir。", ["st"], "medium",
         ["stir the soup", "stir gently"]),
        ("pour", "/pɔː/", "/pɔːr/", "verb", "倒；倾倒", "to flow liquid",
         ["Pour the milk in a cup.", "把牛奶倒进杯子。"], ["Pour slowly.", "慢慢倒。"],
         4, "food", 2, "application", "p + our。", ["p"], "medium",
         ["pour milk", "pour slowly"]),
        ("serve", "/sɜːv/", "/sɜːrv/", "verb", "端上（饭菜）；服务", "to give food",
         ["She serves dinner.", "她端上晚餐。"], ["Serve the food hot.", "趁热端上饭菜。"],
         5, "food", 2, "application", "s + erve。", ["s", "v"], "medium",
         ["serve dinner", "serve hot"]),
        ("shop", "/ʃɒp/", "/ʃɑːp/", "verb", "购物", "to buy things",
         ["I shop on weekends.", "我周末购物。"], ["We shop for clothes.", "我们买衣服。"],
         3, "daily-routine", 1, "recognition", "读'夏普'。", ["ʃ"], "high",
         ["go shopping", "shop for clothes"]),
        ("buy", "/baɪ/", "/baɪ/", "verb", "买", "to get for money",
         ["I buy bread.", "我买面包。"], ["She buys a pen.", "她买一支笔。"],
         3, "money", 1, "recognition", "读'拜'。", ["b"], "high",
         ["buy food", "buy clothes"]),
        ("sell", "/sel/", "/sel/", "verb", "卖", "to give for money",
         ["He sells books.", "他卖书。"], ["The shop sells toys.", "这个店卖玩具。"],
         4, "money", 1, "recognition", "读'塞尔'。", ["s", "l"], "high",
         ["sell books", "sell well"]),
        ("pay", "/peɪ/", "/peɪ/", "verb", "支付", "to give money",
         ["I pay for lunch.", "我付午餐钱。"], ["She pays the bill.", "她付账单。"],
         4, "money", 2, "application", "p + ay。", ["p"], "medium",
         ["pay for", "pay the bill"]),
        ("cost", "/kɒst/", "/kɔːst/", "verb", "花费；成本", "to be priced",
         ["The book costs ten yuan.", "这本书十元。"], ["It costs a lot.", "它花费很多。"],
         4, "money", 2, "application", "c + ost。", ["k", "st"], "medium",
         ["cost a lot", "low cost"]),
        ("spend", "/spend/", "/spend/", "verb", "花费（时间/金钱）", "to use time/money",
         ["I spend two hours reading.", "我花两小时读书。"], ["He spends money on books.", "他花钱买书。"],
         4, "money", 2, "application", "sp + end。", ["sp", "nd"], "medium",
         ["spend time", "spend money"]),
        ("save", "/seɪv/", "/seɪv/", "verb", "节省；保存", "to keep money/time",
         ["Save water, please.", "请节约用水。"], ["I save money for a bike.", "我存钱买自行车。"],
         4, "money", 2, "application", "s + ave。", ["s", "v"], "high",
         ["save money", "save time"]),
        ("earn", "/ɜːn/", "/ɜːrn/", "verb", "赚取", "to get by work",
         ["He earns money.", "他赚钱。"], ["She earns well.", "她赚得多。"],
         5, "money", 2, "application", "earn 读'恩'。", ["ɜː"], "medium",
         ["earn money", "earn well"]),
        ("work", "/wɜːk/", "/wɜːrk/", "verb", "工作", "to do a job",
         ["I work at school.", "我在学校工作。"], ["She works hard.", "她努力工作。"],
         3, "workplace", 1, "recognition", "读'沃克'。", ["w"], "high",
         ["work hard", "work at school"]),
        ("study", "/ˈstʌdi/", "/ˈstʌdi/", "verb", "学习", "to learn",
         ["I study English every day.", "我每天学英语。"], ["She studies at home.", "她在家学习。"],
         3, "school", 1, "recognition", "stud + y。", ["st", "d"], "high",
         ["study English", "study hard"]),
        ("learn", "/lɜːn/", "/lɜːrn/", "verb", "学习", "to gain knowledge",
         ["We learn English at school.", "我们在学校学英语。"], ["Learn from mistakes.", "从错误中学习。"],
         3, "school", 1, "recognition", "l + earn。", ["l", "ɜː"], "high",
         ["learn English", "learn from"]),
        ("teach", "/tiːtʃ/", "/tiːtʃ/", "verb", "教", "to give lessons",
         ["She teaches English.", "她教英语。"], ["Teach me to swim.", "教我游泳。"],
         3, "school", 1, "recognition", "t + each。", ["t", "tʃ"], "high",
         ["teach English", "teach well"]),
        ("help", "/help/", "/help/", "verb", "帮助", "to give a hand",
         ["Please help me.", "请帮助我。"], ["She helps her mom.", "她帮妈妈。"],
         3, "social", 1, "recognition", "读'海尔普'。", ["h", "lp"], "high",
         ["help me", "help others"]),
        ("share", "/ʃeə/", "/ʃer/", "verb", "分享", "to give part",
         ["Share your toys.", "分享你的玩具。"], ["We share lunch.", "我们分享午餐。"],
         3, "social", 1, "recognition", "sh + are。", ["ʃ"], "high",
         ["share toys", "share food"]),
        ("give", "/ɡɪv/", "/ɡɪv/", "verb", "给", "to hand over",
         ["Please give me a pen.", "请给我一支笔。"], ["She gives me a book.", "她给我一本书。"],
         3, "social", 1, "recognition", "读'给乌'。", ["ɡ", "v"], "high",
         ["give me", "give a book"]),
        ("take", "/teɪk/", "/teɪk/", "verb", "拿；带走", "to pick up",
         ["Take your bag.", "带上你的包。"], ["I take a bus to school.", "我坐公交上学。"],
         3, "daily-routine", 1, "recognition", "t + ake。", ["t", "k"], "high",
         ["take a bus", "take away"]),
        ("bring", "/brɪŋ/", "/brɪŋ/", "verb", "带来", "to carry here",
         ["Bring your book tomorrow.", "明天带你的书来。"], ["She brings lunch.", "她带午餐。"],
         4, "daily-routine", 1, "recognition", "br + ing。", ["br", "ŋ"], "high",
         ["bring a book", "bring lunch"]),
        ("carry", "/ˈkæri/", "/ˈkæri/", "verb", "携带；运送", "to hold and move",
         ["I carry my bag.", "我背着我的包。"], ["She carries a baby.", "她抱着婴儿。"],
         4, "daily-routine", 1, "recognition", "car + ry。", ["k", "r"], "high",
         ["carry a bag", "carry a baby"]),
        ("send", "/send/", "/send/", "verb", "发送", "to make go",
         ["I send a letter.", "我寄一封信。"], ["She sends an email.", "她发邮件。"],
         4, "technology", 2, "application", "s + end。", ["s", "nd"], "high",
         ["send an email", "send a letter"]),
        ("get", "/ɡet/", "/ɡet/", "verb", "得到；到达", "to obtain",
         ["I get up at seven.", "我七点起床。"], ["Get a book, please.", "请拿一本书。"],
         3, "daily-routine", 1, "recognition", "读'盖特'。", ["ɡ", "t"], "high",
         ["get up", "get a book"]),
        ("find", "/faɪnd/", "/faɪnd/", "verb", "找到；发现", "to discover",
         ["I find my pen.", "我找到我的笔。"], ["Find the answer.", "找到答案。"],
         3, "school", 1, "recognition", "f + ind。", ["f", "nd"], "high",
         ["find a pen", "find the answer"]),
        ("lose", "/luːz/", "/luːz/", "verb", "丢失；输", "to misplace",
         ["I lose my keys.", "我丢了钥匙。"], ["Don't lose hope.", "别失去希望。"],
         3, "daily-routine", 1, "recognition", "l + ose。", ["l", "z"], "high",
         ["lose keys", "lose hope"]),
        ("keep", "/kiːp/", "/kiːp/", "verb", "保持；保存", "to hold on to",
         ["Keep quiet, please.", "请保持安静。"], ["Keep the change.", "零钱不用找。"],
         3, "daily-routine", 1, "recognition", "k + eep（长音）。", ["k", "iːp"], "high",
         ["keep quiet", "keep clean"]),
        ("hold", "/həʊld/", "/hoʊld/", "verb", "握住；举行", "to grasp",
         ["Hold my hand.", "握住我的手。"], ["They hold a party.", "他们举办派对。"],
         4, "daily-routine", 2, "application", "h + old。", ["h", "ld"], "medium",
         ["hold hands", "hold a party"]),
        ("put", "/pʊt/", "/pʊt/", "verb", "放", "to place",
         ["Put the book on the table.", "把书放在桌上。"], ["Put on your shoes.", "穿上你的鞋。"],
         3, "daily-routine", 1, "recognition", "读'普特'。", ["p", "t"], "high",
         ["put on", "put down"]),
        ("pick", "/pɪk/", "/pɪk/", "verb", "挑选；采摘", "to choose",
         ["Pick a card.", "挑一张卡片。"], ["We pick apples.", "我们摘苹果。"],
         4, "daily-routine", 2, "application", "p + ick。", ["p", "k"], "medium",
         ["pick up", "pick apples"]),
        ("choose", "/tʃuːz/", "/tʃuːz/", "verb", "选择", "to select",
         ["Choose a color.", "选一个颜色。"], ["She chooses a red dress.", "她选红裙子。"],
         4, "school", 2, "application", "ch + oose。", ["tʃ", "z"], "high",
         ["choose one", "choose wisely"]),
    ]
    return data


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()

    existing = collect_existing_words()
    print(f"[info] 现有词汇 {len(existing)} 个")

    # 汇总当前脚本定义的词
    all_entries: list[tuple] = []
    all_entries.extend(basic_verbs())

    # 去重（按 word 小写）
    dedup: list[tuple] = []
    seen_now: set[str] = set(existing)
    for e in all_entries:
        w = e[0].strip().lower()
        if not w or w in seen_now:
            continue
        seen_now.add(w)
        dedup.append(e)

    print(f"[info] 本批新增 {len(dedup)} 个词汇")

    if args.check:
        sys.exit(0)

    out = DATA_DIR / "vocabulary_bundle_A.ts"
    out.write_text(
        render_bundle("vocabulary bundle A", "VOCABULARY_BUNDLE_A", dedup),
        encoding="utf-8",
    )
    print(f"[ok] 写入 {out}")
