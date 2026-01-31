import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path:'/login', component: () => import('@/views/login/LoginPage.vue') },
    {
      path:'/',
      component: () => import('@/views/layout/LayOutCountainer.vue'),
      redirect: '/article/manage',
      children: [
        {
          path: '/article/manage', component: () => import('@/views/article/ArticleManage.vue')
        },
        {
          path: '/article/channel', component: () => import('@/views/article/ArticleChannel.vue')
        },
        {
          path:'/user/profile', component: () => import('@/views/user/userProFile.vue')
        },
        {
          path: '/user/avatar', component: () => import('@/views/user/userAvatar.vue')
        },
        {
          path: '/user/password', component: () => import('@/views/user/userPassword.vue')
        }
      ]
    }
  ]
})

export default router
