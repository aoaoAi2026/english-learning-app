// 读取 emojiMapper.ts，找出所有重复属性，并生成清理后的版本
import * as fs from 'fs'
import * as path from 'path'

const filePath = path.join(process.cwd(), 'src/utils/emojiMapper.ts')
const content = fs.readFileSync(filePath, 'utf-8')

// 找到 const EMOJI_EXACT 开始位置
const exactStart = content.indexOf('const EMOJI_EXACT')
const exactBrace = content.indexOf('{', exactStart)

// 找到 EMOJI_EXACT 结束的 }（下一个顶级 const 之前的 }）
const nextConst = content.indexOf('const EMOJI_KEYWORDS', exactStart)
// 反向找到 }
const exactEnd = content.lastIndexOf('}', nextConst)

// 提取 EMOJI_EXACT 的内容（去掉首尾 { }）
const body = content.substring(exactBrace + 1, exactEnd).trim()

// 解析每一行的 key
// 匹配格式: 'word': 'emoji', 或 word: 'emoji',
const lineRegex = /^\s*(?:'([^']+)'|"([^"]+)"|([a-zA-Z_][\w-]*))\s*:\s*'([^']+)'\s*,?\s*$/

const lines = body.split('\n')
const seenKeys = new Set<string>()
const newLines: string[] = []
let removedCount = 0

// 同时保留注释和空行
for (const line of lines) {
  const trimmed = line.trim()
  // 空行或纯注释行直接保留
  if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*')) {
    newLines.push(line)
    continue
  }

  const match = trimmed.match(lineRegex)
  if (match) {
    const key = match[1] || match[2] || match[3]
    const lowerKey = key.toLowerCase()
    if (seenKeys.has(lowerKey)) {
      // 跳过重复的 key
      removedCount++
      continue
    }
    seenKeys.add(lowerKey)
    newLines.push(line)
  } else {
    // 无法解析，保留原样
    newLines.push(line)
  }
}

// 重新构建文件
const beforeBlock = content.substring(0, exactBrace + 1)
const afterBlock = content.substring(exactEnd)
const newBody = newLines.join('\n')

const newContent = beforeBlock + '\n' + newBody + '\n' + afterBlock

fs.writeFileSync(filePath, newContent, 'utf-8')

console.log(`已移除 ${removedCount} 个重复的 emoji 映射条目`)
console.log(`剩余唯一条目: ${seenKeys.size}`)

// 二次验证：检查是否还有重复
const verifyContent = fs.readFileSync(filePath, 'utf-8')
const verifyStart = verifyContent.indexOf('const EMOJI_EXACT')
const verifyBrace = verifyContent.indexOf('{', verifyStart)
const verifyNext = verifyContent.indexOf('const EMOJI_KEYWORDS', verifyStart)
const verifyEnd = verifyContent.lastIndexOf('}', verifyNext)
const verifyBody = verifyContent.substring(verifyBrace + 1, verifyEnd)

const verifySeen = new Set<string>()
let remainingDups = 0
for (const vline of verifyBody.split('\n')) {
  const vt = vline.trim()
  if (!vt || vt.startsWith('//') || vt.startsWith('/*')) continue
  const vm = vt.match(lineRegex)
  if (vm) {
    const key = (vm[1] || vm[2] || vm[3]).toLowerCase()
    if (verifySeen.has(key)) remainingDups++
    verifySeen.add(key)
  }
}
console.log(`剩余重复: ${remainingDups}`)
