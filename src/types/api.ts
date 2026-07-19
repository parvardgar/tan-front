export interface ApiResponse<T = null> {
  success: boolean
  message: string
  data: T | null
  errors: Record<string, string[]> | null
  error_code: string | null
}
