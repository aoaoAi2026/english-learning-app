"""_pack_tools.py - 词汇 pack 通用工具 v2"""
from __future__ import annotations

# 常见词直接硬编码音标（优先从已存在的文件模式推导，这里保持一致性）
DIRECT = {
    # family/pack01 常见
    "father": "/ˈfɑːðə/", "dad": "/dæd/", "mother": "/ˈmʌðə/", "mom": "/mɒm/",
    "parent": "/ˈpeərənt/", "brother": "/ˈbrʌðə/", "sister": "/ˈsɪstə/", "sibling": "/ˈsɪblɪŋ/",
    "son": "/sʌn/", "daughter": "/ˈdɔːtə/", "child": "/tʃaɪld/", "baby": "/ˈbeɪbi/",
    "toddler": "/ˈtɒdlə/", "infant": "/ˈɪnfənt/", "teenager": "/ˈtiːneɪdʒə/", "adult": "/ˈædʌlt/",
    "grown-up": "/ɡrəʊn ʌp/", "elder": "/ˈeldə/", "ancestor": "/ˈænsestə/",
    "grandfather": "/ˈɡrænfɑːðə/", "grandpa": "/ˈɡrænpɑː/", "grandmother": "/ˈɡrænmʌðə/",
    "grandma": "/ˈɡrænmɑː/", "grandparent": "/ˈɡrænpeərənt/", "grandchild": "/ˈɡræntʃaɪld/",
    "grandson": "/ˈɡrænsʌn/", "granddaughter": "/ˈɡrændɔːtə/", "uncle": "/ˈʌŋkl/",
    "aunt": "/ɑːnt/", "cousin": "/ˈkʌzn/", "nephew": "/ˈnefjuː/", "niece": "/niːs/",
    "in-law": "/ɪn lɔː/", "husband": "/ˈhʌzbənd/", "wife": "/waɪf/", "spouse": "/spaʊs/",
    "partner": "/ˈpɑːtnə/", "fiancé": "/fiˈɒnseɪ/", "fiancée": "/fiˈɒnseɪ/",
    "marriage": "/ˈmærɪdʒ/", "wedding": "/ˈwedɪŋ/", "bride": "/braɪd/", "groom": "/ɡruːm/",
    "bridesmaid": "/ˈbraɪdzmeɪd/", "honeymoon": "/ˈhʌnimuːn/", "engagement": "/ɪnˈɡeɪdʒmənt/",
    "anniversary": "/ˌænɪˈvɜːsəri/", "divorce": "/dɪˈvɔːs/", "widow": "/ˈwɪdəʊ/",
    "widower": "/ˈwɪdəʊə/", "orphan": "/ˈɔːfn/", "adopt": "/əˈdɒpt/",
    "adoption": "/əˈdɒpʃn/", "guardian": "/ˈɡɑːdiən/", "caregiver": "/ˈkeəɡɪvə/",
    "single parent": "/ˈsɪŋgl ˈpeərənt/", "parenthood": "/ˈpeərəntʊd/",
    "childhood": "/ˈtʃaɪldhʊd/", "motherhood": "/ˈmʌðəhʊd/", "fatherhood": "/ˈfɑːðəhʊd/",
    "sibling rivalry": "/ˈsɪblɪŋ ˈraɪvəlri/", "family tree": "/ˈfæməli triː/",
    "family photo": "/ˈfæməli ˈfəʊtəʊ/", "relative": "/ˈrelətɪv/", "relation": "/rɪˈleɪʃn/",
    "next of kin": "/nekst əv kɪn/", "kin": "/kɪn/", "clan": "/klæn/",
    "tribe": "/traɪb/", "lineage": "/ˈlɪniɪdʒ/", "ancestry": "/ˈænsestri/",
    "descendant": "/dɪˈsendənt/", "descend": "/dɪˈsend/", "heritage": "/ˈherɪtɪdʒ/",
    "inherit": "/ɪnˈherɪt/", "inheritance": "/ɪnˈherɪtəns/", "genealogy": "/ˌdʒiːniˈælədʒi/",
    "gene": "/dʒiːn/", "dna": "/ˌdiː en ˈeɪ/", "birth": "/bɜːθ/",
    "birthday": "/ˈbɜːθdeɪ/", "newborn": "/ˈnjuːbɔːn/", "pregnancy": "/ˈpreɡnənsi/",
    "pregnant": "/ˈpreɡnənt/", "baby shower": "/ˈbeɪbi ˈʃaʊə/",
    "christening": "/ˈkrɪsnɪŋ/", "reunion": "/ˌriːˈjuːniən/",
    "household": "/ˈhaʊshəʊld/", "housework": "/ˈhaʊswɜːk/", "chore": "/tʃɔː/",
    "homework": "/ˈhəʊmwɜːk/",
    # food 常用
    "rice": "/raɪs/", "noodle": "/ˈnuːdl/", "bread": "/bred/", "toast": "/təʊst/",
    "sandwich": "/ˈsænwɪtʃ/", "bun": "/bʌn/", "loaf": "/ləʊf/", "bagel": "/ˈbeɪɡl/",
    "pasta": "/ˈpæstə/", "spaghetti": "/spəˈɡeti/", "soup": "/suːp/", "stew": "/stjuː/",
    "porridge": "/ˈpɒrɪdʒ/", "oat": "/əʊt/", "cereal": "/ˈsɪəriəl/", "corn": "/kɔːn/",
    "maize": "/meɪz/", "wheat": "/wiːt/", "barley": "/ˈbɑːli/", "rye": "/raɪ/",
    "grain": "/ɡreɪn/", "flour": "/ˈflaʊə/", "meal": "/miːl/", "oatmeal": "/ˈəʊtmiːl/",
    "meat": "/miːt/", "beef": "/biːf/", "pork": "/pɔːk/", "bacon": "/ˈbeɪkən/",
    "sausage": "/ˈsɒsɪdʒ/", "ham": "/hæm/", "chicken": "/ˈtʃɪkɪn/", "turkey": "/ˈtɜːki/",
    "lamb": "/læm/", "mutton": "/ˈmʌtn/", "veal": "/viːl/", "fish": "/fɪʃ/",
    "salmon": "/ˈsæmən/", "tuna": "/ˈtjuːnə/", "shrimp": "/ʃrɪmp/", "prawn": "/prɔːn/",
    "lobster": "/ˈlɒbstə/", "crab": "/kræb/", "oyster": "/ˈɔɪstə/", "squid": "/skwɪd/",
    "egg": "/eɡ/", "yolk": "/jəʊk/", "white": "/waɪt/", "milk": "/mɪlk/",
    "cream": "/kriːm/", "butter": "/ˈbʌtə/", "cheese": "/tʃiːz/", "yogurt": "/ˈjəʊɡət/",
    "tomato": "/təˈmɑːtəʊ/", "potato": "/pəˈteɪtəʊ/", "carrot": "/ˈkærət/",
    "onion": "/ˈʌnjən/", "garlic": "/ˈɡɑːlɪk/", "ginger": "/ˈdʒɪndʒə/",
    "pepper": "/ˈpepə/", "cucumber": "/ˈkjuːkʌmbə/", "lettuce": "/ˈletɪs/",
    "salad": "/ˈsæləd/", "spinach": "/ˈspɪnɪtʃ/", "cabbage": "/ˈkæbɪdʒ/",
    "cauliflower": "/ˈkɒliflaʊə/", "broccoli": "/ˈbrɒkəli/", "celery": "/ˈseləri/",
    "asparagus": "/əˈspærəɡəs/", "mushroom": "/ˈmʌʃruːm/", "pea": "/piː/", "bean": "/biːn/",
    "lentil": "/ˈlentl/", "chickpea": "/ˈtʃɪkpiː/", "soybean": "/ˈsɔɪbiːn/",
    "tofu": "/ˈtəʊfuː/", "beet": "/biːt/", "leek": "/liːk/", "radish": "/ˈrædɪʃ/",
    "turnip": "/ˈtɜːnɪp/", "pumpkin": "/ˈpʌmpkɪn/", "squash": "/skwɒʃ/",
    "olive": "/ˈɒlɪv/", "fruit": "/fruːt/", "apple": "/ˈæpl/", "pear": "/peə/",
    "peach": "/piːtʃ/", "plum": "/plʌm/", "cherry": "/ˈtʃeri/", "berry": "/ˈberi/",
    "strawberry": "/ˈstrɔːbəri/", "raspberry": "/ˈrɑːzbəri/", "blueberry": "/ˈbluːbəri/",
    "grape": "/ɡreɪp/", "raisin": "/ˈreɪzn/", "banana": "/bəˈnɑːnə/",
    "orange": "/ˈɒrɪndʒ/", "lemon": "/ˈlemən/", "lime": "/laɪm/",
    "pineapple": "/ˈpaɪnæpl/", "mango": "/ˈmæŋɡəʊ/", "melon": "/ˈmelən/",
    "watermelon": "/ˈwɔːtəmelən/", "coconut": "/ˈkəʊkənʌt/", "date": "/deɪt/",
    "fig": "/fɪɡ/", "kiwi": "/ˈkiːwi/", "nut": "/nʌt/", "peanut": "/ˈpiːnʌt/",
    "almond": "/ˈɑːmənd/", "walnut": "/ˈwɔːlnʌt/", "cashew": "/ˈkæʃuː/", "seed": "/siːd/",
    "water": "/ˈwɔːtə/", "juice": "/dʒuːs/", "tea": "/tiː/", "coffee": "/ˈkɒfi/",
    "soda": "/ˈsəʊdə/", "cola": "/ˈkəʊlə/", "sugar": "/ˈʃʊɡə/", "salt": "/sɔːlt/",
    "oil": "/ɔɪl/", "honey": "/ˈhʌni/", "jam": "/dʒæm/", "chocolate": "/ˈtʃɒklət/",
    "candy": "/ˈkændi/", "cookie": "/ˈkʊki/", "cake": "/keɪk/", "pie": "/paɪ/",
    "ice cream": "/aɪs kriːm/", "pudding": "/ˈpʊdɪŋ/", "dessert": "/dɪˈzɜːt/",
    "cook": "/kʊk/", "bake": "/beɪk/", "boil": "/bɔɪl/", "fry": "/fraɪ/",
    "grill": "/ɡrɪl/", "roast": "/rəʊst/", "steam": "/stiːm/", "stir": "/stɜː/",
    "toast": "/təʊst/", "sauce": "/sɔːs/", "vinegar": "/ˈvɪnɪɡə/",
    "sweet": "/swiːt/", "sour": "/ˈsaʊə/", "salty": "/ˈsɔːlti/", "spicy": "/ˈspaɪsi/",
    "bitter": "/ˈbɪtə/", "fresh": "/freʃ/", "raw": "/rɔː/", "ripe": "/raɪp/",
    "crispy": "/ˈkrɪspi/", "creamy": "/ˈkriːmi/", "tender": "/ˈtendə/",
    "frozen": "/ˈfrəʊzn/",
}


