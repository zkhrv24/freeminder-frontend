import { useMutation } from '@tanstack/vue-query'
import { login } from '.'
import type { IAuthData, IAuthError, IAuthResponse } from '../model/types'
import type { AxiosError } from 'axios'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/shared/authentication'
import { storeToRefs } from 'pinia'

export function useLogin() {
  const router = useRouter()
  const appStore = useAuthStore()
  const { isAuthenticated, user } = storeToRefs(appStore)

  return useMutation<IAuthResponse, AxiosError<IAuthError>, IAuthData>({
    mutationKey: ['login'],
    mutationFn: login,
    onSuccess: (data) => {
      router.push({ name: 'dashboard' })
      isAuthenticated.value = true
      user.value = data.user
    },
  })
}
