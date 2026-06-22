const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src/utils/emojiMapper.ts');
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

let exactStart = -1;
let exactEnd = -1;

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('const EMOJI_EXACT')) {
        exactStart = i;
    }
    if (exactStart >= 0 && i > exactStart) {
        const trimmed = lines[i].trim();
        if ((trimmed === '}' || trimmed.startsWith('};')) && i + 1 < lines.length && lines[i+1].includes('EMOJI_KEYWORDS')) {
            exactEnd = i;
            break;
        }
        if (trimmed.startsWith('const EMOJI_KEYWORDS')) {
            exactEnd = i - 1;
            break;
        }
    }
}

if (exactStart < 0 || exactEnd < 0) {
    console.error('无法定位 EMOJI_EXACT 区块', exactStart, exactEnd);
    process.exit(1);
}

console.log('EMOJI_EXACT 在第', exactStart+1, '行到第', exactEnd+1, '行');

const body = lines.slice(exactStart, exactEnd + 1).join('\n');

const map = new Map();
const regex = /['"]?([a-zA-Z][\w-]*)['"]?\s*:\s*['"]([^'"]+)['"](\s*,)?/g;
let m;
while ((m = regex.exec(body)) !== null) {
    const key = m[1].toLowerCase();
    if (!map.has(key)) {
        map.set(key, m[2]);
    }
}

// 带特殊字符的 key（带单引号）
const regex2 = /'([a-z][\w-]*)'\s*:\s*'([^']+)'/g;
while ((m = regex2.exec(body)) !== null) {
    const key = m[1].toLowerCase();
    if (!map.has(key)) {
        map.set(key, m[2]);
    }
}

console.log('提取到', map.size, '个去重条目');

const newExactLines = [];
newExactLines.push('const EMOJI_EXACT: Record<string, string> = {};');
newExactLines.push('(() => {');
newExactLines.push('  const m = EMOJI_EXACT;');

const sortedKeys = Array.from(map.keys()).sort();
for (const key of sortedKeys) {
    newExactLines.push("  m['" + key + "'] = '" + map.get(key) + "';");
}
newExactLines.push('})();');

const before = lines.slice(0, exactStart).join('\n');
const after = lines.slice(exactEnd + 1).join('\n');
const newContent = before + '\n' + newExactLines.join('\n') + '\n\n' + after;

fs.writeFileSync(filePath, newContent, 'utf-8');

console.log('✅ emojiMapper.ts 已重写');
console.log('文件总行数:', newContent.split('\n').length);
