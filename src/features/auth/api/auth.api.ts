import { publicApiClient } from "@/lib/public-api-client"
import { ApiResponse } from "@/types/api"
import {
  RequestOtpRequest,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types"


export async function requestRegistrationOtp(
  payload: RequestOtpRequest
) {
  const response = await publicApiClient.post<ApiResponse>(
    "users/auth/request-registration-otp/",
    payload
  )

  return response.data
}


export async function register(
  payload: RegisterRequest
) {
  const response =
    await publicApiClient.post<ApiResponse<RegisterResponse>>(
      "users/auth/register/",
      payload
    )

  return response.data
}

export async function logout() {
  const response = await publicApiClient.post<ApiResponse>(
    "users/auth/logout/"
  )

  return response.data
}