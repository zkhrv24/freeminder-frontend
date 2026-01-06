import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { useAuthStore } from '@/shared/authentication'
import { AUTH_ROUTES } from '@/shared/routing'

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Глобальный навигационный хук
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  const isPublicRoute = Object.entries(AUTH_ROUTES).some((page) => page[1].name === to.name)
  // Если маршрут публичный, пропускаем сразу

  // Если приложение еще не инициализировано, ждем инициализации
  if (!authStore.isInitialized) {
    try {
      await authStore.checkAuth()
    } catch (error) {
      console.error('Auth initialization failed:', error)
    }
  }

  if (isPublicRoute && !authStore.isAuthenticated) {
    return next()
  }

  // После инициализации проверяем доступ
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Сохраняем оригинальный путь для редиректа после логина
    return next({
      name: 'login',
    })
  }

  // Если пользователь авторизован и пытается попасть на публичные маршруты
  if (authStore.isAuthenticated && isPublicRoute) {
    return next({ name: from.name })
  }

  next()
})

// Опционально: добавьте обработку ошибок
router.onError((error) => {
  console.error('Router error:', error)
})
