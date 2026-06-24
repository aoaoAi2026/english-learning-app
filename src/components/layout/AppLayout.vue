<template>
  <div class="layout">
    <header class="top-bar">
      <div class="top-bar-inner">
        <RouterLink to="/" class="logo">
          <span class="logo-icon">📚</span>
          <span class="logo-text">英语知识宝典</span>
          <span class="logo-badge">✨</span>
        </RouterLink>
        <div class="top-bar-right">
          <button 
            class="theme-toggle" 
            @click="settingsStore.toggleTheme" 
            :aria-label="'切换主题'"
            :title="`当前: ${currentThemeName}模式，点击切换`"
          >
            <span class="theme-icon">{{ currentThemeIcon }}</span>
            <span class="theme-name">{{ currentThemeName }}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="layout-body">
      <aside class="sidebar sidebar-desktop">
        <div class="sidebar-header">
          <span class="sidebar-greeting">🎈 你好呀！</span>
        </div>
        <nav class="sidebar-nav">
          <RouterLink 
            v-for="(item, index) in menuItems" 
            :key="item.path" 
            :to="item.path" 
            class="sidebar-item"
            :style="{ animationDelay: `${index * 0.05}s` }"
          >
            <span class="sidebar-icon">{{ item.icon }}</span>
            <span class="sidebar-label">{{ item.label }}</span>
            <span class="sidebar-badge" v-if="item.badge">{{ item.badge }}</span>
          </RouterLink>
        </nav>
        <div class="sidebar-footer">
          <div class="sidebar-decoration">🌺</div>
          <div class="sidebar-decoration" style="animation-delay: 0.5s;">🌸</div>
        </div>
      </aside>

      <main class="content">
        <RouterView v-slot="{ Component, route }">
          <transition name="slide-fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </RouterView>
      </main>
    </div>

    <nav class="bottom-tabs">
      <RouterLink 
        v-for="(item, index) in tabItems" 
        :key="item.path" 
        :to="item.path" 
        class="tab-item"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <span class="tab-icon">{{ item.icon }}</span>
        <span class="tab-label">{{ item.label }}</span>
        <span class="tab-indicator" v-if="item.count">{{ item.count }}</span>
      </RouterLink>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useSettingsStore } from '@/stores'

const settingsStore = useSettingsStore()

const menuItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/vocabulary', label: '词汇中心', icon: '📖', badge: '' },
  { path: '/grammar', label: '语法', icon: '✏️' },
  { path: '/listening', label: '听力', icon: '🎧' },
  { path: '/speaking', label: '口语', icon: '🗣️' },
  { path: '/reading', label: '阅读', icon: '📰' },
  { path: '/writing', label: '写作', icon: '📝' },
  { path: '/games', label: '游戏中心', icon: '🎮', badge: '新' },
  { path: '/phonics', label: '自然拼读', icon: '🔤' },
  { path: '/learning-tree', label: '成长树', icon: '🌳', badge: '新' },
  { path: '/magic-house', label: '魔法成长屋', icon: '✨', badge: '新' },
  { path: '/phonetics', label: '音标', icon: '🎵' },
  { path: '/roots', label: '词根词缀', icon: '🌱' },
  { path: '/profile', label: '我的', icon: '👤' },
  { path: '/parent-academy', label: '家长学院', icon: '🏫' }
]

const tabItems = [
  { path: '/', label: '首页', icon: '🏠', count: '' },
  { path: '/vocabulary', label: '词汇', icon: '📖', count: '' },
  { path: '/magic-house', label: '魔法屋', icon: '✨', count: '' },
  { path: '/games', label: '游戏', icon: '🎮', count: '' },
  { path: '/profile', label: '我的', icon: '👤', count: '' }
]

const currentThemeIcon = computed(() => {
  const theme = settingsStore.settings.theme
  if (theme === 'light') return '☀️'
  if (theme === 'dark') return '🌙'
  if (theme === 'sunset') return '🌅'
  if (theme === 'night') return '⭐'
  if (theme === 'rainbow') return '🌈'
  return '💡'
})

const currentThemeName = computed(() => {
  const theme = settingsStore.settings.theme
  const names: Record<string, string> = {
    'light': '明亮',
    'dark': '暗夜',
    'sunset': '日落',
    'night': '星空',
    'rainbow': '彩虹',
    'auto': '自动'
  }
  return names[theme] || '自动'
})
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--text);
  position: relative;
  overflow-x: hidden;
}

/* 顶部导航栏 - 可爱风格 */
.top-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 2px solid rgba(255, 107, 157, 0.15);
  box-shadow: 0 2px 20px rgba(255, 107, 157, 0.1);
}

.top-bar-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 800;
  color: var(--primary);
  transition: all 0.3s;
}

.logo:hover {
  transform: scale(1.02);
}

.logo-icon {
  font-size: 32px;
  animation: bounce 2s ease-in-out infinite;
}

.logo-text {
  text-shadow: 2px 2px 4px rgba(255, 107, 157, 0.2);
}

