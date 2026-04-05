import { AUTH_ROUTES, PROTECTED_ROUTES } from '@/shared/routing'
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
    ],
  },
  {
    path: '/',
    name: 'mainLayout',
    component: () => import('@/app/layouts/MainLayout/MainLayout.vue'),
    redirect: 'dashboard',
    children: [
      {
        ...PROTECTED_ROUTES.DASHBOARD,
        component: () => import('@/pages/dashboard'),
      },
      {
        ...PROTECTED_ROUTES.INBOX,
        component: () => import('@/pages/inbox'),
      },
      {
        ...PROTECTED_ROUTES.NEXT_ACTIONS,
        component: () => import('@/pages/next-actions'),
      },
      {
        ...PROTECTED_ROUTES.SCHEDULED,
        component: () => import('@/pages/scheduled'),
      },
      {
        ...PROTECTED_ROUTES.WAITING,
        component: () => import('@/pages/waiting'),
      },
      {
        ...PROTECTED_ROUTES.SOMEDAY,
        component: () => import('@/pages/someday'),
      },
    ],
  },
]
