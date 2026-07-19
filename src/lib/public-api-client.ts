import axios from "axios"
import { env } from "@/config/env"
import { useAuthStore } from "@/features/auth/store/auth-store"
import { ApiError } from "@/types/api-error"


export const publicApiClient = axios.create({
  baseURL: env.API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

publicApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isAxiosError(error)) {
      const payload = error.response?.data

      if (payload) {
        throw new ApiError(
          payload.message,
          error.response?.status || 500,
          payload.errors,
          payload.error_code
        )
      }
    }

    throw error
  }
)

export async function refreshAccessToken() {
  const response = await publicApiClient.post(
    "/auth/refresh/",
    {}
  )

  const access = response.data.data.access

  useAuthStore.getState().setAccessToken(access)

  return access
}