import os

data_dir = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

# 删除 G7/G8/G9 原有的 10个 part 文件
for grade in [7, 8, 9]:
    for part in range(1, 11):
        filepath = os.path.join(data_dir, f"grade{grade}Words-part{part}.ts")
        if os.path.exists(filepath):
            os.remove(filepath)
            print(f"Deleted: grade{grade}Words-part{part}.ts")

# 创建 G7/G8/G9 新的 15个 part 文件
for grade in [7, 8, 9]:
    for part in range(1, 16):
        filepath = os.path.join(data_dir, f"grade{grade}Words-part{part}.ts")
        with open(filepath, "w", encoding="utf-8") as f:
            pass
        print(f"Created: grade{grade}Words-part{part}.ts")

print("\n完成！G7/G8/G9 现在各15个 part 文件")
