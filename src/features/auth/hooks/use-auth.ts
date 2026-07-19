import { toast } from "sonner"
import { useMutation } from "@tanstack/react-query"
import {
  requestRegistrationOtp,
  register,
  logout,
} from "../api/auth.api"
import { useAuthStore } from "../store/auth-store"
import { ApiError } from "@/types/api-error"
import { getErrorMessage } from "@/lib/get-error-message"


export function useRequestOtp() {
  return useMutation({
    mutationFn: requestRegistrationOtp,

    onSuccess() {
      toast.success("کد تایید با موفقیت ارسال شد")
    },

    onError(error: ApiError) {
      toast.error(getErrorMessage(error))
    },
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: register,
    onSuccess(data) {
      const access = data.data?.access

      if (access) {
        const store = useAuthStore.getState()

        store.setAccessToken(access)
        store.setInitialized()
        toast.success("ثبت نام با موفقیت انجام شد")
      }
    },
    onError(error: ApiError) {
      toast.error(getErrorMessage(error))
    },
  })
}

export function useLogout() {
  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      useAuthStore.getState().logout()
    },
  })
}