def _heuristic_uk(word: str) -> str:
    """简化版：如果单词不在 DIRECT 中，就用规则推一个简单音标。"""
    w = word.lower().strip()
    if w in DIRECT:
        return DIRECT[w]
    # 复合词处理
    if " " in w or "-" in w:
        parts = w.replace("-", " ").split()
        return "/" + " ".join(_heuristic_uk(p).strip("/") for p in parts) + "/"
    # 前缀
    out = []
    i = 0
    # 为整个单词添加重音符号（短词不添加）
    syl_start = 0
    # 简单：用 CVC 规则拼
    v_map_short = {"a": "æ", "e": "e", "i": "ɪ", "o": "ɒ", "u": "ʌ"}
    v_map_long = {"a": "eɪ", "e": "iː", "i": "aɪ", "o": "əʊ", "u": "juː"}
    has_magic_e = w.endswith("e") and len(w) >= 4 and w[-2] not in "aeiou"
    stressed_added = False
    segments = []
    i = 0
    while i < len(w):
        c = w[i]
        if c in "aeiou":
            # 扫元音群
            j = i
            while j < len(w) and w[j] in "aeiou":
                j += 1
            group = w[i:j]
            # magic e -> 长元音；或元音在词中闭音节 -> 短
            if has_magic_e and j == len(w) - 1:
                sound = v_map_long.get(group[0], group)
            elif group == "ai" or group == "ay":
                sound = "eɪ"
            elif group == "ea":
                sound = "iː"
            elif group == "ee":
                sound = "iː"
            elif group == "oa":
                sound = "əʊ"
            elif group == "oo":
                sound = "uː"
            elif group == "ou":
                sound = "aʊ"
            elif group == "ow":
                sound = "aʊ"
            elif group == "oi" or group == "oy":
                sound = "ɔɪ"
            elif group == "ie":
                sound = "aɪ"
            elif group == "igh":
                sound = "aɪ"
            elif group == "au" or group == "aw":
                sound = "ɔː"
            else:
                # 单元音
                if j < len(w) - int(has_magic_e):
                    sound = v_map_short.get(group[0], group[0])
                else:
                    sound = v_map_long.get(group[0], group[0])
            # r 音
            if j < len(w) and w[j] == "r":
                # 变为 r 化元音
                sound = {"a": "ɑː", "e": "ɜː", "i": "ɜː", "o": "ɔː", "u": "ɜː"}.get(group[0], sound + "r")
                j += 1
            segments.append(sound)
            i = j
        elif c == "c":
            segments.append("s" if i + 1 < len(w) and w[i + 1] in "eiy" else "k")
            i += 1
        elif c == "g":
            segments.append("dʒ" if i + 1 < len(w) and w[i + 1] in "eiy" else "ɡ")
            i += 1
        elif c == "j":
            segments.append("dʒ")
            i += 1
        elif c == "q":
            segments.append("kw")
            i += 1
        elif c == "x":
            segments.append("ks")
            i += 1
        elif c == "y":
            if i == 0:
                segments.append("j")
            elif i == len(w) - 1:
                segments.append("i" if len(w) > 3 else "aɪ")
            else:
                segments.append("aɪ")
            i += 1
        elif c == "th":
            segments.append("θ")
            i += 2
        elif c == "t" and i + 2 < len(w) and w[i + 1] == "i" and w[i + 2] in "oa":
            segments.append("ʃ")
            i += 3
        elif c == "s" and i + 2 < len(w) and w[i + 1] == "s":
            segments.append("s")
            i += 2
        elif c == "sh":
            segments.append("ʃ")
            i += 2
        elif c == "ch":
            segments.append("tʃ")
            i += 2
        elif c == "ph":
            segments.append("f")
            i += 2
        elif c == "wh":
            segments.append("w")
            i += 2
        elif c == "kn":
            segments.append("n")
            i += 2
        elif c == "ng":
            segments.append("ŋ")
            i += 2
        else:
            segments.append(c)
            i += 1
    # 后缀特殊处理
    if w.endswith("tion"):
        segments = segments[:-1] if segments else []
        segments.append("ʃən")
    if w.endswith("able") or w.endswith("ible"):
        segments = segments[:-1] if segments else []
        segments.append("əbl")
    # 重音：放在第一个元音段之前
    vowel_idx = next((idx for idx, s in enumerate(segments) if any(c in "ɑæɒʌɪiːɜəɔuːeɪaɪaʊɔɪəʊjuː" for c in s)), -1)
    if vowel_idx >= 0 and len(segments) > 2:
        segments.insert(vowel_idx, "ˈ")
    return "/" + "".join(segments) + "/"


