import { faErrors } from "@/i18n/errors/fa"
import { ApiError } from "@/types/api-error"

export function getErrorMessage(error: unknown) {
  if (!(error instanceof ApiError)) {
    return "خطای ناشناخته‌ای رخ داد"
  }

  if (!error.errorCode) {
    return error.message
  }

  return (
    faErrors[
      error.errorCode as keyof typeof faErrors
    ] ?? error.message
  )
}