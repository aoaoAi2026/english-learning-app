# 任务：更新 wordService.ts - 导入所有新增单词文件

## 文件路径
`e:\internal_safe\english-learning-app\english-learning-app\src\services\wordService.ts`

## 当前导入（供参考）
```typescript
import { FAMILY_WORDS } from './data/familyWords'
import { DAILY_WORDS } from './data/dailyWords'
import { COLOR_NUMBER_WORDS } from './data/colorNumberWords'
import { SCHOOL_WORDS } from './data/schoolWords'
import { FOOD_WORDS } from './data/foodWords'
import { WEATHER_WORDS } from './data/weatherWords'
import { HOBBY_WORDS } from './data/hobbyWords'
import { TRAVEL_WORDS } from './data/travelWords'
import { HEALTH_WORDS } from './data/healthWords'
import { TECH_WORDS } from './data/techWords'
import { ENVIRONMENT_WORDS } from './data/environmentWords'
import { CULTURE_WORDS } from './data/cultureWords'
import { GRADE8_WORDS } from './data/grade8Words'
import { GRADE9_WORDS } from './data/grade9Words'
import { ADVANCED_WORDS } from './data/advancedWords'
import { GRADE3_EXPANSION_WORDS } from './data/grade3ExpansionWords'
import { VOCABULARY_BUNDLE_A } from './data/vocabulary_bundle_A'
```

## 需要添加的导入（新增文件）

### 四年级
```typescript
import { GRADE4_WORDS } from './data/grade4Words'
import { GRADE4_WORDS as GRADE4_WORDS_P2 } from './data/grade4Words-part2'
```

### 五年级
```typescript
import { GRADE5_WORDS } from './data/grade5Words'
import { GRADE5_WORDS as GRADE5_WORDS_P2 } from './data/grade5Words-part2'
import { GRADE5_WORDS as GRADE5_WORDS_P3 } from './data/grade5Words-part3'
```

### 六年级
```typescript
import { GRADE6_WORDS } from './data/grade6Words'
import { GRADE6_WORDS as GRADE6_WORDS_P2 } from './data/grade6Words-part2'
import { GRADE6_WORDS as GRADE6_WORDS_P3 } from './data/grade6Words-part3'
import { GRADE6_WORDS as GRADE6_WORDS_P4 } from './data/grade6Words-part4'
```

### 七年级
```typescript
import { GRADE7_WORDS } from './data/grade7Words'
import { GRADE7_WORDS as GRADE7_WORDS_P2 } from './data/grade7Words-part2'
```

### 八年级（拆分+新增）
```typescript
import { GRADE8_WORDS as GRADE8_WORDS_P1 } from './data/grade8Words-part1'
import { GRADE8_WORDS as GRADE8_WORDS_P2 } from './data/grade8Words-part2'
import { GRADE8_WORDS as GRADE8_WORDS_P3 } from './data/grade8Words-part3'
import { GRADE8_WORDS as GRADE8_WORDS_P4 } from './data/grade8Words-part4'
import { GRADE8_WORDS as GRADE8_WORDS_P5 } from './data/grade8Words-part5'
import { GRADE8_WORDS as GRADE8_WORDS_P6 } from './data/grade8Words-part6'
import { GRADE8_WORDS as GRADE8_WORDS_P7 } from './data/grade8Words-part7'
import { GRADE8_WORDS as GRADE8_WORDS_P8 } from './data/grade8Words-part8'
```

