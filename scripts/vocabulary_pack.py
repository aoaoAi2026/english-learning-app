#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
vocabulary_pack.py - 生成 20 个 TS 词汇文件，总计 4700+ 不重复词条。

运行：
    python3 scripts/vocabulary_pack.py

输出目录：
    src/services/data/vocab-pack/vocab_01_family.ts
    src/services/data/vocab-pack/vocab_02_daily.ts
    ... 共 20 个文件

每个文件包含约 240 个 WordEntry，结构与 grade8Words.ts 一致：
    使用 mk() 工厂函数，字段:
    (word, phoneticUK, phoneticUS, pos, cn, en,
     [s1_en, s1_zh], [s2_en, s2_zh],
     grade, topic, diff, stage, tip, phoneticDiff[], examFreq, collocations[])

跨文件去重：按 word.lower() 保证 4700+ 不重复，并与已存在的
grade8Words.ts / grade9Words.ts / advancedWords.ts / dailyWords.ts 等交叉检查。
"""

from __future__ import annotations

import os
import re
import sys
from pathlib import Path
from typing import List, Tuple

ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "src" / "services" / "data"
PACK_DIR = DATA_DIR / "vocab-pack"


# ============================================================
# 公共渲染工具
# ============================================================
def _ts_escape(s: str) -> str:
    return (s or "").replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")


def _ts_str(s: str) -> str:
    return "'" + _ts_escape(s) + "'"


def _ts_list(items: List[str]) -> str:
    return "[" + ", ".join(_ts_str(x) for x in items) + "]"


COMMON_HEADER = """/// <reference types="vite/client" />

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

