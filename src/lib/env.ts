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

export function getAuthConfig() {
  return {
    baseUrl: getRequiredEnv("BETTER_AUTH_URL").replace(/\/$/, ""),
    secret: getRequiredEnv("BETTER_AUTH_SECRET"),
  }
}

export function getTursoConfig() {
  return {
    authToken: getOptionalEnv("TURSO_AUTH_TOKEN") ?? undefined,
    url: getRequiredEnv("TURSO_DATABASE_URL"),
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
    environment: getOptionalEnv("PADDLE_ENV") ?? "sandbox",
    webhookSecret: getRequiredEnv("PADDLE_WEBHOOK_SECRET"),
  }
}

export function getPaddleCheckoutConfig() {
  return {
    clientToken: getRequiredEnv("NEXT_PUBLIC_PADDLE_CLIENT_TOKEN"),
    priceId: getRequiredEnv("PADDLE_PRICE_ID"),
  }
}

export { getOptionalEnv, getRequiredEnv }
