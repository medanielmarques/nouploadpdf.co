import {
  ArrowLeftIcon,
  EnvelopeSimple,
  Lightning,
  Lock,
} from "@phosphor-icons/react/dist/ssr"
import { headers } from "next/headers"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { auth } from "@/lib/auth"
import { getPaddleCheckoutConfig, type PaddleEnvironment } from "@/lib/env"
import { CheckoutFrame } from "./checkout-frame"

export default async function CheckoutPage() {
  let checkoutConfig: {
    clientToken: string
    environment: PaddleEnvironment
    priceId: string
  } | null = null

  try {
    checkoutConfig = getPaddleCheckoutConfig()
  } catch {
    checkoutConfig = null
  }

  let prefillEmail: string | null = null

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    prefillEmail = session?.user.email ?? null
  } catch {
    prefillEmail = null
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
          <Link href="/" className="inline-flex items-center gap-1.5">
            <ArrowLeftIcon aria-hidden className="size-4" />
            Back to website
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8">
            <Badge
              variant="outline"
              className="mb-5 gap-1.5 border-accent/25 bg-accent/5 px-3 font-mono text-[11px] text-accent"
            >
              <Lock size={12} weight="bold" />
              Private desktop access
            </Badge>

            <h1 className="mb-3 font-bold text-3xl tracking-tight md:text-4xl">
              Unlock lifetime access
            </h1>
            <p className="max-w-md text-base text-muted-foreground leading-relaxed">
              Buy once, then sign in later with the same checkout email to see
              your license key, downloads, and billing details.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-background px-4 py-3">
                <div className="mt-0.5 flex size-9 items-center justify-center rounded-lg bg-accent/8 text-accent">
                  <Lightning size={18} weight="fill" />
                </div>
                <div>
                  <p className="font-medium text-sm">One-time payment</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    No subscription and no account required before purchase.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-background px-4 py-3">
                <div className="mt-0.5 flex size-9 items-center justify-center rounded-lg bg-accent/8 text-accent">
                  <EnvelopeSimple size={18} weight="fill" />
                </div>
                <div>
                  <p className="font-medium text-sm">
                    Same email, instant access
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Your checkout email becomes the key to sign in with OTP and
                    recover your downloads anytime.
                  </p>
                </div>
              </div>
            </div>

            {prefillEmail ? (
              <div className="mt-8 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3">
                <p className="font-mono text-[11px] text-accent uppercase tracking-[0.2em]">
                  Prefilled email
                </p>
                <p className="mt-1 font-medium text-sm">{prefillEmail}</p>
              </div>
            ) : null}
          </section>

          <section className="rounded-2xl border border-border bg-white p-4 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-6">
            {checkoutConfig ? (
              <CheckoutFrame
                clientToken={checkoutConfig.clientToken}
                environment={checkoutConfig.environment}
                priceId={checkoutConfig.priceId}
                prefillEmail={prefillEmail}
              />
            ) : (
              <div className="flex min-h-[520px] items-center justify-center rounded-xl border border-border border-dashed bg-background p-6 text-center">
                <div className="max-w-sm">
                  <p className="font-medium text-sm">
                    Checkout is not configured yet.
                  </p>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                    Add `PADDLE_PRICE_ID` and `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`
                    to finish the Paddle checkout setup.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
