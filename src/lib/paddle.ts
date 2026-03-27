import { createHmac, timingSafeEqual } from "node:crypto"
import { getPaddleServerConfig } from "@/lib/env"

const PADDLE_LIVE_API_BASE_URL = "https://api.paddle.com"
const PADDLE_SANDBOX_API_BASE_URL = "https://sandbox-api.paddle.com"
const WEBHOOK_TOLERANCE_MS = 5 * 60 * 1000

type PaddleApiResponse<T> = {
  data: T
}

type PaddleCustomer = {
  email: string
  id: string
  name: string | null
}

type PaddlePortalSession = {
  urls: {
    general: {
      overview: string
    }
  }
}

type PaddleTransactionCompletedEvent = {
  data: {
    customer_id: string | null
    id: string
    items: Array<{
      price?: {
        id?: string | null
      } | null
    }>
  }
  event_id: string
  event_type: string
}

function getPaddleHeaders() {
  const { apiKey } = getPaddleServerConfig()

  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  }
}

function getPaddleApiBaseUrl() {
  const { environment } = getPaddleServerConfig()

  return environment === "sandbox"
    ? PADDLE_SANDBOX_API_BASE_URL
    : PADDLE_LIVE_API_BASE_URL
}

async function paddleRequest<T>(path: string, init?: RequestInit) {
  const response = await fetch(`${getPaddleApiBaseUrl()}${path}`, {
    ...init,
    headers: {
      ...getPaddleHeaders(),
      ...(init?.headers ?? {}),
    },
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(
      `Paddle API request failed: ${response.status} ${errorText}`,
    )
  }

  const json = (await response.json()) as PaddleApiResponse<T>
  return json.data
}

function parsePaddleSignature(signatureHeader: string) {
  const parts = signatureHeader.split(";")

  let timestamp: number | null = null
  const signatures: string[] = []

  for (const part of parts) {
    const [key, value] = part.split("=")

    if (!key || !value) {
      continue
    }

    if (key === "ts") {
      timestamp = Number(value)
    }

    if (key === "h1") {
      signatures.push(value)
    }
  }

  if (!timestamp || signatures.length === 0) {
    throw new Error("Invalid Paddle signature header")
  }

  return {
    signatures,
    timestamp,
  }
}

export async function createPaddlePortalSession(customerId: string) {
  return paddleRequest<PaddlePortalSession>(
    `/customers/${customerId}/portal-sessions`,
    {
      method: "POST",
    },
  )
}

export async function getPaddleCustomer(customerId: string) {
  return paddleRequest<PaddleCustomer>(`/customers/${customerId}`)
}

export function verifyPaddleWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
) {
  if (!signatureHeader) {
    throw new Error("Missing Paddle-Signature header")
  }

  const { signatures, timestamp } = parsePaddleSignature(signatureHeader)
  const now = Date.now()
  const timestampMs = timestamp * 1000

  if (Math.abs(now - timestampMs) > WEBHOOK_TOLERANCE_MS) {
    throw new Error("Webhook timestamp is outside the allowed tolerance")
  }

  const payload = `${timestamp}:${rawBody}`
  const { webhookSecret } = getPaddleServerConfig()
  const expectedSignature = createHmac("sha256", webhookSecret)
    .update(payload)
    .digest("hex")

  const expectedBuffer = Buffer.from(expectedSignature, "hex")

  for (const signature of signatures) {
    const actualBuffer = Buffer.from(signature, "hex")

    if (
      actualBuffer.length === expectedBuffer.length &&
      timingSafeEqual(actualBuffer, expectedBuffer)
    ) {
      return
    }
  }

  throw new Error("Invalid Paddle webhook signature")
}

export type { PaddleCustomer, PaddleTransactionCompletedEvent }
