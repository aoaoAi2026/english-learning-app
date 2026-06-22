import re, os

base = 'src/services/data'
all_words = []
for fname in sorted(os.listdir(base)):
    if 'Words-part' not in fname:
        continue
    with open(os.path.join(base, fname), encoding='utf-8') as f:
        content = f.read()
    # 提取 mk('id', 'word', ...) 中的第二个参数
    matches = re.findall(r"mk\(\s*'([^']+)'\s*,\s*'([^']+)'", content)
    for id_part, word in matches:
        all_words.append(word.lower())

uniq_words = sorted(set(all_words))
print(f'Total unique words: {len(uniq_words)}')
print('\nFirst 60:')
for w in uniq_words[:60]:
    print(f'  {w}')
print('\nSample from middle:')
mid = len(uniq_words)//2
for w in uniq_words[mid:mid+60]:
    print(f'  {w}')
