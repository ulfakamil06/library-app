import { create } from 'zustand'
import * as authService from '../services/authService'

interface AuthState {
  username: string | null
  token: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  username: null,
  token: null,

  login: async (username, password) => {
    const token = await authService.login(username, password)
    set({ username, token })
  },

  logout: () => set({ username: null, token: null }),
}))