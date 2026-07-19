export class ApiError extends Error {
  status: number
  errors?: Record<string, string[]>
  errorCode?: string | null

  constructor(
    message: string,
    status: number,
    errors?: Record<string, string[]>,
    errorCode?: string | null
  ) {
    super(message)
    this.status = status
    this.errors = errors
    this.errorCode = errorCode
  }
}