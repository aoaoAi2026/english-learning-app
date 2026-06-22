import os

data_dir = r"e:\internal_safe\english-learning-app\english-learning-app\src\services\data"

for grade in range(1, 10):
    for part in range(1, 11):
        filename = f"grade{grade}Words-part{part}.ts"
        filepath = os.path.join(data_dir, filename)
        # 创建空文件
        with open(filepath, "w", encoding="utf-8") as f:
            pass
        print(f"Created: {filename}")

print(f"\nTotal: 90 files created in {data_dir}")
