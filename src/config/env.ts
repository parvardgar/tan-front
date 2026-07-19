const API_URL = process.env.NEXT_PUBLIC_API_URL
const APP_URL = process.env.NEXT_PUBLIC_APP_URL
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME

if (!API_URL) throw new Error("Missing NEXT_PUBLIC_API_URL")
if (!APP_URL) throw new Error("Missing NEXT_PUBLIC_APP_URL")
if (!APP_NAME) throw new Error("Missing NEXT_PUBLIC_APP_NAME")

export const env = {
  API_URL,
  APP_URL,
  APP_NAME,
} as const