<template>
  <div class="layout">
    <header class="top-bar">
      <div class="top-bar-inner">
        <RouterLink to="/" class="logo">
          <span class="logo-icon">📚</span>
          <span class="logo-text">英语知识宝典</span>
        </RouterLink>
        <div class="top-bar-right">
          <button class="theme-toggle" @click="settingsStore.toggleTheme" :aria-label="'切换主题'">
            <span>{{ currentThemeIcon }}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="layout-body">
      <aside class="sidebar sidebar-desktop">
        <nav class="sidebar-nav">
          <RouterLink v-for="item in menuItems" :key="item.path" :to="item.path" class="sidebar-item">
            <span class="sidebar-icon">{{ item.icon }}</span>
            <span class="sidebar-label">{{ item.label }}</span>
          </RouterLink>
        </nav>
      </aside>

      <main class="content">
        <RouterView v-slot="{ Component, route }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </RouterView>
      </main>
    </div>

    <nav class="bottom-tabs">
      <RouterLink v-for="item in tabItems" :key="item.path" :to="item.path" class="tab-item">
        <span class="tab-icon">{{ item.icon }}</span>
        <span class="tab-label">{{ item.label }}</span>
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
  { path: '/vocabulary', label: '词汇中心', icon: '📖' },
  { path: '/grammar', label: '语法', icon: '✏️' },
  { path: '/listening', label: '听力', icon: '🎧' },
  { path: '/speaking', label: '口语', icon: '🗣️' },
  { path: '/reading', label: '阅读', icon: '📰' },
  { path: '/writing', label: '写作', icon: '📝' },
  { path: '/games', label: '游戏中心', icon: '🎮' },
  { path: '/phonics', label: '自然拼读', icon: '🔤' },
  { path: '/phonetics', label: '音标', icon: '🎵' },
  { path: '/roots', label: '词根词缀', icon: '🌱' },
  { path: '/profile', label: '我的', icon: '👤' },
  { path: '/parent-academy', label: '家长学院', icon: '🏫' }
]

const tabItems = [
  { path: '/', label: '首页', icon: '🏠' },
  { path: '/vocabulary', label: '词汇', icon: '📖' },
  { path: '/games', label: '游戏', icon: '🎮' },
  { path: '/profile', label: '我的', icon: '👤' }
]

const currentThemeIcon = computed(() => {
  const theme = settingsStore.settings.theme
  if (theme === 'dark') return '🌙'
  if (theme === 'light') return '☀️'
  return '💡'
})
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--text);
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
}

.top-bar-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  color: var(--accent);
}

.logo-icon {
  font-size: 26px;
}

.top-bar-right {
  display: flex;
  gap: 8px;
  align-items: center;
}

.theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: background 0.2s, transform 0.2s;
}

.theme-toggle:hover {
  background: var(--border);
  transform: rotate(20deg);
}

.layout-body {
  flex: 1;
  display: flex;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}

.sidebar-desktop {
  width: 220px;
  flex-shrink: 0;
  padding: 20px 12px;
  border-right: 1px solid var(--border);
  position: sticky;
  top: 60px;
  height: calc(100vh - 60px);
  overflow-y: auto;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  transition: background 0.2s, color 0.2s;
}

.sidebar-item:hover {
  background: var(--bg-secondary);
  color: var(--text);
}

.sidebar-item.router-link-active {
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
  font-weight: 500;
}

.sidebar-icon {
  font-size: 18px;
}

.content {
  flex: 1;
  padding: 24px;
  min-width: 0;
}

.bottom-tabs {
  display: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 1023px) {
  .top-bar-inner {
    padding: 0 16px;
  }

  .sidebar-desktop {
    display: none;
  }

  .content {
    padding: 16px;
    padding-bottom: 80px;
  }

  .bottom-tabs {
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--bg);
    border-top: 1px solid var(--border);
    z-index: 100;
    padding: 8px 0;
  }

  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 4px 8px;
    font-size: 11px;
    color: var(--text-secondary);
  }

  .tab-icon {
    font-size: 22px;
  }

  .tab-item.router-link-active {
    color: var(--accent);
    font-weight: 500;
  }
}
</style>
