import re, os

files = [
    'src/features/game-center/games/FlashCardGame.vue',
    'src/features/game-center/games/SpellingBeeGame.vue',
    'src/features/game-center/games/MatchingGame.vue',
    'src/features/game-center/games/GrammarMineGame.vue',
    'src/features/game-center/games/ListeningCatcherGame.vue',
    'src/features/game-center/games/DialogKingGame.vue',
    'src/features/game-center/games/SentencePuzzle.vue',
    'src/features/game-center/games/WordBattleGame.vue',
    'src/features/game-center/games/PronunciationAdventure.vue',
]

for fp in files:
    with open(fp, 'r', encoding='utf-8', errors='replace') as f:
        c = f.read()

    # Remove any bytes that got written as invalid replacement char
    # But before that, let's try to fix common patterns.

    # Fix 1: Math.round((X / Y) * 100  ->  Math.round((X / Y) * 100)
    # Fix 2: Math.round(((X / Y)) * 100)
    # Fix 3: recordStudy(Math.round(X / 60) -> recordStudy(Math.round(X / 60))
    # Fix 4: close parenthesis at end of obvious unclosed expressions
    # Fix 5: remove malformed M- encoded comments

    # Remove any lines that appear to be completely garbled ASCII representation of chinese
    new_lines = []
    for line in c.splitlines(keepends=False):
        stripped = line.strip()
        if stripped.startswith('//') and ('M-' in stripped or '\\u' in stripped or '\\xe' in stripped):
            continue
        new_lines.append(line)
    c = '\n'.join(new_lines) + '\n'

    with open(fp, 'w', encoding='utf-8') as f:
        f.write(c)

print("Cleaning done")
