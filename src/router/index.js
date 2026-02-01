import EmodjiView from '@/views/EmodjiView.vue'
import HomeViews from '@/views/HomeViews.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeViews
    },
    {
      path: '/emodji',
      name: 'Emodji',
      component: EmodjiView
    }
  ],
})

export default router
