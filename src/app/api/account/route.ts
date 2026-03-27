import { auth } from "@/lib/auth"
import { getDownloadCatalog } from "@/lib/downloads"
import { getBillingCustomerIdByEmail, getLicensesByEmail } from "@/lib/licenses"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  })

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }

  const [billingCustomerId, licenseRows] = await Promise.all([
    getBillingCustomerIdByEmail(session.user.email),
    getLicensesByEmail(session.user.email),
  ])

  const downloads = getDownloadCatalog()

  return Response.json({
    billingCustomerId,
    downloads,
    email: session.user.email,
    licenses: licenseRows.map((license) => ({
      ...license,
      createdAt: license.createdAt.toISOString(),
    })),
  })
}
