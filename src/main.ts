import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'

// Capacitor 初始化：在原生环境启动插件注册
if (typeof window !== 'undefined' && (window as any).Capacitor) {
  import('@capacitor/app').then(({ App }) => {
    App.addListener('appStateChange', () => { /* keep-alive */ }).catch(() => {})
  }).catch(() => { /* ignore: 非原生环境 */ })
}

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
