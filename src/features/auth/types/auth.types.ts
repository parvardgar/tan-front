export interface RequestOtpRequest {
  mobile: string
}

export interface RegisterRequest {
  mobile: string
  otp: string
}

export interface RegisterResponse {
  id: number
  mobile: string
  access: string
}