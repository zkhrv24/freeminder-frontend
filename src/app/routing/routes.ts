import { AUTH_ROUTES } from '@/shared/routing'
import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/auth',
    name: 'auth',
    component: () => import('@/app/layouts/AuthLayout.vue'),
    redirect: '/auth/login',
    children: [
      {
        ...AUTH_ROUTES.LOGIN,
        component: () => import('@/pages/auth/login'),
      },
    ]
  },
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/pages/dashboard')
  }
]
