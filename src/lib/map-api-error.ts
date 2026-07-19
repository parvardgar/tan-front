import axios from "axios"
import { ApiError } from "@/types/api-error"

export function mapApiError(error: unknown): ApiError {
  if (!axios.isAxiosError(error)) {
    return new ApiError(
      "Unexpected error occurred",
      500
    )
  }

  const response = error.response
  const data = response?.data

  if (!response) {
    return new ApiError(
      "Network error. Check your connection.",
      0
    )
  }

  return new ApiError(
    data?.message || "Request failed",
    response.status,
    data?.errors,
    data?.error_code
  )
}