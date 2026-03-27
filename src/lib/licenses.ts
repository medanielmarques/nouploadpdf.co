import { and, desc, eq, isNotNull } from "drizzle-orm"
import { db } from "@/db"
import { licenses, paddleWebhookEvents } from "@/db/schema"

type CreateLicenseInput = {
  email: string
  paddleCustomerId: string | null
  paddlePriceId: string | null
  paddleTransactionId: string
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

export async function getBillingCustomerIdByEmail(email: string) {
  const [record] = await db
    .select({
      paddleCustomerId: licenses.paddleCustomerId,
    })
    .from(licenses)
    .where(
      and(
        eq(licenses.email, normalizeEmail(email)),
        isNotNull(licenses.paddleCustomerId),
      ),
    )
    .orderBy(desc(licenses.createdAt))
    .limit(1)

  return record?.paddleCustomerId ?? null
}

export async function getLicensesByEmail(email: string) {
  return db
    .select({
      createdAt: licenses.createdAt,
      id: licenses.id,
      licenseKey: licenses.licenseKey,
      paddlePriceId: licenses.paddlePriceId,
      paddleTransactionId: licenses.paddleTransactionId,
      status: licenses.status,
    })
    .from(licenses)
    .where(eq(licenses.email, normalizeEmail(email)))
    .orderBy(desc(licenses.createdAt))
}

export async function hasProcessedPaddleEvent(eventId: string) {
  const [record] = await db
    .select({
      eventId: paddleWebhookEvents.eventId,
    })
    .from(paddleWebhookEvents)
    .where(eq(paddleWebhookEvents.eventId, eventId))
    .limit(1)

  return Boolean(record)
}

export async function recordProcessedPaddleEvent(input: {
  eventId: string
  eventType: string
  payload: string
}) {
  await db
    .insert(paddleWebhookEvents)
    .values({
      eventId: input.eventId,
      eventType: input.eventType,
      payload: input.payload,
      processedAt: new Date(),
    })
    .onConflictDoNothing({
      target: paddleWebhookEvents.eventId,
    })
}

export async function saveLicenseFromTransaction(input: CreateLicenseInput) {
  const now = new Date()

  await db
    .insert(licenses)
    .values({
      id: crypto.randomUUID(),
      email: normalizeEmail(input.email),
      licenseKey: crypto.randomUUID(),
      status: "active",
      paddleCustomerId: input.paddleCustomerId,
      paddlePriceId: input.paddlePriceId,
      paddleTransactionId: input.paddleTransactionId,
      createdAt: now,
      updatedAt: now,
    })
    .onConflictDoNothing({
      target: licenses.paddleTransactionId,
    })
}

export { normalizeEmail }
