export interface IAuthData {
  login: string
  password: string
}

export interface IAuthResponse {
  message: string
  user: {
    id: string
    login: string
    name: string
    surname: string
  }
}

export interface IAuthError {
  error: string
}
