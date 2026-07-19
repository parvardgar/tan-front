import { z } from "zod"

export const requestOtpSchema = z.object({
  mobile: z
    .string()
    .length(11, "Mobile must be exactly 11 digits")
    .regex(/^\d+$/, "Only digits allowed"),
})

export const registerSchema = z.object({
  mobile: z
    .string()
    .length(11),
  otp: z
    .string()
    .length(6, "OTP must be 6 digits"),
})