.logo-badge {
  font-size: 16px;
  animation: sparkle 1.5s ease-in-out infinite;
}

.top-bar-right {
  display: flex;
  gap: 12px;
  align-items: center;
}

.theme-toggle {
  height: 44px;
  padding: 0 16px;
  border-radius: 22px;
  background: linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid rgba(255, 107, 157, 0.2);
  white-space: nowrap;
}

.theme-icon {
  font-size: 20px;
}

.theme-name {
  font-weight: 500;
  color: var(--text);
  font-size: 13px;
}

.theme-toggle:hover {
  background: linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%);
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.2);
}

/* 布局主体 */
.layout-body {
  flex: 1;
  display: flex;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 20px 0;
}

/* 侧边栏 - 可爱风格 */
.sidebar-desktop {
  width: 240px;
  flex-shrink: 0;
  padding: 20px 16px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  margin-left: 20px;
  box-shadow: 0 6px 25px rgba(255, 107, 157, 0.1);
  position: sticky;
  top: 90px;
  height: fit-content;
  max-height: calc(100vh - 110px);
  overflow-y: auto;
  border: 2px solid rgba(255, 107, 157, 0.1);
}

.sidebar-header {
  text-align: center;
  padding: 16px;
  margin-bottom: 16px;
  background: linear-gradient(135deg, var(--primary-light) 0%, var(--accent-blue) 100%);
  border-radius: 20px;
  color: white;
  font-weight: 600;
  font-size: 16px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  font-size: 15px;
  color: var(--text-secondary);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  animation: slide-up 0.4s ease backwards;
  position: relative;
}

.sidebar-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(180deg, var(--primary) 0%, var(--accent-blue) 100%);
  border-radius: 0 4px 4px 0;
  opacity: 0;
  transition: opacity 0.3s;
}

.sidebar-item:hover {
  background: linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(124, 58, 237, 0.1) 100%);
  color: var(--text);
  transform: translateX(4px);
}

.sidebar-item:hover::before {
  opacity: 1;
}

.sidebar-item.router-link-active {
  background: linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(124, 58, 237, 0.15) 100%);
  color: var(--primary);
  font-weight: 600;
}

.sidebar-item.router-link-active::before {
  opacity: 1;
}

.sidebar-icon {
  font-size: 22px;
  transition: transform 0.3s;
}

.sidebar-item:hover .sidebar-icon {
  transform: scale(1.2);
}

.sidebar-badge {
  margin-left: auto;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  animation: bounce 1s ease-in-out infinite;
}

.sidebar-footer {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 2px dashed rgba(255, 107, 157, 0.2);
}

.sidebar-decoration {
  font-size: 20px;
  animation: float 2s ease-in-out infinite;
}

/* 主内容区 */
.content {
  flex: 1;
  padding: 0 20px;
  min-width: 0;
}

/* 底部标签栏 - 移动端 */
.bottom-tabs {
  display: none;
}

/* 过渡动画 */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.2s ease-in;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* 响应式 */
@media (max-width: 1023px) {
  .top-bar-inner {
    padding: 0 16px;
    height: 65px;
  }

  .logo-text {
    display: none;
  }

  .logo-badge {
    display: none;
  }

  .sidebar-desktop {
    display: none;
  }

  .content {
    padding: 0 16px;
    padding-bottom: 90px;
  }

  .bottom-tabs {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-top: 2px solid rgba(255, 107, 157, 0.15);
    z-index: 100;
    padding: 12px 0;
    box-shadow: 0 -4px 20px rgba(255, 107, 157, 0.1);
  }

  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 6px 8px;
    font-size: 12px;
    color: var(--text-secondary);
    transition: all 0.3s;
    animation: slide-up 0.4s ease backwards;
    position: relative;
  }

  .tab-icon {
    font-size: 28px;
    transition: transform 0.3s;
  }

  .tab-item:hover .tab-icon {
    transform: scale(1.1);
  }

  .tab-item.router-link-active {
    color: var(--primary);
    font-weight: 600;
  }

  .tab-item.router-link-active .tab-icon {
    animation: bounce 0.5s ease;
  }

  .tab-indicator {
    position: absolute;
    top: 2px;
    right: 50%;
    transform: translateX(16px);
    background: var(--accent);
    color: white;
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 10px;
    font-weight: 600;
  }
}

@media (max-width: 768px) {
  .top-bar {
    background: rgba(255, 255, 255, 0.95);
  }

  .layout-body {
    padding: 12px 0;
  }

  .logo-icon {
    font-size: 28px;
  }

  /* 确保移动端底部菜单栏显示 */
  .sidebar-desktop {
    display: none !important;
  }

  .bottom-tabs {
    display: flex !important;
  }
}

/* 针对手机设备的额外优化 */
@media (max-width: 480px) {
  .bottom-tabs {
    padding: 8px 0;
  }

  .tab-item {
    padding: 4px 6px;
    font-size: 11px;
  }

  .tab-icon {
    font-size: 24px;
  }
}
</style>