import { api } from '@/shared/api'
import type { IUser } from './types'
import type { AxiosRequestConfig } from 'axios'

export async function getMe(): Promise<IUser> {
  const response = await api.get('/auth/me')
  return response.data
}

export async function refresh() {
  try {
    const response = await api.post('/auth/refresh', null, {
      _isRefreshRequest: true,
    } as AxiosRequestConfig & { _isRefreshRequest: boolean })
    console.log('zxc :>> ')
    return response
  } catch (error) {
    console.log('error :>> ', error)
  }
}
