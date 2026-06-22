from pathlib import Path

data_dir = Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\services\data")
files = sorted(data_dir.glob("grade*Words-part*.ts"))

total_words = 0
empty_files = []
non_empty_files = []

for f in files:
    content = f.read_text(encoding="utf-8")
    
    # 统计 mk( 调用次数
    count = content.count("mk(") - 1  # 减去函数声明本身的"function mk("
    
    if count <= 0:
        empty_files.append(f.name)
    else:
        non_empty_files.append((f.name, count))
        total_words += count

print(f"=== 统计结果 ===")
print(f"非空文件数: {len(non_empty_files)}")
print(f"空文件数: {len(empty_files)}")
print(f"总单词数: {total_words}")
print()

if empty_files:
    print(f"=== 空文件列表 ===")
    for name in empty_files:
        print(f"  {name}")
print()

if non_empty_files:
    print(f"=== 有数据的文件 ===")
    for name, count in non_empty_files:
        print(f"  {name}: {count} 个单词")
