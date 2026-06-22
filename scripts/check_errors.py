from pathlib import Path
import re

data_dir = Path(r"E:\internal_safe\english-learning-app\english-learning-app\src\services\data")
files = sorted(data_dir.glob("grade*Words-part*.ts"))

fixed = 0
for f in files:
    content = f.read_text(encoding="utf-8")
    
    # 检查是否有语法错误特征：
    # 1. "] = [" 出现在奇怪位置（grade9 的问题）
    # 2. "export const WORDS: WordEntry[" 后面直接跟内容（缺 "] = ["）
    has_error = False
    
    # 检查特征 1：寻找类似 "] = [\n  // 👉 在下面粘贴"
    if "] = [" in content and "export const WORDS: WordEntry[] = [" in content:
        # 正常文件应该只有一个 "export const WORDS: WordEntry[] = ["
        # 如果还有额外的 "] = [" 说明有问题
        pass
    
    # 更直接的方法：查找 "WordEntry[" 后不是 "] =" 的情况
    m = re.search(r"WordEntry\[([^\]]*)\n", content)
    if m and m.group(1).strip():  # 在 WordEntry[ 和换行之间有内容
        has_error = True
        print(f"⚠️ 发现语法错误: {f.name}")
    
    # 同时检查是否有真实单词（除了 placeholder 之外的 mk 调用）
    # 查找所有 mk('gX-... 中不含 'placeholder' 的
    real_words = re.findall(r"mk\('g\d+-(?!placeholder)", content)
    
    if has_error and not real_words:
        # 这些文件需要重建
        fixed += 1

print(f"\n需要修复的文件: {fixed}")
