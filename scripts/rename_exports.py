import os
import re

data_dir = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

# 找出所有老数据文件
targets = [
    "advancedWords.ts",
    "colorNumberWords.ts",
    "cultureWords.ts",
    "dailyWords.ts",
    "environmentWords.ts",
    "familyWords.ts",
    "foodWords.ts",
    "healthWords.ts",
    "hobbyWords.ts",
    "schoolWords.ts",
    "techWords.ts",
    "travelWords.ts",
    "weatherWords.ts",
    "vocabulary_bundle_A.ts",
    "grade3ExpansionWords.ts",
    "grade1Words.ts",
    "grade2Words.ts",
    "grade3Words.ts",
    "grade4Words.ts",
    "grade5Words.ts",
    "grade6Words.ts",
    "grade7Words.ts",
    "grade8Words.ts",
    "grade9Words.ts",
]

pattern = re.compile(r"^export\s+const\s+([A-Z_][A-Z0-9_]*)\s*:\s*WordEntry\[\]\s*=")

for name in targets:
    filepath = os.path.join(data_dir, name)
    if not os.path.exists(filepath):
        print(f"[SKIP] {name} (does not exist)")
        continue
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    # 找到类似 "export const ADVANCED_WORDS: WordEntry[] =" 这一行
    m = pattern.search(content)
    if m:
        old_name = m.group(1)
        if old_name == "WORDS":
            print(f"[OK]   {name} (already WORDS)")
            continue
        # 替换第一个匹配为 WORDS
        new_content = content.replace(
            f"export const {old_name}: WordEntry[] =",
            "export const WORDS: WordEntry[] =",
            1,
        )
        if new_content != content:
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"[FIX]  {name}: {old_name} -> WORDS")
        else:
            print(f"[WARN] {name}: no change")
    else:
        print(f"[WARN] {name}: no export found")

print("\n全部完成。所有老数据文件的数组导出名已统一为 WORDS")
