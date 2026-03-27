import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { getBillingCustomerIdByEmail } from "@/lib/licenses"
import { createPaddlePortalSession } from "@/lib/paddle"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  })

  if (!session) {
    return NextResponse.redirect(new URL("/account", request.url))
  }

  const customerId = await getBillingCustomerIdByEmail(session.user.email)

  if (!customerId) {
    return NextResponse.redirect(new URL("/account", request.url))
  }

  const portalSession = await createPaddlePortalSession(customerId)

  return NextResponse.redirect(portalSession.urls.general.overview)
}
