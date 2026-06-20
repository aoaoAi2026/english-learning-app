"""_pack_builder.py - 紧凑词条 -> 16 字段 tuple 列表"""
from __future__ import annotations
from typing import List, Tuple, Dict, Any
import os
import sys

# 确保同级可导入
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _phonetics import get_phonetic

# SPEC 允许的 topic 列表
VALID_TOPICS = {
    "family", "daily-routine", "food", "clothing",
    "school", "subjects", "animals", "pets",
    "sports", "fitness", "hobbies", "music",
    "reading", "literature", "emotions",
    "health", "body", "weather", "seasons",
    "environment", "nature", "travel",
    "transportation", "technology", "internet",
    "culture", "festival", "career", "money",
    "advanced", "science", "social", "general",
}

def normalize_topic(topic: str) -> str:
    if topic in VALID_TOPICS:
        return topic
    # 尝试小写下划线
    lookup = {t.lower().replace("-", "_"): t for t in VALID_TOPICS}
    key = topic.lower().replace("-", "_")
    if key in lookup:
        return lookup[key]
    # 再尝试前缀
    for t in VALID_TOPICS:
        if topic.lower().startswith(t.lower().replace("_", "-")[:3]):
            return t
    return "general"

def auto_stage(grade: int, diff: int) -> str:
    """根据 grade/diff 自动选择 stage。"""
    if grade <= 4 and diff <= 2:
        return "recognition"
    if grade <= 6 and diff <= 3:
        return "understanding"
    if grade <= 8 and diff <= 4:
        return "application"
    return "extension"

def default_sentences(word: str, cn: str, en: str):
    """生成默认的中英例句。"""
    s1_en = f"This is a {word}."
    s1_zh = f"这是一个{cn}。"
    s2_en = f"I know the word: {word}."
    s2_zh = f"我认识这个词：{cn}。"
    return [s1_en, s1_zh], [s2_en, s2_zh]

def build_entry(row):
    """
    从紧凑行构造完整 tuple。
    row 可以是：
      形式 A (最简): (word, grade, topic, diff, pos, cn, en, tip_zh)
      形式 B (标准): (word, grade, topic, diff, pos, cn, en, tip_zh, s1_en, s1_zh, s2_en, s2_zh)
    """
    if len(row) == 8:
        word, grade, topic, diff, pos, cn, en, tip = row
        s1, s2 = default_sentences(word, cn, en)
    elif len(row) == 12:
        word, grade, topic, diff, pos, cn, en, tip, s1_en, s1_zh, s2_en, s2_zh = row
        s1, s2 = [s1_en, s1_zh], [s2_en, s2_zh]
    else:
        raise ValueError(f"Unexpected row length: {len(row)}: {row}")

    uk, us = get_phonetic(word)
    grade = int(grade)
    diff = int(diff)
    stage = auto_stage(grade, diff)
    topic_clean = normalize_topic(topic)

    return (word, uk, us, pos, cn, en, s1, s2,
            grade, topic_clean, diff, stage, tip)

def build_entries(rows):
    """把多行紧凑数据转换为 tuple 列表。"""
    return [build_entry(r) for r in rows]

# 测试：可直接调用
if __name__ == "__main__":
    sample = [
        ("apple", 3, "food", 1, "noun", "苹果", "round fruit",
         "常用词",
         "I eat an apple.", "我吃一个苹果。",
         "This apple is red.", "这个苹果是红的。"),
    ]
    for e in build_entries(sample):
        print(e[:8], e[8:])
