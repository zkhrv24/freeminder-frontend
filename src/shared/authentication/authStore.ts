import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { IUser } from './types'
import { getMe } from './api'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const isInitialized = ref(false)
  const user = ref<IUser | null>(null)
  const isLoading = ref(true)
  let initPromise: Promise<boolean> | null = null

  async function checkAuth(): Promise<boolean> {
    // Если уже инициализирован, возвращаем текущее состояние
    if (isInitialized.value) {
      console.log('isInitialized.value :>> ', isInitialized.value)
      return isAuthenticated.value
    }

    // Если промис уже существует, возвращаем его
    if (initPromise) {
      console.log('initPromise :>> ', initPromise)
      return initPromise
    }

    // Создаем новый промис для инициализации
    initPromise = (async () => {
      try {
        isLoading.value = true
        const response = await getMe()
        user.value = response
        isAuthenticated.value = true
        return true
      } catch (error) {
        user.value = null
        return false
      } finally {
        isLoading.value = false
        isInitialized.value = true
      }
    })()

    return initPromise
  }

  function logout() {
    isAuthenticated.value = false
    user.value = null
    window.location.replace('/auth/login')
  }

  return {
    isAuthenticated,
    isInitialized,
    user,

    isLoading,
    checkAuth,
    logout,
  }
})
