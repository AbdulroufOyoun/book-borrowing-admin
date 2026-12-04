import type { AuthSession, LoginPayload, SignUpPayload, User } from '../types'

export interface IAuthService {
  login(payload: LoginPayload): Promise<AuthSession>
  signUp(payload: SignUpPayload): Promise<AuthSession>
  logout(): Promise<void>
  getCurrentUser(): Promise<User | null>
}