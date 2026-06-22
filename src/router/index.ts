import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/features/home/HomePage.vue')
  },
  {
    path: '/vocabulary',
    name: 'vocabulary',
    component: () => import('@/features/vocabulary/VocabularyPage.vue')
  },
  {
    path: '/vocabulary/:id',
    name: 'word-detail',
    component: () => import('@/features/vocabulary/WordDetailPage.vue')
  },
  {
    path: '/grammar',
    name: 'grammar',
    component: () => import('@/features/grammar/GrammarPage.vue')
  },
  {
    path: '/listening',
    name: 'listening',
    component: () => import('@/features/listening/ListeningPage.vue')
  },
  {
    path: '/speaking',
    name: 'speaking',
    component: () => import('@/features/speaking/SpeakingPage.vue')
  },
  {
    path: '/reading',
    name: 'reading',
    component: () => import('@/features/reading/ReadingPage.vue')
  },
  {
    path: '/writing',
    name: 'writing',
    component: () => import('@/features/writing/WritingPage.vue')
  },
  {
    path: '/games',
    name: 'games',
    component: () => import('@/features/game-center/GameCenterPage.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/features/profile/ProfilePage.vue')
  },
  {
    path: '/parent-academy',
    name: 'parent-academy',
    component: () => import('@/features/parent-academy/ParentAcademyPage.vue')
  },
  {
    path: '/phonics',
    name: 'phonics',
    component: () => import('@/features/phonics/PhonicsPage.vue')
  },
  {
    path: '/phonetics',
    name: 'phonetics',
    component: () => import('@/features/phonetics/PhoneticsPage.vue')
  },
  {
    path: '/learning-tree',
    name: 'learning-tree',
    component: () => import('@/features/learning-tree/LearningTreePage.vue')
  },
  {
    path: '/magic-house',
    name: 'magic-house',
    component: () => import('@/features/magic-house/MagicHousePage.vue')
  },
  {
    path: '/roots',
    name: 'roots',
    component: () => import('@/features/roots/RootsPage.vue')
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/features/admin/AdminPage.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
