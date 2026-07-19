import axios from "axios"
import { env } from "@/config/env"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { refreshAccessToken } from "@/lib/public-api-client"
import { mapApiError } from "@/lib/map-api-error"

export const apiClient = axios.create({
  baseURL: env.API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true

      try {
        const newAccess =
          await refreshAccessToken()

        originalRequest.headers.Authorization =
          `Bearer ${newAccess}`

        return apiClient(originalRequest)
      } catch {
        useAuthStore.getState().logout()
        return Promise.reject(
          mapApiError(error)
        )
      }
    }

    return Promise.reject(
      mapApiError(error)
    )
  }
)

// const BASE_URL = '/api';

// export async function apiClient<T>(endpoint: string, options?: RequestInit): Promise<T> {
//   const res = await fetch(`${BASE_URL}${endpoint}`, {
//     headers: { 'Content-Type': 'application/json' },
//     ...options
//   });

//   if (!res.ok) {
//     throw new Error(`API error: ${res.status} ${res.statusText}`);
//   }

//   return res.json() as Promise<T>;
// }
