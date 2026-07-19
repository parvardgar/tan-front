import { create } from "zustand"

type AuthState = {
  accessToken: string | null
  isAuthenticated: boolean
  isInitialized: boolean

  setAccessToken: (token: string | null) => void
  setInitialized: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  isAuthenticated: false,
  isInitialized: false,

  setAccessToken: (token) =>
    set({
      accessToken: token,
      isAuthenticated: !!token,
    }),
  
  setInitialized: () =>
    set({
      isInitialized: true,
    }),
    
  logout: () =>
    set({
      accessToken: null,
      isAuthenticated: false,
    }),
}))