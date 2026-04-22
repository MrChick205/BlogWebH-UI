import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/views/HomeView.vue') },
      { path: 'profile', component: () => import('@/views/ProfileView.vue') },
      { path: 'posts/create', component: () => import('@/views/CreatePostView.vue') },
      { path: 'posts/:id', component: () => import('@/views/PostDetailView.vue') },
      { path: 'login', component: () => import('@/views/LoginView.vue') },
      { path: 'register', component: () => import('@/views/RegisterView.vue') },
    ],
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