def _derive_us(uk: str, word: str) -> str:
    """英式->美式简单变体"""
    if not uk:
        return uk
    us = uk
    us = us.replace("/ɜː/", "/ɜːr/").replace("/ɔː/", "/ɔːr/").replace("/ɑː/", "/ær/")
    if us.endswith("/ə/"):
        us = us[:-2] + "ər/"
    if "/ə/" in us and "r" in word.lower():
        us = us.replace("/ə/", "/ər/", 1)
    return us


def _phonetic_difficulty(uk: str, word: str) -> list:
    out = []
    if "θ" in uk or "ð" in uk:
        out.append("th")
    if "ʃ" in uk:
        out.append("sh")
    if "tʃ" in uk or "ch" in word.lower():
        out.append("ch")
    if "dʒ" in uk:
        out.append("j/dʒ")
    if "ŋ" in uk:
        out.append("ng")
    if "r" in word.lower():
        out.append("r")
    if "aɪ" in uk or "eɪ" in uk or "aʊ" in uk or "ɔɪ" in uk or "əʊ" in uk:
        out.append("diphthong")
    uniq = []
    for it in out:
        if it not in uniq:
            uniq.append(it)
    return uniq[:4]


def build_entries(raw_rows, topic: str) -> list:
    out = []
    for row in raw_rows:
        if len(row) < 10:
            continue
        (word, grade, pos, cn, en, s1_en, s1_zh, s2_en, s2_zh, tip) = row[0:10]
        if grade <= 4:
            diff = 1
        elif grade <= 6:
            diff = 2
        elif grade <= 8:
            diff = 3
        else:
            diff = 4
        if grade <= 4:
            stage = "recognition"
        elif grade <= 7:
            stage = "application"
        else:
            stage = "understanding"
        uk = _heuristic_uk(word)
        us = _derive_us(uk, word)
        pd = _phonetic_difficulty(uk, word)
        out.append((word, uk, us, pos, cn, en,
                    [s1_en, s1_zh], [s2_en, s2_zh],
                    grade, topic, diff, stage, tip,
                    pd, "medium", []))
    return out
