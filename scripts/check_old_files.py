import os

data_dir = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

# Check old-style files (without -part)
old_files = []
for f in sorted(os.listdir(data_dir)):
    if f.startswith("grade") and f.endswith("Words.ts") and "part" not in f and "Expansion" not in f and "bundle" not in f:
        filepath = os.path.join(data_dir, f)
        with open(filepath, "r", encoding="utf-8") as fh:
            lines = fh.readlines()
        word_count = sum(1 for line in lines if "mk('" in line or "  mk(" in line or "\tmk(" in line)
        old_files.append((f, len(lines), word_count))

print("=== 旧格式文件（gradeXWords.ts）===")
for f, lines, words in old_files:
    print(f"  {f:<25} {lines} lines, ~{words} words")

# Also check grade3ExpansionWords
exp_file = os.path.join(data_dir, "grade3ExpansionWords.ts")
if os.path.exists(exp_file):
    with open(exp_file, "r", encoding="utf-8") as fh:
        lines = fh.readlines()
    word_count = sum(1 for line in lines if "mk('" in line or "  mk(" in line or "\tmk(" in line)
    print(f"  grade3ExpansionWords.ts     {len(lines)} lines, ~{word_count} words")

print("\n=== 说明 ===")
print("这些 gradeXWords.ts 文件和 gradeXWords-partN.ts 文件是两套结构")
print("可以选择：")
print("  1) 把 gradeXWords.ts 的内容拆分/合并到 gradeXWords-partN.ts 中")
print("  2) 然后删除或重命名 gradeXWords.ts 文件")
