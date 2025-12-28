import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { useAuthStore } from '@/shared/auth'
import { AUTH_ROUTES } from '@/shared/routing'

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Глобальный навигационный хук
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  const isPublicRoute = Object.entries(AUTH_ROUTES).some((page) => page[1].name === to.name)
  console.log('isPublicRoute :>> ', isPublicRoute)
  // Если маршрут публичный, пропускаем сразу

  // Если приложение еще не инициализировано, ждем инициализации
  if (!authStore.isInitialized) {
    try {
      await authStore.checkAuth()
    } catch (error) {
      console.error('Auth initialization failed:', error)
    }
  }

  console.log('authStore.isAuthenticated :>> ', authStore.isAuthenticated)
  if (isPublicRoute && !authStore.isAuthenticated) {
    console.log('to public route')
    return next()
  }

  // После инициализации проверяем доступ
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Сохраняем оригинальный путь для редиректа после логина
    console.log('tologin :>> ')

    return next({
      name: 'login',
    })
  }

  // Если пользователь авторизован и пытается попасть на публичные маршруты
  if (authStore.isAuthenticated && isPublicRoute) {
    console.log('qwe :>> ')
    console.log('from :>> ', from);
    return next({ name: from.name })
  }

  next()
})

// Опционально: добавьте обработку ошибок
router.onError((error) => {
  console.error('Router error:', error)
})