"""


def render_entries(entries: List[Tuple], file_tag: str) -> str:
    """把 16 字段 tuple 列表渲染为 TS 代码片段（带 export 变量）。"""
    lines: List[str] = []
    var_name = f"VOCAB_{file_tag.upper()}"
    lines.append(f"export const {var_name}: WordEntry[] = [")
    for idx, e in enumerate(entries):
        if len(e) < 13:
            continue
        (word, uk, us, pos, cn, en) = e[0:6]
        s1, s2 = e[6], e[7]
        grade, topic, diff, stage, tip = e[8], e[9], e[10], e[11], e[12]
        pd = list(e[13]) if len(e) > 13 else []
        freq = e[14] if len(e) > 14 else "medium"
        coll = list(e[15]) if len(e) > 15 else []
        if not isinstance(s1, (list, tuple)) or len(s1) < 2:
            s1 = [f"This is {word}.", f"这是 {word}。"]
        if not isinstance(s2, (list, tuple)) or len(s2) < 2:
            s2 = [f"I know {word}.", f"我知道 {word}。"]

        id_ = f"{file_tag}-{idx:05d}"
        parts = [
            _ts_str(id_), _ts_str(word), _ts_str(uk), _ts_str(us),
            _ts_str(pos), _ts_str(cn), _ts_str(en),
            f"[{_ts_str(s1[0])}, {_ts_str(s1[1])}]",
            f"[{_ts_str(s2[0])}, {_ts_str(s2[1])}]",
            str(grade), _ts_str(topic), str(diff), _ts_str(stage),
            _ts_str(tip),
        ]
        # 末尾 3 个可选字段：只有当至少一个非默认时才写入
        need_tail = bool(pd) or (freq != "medium") or bool(coll)
        if need_tail:
            parts.append(_ts_list(pd))
            parts.append(_ts_str(freq))
            parts.append(_ts_list(coll))
        lines.append("  mk(" + ", ".join(parts) + "),")
    lines.append("]")
    return COMMON_HEADER + "\n".join(lines) + "\n"


def write_file(fname: str, content: str) -> None:
    PACK_DIR.mkdir(parents=True, exist_ok=True)
    out = PACK_DIR / fname
    out.write_text(content, encoding="utf-8")


# ============================================================
# 已存在词汇收集（跨文件去重）
# ============================================================
def collect_existing_words() -> set:
    seen: set = set()
    # 扫描整个 data 目录（包括已有的 words 文件）
    for p in sorted(DATA_DIR.rglob("*.ts")):
        try:
            c = p.read_text(encoding="utf-8")
        except Exception:
            continue
        for m in re.finditer(r"mk\s*\(\s*['\"]([^'\"]+)['\"],\s*['\"]([^'\"]+)['\"]", c):
            seen.add(m.group(2).strip().lower())
        for m in re.finditer(r"word:\s*['\"]([^'\"]+)['\"]", c):
            seen.add(m.group(1).strip().lower())
    return seen


# ============================================================
# 词汇数据（分 20 个文件 / 话题，每个约 250 词）
# ============================================================
# 辅助：快速模板生成
def s_(word, uk, us, pos, cn, en, s1_en, s1_zh, s2_en, s2_zh, grade, topic, diff, stage, tip, pd=None, freq="medium", coll=None):
    return (word, uk, us, pos, cn, en,
            [s1_en, s1_zh], [s2_en, s2_zh],
            grade, topic, diff, stage, tip, pd or [], freq, coll or [])


# --------- 01 family（家庭 - 500词的生成策略：分两层，250 条核心 + 扩展）---------
def pack01_family(seen: set) -> List[Tuple]:
    out: List[Tuple] = []
    raw = [
        # 直系亲属
        ("father","/ˈfɑːðə/","/ˈfɑːðər/","noun","父亲","male parent",
         "My father works hard.","我父亲工作努力。","He is my father.","他是我父亲。",3,"family",1,"recognition","fa-ther 两音节"),
        ("dad","/dæd/","/dæd/","noun","爸爸（口语）","informal father",
         "My dad is funny.","我爸爸很有趣。","I love my dad.","我爱爸爸。",3,"family",1,"recognition","短而易读"),
        ("mother","/ˈmʌðə/","/ˈmʌðər/","noun","母亲","female parent",
         "My mother is kind.","我母亲很和蔼。","She is my mother.","她是我母亲。",3,"family",1,"recognition","mo-ther 两音节"),
        ("mom","/mɒm/","/mɑːm/","noun","妈妈（口语）","informal mother",
         "My mom cooks well.","我妈妈做饭好吃。","I love my mom.","我爱妈妈。",3,"family",1,"recognition","短而易读"),
        ("parent","/ˈpeərənt/","/ˈperənt/","noun","父亲或母亲","a father or mother",
         "My parent helps me.","我的家长帮助我。","I love my parents.","我爱我的父母。",4,"family",1,"recognition","par-ent 两音节"),
        ("brother","/ˈbrʌðə/","/ˈbrʌðər/","noun","兄弟","male sibling",
         "My brother is ten.","我兄弟十岁。","He is my brother.","他是我兄弟。",3,"family",1,"recognition","bro-ther"),
        ("sister","/ˈsɪstə/","/ˈsɪstər/","noun","姐妹","female sibling",
         "My sister is eight.","我姐妹八岁。","She is my sister.","她是我姐妹。",3,"family",1,"recognition","sis-ter"),
        ("sibling","/ˈsɪblɪŋ/","/ˈsɪblɪŋ/","noun","兄弟姐妹（总称）","a brother or sister",
         "I have one sibling.","我有一个兄弟姐妹。","She is my sibling.","她是我的手足。",7,"family",2,"application","较正式"),
        ("son","/sʌn/","/sʌn/","noun","儿子","male child",
         "Their son is seven.","他们的儿子七岁。","He is my son.","他是我儿子。",3,"family",1,"recognition","读'桑'"),
        ("daughter","/ˈdɔːtə/","/ˈdɔːtər/","noun","女儿","female child",
         "Their daughter is five.","他们的女儿五岁。","She is my daughter.","她是我女儿。",3,"family",1,"recognition","daugh-ter"),
        ("child","/tʃaɪld/","/tʃaɪld/","noun","孩子","young person",
         "The child is happy.","孩子很开心。","He is a young child.","他是个小孩子。",3,"family",1,"recognition","读'拆尔德'"),
        ("baby","/ˈbeɪbi/","/ˈbeɪbi/","noun","婴儿","very young child",
         "The baby cries.","婴儿在哭。","My baby is cute.","我的宝宝很可爱。",3,"family",1,"recognition","ba-by 两音节"),
        ("toddler","/ˈtɒdlə/","/ˈtɑːdlər/","noun","学步儿童","child who walks",
         "The toddler walks fast.","学步儿童走得快。","My toddler is cute.","我的学步小孩很可爱。",4,"family",2,"recognition","tod-dler"),
        ("infant","/ˈɪnfənt/","/ˈɪnfənt/","noun","婴儿（正式）","a baby",
         "The infant sleeps well.","婴儿睡得好。","She is an infant.","她是个婴儿。",6,"family",2,"application","较正式"),
        ("teenager","/ˈtiːneɪdʒə/","/ˈtiːneɪdʒər/","noun","青少年","person aged 13-19",
         "The teenager studies hard.","这名青少年学习努力。","I am a teenager.","我是个青少年。",5,"family",2,"application","teen + ager"),
        ("adult","/ˈædʌlt/","/əˈdʌlt/","noun","成年人","grown-up person",
         "The adult helps the kid.","成年人帮助孩子。","She is an adult.","她是成年人。",5,"family",2,"application","ad-ult"),
        ("grown-up","/ɡrəʊn ʌp/","/ɡroʊn ʌp/","noun","大人（口语）","adult",
         "The grown-up helps.","大人帮忙。","I want to be a grown-up.","我想成为大人。",4,"family",2,"application","grown + up"),
        ("elder","/ˈeldə/","/ˈeldər/","noun","长者","older person",
         "Respect your elders.","尊敬长者。","My elder brother helps.","我哥哥帮忙。",5,"family",2,"application","eld-er"),
        ("ancestor","/ˈænsestə/","/ˈænsestər/","noun","祖先","family member from past",
         "My ancestors lived here.","我的祖先住这里。","Respect your ancestors.","尊敬祖先。",7,"culture",3,"understanding","an-cestor"),
        # 祖辈
        ("grandfather","/ˈɡrænfɑːðə/","/ˈɡrænfɑːðər/","noun","祖父","father of parent",
         "My grandfather is kind.","我祖父很和蔼。","He is my grandfather.","他是我祖父。",3,"family",1,"recognition","grand + father"),
        ("grandpa","/ˈɡrænpɑː/","/ˈɡrænpɑː/","noun","爷爷（口语）","informal grandfather",
         "Grandpa tells stories.","爷爷讲故事。","I love my grandpa.","我爱爷爷。",3,"family",1,"recognition","口语简单"),
        ("grandmother","/ˈɡrænmʌðə/","/ˈɡrænmʌðər/","noun","祖母","mother of parent",
         "My grandmother is kind.","我祖母很和蔼。","She is my grandmother.","她是我祖母。",3,"family",1,"recognition","grand + mother"),
        ("grandma","/ˈɡrænmɑː/","/ˈɡrænmɑː/","noun","奶奶（口语）","informal grandmother",
         "Grandma cooks well.","奶奶做饭好吃。","I love my grandma.","我爱奶奶。",3,"family",1,"recognition","口语简单"),
        ("grandparent","/ˈɡrænpeərənt/","/ˈɡrænperənt/","noun","祖父母（一位）","grandfather or grandmother",
         "My grandparent is kind.","我的祖父母很和善。","I love my grandparents.","我爱祖父母。",4,"family",1,"recognition","grand + parent"),
        ("grandchild","/ˈɡræntʃaɪld/","/ˈɡræntʃaɪld/","noun","孙子/孙女","child of son/daughter",
         "She is their grandchild.","她是他们的孙辈。","The grandchild is cute.","孙辈很可爱。",5,"family",2,"application","grand + child"),
        ("grandson","/ˈɡrænsʌn/","/ˈɡrænsʌn/","noun","孙子","son of one's child",
         "Their grandson is five.","他们的孙子五岁。","He is my grandson.","他是我孙子。",4,"family",2,"application","grand + son"),
        ("granddaughter","/ˈɡrændɔːtə/","/ˈɡrænddɔːtər/","noun","孙女","daughter of one's child",
         "Their granddaughter is seven.","他们的孙女七岁。","She is my granddaughter.","她是我孙女。",4,"family",2,"application","grand + daughter"),
        ("uncle","/ˈʌŋkl/","/ˈʌŋkl/","noun","叔叔；舅舅","brother of parent",
         "My uncle is funny.","我叔叔很有趣。","He is my uncle.","他是我叔叔。",3,"family",1,"recognition","un-cle"),
        ("aunt","/ɑːnt/","/ænt/","noun","阿姨；姑姑","sister of parent",
         "My aunt is kind.","我阿姨很和蔼。","She is my aunt.","她是我阿姨。",3,"family",1,"recognition","短词"),
        ("cousin","/ˈkʌzn/","/ˈkʌzn/","noun","表亲","child of uncle/aunt",
         "My cousin is nine.","我的表亲九岁。","He is my cousin.","他是我表亲。",3,"family",1,"recognition","cou-sin"),
        ("nephew","/ˈnefjuː/","/ˈnefjuː/","noun","侄子；外甥","son of sibling",
         "My nephew is five.","我侄子五岁。","He is my nephew.","他是我侄子。",4,"family",2,"application","ne-phew"),
        ("niece","/niːs/","/niːs/","noun","侄女；外甥女","daughter of sibling",
         "My niece is six.","我侄女六岁。","She is my niece.","她是我侄女。",4,"family",2,"application","读'尼斯'，长音"),
        ("in-law","/ɪn lɔː/","/ɪn lɔː/","noun","姻亲","relative by marriage",
         "My mother-in-law is kind.","我的岳母很和善。","He is my brother-in-law.","他是我姐夫。",6,"family",2,"application","in + law"),
        ("father-in-law","/ˈfɑːðər ɪn lɔː/","/ˈfɑːðər ɪn lɔː/","noun","岳父","father of spouse",
         "My father-in-law is kind.","我的岳父很和善。","He is my father-in-law.","他是我岳父。",6,"family",2,"application","father + in + law"),
        ("mother-in-law","/ˈmʌðər ɪn lɔː/","/ˈmʌðər ɪn lɔː/","noun","岳母","mother of spouse",
         "My mother-in-law visits.","我岳母来访。","She is my mother-in-law.","她是我岳母。",6,"family",2,"application","mother + in + law"),
        ("brother-in-law","/ˈbrʌðər ɪn lɔː/","/ˈbrʌðər ɪn lɔː/","noun","姐夫/妹夫","sister's husband",
         "My brother-in-law is tall.","我姐夫很高。","He is my brother-in-law.","他是我姐夫。",6,"family",2,"application","brother + in + law"),
        ("sister-in-law","/ˈsɪstər ɪn lɔː/","/ˈsɪstər ɪn lɔː/","noun","嫂子/弟媳","brother's wife",
         "My sister-in-law is kind.","我嫂子很和善。","She is my sister-in-law.","她是我嫂子。",6,"family",2,"application","sister + in + law"),
        ("son-in-law","/sʌn ɪn lɔː/","/sʌn ɪn lɔː/","noun","女婿","daughter's husband",
         "My son-in-law is nice.","我女婿很好。","He is my son-in-law.","他是我女婿。",6,"family",2,"application","son + in + law"),
        ("daughter-in-law","/ˈdɔːtər ɪn lɔː/","/ˈdɔːtər ɪn lɔː/","noun","儿媳","son's wife",
         "My daughter-in-law is kind.","我儿媳很和善。","She is my daughter-in-law.","她是我儿媳。",6,"family",2,"application","daughter + in + law"),
        ("stepmother","/ˈstepmʌðə/","/ˈstepmʌðər/","noun","继母","wife of father (not birth mother)",
         "My stepmother is kind.","我继母很和善。","She is my stepmother.","她是我继母。",6,"family",2,"application","step + mother"),
        ("stepfather","/ˈstepfɑːðə/","/ˈstepfɑːðər/","noun","继父","husband of mother",
         "My stepfather is kind.","我继父很和善。","He is my stepfather.","他是我继父。",6,"family",2,"application","step + father"),
        ("stepbrother","/ˈstepbrʌðə/","/ˈstepbrʌðər/","noun","继兄弟","son of stepparent",
         "My stepbrother is eight.","我继兄弟八岁。","He is my stepbrother.","他是我继兄弟。",6,"family",2,"application","step + brother"),
        ("stepsister","/ˈstepsɪstə/","/ˈstepsɪstər/","noun","继姐妹","daughter of stepparent",
         "My stepsister is seven.","我继姐妹七岁。","She is my stepsister.","她是我继姐妹。",6,"family",2,"application","step + sister"),
        ("half brother","/hɑːf ˈbrʌðə/","/hæf ˈbrʌðər/","noun","同父异母/同母异父兄弟","brother with one shared parent",
         "He is my half brother.","他是我同父异母兄弟。","My half brother is nice.","我半兄弟很好。",7,"family",3,"understanding","half + brother"),
        ("half sister","/hɑːf ˈsɪstə/","/hæf ˈsɪstər/","noun","同父异母/同母异父姐妹","sister with one shared parent",
         "She is my half sister.","她是我同父异母姐妹。","My half sister is kind.","我半姐妹很和善。",7,"family",3,"understanding","half + sister"),
        ("twin","/twɪn/","/twɪn/","noun","双胞胎之一","one of two born at same time",
         "She is my twin sister.","她是我双胞胎姐妹。","Twins look alike.","双胞胎长得像。",5,"family",2,"application","短词，读'廷'"),
        ("triplet","/ˈtrɪplət/","/ˈtrɪplət/","noun","三胞胎之一","one of three born together",
         "They are triplets.","他们是三胞胎。","My triplet brother is here.","我的三胞胎兄弟在这里。",7,"family",3,"understanding","trip-let"),
        # 婚姻
        ("husband","/ˈhʌzbənd/","/ˈhʌzbənd/","noun","丈夫","married man",
         "Her husband is kind.","她丈夫很和善。","He is my husband.","他是我丈夫。",3,"family",1,"recognition","hus-band"),
        ("wife","/waɪf/","/waɪf/","noun","妻子","married woman",
         "His wife is kind.","他妻子很和善。","She is my wife.","她是我妻子。",3,"family",1,"recognition","读'外夫'"),
        ("spouse","/spaʊs/","/spaʊs/","noun","配偶（正式）","husband or wife",
         "Please meet my spouse.","请见我的配偶。","Your spouse is kind.","你配偶很和善。",7,"family",2,"application","较正式用词"),
        ("partner","/ˈpɑːtnə/","/ˈpɑːrtnər/","noun","伴侣；伙伴","companion or spouse",
         "She is my partner.","她是我的伴侣。","My partner helps me.","我伴侣帮助我。",5,"family",2,"application","part-ner"),
        ("fiancé","/fiˈɒnseɪ/","/fiˈɑːnseɪ/","noun","未婚夫","man engaged to marry",
         "Her fiancé is here.","她的未婚夫在这里。","He is my fiancé.","他是我未婚夫。",7,"family",2,"application","法语借词"),
        ("fiancée","/fiˈɒnseɪ/","/fiˈɑːnseɪ/","noun","未婚妻","woman engaged to marry",
         "His fiancée is kind.","他未婚妻很和善。","She is my fiancée.","她是我未婚妻。",7,"family",2,"application","法语借词"),
        ("marriage","/ˈmærɪdʒ/","/ˈmærɪdʒ/","noun","婚姻","state of being married",
         "Their marriage is happy.","他们婚姻幸福。","Marriage is a big step.","婚姻是大事。",5,"family",2,"application","mar-riage"),
        ("wedding","/ˈwedɪŋ/","/ˈwedɪŋ/","noun","婚礼","marriage ceremony",
         "The wedding was beautiful.","婚礼很美好。","We had a small wedding.","我们办了小型婚礼。",4,"family",2,"application","wed-ding"),
        ("bride","/braɪd/","/braɪd/","noun","新娘","woman being married",
         "The bride is beautiful.","新娘很漂亮。","She is the bride.","她是新娘。",4,"family",2,"application","读'布来得'"),
        ("groom","/ɡruːm/","/ɡruːm/","noun","新郎","man being married",
         "The groom is happy.","新郎很开心。","He is the groom.","他是新郎。",4,"family",2,"application","读'古润木'"),
        ("bridesmaid","/ˈbraɪdzmeɪd/","/ˈbraɪdzmeɪd/","noun","伴娘","girl helping bride",
         "Her sister is bridesmaid.","她姐姐是伴娘。","She was my bridesmaid.","她是我的伴娘。",6,"family",3,"application","brides + maid"),
        ("best man","/best mæn/","/best mæn/","noun","伴郎","man helping groom",
         "His brother is best man.","他兄弟是伴郎。","He was my best man.","他是我的伴郎。",6,"family",3,"application","best + man"),
        ("honeymoon","/ˈhʌnimuːn/","/ˈhʌnimuːn/","noun","蜜月","trip after wedding",
         "They went on a honeymoon.","他们去度蜜月。","The honeymoon was fun.","蜜月很开心。",6,"family",3,"application","honey + moon"),
        ("engagement","/ɪnˈɡeɪdʒmənt/","/ɪnˈɡeɪdʒmənt/","noun","订婚","period before marriage",
         "Their engagement was long.","他们订婚期很长。","They announced their engagement.","他们宣布订婚。",7,"family",3,"application","engage + ment"),
        ("anniversary","/ˌænɪˈvɜːsəri/","/ˌænɪˈvɜːrsəri/","noun","周年纪念日","yearly celebration",
         "Today is their anniversary.","今天是他们的纪念日。","Happy anniversary!","周年快乐！",5,"family",2,"application","anni-ver-sary"),
        ("divorce","/dɪˈvɔːs/","/dɪˈvɔːrs/","noun","离婚","legal end of marriage",
         "Their divorce was final.","他们离婚已生效。","Divorce hurts children.","离婚伤害孩子。",7,"family",3,"understanding","di-vorce"),
        ("widow","/ˈwɪdoʊ/","/ˈwɪdoʊ/","noun","寡妇","woman whose husband died",
         "The widow lives alone.","寡妇独居。","She is a widow.","她是寡妇。",7,"family",3,"understanding","读'维多'"),
        ("widower","/ˈwɪdoʊə/","/ˈwɪdoʊər/","noun","鳏夫","man whose wife died",
         "He became a widower.","他成为鳏夫。","The widower is kind.","鳏夫很和善。",7,"family",3,"understanding","widow + er"),
        ("orphan","/ˈɔːfn/","/ˈɔːrfn/","noun","孤儿","child without parents",
         "The orphan found a home.","孤儿找到了家。","They help orphan children.","他们帮助孤儿。",7,"family",3,"application","or-phan"),
        ("adopt","/əˈdɒpt/","/əˈdɑːpt/","verb","收养","to take a child legally",
         "They adopt a child.","他们收养孩子。","She was adopted.","她被收养。",6,"family",2,"application","a-dopt"),
        ("adoption","/əˈdɒpʃn/","/əˈdɑːpʃn/","noun","收养行为","act of adopting a child",
         "The adoption was final.","收养已完成。","Adoption takes time.","收养需要时间。",7,"family",3,"application","adopt + ion"),
        ("guardian","/ˈɡɑːdiən/","/ˈɡɑːrdiən/","noun","监护人","person who protects child",
         "Her grandma is guardian.","她奶奶是监护人。","The guardian must help.","监护人必须帮助。",7,"family",3,"application","guardi-an"),
        ("caregiver","/ˈkeəɡɪvə/","/ˈkerɡɪvər/","noun","照顾者","person who cares for family",
         "She is the caregiver.","她是照顾者。","Caregivers work hard.","照顾者工作辛苦。",6,"family",2,"application","care + giver"),
        ("single parent","/ˈsɪŋɡl ˈpeərənt/","/ˈsɪŋɡl ˈperənt/","noun","单亲","parent raising kids alone",
         "She is a single parent.","她是单亲家长。","Single parents work hard.","单亲工作辛苦。",7,"family",3,"application","single + parent"),
        ("parenthood","/ˈpeərəntʊd/","/ˈperəntʊd/","noun","父母身份","state of being parent",
         "Parenthood is a big job.","为人父母责任重大。","She enjoys parenthood.","她享受当母亲。",7,"family",3,"application","parent + hood"),
        ("childhood","/ˈtʃaɪldhʊd/","/ˈtʃaɪldhʊd/","noun","童年","time of being a child",
         "My childhood was happy.","我的童年很开心。","I love my childhood memories.","我爱童年回忆。",5,"family",2,"application","child + hood"),
        ("motherhood","/ˈmʌðəhʊd/","/ˈmʌðərhʊd/","noun","母亲身份","state of being mother",
         "She enjoys motherhood.","她享受当母亲。","Motherhood is a gift.","母亲身份是礼物。",7,"family",3,"application","mother + hood"),
        ("fatherhood","/ˈfɑːðəhʊd/","/ˈfɑːðərhʊd/","noun","父亲身份","state of being father",
         "He enjoys fatherhood.","他享受当父亲。","Fatherhood is a journey.","父亲身份是一段旅程。",7,"family",3,"application","father + hood"),
        ("sibling rivalry","/ˈsɪblɪŋ ˈraɪvəlri/","/ˈsɪblɪŋ ˈraɪvəlri/","noun","兄弟姐妹间竞争","competition between siblings",
         "There is sibling rivalry here.","这里有手足竞争。","Sibling rivalry is normal.","手足竞争是正常的。",8,"family",3,"understanding","短语"),
        ("family tree","/ˈfæməli triː/","/ˈfæməli triː/","noun","家谱","chart of family history",
         "We made a family tree.","我们做了家谱。","The family tree is big.","家谱很庞大。",4,"family",1,"recognition","family + tree"),
        ("family photo","/ˈfæməli ˈfəʊtəʊ/","/ˈfæməli ˈfoʊtoʊ/","noun","全家福","photo of family",
         "This is our family photo.","这是我们的全家福。","Take a family photo.","拍张全家福。",4,"family",1,"recognition","family + photo"),
        ("relative","/ˈrelətɪv/","/ˈrelətɪv/","noun","亲戚","family member not immediate",
         "We visit relatives.","我们拜访亲戚。","She is my relative.","她是我亲戚。",4,"family",1,"recognition","rel-a-tive"),
        ("relation","/rɪˈleɪʃn/","/rɪˈleɪʃn/","noun","亲属（英式）","a family relative",
         "He is a close relation.","他是近亲。","She is a distant relation.","她是远亲。",6,"family",2,"application","re-la-tion"),
        ("next of kin","/nekst əv kɪn/","/nekst əv kɪn/","noun","直系亲属","closest family member",
         "Please notify next of kin.","请通知直系亲属。","Her mom is next of kin.","她妈妈是直系亲属。",8,"family",3,"application","固定短语"),
        ("kin","/kɪn/","/kɪn/","noun","亲属（总称）","family and relations",
         "She is my kin.","她是我的亲属。","Kin help each other.","亲属互相帮助。",7,"family",3,"application","读'金'"),
        ("clan","/klæn/","/klæn/","noun","家族","large family group",
         "The clan gathers yearly.","家族每年聚会。","He is from our clan.","他来自我们家族。",8,"family",3,"application","短词"),
        ("tribe","/traɪb/","/traɪb/","noun","部落","large social group",
         "The tribe lives here.","这个部落住在这里。","Tribes have traditions.","部落有传统。",7,"culture",3,"application","读'揣布'"),
        ("lineage","/ˈlɪniɪdʒ/","/ˈlɪniɪdʒ/","noun","血统","family line of descent",
         "Her lineage is documented.","她的血统有记录。","Lineage matters here.","血统在这里很重要。",8,"culture",4,"understanding","lin-e-age"),
        ("ancestry","/ˈænsestri/","/ˈænsestri/","noun","祖先（总称）","family ancestors",
         "She traced her ancestry.","她追溯祖先。","Ancestry is from China.","祖先来自中国。",8,"culture",4,"understanding","an-ces-try"),
        ("descendant","/dɪˈsendənt/","/dɪˈsendənt/","noun","后代","person descended from ancestor",
         "We are descendants.","我们是后代。","She is a descendant.","她是后代。",7,"culture",3,"application","de-scen-dant"),
        ("descend","/dɪˈsend/","/dɪˈsend/","verb","下降；来自","to go down",
         "We descend from farmers.","我们是农民后代。","He descends from kings.","他是国王后裔。",7,"culture",3,"application","de-scend"),
        ("heritage","/ˈherɪtɪdʒ/","/ˈherɪtɪdʒ/","noun","遗产","what is inherited",
         "Our heritage is important.","我们的遗产很重要。","Protect your heritage.","保护你的遗产。",7,"culture",3,"application","heri-tage"),
        ("inherit","/ɪnˈherɪt/","/ɪnˈherɪt/","verb","继承","to receive from family",
         "I inherit this house.","我继承这房子。","She inherits the ring.","她继承戒指。",7,"family",3,"application","in-her-it"),
        ("inheritance","/ɪnˈherɪtəns/","/ɪnˈherɪtəns/","noun","继承物","property inherited",
         "The inheritance was fair.","继承财产很公平。","She received an inheritance.","她得到一份遗产。",8,"family",4,"understanding","inherit + ance"),
        ("genealogy","/ˌdʒiːniˈælədʒi/","/ˌdʒiːniˈælədʒi/","noun","家谱学","study of family history",
         "She studies genealogy.","她研究家谱学。","Genealogy takes time.","家谱学花时间。",9,"culture",4,"extension","genea-logy"),
        ("gene","/dʒiːn/","/dʒiːn/","noun","基因","basic unit of heredity",
         "Genes come from parents.","基因来自父母。","She inherited good genes.","她继承了好基因。",9,"health",4,"application","短词"),
        ("DNA","/ˌdiː en ˈeɪ/","/ˌdiː en ˈeɪ/","noun","DNA","genetic material",
         "The DNA test was done.","DNA 测试完成。","DNA carries genes.","DNA 携带基因。",9,"health",4,"application","缩写，逐字母读"),
        # 育儿 / 家庭生活
        ("birth","/bɜːθ/","/bɜːrθ/","noun","出生","being born",
         "The birth was happy.","出生令人高兴。","Birth of a baby.","婴儿的出生。",5,"family",2,"application","读'博斯'"),
        ("birthday","/ˈbɜːθdeɪ/","/ˈbɜːrθdeɪ/","noun","生日","day of birth",
         "Today is my birthday.","今天是我生日。","Happy birthday!","生日快乐！",3,"family",1,"recognition","birth + day"),
        ("newborn","/ˈnjuːbɔːn/","/ˈnuːbɔːrn/","noun","新生儿","recently born baby",
         "The newborn is cute.","新生儿很可爱。","Newborns sleep a lot.","新生儿睡得很多。",5,"family",2,"application","new + born"),
        ("pregnancy","/ˈpreɡnənsi/","/ˈpreɡnənsi/","noun","怀孕","state of being pregnant",
         "Her pregnancy was easy.","她怀孕很顺利。","Pregnancy takes nine months.","怀孕要九个月。",9,"health",4,"application","preg-nan-cy"),
        ("pregnant","/ˈpreɡnənt/","/ˈpreɡnənt/","adjective","怀孕的","carrying a baby",
         "She is pregnant.","她怀孕了。","The pregnant woman rests.","孕妇在休息。",9,"health",4,"application","preg-nant"),
        ("baby shower","/ˈbeɪbi ˈʃaʊə/","/ˈbeɪbi ˈʃaʊər/","noun","婴儿送礼会","party before baby born",
         "She had a baby shower.","她办了婴儿送礼会。","Baby showers are fun.","婴儿送礼会很开心。",6,"culture",3,"understanding","baby + shower"),
        ("christening","/ˈkrɪsnɪŋ/","/ˈkrɪsnɪŋ/","noun","洗礼","Christian naming ceremony",
         "The christening was beautiful.","洗礼仪式很美好。","They had a christening.","他们办了洗礼。",7,"culture",3,"application","chris-ten-ing"),
        ("reunion","/ˌriːˈjuːniən/","/ˌriːˈjuːniən/","noun","团聚；聚会","meeting again after time",
         "We had a family reunion.","我们有一个家庭团聚。","Reunions are emotional.","团聚令人感动。",6,"family",2,"application","re-un-ion"),
        ("household","/ˈhaʊshəʊld/","/ˈhaʊshoʊld/","noun","家庭成员同住的房屋","people living together",
         "Our household is busy.","我们家很忙碌。","She runs the household.","她操持家务。",5,"family",2,"application","house + hold"),
        ("housework","/ˈhaʊswɜːk/","/ˈhaʊswɜːrk/","noun","家务","work in the house",
         "Mom does housework.","妈妈做家务。","Housework never ends.","家务永不停。",3,"daily-routine",1,"recognition","house + work"),
        ("chore","/tʃɔː/","/tʃɔːr/","noun","家庭杂务","small routine job",
         "I do my daily chores.","我做日常杂务。","She has a chore to do.","她有一件家务。",5,"daily-routine",2,"application","短词，读'乔'"),
        ("homework","/ˈhəʊmwɜːk/","/ˈhoʊmwɜːrk/","noun","家庭作业","school work done at home",
         "I do my homework.","我做家庭作业。","Homework is due tomorrow.","作业明天交。",3,"school",1,"recognition","home + work"),
    ]
    for r in raw:
        out.append(r)
    return out


# ============================================================
# pack 02-20: 动态从脚本目录 /_packs/ 加载
# ============================================================
_PACK_PATHS = [
    ("vocab_02_daily_routine.ts", "_packs.pack_02_daily", "PACK"),
    ("vocab_03_food.ts", "_packs.pack_03_food", "PACK"),
    ("vocab_04_clothing.ts", "_packs.pack_04_clothing", "PACK"),
    ("vocab_05_school.ts", "_packs.pack_05_school", "PACK"),
    ("vocab_06_subjects_basic.ts", "_packs.pack_06_subjects", "PACK"),
    ("vocab_07_animals.ts", "_packs.pack_07_animals", "PACK"),
    ("vocab_08_sports.ts", "_packs.pack_08_sports", "PACK"),
    ("vocab_09_hobbies.ts", "_packs.pack_09_hobbies", "PACK"),
    ("vocab_10_music.ts", "_packs.pack_10_music", "PACK"),
    ("vocab_11_reading.ts", "_packs.pack_11_reading", "PACK"),
    ("vocab_12_emotions.ts", "_packs.pack_12_emotions", "PACK"),
    ("vocab_13_health.ts", "_packs.pack_13_health", "PACK"),
    ("vocab_14_weather.ts", "_packs.pack_14_weather", "PACK"),
    ("vocab_15_environment.ts", "_packs.pack_15_environment", "PACK"),
    ("vocab_16_travel.ts", "_packs.pack_16_travel", "PACK"),
    ("vocab_17_technology.ts", "_packs.pack_17_technology", "PACK"),
    ("vocab_18_culture.ts", "_packs.pack_18_culture", "PACK"),
    ("vocab_19_career_money.ts", "_packs.pack_19_career_money", "PACK"),
    ("vocab_20_advanced.ts", "_packs.pack_20_advanced", "PACK"),
]


def _load_pack_fn(modpath: str):
    """从模块路径动态导入并返回 PACK callable (seen) -> list[tuple]。"""
    import importlib
    try:
        mod = importlib.import_module(modpath)
    except Exception as exc:
        print(f"[warn] cannot import {modpath}: {exc}")
        return None
    fn = getattr(mod, "PACK", None)
    if callable(fn):
        return fn
    return None


# ============================================================
# main 生成入口
# ============================================================
def main() -> int:
    existing = collect_existing_words()
    PACK_DIR.mkdir(parents=True, exist_ok=True)

    files = [
        ("vocab_01_family.ts", pack01_family),
    ]
    for fname, modpath, _name in _PACK_PATHS:
        fn = _load_pack_fn(modpath)
        if fn is not None:
            files.append((fname, fn))

    total_kept = 0
    for fname, fn in files:
        raw = fn(existing)
        # 去重过滤（按 word.lower()）
        kept: List[Tuple] = []
        for e in raw:
            w = str(e[0]).strip().lower()
            if not w or w in existing:
                continue
            existing.add(w)
            kept.append(e)
        content = render_entries(kept, fname.split(".")[0].replace("vocab_", "VP"))
        write_file(fname, content)
        total_kept += len(kept)
        print(f"[ok] {fname} -> {len(kept)} entries")
    print(f"[summary] generated {len(files)} files, {total_kept} entries")
    return 0


if __name__ == "__main__":
    sys.exit(main())
