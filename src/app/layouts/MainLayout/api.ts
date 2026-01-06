import { api } from '@/shared/api'
import { useAuthStore } from '@/shared/authentication'
import { useMutation } from '@tanstack/vue-query'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

async function logout() {
  const response = await api.post('/auth/logout')
  return response.data
}

export function useLogout() {
  const router = useRouter()
  const authStore = useAuthStore()
  const { isAuthenticated, user } = storeToRefs(authStore)

  return useMutation({
    mutationKey: ['logout'],
    mutationFn: logout,
    onSuccess: () => {
      isAuthenticated.value = false
      user.value = null
      router.replace({ name: 'login' })
    },
  })
}
