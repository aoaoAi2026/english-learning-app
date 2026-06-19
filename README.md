# 小学初中英语知识宝典

> 沉浸式英语学习平台 | Vue 3 + TypeScript + Vite + PWA

一个面向小学 3 年级到初中 9 年级学生的系统性英语学习 Web 应用，提供词汇、语法、听力、口语、阅读、写作六大模块，并整合自然拼读、国际音标、词根词缀三大学习工具。

## ✨ 核心特性

- **📚 完整知识体系**：约 4700 词 + 50+ 语法点，覆盖中考全部要求
- **🎧 语音技术赋能**：Web Speech API 跟读评测，5 维度评分；离线波形对比
- **🔁 五步习得法**：感知 → 理解 → 模仿 → 运用 → 创造
- **🎮 9 款英语游戏**：单词闪卡 / 拼写蜜蜂 / 连连看 / 语法矿工 / 听力捕手 / 情景对话王 / 句子拼图 / 单词大作战 / 发音大冒险
- **🧠 自适应引擎**：SM-2 间隔复习 + 听力/阅读难度动态调整
- **👨‍👩‍👧 家长赋能**：亲子英语模式 + 学情报告 + 时间控制
- **📱 PWA 离线可用**：安装到主屏幕，断网照样学
- **🎨 响应式 + 双主题**：桌面/手机自适应，浅色/深色模式

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 🏗️ 项目结构

```
src/
├── app/              # 入口（App.vue, main.ts）
├── assets/           # 样式、图标
├── components/       # 通用 UI 组件
├── composables/      # 组合函数（useSpeech, useAudio, useAdaptiveEngine）
├── features/         # 功能页面
│   ├── home/         # 首页
│   ├── vocabulary/   # 词汇中心
│   ├── grammar/      # 语法中心
│   ├── listening/    # 听力中心
│   ├── speaking/     # 口语中心
│   ├── reading/      # 阅读中心
│   ├── writing/      # 写作中心
│   ├── game-center/  # 9 款游戏
│   ├── phonics/      # 自然拼读
│   ├── phonetics/    # 国际音标
│   ├── roots/        # 词根词缀
│   ├── parent-academy/ # 家长学院
│   ├── admin/        # 家长控制中心
│   └── profile/      # 个人中心
├── router/           # 路由配置
├── services/         # 数据服务 + 词汇/语法/拼读数据模块
│   └── data/         # 12+ 个分级词汇/语法数据文件
├── stores/           # Pinia 状态管理（vocabulary / settings / achievement）
├── types/            # TypeScript 类型定义
└── utils/            # 工具函数（Levenshtein / SM-2 / WPM / Lexile）
```

## 📦 技术栈

| 技术 | 版本 | 用途 |
|---|---|---|
| Vue 3 | 3.4+ | 前端框架（Composition API + `<script setup>`） |
| TypeScript | 5.x | 类型安全 |
| Vite | 5.x | 构建工具 |
| Vue Router | 4.x | Hash 模式路由 |
| Pinia | 2.x | 状态管理 |
| Web Speech API | — | 语音识别 + 语音合成 |
| vite-plugin-pwa | 0.19+ | PWA 离线支持 |
| ECharts | 5.x | 学习报告图表 |

## 📖 学习模块

### 六大学习模块
1. **词汇中心**：分级词库、单词详情、我的词汇本、每日词汇、收藏夹
2. **语法中心**：可视化语法树、规则卡片、闯关练习、易混语法对比
3. **听力中心**：听音选词、听写、精听、盲听、倍速播放
4. **口语中心**：情景角色扮演、话题陈述、配音秀、自由录音
5. **阅读中心**：分级阅读、点击查词、阅读理解、WPM 追踪
6. **写作中心**：造句工坊、写作指导、作文批改、模板库

### 三大学习工具
1. **自然拼读**：6 级规则（字母发音 → CVC → Magic E → 辅音组合 → 元音组合 → 特殊规则）
2. **国际音标**：48 音标详解 + 口型示意 + 难点对比（th/r/l/v/w/长短元音）
3. **词根词缀**：20 前缀 + 15 后缀 + 30 核心词根思维导图

## 🛡️ 家长控制

家长控制中心（/admin 路由）提供：
- 每日学习时长上限（分钟）
- 游戏时长限制
- 连续使用提醒
- 学习报告与词汇掌握进度
- 数据导出 / 清空

## 🌐 部署

### GitHub Pages / 静态托管
```bash
npm run build
# 上传 dist/ 到任何静态托管服务
```

### Cloudflare Pages
```
构建命令: npm run build
输出目录: dist
```

### Android APK
通过 Android WebView 壳包装 dist/ 即可实现离线安装包。

## 📝 许可证

MIT License

---

**核心理念**：语言不是"学得"的，而是在使用中"习得"的。本平台为孩子创造一个随身携带的、听得见说得出的英语习得环境。
