import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('@/views/BestiaryView.vue') },
  { path: '/invoquer', component: () => import('@/views/InvocationView.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router