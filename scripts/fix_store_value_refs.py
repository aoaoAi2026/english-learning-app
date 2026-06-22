from pathlib import Path

files_to_fix = [
    Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\features\vocabulary\VocabularyPage.vue"),
    Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\features\vocabulary\WordDetailPage.vue"),
    Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\features\parent-academy\ParentAcademyPage.vue"),
]

total_changes = 0

for f in files_to_fix:
    content = f.read_text(encoding="utf-8")
    original = content
    
    # 1. vocabStore.words.value -> vocabStore.words
    content = content.replace("vocabStore.words.value", "vocabStore.words")
    
    # 2. vocabularyStore.words.value -> vocabularyStore.words
    content = content.replace("vocabularyStore.words.value", "vocabularyStore.words")
    
    if content != original:
        diff_count = original.count(".words.value")
        total_changes += diff_count
        f.write_text(content, encoding="utf-8")
        print(f"✓ 修复 {f.name}: 替换了 {diff_count} 处 .words.value")
    else:
        print(f"○ 无变化: {f.name}")

print(f"\n总计: {total_changes} 处修复")
