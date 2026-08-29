import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Background from '../views/Background.vue'
import EmperorDetail from '../views/EmperorDetail.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/background',
    name: 'Background',
    component: Background
  },
  {
    path: '/emperor/:id',
    name: 'EmperorDetail',
    component: EmperorDetail
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router