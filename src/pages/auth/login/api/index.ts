import { api } from '@/shared/api'
import type { IAuthData } from '../model/types'

export async function login(params: IAuthData) {
  const response = await api.post(
    '/auth/login',
    {
      login: params.login,
      password: params.password,
    },
    { withCredentials: true }
  )

  return response.data
}
