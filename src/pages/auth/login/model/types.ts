import type { IUser } from '@/shared/global-state'

export interface IAuthData {
  login: string
  password: string
}

export interface IAuthResponse {
  message: string
  user: IUser
}

export interface IAuthError {
  error: string
}
