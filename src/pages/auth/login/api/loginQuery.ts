import { useMutation } from '@tanstack/vue-query'
import { login } from '.'
import type { IAuthData, IAuthError, IAuthResponse } from '../model/types'
import type { AxiosError } from 'axios'
import { useRouter } from 'vue-router'

export function useLogin() {
  const router = useRouter()

  return useMutation<IAuthResponse, AxiosError<IAuthError>, IAuthData>({
    mutationKey: ['login'],
    mutationFn: login,
    onSuccess: () => {
      router.push({ name: 'dashboard' })
    },
  })
}
