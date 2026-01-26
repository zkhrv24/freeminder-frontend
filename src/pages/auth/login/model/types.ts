import type { IUser } from "@/shared/authentication"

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
