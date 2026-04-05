import { Dashboard, Inbox } from '../ui'
import Next from '../ui/assets/Next.vue'
import Scheduled from '../ui/assets/Scheduled.vue'
import Someday from '../ui/assets/Someday.vue'
import Waiting from '../ui/assets/Waiting.vue'

export const AUTH_ROUTES = {
  LOGIN: {
    path: 'login',
    name: 'login',
    meta: { requiresAuth: false },
  },
  REGISTER: {
    path: 'register',
    name: 'register',
    meta: { requiresAuth: false },
  },
} as const

export const PROTECTED_ROUTES = {
  DASHBOARD: {
    path: 'dashboard',
    name: 'dashboard',
    meta: { requiresAuth: true, nameRus: 'Дашборд', icon: Dashboard },
  },
  INBOX: {
    path: 'inbox',
    name: 'inbox',
    meta: { requiresAuth: true, nameRus: 'Входящие', icon: Inbox },
  },
  NEXT_ACTIONS: {
    path: 'next',
    name: 'next',
    meta: { requiresAuth: true, nameRus: 'Текущие действия', icon: Next },
  },
  SCHEDULED: {
    path: 'scheduled',
    name: 'scheduled',
    meta: { requiresAuth: true, nameRus: 'Календарь', icon: Scheduled },
  },
  WAITING: {
    path: 'waiting',
    name: 'waiting',
    meta: { requiresAuth: true, nameRus: 'Ожидание', icon: Waiting },
  },
  SOMEDAY: {
    path: 'someday',
    name: 'someday',
    meta: { requiresAuth: true, nameRus: 'Когда-нибудь потом', icon: Someday },
  },
}
