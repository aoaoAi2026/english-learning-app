from pathlib import Path

data_dir = Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\services\data")
files = sorted(data_dir.glob("grade*Words-part*.ts"))

modified = 0

for f in files:
    content = f.read_text(encoding="utf-8")
    
    # 检查是否为空文件（只有框架，WORDS 数组中没有 mk( 调用）
    # 统计 export const WORDS = [ 和 ] 之间的 mk( 调用
    words_start = content.find("export const WORDS: WordEntry[] = [")
    if words_start == -1:
        continue
    
    # 检查 WORDS 数组部分是否有任何 mk( 调用
    words_section = content[words_start:]
    # 不算注释和函数声明里的
    # 简单判断：去掉注释后看是否有 mk( 作为函数调用
    # 更准确：检查 ] 前是否有非注释的 mk(
    bracket_pos = words_section.find("]")
    if bracket_pos == -1:
        continue
    
    words_content = words_section[:bracket_pos]
    # 去掉注释行
    words_lines = [l for l in words_content.split("\n") if not l.strip().startswith("//")]
    words_clean = "\n".join(words_lines)
    
    has_words = "mk(" in words_clean
    
    if not has_words:
        # 空文件，添加占位注释
        # 在 ] 前插入占位注释，说明需要让 AI 生成
        insert_pos = words_start + bracket_pos
        # 查找正确位置（在原 content 中的位置）
        real_bracket = content.find("]", words_start)
        if real_bracket != -1:
            placeholder = "\n  // ⚠️ 待补充：请复制提示词让豆包/DeepSeek 生成单词数据后粘贴到这里\n"
            content = content[:real_bracket] + placeholder + content[real_bracket:]
            f.write_text(content, encoding="utf-8")
            modified += 1
            print(f"✓ 添加占位: {f.name}")

print(f"\n共处理 {modified} 个空文件")
