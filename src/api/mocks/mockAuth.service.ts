import type { IAuthService } from '../contracts/auth.contract'
import type { AuthSession, User } from '../types'
import { delay } from '../../lib/utils'
import { mockUser } from './data'

const SESSION_KEY = 'auth_session'

function saveSession(session: AuthSession) {
  localStorage.setItem('auth_token', session.token)
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

function loadSession(): AuthSession | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthSession
  } catch {
    return null
  }
}

export const mockAuthService: IAuthService = {
  async login({ email }) {
    await delay(450)
    const session: AuthSession = {
      token: 'mock-jwt-token',
      user: { ...mockUser, email },
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    }
    saveSession(session)
    return session
  },

  async signUp({ email, name }) {
    await delay(500)
    const session: AuthSession = {
      token: 'mock-jwt-token',
      user: { ...mockUser, email, name },
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    }
    saveSession(session)
    return session
  },

  async logout() {
    await delay(150)
    localStorage.removeItem('auth_token')
    localStorage.removeItem(SESSION_KEY)
  },

  async getCurrentUser(): Promise<User | null> {
    await delay(120)
    return loadSession()?.user ?? null
  },
}