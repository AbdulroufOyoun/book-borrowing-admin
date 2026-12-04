import { apiClient } from '../client'
import type { IAuthService } from '../contracts/auth.contract'
import type { AuthSession, LoginPayload, SignUpPayload, User } from '../types'

export const httpAuthService: IAuthService = {
  login(payload: LoginPayload) {
    return apiClient<AuthSession>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  signUp(payload: SignUpPayload) {
    return apiClient<AuthSession>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  logout() {
    return apiClient<void>('/auth/logout', { method: 'POST' })
  },
  getCurrentUser() {
    return apiClient<User | null>('/auth/me')
  },
}