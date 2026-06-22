import os
import re

data_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'services', 'data')

# 统计所有 .ts 文件里的单词数（通过 mk( 调用数）
results = []
for f in sorted(os.listdir(data_dir)):
    if not f.endswith('.ts'):
        continue
    filepath = os.path.join(data_dir, f)
    with open(filepath, 'r', encoding='utf-8') as fh:
        content = fh.read()

    # 用 mk( 计数（主方法）
    count_mk = len(re.findall(r'\bmk\(', content))
    # 对老文件（有对象字面量 id:）做备份计数
    count_obj = len(re.findall(r'^\s*\{[^}]*\bid\s*:', content, re.MULTILINE))
    count = max(count_mk, count_obj)

    # 文件行数
    line_count = content.count('\n') + 1

    results.append((f, count, line_count))

# 按单词数从大到小排序
results.sort(key=lambda x: -x[1])

print("=" * 70)
print(f"{'文件':<40} {'单词数':<10} {'行数':<10}")
print("=" * 70)

total_words = 0
total_lines = 0
for name, count, lines in results:
    print(f"{name:<40} {count:<10} {lines:<10}")
    total_words += count
    total_lines += lines

print("=" * 70)
print(f"{'总计':<40} {total_words:<10} {total_lines:<10}")
print(f"\n目标：4700 词")
print(f"当前：{total_words} 词")
print(f"缺口：{max(0, 4700 - total_words)} 词")
if total_words >= 4700:
    print(f"✅ 达标！（超过目标 {total_words - 4700} 词）")
else:
    print(f"⚠️  还差 {4700 - total_words} 词，继续加油！")

# 按年级汇总
grade_totals = {}
for name, count, lines in results:
    m = re.match(r'grade(\d+)', name)
    if m:
        g = int(m.group(1))
        grade_totals[g] = grade_totals.get(g, 0) + count

print(f"\n{'=' * 50}")
print(f"按年级汇总：")
print(f"{'=' * 50}")
for g in sorted(grade_totals.keys()):
    print(f"  G{g}: {grade_totals[g]} 词")
