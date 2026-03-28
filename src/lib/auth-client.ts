import { emailOTPClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

const publicAuthBase = process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.replace(
  /\/$/,
  "",
)

const authClient = createAuthClient({
  baseURL: publicAuthBase ? `${publicAuthBase}/api/auth` : undefined,
  plugins: [emailOTPClient()],
})

export const useSession = authClient.useSession
export { authClient }
