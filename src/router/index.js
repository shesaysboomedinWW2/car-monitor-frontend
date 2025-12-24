import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/login', component: () => import('../views/Login.vue') },
  { path: '/', redirect: '/monitor' },
  { path: '/monitor', component: () => import('../views/Monitor.vue') },
  { path: '/control', component: () => import('../views/Control.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
