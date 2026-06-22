import re, os

base = 'src/services/data'
for fname in sorted(os.listdir(base)):
    if '-part' not in fname or not fname.startswith('grade'):
        continue
    g = re.search(r'grade(\d+)', fname)
    if not g or g.group(1) not in ('1', '2'):
        continue
    with open(os.path.join(base, fname), encoding='utf-8') as f:
        content = f.read()
    # Count mk() calls that are not commented out
    lines = content.split('\n')
    count = 0
    for line in lines:
        stripped = line.strip()
        if stripped.startswith('//'):
            continue
        count += len(re.findall(r'\bmk\(', line))
    print(f'{fname}: {count} words')
