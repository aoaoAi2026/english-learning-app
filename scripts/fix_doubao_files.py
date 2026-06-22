import os
import re
from pathlib import Path

data_dir = Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\services\data")

# 获取所有 grade*Words-part*.ts 文件
files = sorted(data_dir.glob("grade*Words-part*.ts"))

print(f"找到 {len(files)} 个文件")

for f in files:
    content = f.read_text(encoding="utf-8")
    
    original = content
    
    # 修复 1: 双花括号 {{ }} → 单花括号 { }
    # 但要注意模板字符串里的 ${{accent}} 应该是 ${accent}
    # import type {{ ... }} → import type { ... }
    content = content.replace("{{", "{").replace("}}", "}")
    
    # 修复 2: 移除零宽字符 U+200B (​)
    content = content.replace("\u200b", "")
    
    # 修复 3: mk (' → mk('  (移除多余空格)
    content = re.sub(r"mk\s+\(", "mk(", content)
    
    # 修复 4: 清理字符串中的多余空格（如 ' 父亲 ' → '父亲'）
    # 只清理中文释义里的前导/尾随空格
    # 找到 pattern like ' 中文 ', 但小心不要破坏正常内容
    # 更安全的方式：只在明显的中文释义字段中清理
    
    # 修复 5: 移除多行中可能残留的 ^M (换行符问题)
    content = content.replace("\r", "")
    
    if content != original:
        f.write_text(content, encoding="utf-8")
        print(f"✓ 已修复: {f.name}")
    else:
        print(f"○ 无变化: {f.name}")

print("\n修复完成！")