### 九年级（拆分+新增）
```typescript
import { GRADE9_WORDS as GRADE9_WORDS_P1 } from './data/grade9Words-part1'
import { GRADE9_WORDS as GRADE9_WORDS_P2 } from './data/grade9Words-part2'
import { GRADE9_WORDS as GRADE9_WORDS_P3 } from './data/grade9Words-part3'
import { GRADE9_WORDS as GRADE9_WORDS_P4 } from './data/grade9Words-part4'
import { GRADE9_WORDS as GRADE9_WORDS_P5 } from './data/grade9Words-part5'
import { GRADE9_WORDS as GRADE9_WORDS_P6 } from './data/grade9Words-part6'
import { GRADE9_WORDS as GRADE9_WORDS_P7 } from './data/grade9Words-part7'
import { GRADE9_WORDS as GRADE9_WORDS_P8 } from './data/grade9Words-part8'
import { GRADE9_WORDS as GRADE9_WORDS_P9 } from './data/grade9Words-part9'
import { GRADE9_WORDS as GRADE9_WORDS_P10 } from './data/grade9Words-part10'
import { GRADE9_WORDS as GRADE9_WORDS_P11 } from './data/grade9Words-part11'
import { GRADE9_WORDS as GRADE9_WORDS_P12 } from './data/grade9Words-part12'
import { GRADE9_WORDS as GRADE9_WORDS_P13 } from './data/grade9Words-part13'
import { GRADE9_WORDS as GRADE9_WORDS_P14 } from './data/grade9Words-part14'
import { GRADE9_WORDS as GRADE9_WORDS_P15 } from './data/grade9Words-part15'
```

## ALL_WORDS 数组更新

将现有的 ALL_WORDS 数组更新为包含所有新增的单词：

```typescript
const ALL_WORDS: WordEntry[] = [
  // 保留现有导入
  ...FAMILY_WORDS,
  ...DAILY_WORDS,
  ...COLOR_NUMBER_WORDS,
  ...SCHOOL_WORDS,
  ...FOOD_WORDS,
  ...WEATHER_WORDS,
  ...HOBBY_WORDS,
  ...TRAVEL_WORDS,
  ...HEALTH_WORDS,
  ...TECH_WORDS,
  ...ENVIRONMENT_WORDS,
  ...CULTURE_WORDS,
  ...GRADE3_EXPANSION_WORDS,
  ...VOCABULARY_BUNDLE_A,
  ...ADVANCED_WORDS,
  // 保留原有年级词（现在引用part1）
  ...GRADE8_WORDS_P1,
  ...GRADE9_WORDS_P1,
  // 新增四年级
  ...GRADE4_WORDS,
  ...GRADE4_WORDS_P2,
  // 新增五年级
  ...GRADE5_WORDS,
  ...GRADE5_WORDS_P2,
  ...GRADE5_WORDS_P3,
  // 新增六年级
  ...GRADE6_WORDS,
  ...GRADE6_WORDS_P2,
  ...GRADE6_WORDS_P3,
  ...GRADE6_WORDS_P4,
  // 新增七年级
  ...GRADE7_WORDS,
  ...GRADE7_WORDS_P2,
  // 八年级完整
  ...GRADE8_WORDS_P1,
  ...GRADE8_WORDS_P2,
  ...GRADE8_WORDS_P3,
  ...GRADE8_WORDS_P4,
  ...GRADE8_WORDS_P5,
  ...GRADE8_WORDS_P6,
  ...GRADE8_WORDS_P7,
  ...GRADE8_WORDS_P8,
  // 九年级完整
  ...GRADE9_WORDS_P1,
  ...GRADE9_WORDS_P2,
  ...GRADE9_WORDS_P3,
  ...GRADE9_WORDS_P4,
  ...GRADE9_WORDS_P5,
  ...GRADE9_WORDS_P6,
  ...GRADE9_WORDS_P7,
  ...GRADE9_WORDS_P8,
  ...GRADE9_WORDS_P9,
  ...GRADE9_WORDS_P10,
  ...GRADE9_WORDS_P11,
  ...GRADE9_WORDS_P12,
  ...GRADE9_WORDS_P13,
  ...GRADE9_WORDS_P14,
  ...GRADE9_WORDS_P15,
]
```

## 简化方案（可选）

如果觉得 alias 太复杂，可以用简化的方式，在每个单词文件内部导出不同名称。

---

## 验证步骤

1. 确保所有导入路径正确
2. 确保没有循环导入
3. 运行 TypeScript 类型检查
4. 验证总单词数是否达到 4700

```bash
npm run typecheck
```
