import {
  hasProcessedPaddleEvent,
  recordProcessedPaddleEvent,
  saveLicenseFromTransaction,
} from "@/lib/licenses"
import {
  getPaddleCustomer,
  type PaddleTransactionCompletedEvent,
  verifyPaddleWebhookSignature,
} from "@/lib/paddle"

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
  const rawBody = await request.text()

  try {
    verifyPaddleWebhookSignature(
      rawBody,
      request.headers.get("Paddle-Signature"),
    )
  } catch (error) {
    // TODO: remove after debugging
    console.error(
      "[paddle webhook] signature verification failed:",
      error instanceof Error ? error.message : error,
    )
    return Response.json(
      {
        error:
          error instanceof Error ? error.message : "Invalid Paddle signature",
      },
      { status: 400 },
    )
  }

  const event = JSON.parse(rawBody) as PaddleTransactionCompletedEvent

  if (event.event_type !== "transaction.completed") {
    return Response.json({ ignored: true, ok: true })
  }

  if (await hasProcessedPaddleEvent(event.event_id)) {
    return Response.json({ duplicate: true, ok: true })
  }

  if (!event.data.customer_id) {
    return Response.json(
      { error: "Missing Paddle customer ID on transaction" },
      { status: 400 },
    )
  }

  const customer = await getPaddleCustomer(event.data.customer_id)
  const paddlePriceId = event.data.items[0]?.price?.id ?? null

  await saveLicenseFromTransaction({
    email: customer.email,
    paddleCustomerId: event.data.customer_id,
    paddlePriceId,
    paddleTransactionId: event.data.id,
  })

  await recordProcessedPaddleEvent({
    eventId: event.event_id,
    eventType: event.event_type,
    payload: rawBody,
  })

  return Response.json({ ok: true })
}
