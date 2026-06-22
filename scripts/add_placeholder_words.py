from pathlib import Path
import re

data_dir = Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\services\data")
files = sorted(data_dir.glob("grade*Words-part*.ts"))

modified = 0

for f in files:
    content = f.read_text(encoding="utf-8")
    
    # 检查是否为空文件
    words_start = content.find("export const WORDS: WordEntry[] = [")
    if words_start == -1:
        continue
    
    bracket_pos = content.find("]", words_start)
    if bracket_pos == -1:
        continue
    
    words_content = content[words_start:bracket_pos]
    
    # 去掉注释行后看是否有 mk( 调用
    words_lines = [l for l in words_content.split("\n") if not l.strip().startswith("//")]
    words_clean = "\n".join(words_lines)
    
    has_words = "mk(" in words_clean
    
    if not has_words:
        # 从文件名解析年级
        m = re.search(r"grade(\d+)Words-part(\d+)", f.name)
        grade = int(m.group(1)) if m else 1
        part = int(m.group(2)) if m else 1
        
        # 难度和频次根据年级调整
        if grade <= 3:
            diff = 1
            freq = "high"
        elif grade <= 6:
            diff = 2
            freq = "medium"
        else:
            diff = 4
            freq = "medium"
        
        placeholder = f"\n  // ⚠️ 待补充：请复制 scripts/ 目录下的提示词让豆包/DeepSeek 生成单词后粘贴到这里\n  mk('g{grade}-placeholder-{part:02d}','placeholder','/ˈpleɪshəʊldə/','/ˈpleɪshoʊldər/','noun',' 占位符 ','a temporary substitute',\n  ['This is a placeholder.',' 这是一个占位符。'],\n  ['Replace with real words.',' 替换为实际单词。'],\n  {grade},'placeholder',{diff},'recognition',' 占位单词，等待补充。',['p','h'],'{freq}',['as a placeholder']),\n"
        
        content = content[:bracket_pos] + placeholder + content[bracket_pos:]
        f.write_text(content, encoding="utf-8")
        modified += 1
        print(f"✓ 添加占位: {f.name}")

print(f"\n共处理 {modified} 个空文件")
