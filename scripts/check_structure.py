import os

data_dir = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

files = [f for f in os.listdir(data_dir) if f.startswith("grade") and "part" in f and f.endswith(".ts")]
files.sort()

total_files = 0
total_words = 0
grade_stats = {}

for f in files:
    filepath = os.path.join(data_dir, f)
    with open(filepath, "r", encoding="utf-8") as fh:
        lines = fh.readlines()
    
    # Count mk( calls (word entries)
    word_count = 0
    for line in lines:
        if "mk('" in line or "  mk(" in line or "\tmk(" in line:
            word_count += 1
    
    # Extract grade
    grade = f.replace("grade", "").split("Words")[0]
    
    if grade not in grade_stats:
        grade_stats[grade] = {"files": 0, "words": 0}
    grade_stats[grade]["files"] += 1
    grade_stats[grade]["words"] += word_count
    
    total_files += 1
    total_words += word_count
    
    if word_count > 0:
        print(f"{f:<30} {len(lines)} lines, ~{word_count} words")

print("\n=== 按年级汇总 ===")
for g in sorted(grade_stats.keys()):
    print(f"  Grade {g}: {grade_stats[g]['files']} files, ~{grade_stats[g]['words']} words")

print(f"\n总计: {total_files} files, ~{total_words} words (已填充内容的部分)")
