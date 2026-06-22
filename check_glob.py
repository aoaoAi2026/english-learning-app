import re, os

base = 'src/services/data'
all_files = sorted(os.listdir(base))

matched = []
not_matched = []

glob_pattern = re.compile(r'grade.+?Words.+\.ts$')

for f in all_files:
    if glob_pattern.match(f):
        matched.append(f)
    else:
        not_matched.append(f)

print(f"Glob matched ({len(matched)} files):")
for f in matched:
    print(f"  {f}")

print(f"\nGlob NOT matched ({len(not_matched)} files):")
for f in not_matched:
    print(f"  {f}")

# Check if grade1Words-part*.ts are in the matched list
g1 = [f for f in matched if 'grade1' in f and '-part' in f]
g2 = [f for f in matched if 'grade2' in f and '-part' in f]
print(f"\ngrade1Words-part*.ts found: {len(g1)} files")
print(f"grade2Words-part*.ts found: {len(g2)} files")
