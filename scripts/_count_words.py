import re, os
DATA = '/workspace/english-learning-app/src/services/data'
words = set()
for root, dirs, files in os.walk(DATA):
    for f in files:
        if f.endswith('.ts'):
            p = os.path.join(root, f)
            with open(p, encoding='utf-8') as fh:
                c = fh.read()
            for m in re.finditer(r"mk\s*\(\s*['\"]([^'\"]+)['\"],\s*['\"]([^'\"]+)['\"]", c):
                words.add(m.group(2).strip().lower())
            for m in re.finditer(r"word:\s*['\"]([^'\"]+)['\"]", c):
                words.add(m.group(1).strip().lower())
print('total unique words in data:', len(words))
with open('/workspace/english-learning-app/scripts/_existing_words.txt', 'w', encoding='utf-8') as fh:
    for w in sorted(words):
        fh.write(w + '\n')
