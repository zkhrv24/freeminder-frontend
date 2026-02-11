import axios, { type InternalAxiosRequestConfig, AxiosError } from 'axios'
import { refresh } from '../authentication/api'
import { useAuthStore } from '../authentication'

export const api = axios.create({
  baseURL: `http://${import.meta.env.VITE_API_URL}/api`,
  timeout: 10000,
  withCredentials: true,
})

let isRefreshing = false
let failedQueue: Array<{
  resolve: (value?: any) => void
  reject: (error?: any) => void
  config: InternalAxiosRequestConfig
}> = []

// ✅ Инициализируем хранилище один раз
const processQueue = (error: any = null) => {
  failedQueue.forEach(({ resolve, reject, config }) => {
    if (error) {
      reject(error)
    } else {
      resolve(config)
    }
  })
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const authStore = useAuthStore()

    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
      _isRefreshRequest?: boolean
    }

    console.log('originalRequest._isRefreshRequest', originalRequest._isRefreshRequest)

    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !originalRequest._retry &&
      !window.location.pathname.includes('auth') &&
      !originalRequest._isRefreshRequest
    ) {
      originalRequest._retry = true

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject, config: originalRequest })
        })
      }

      isRefreshing = true

      try {
        const refreshed = await refresh()

        if (refreshed) {
          processQueue()

          return api(originalRequest)
        } else {
          throw new Error('Refresh token expired or invalid')
        }
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError)

        processQueue(refreshError)

        authStore.logout()

        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    return Promise.reject(error)
  }
)
