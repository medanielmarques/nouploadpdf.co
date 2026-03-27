"use client"

import { ArrowClockwise, SpinnerGap } from "@phosphor-icons/react"
import Script from "next/script"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import type { PaddleEnvironment } from "@/lib/env"

const CHECKOUT_FRAME_TARGET = "paddle-checkout-frame"

type CheckoutFrameProps = {
  clientToken: string
  environment: PaddleEnvironment
  prefillEmail: string | null
  priceId: string
}

type PaddleGlobal = {
  Checkout: {
    open: (options: {
      customer?: {
        email: string
      }
      items: Array<{
        priceId: string
        quantity: number
      }>
      settings: {
        displayMode: "inline"
        frameInitialHeight: string
        frameStyle: string
        frameTarget: string
        locale: "en"
        successUrl: string
        theme: "light"
        variant: "one-page"
      }
    }) => void
  }
  Environment: {
    set: (environment: PaddleEnvironment) => void
  }
  Initialize: (options: {
    checkout?: {
      settings?: {
        displayMode?: "inline"
        locale?: "en"
        theme?: "light"
        variant?: "one-page"
      }
    }
    token: string
  }) => void
}

type PaddleWindow = Window & {
  __noUploadPdfPaddleInitialized?: boolean
  Paddle?: PaddleGlobal
}

export function CheckoutFrame({
  clientToken,
  environment,
  prefillEmail,
  priceId,
}: CheckoutFrameProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [hasLoadedScript, setHasLoadedScript] = useState(false)
  const [isOpeningCheckout, setIsOpeningCheckout] = useState(true)

  const openCheckout = useCallback(() => {
    const paddleWindow = window as PaddleWindow
    const paddle = paddleWindow.Paddle
    const isSandbox = environment === "sandbox"

    if (!paddle) {
      setErrorMessage("Paddle.js did not load correctly.")
      setIsOpeningCheckout(false)
      return
    }

    if (!paddleWindow.__noUploadPdfPaddleInitialized) {
      if (isSandbox) {
        paddle.Environment.set("sandbox")
      }

      paddle.Initialize({
        token: clientToken,
        checkout: {
          settings: {
            displayMode: "inline",
            locale: "en",
            theme: "light",
            variant: "one-page",
          },
        },
      })
      paddleWindow.__noUploadPdfPaddleInitialized = true
    }

    const frame = document.querySelector(`.${CHECKOUT_FRAME_TARGET}`)

    if (frame instanceof HTMLElement) {
      frame.innerHTML = ""
    }

    setErrorMessage(null)
    setIsOpeningCheckout(true)

    try {
      paddle.Checkout.open({
        items: [
          {
            priceId,
            quantity: 1,
          },
        ],
        customer: prefillEmail ? { email: prefillEmail } : undefined,
        settings: {
          displayMode: "inline",
          variant: "one-page",
          frameTarget: CHECKOUT_FRAME_TARGET,
          frameInitialHeight: "620",
          frameStyle:
            "width: 100%; min-width: 312px; background-color: transparent; border: none;",
          locale: "en",
          successUrl: `${window.location.origin}/account`,
          theme: "light",
        },
      })
      setIsOpeningCheckout(false)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We could not open the Paddle checkout.",
      )
      setIsOpeningCheckout(false)
    }
  }, [clientToken, environment, prefillEmail, priceId])

  useEffect(() => {
    if (!hasLoadedScript) {
      return
    }

    openCheckout()
  }, [hasLoadedScript, openCheckout])

  return (
    <div className="min-h-[520px]">
      <Script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        strategy="afterInteractive"
        onLoad={() => setHasLoadedScript(true)}
        onError={() => {
          setErrorMessage("Paddle.js failed to load.")
          setIsOpeningCheckout(false)
        }}
      />

      <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3">
        <div>
          <p className="font-medium text-sm">Secure checkout</p>
          <p className="text-muted-foreground text-xs">
            Your purchase is processed by Paddle.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 text-xs"
          onClick={openCheckout}
        >
          <ArrowClockwise size={14} weight="bold" />
          Reload
        </Button>
      </div>

      {errorMessage ? (
        <div className="mb-4 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-destructive text-sm">
          {errorMessage}
        </div>
      ) : null}

      {isOpeningCheckout ? (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-muted-foreground text-sm">
          <SpinnerGap size={16} className="animate-spin" />
          Preparing your checkout...
        </div>
      ) : null}

      <div
        className={`${CHECKOUT_FRAME_TARGET} min-h-[620px] rounded-xl border border-border bg-background`}
      />
    </div>
  )
}
