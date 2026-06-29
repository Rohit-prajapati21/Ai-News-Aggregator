interface UserResponse {
  _id: string
  fullName: string
  email: string
  role: string
  createdAt?: string
  updatedAt?: string
  __v?: number
}

export interface UserApiResponse {
  code: string
  message: string
  statusCode: number
  data?: UserResponse
}

export interface SignUpData {
  fullName: string
  email: string
  password: string
}

export interface LoginData {
  email: string
  password: string
}

export interface User {
  fullName: string
  id: string
  email: string
}

export interface InitialState {
  userData: User
  loading: boolean
  error: string | null
  successMessage: string
  isAuth: boolean
}

export interface ProfileUpdate {
  fullName?: string
  email?: string
  password?: string
  id?: string
}
