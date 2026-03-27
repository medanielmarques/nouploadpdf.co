import { emailOTPClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

const authClient = createAuthClient({
  plugins: [emailOTPClient()],
})

export const useSession = authClient.useSession
export { authClient }
