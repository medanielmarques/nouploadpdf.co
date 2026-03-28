function getRequiredEnv(name: string) {
  const value = process.env[name]

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value
}

function getOptionalEnv(name: string) {
  const value = process.env[name]

  if (!value) {
    return null
  }

  return value
}

type PaddleEnvironment = "sandbox" | "production"

function getPaddleEnvironment(): PaddleEnvironment {
  const value = getOptionalEnv("PADDLE_ENV")

  if (!value) {
    return "sandbox"
  }

  const normalizedValue = value.toLowerCase()

  if (normalizedValue === "sandbox") {
    return "sandbox"
  }

  if (normalizedValue === "live" || normalizedValue === "production") {
    return "production"
  }

  throw new Error(
    `Invalid PADDLE_ENV value: ${value}. Expected "sandbox" or "production".`,
  )
}

export function getAuthConfig() {
  return {
    baseUrl: getRequiredEnv("BETTER_AUTH_URL").replace(/\/$/, ""),
    secret: getRequiredEnv("BETTER_AUTH_SECRET"),
  }
}

const DEFAULT_LOCAL_DATABASE_URL = "file:./sqlite.db"

export function getTursoConfig() {
  const explicitUrl = getOptionalEnv("TURSO_DATABASE_URL")
  const isDevelopment = process.env.NODE_ENV === "development"

  const url = explicitUrl ?? (isDevelopment ? DEFAULT_LOCAL_DATABASE_URL : null)

  if (!url) {
    throw new Error(`Missing required environment variable: TURSO_DATABASE_URL`)
  }

  const isFileUrl = url.startsWith("file:")
  const authToken = isFileUrl
    ? undefined
    : (getOptionalEnv("TURSO_AUTH_TOKEN") ?? undefined)

  return {
    authToken,
    url,
  }
}

export function getResendConfig() {
  return {
    apiKey: getRequiredEnv("RESEND_API_KEY"),
    fromEmail: getRequiredEnv("RESEND_FROM_EMAIL"),
  }
}

export function getPaddleServerConfig() {
  return {
    apiKey: getRequiredEnv("PADDLE_API_KEY"),
    environment: getPaddleEnvironment(),
    webhookSecret: getRequiredEnv("PADDLE_WEBHOOK_SECRET"),
  }
}

export function getPaddleCheckoutConfig() {
  return {
    clientToken: getRequiredEnv("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN"),
    environment: getPaddleEnvironment(),
    priceId: getRequiredEnv("PADDLE_PRICE_ID"),
  }
}

export type { PaddleEnvironment }
export { getOptionalEnv, getPaddleEnvironment, getRequiredEnv }
