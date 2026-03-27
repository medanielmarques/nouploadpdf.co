"use client"

import {
  AppleLogo,
  ArrowClockwise,
  ArrowLeftIcon,
  ArrowSquareOut,
  Copy,
  Desktop,
  DownloadSimple,
  EnvelopeSimple,
  Key,
  LinuxLogo,
  SignOut,
  SpinnerGap,
  WindowsLogo,
} from "@phosphor-icons/react"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { authClient, useSession } from "@/lib/auth-client"

const DATE_FORMATTER = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
})

type AccountData = {
  billingCustomerId: string | null
  downloads: {
    groups: DownloadGroup[]
    version: string | null
  }
  email: string
  licenses: LicenseRecord[]
}

type DownloadGroup = {
  items: DownloadItem[]
  note?: string
  platform: string
}

type DownloadItem = {
  description: string
  href: string | null
  id: string
  label: string
}

type LicenseRecord = {
  createdAt: string
  id: string
  licenseKey: string
  paddlePriceId: string | null
  paddleTransactionId: string
  status: string
}

function getPlatformIcon(platform: string) {
  if (platform === "Windows") {
    return WindowsLogo
  }

  if (platform === "macOS") {
    return AppleLogo
  }

  if (platform === "Linux") {
    return LinuxLogo
  }

  return Desktop
}

function getDefaultNameForEmail(email: string) {
  const localPart = email
    .split("@")[0]
    ?.replace(/[._-]+/g, " ")
    .trim()

  if (!localPart) {
    return "NoUploadPDF User"
  }

  return localPart
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(" ")
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function CopyLicenseButton({ licenseKey }: { licenseKey: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(licenseKey)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="h-9 gap-1.5 px-3 text-xs"
      onClick={handleCopy}
    >
      <Copy size={14} weight="bold" />
      {copied ? "Copied" : "Copy"}
    </Button>
  )
}

function DashboardActions({
  canOpenBilling,
  isSigningOut,
  onSignOut,
}: {
  canOpenBilling: boolean
  isSigningOut: boolean
  onSignOut: () => Promise<void>
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        asChild
        variant="outline"
        size="sm"
        className="h-9 gap-1.5 px-3 text-xs"
      >
        <Link href="/">
          <ArrowLeftIcon size={14} weight="bold" />
          Website
        </Link>
      </Button>

      {canOpenBilling ? (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-9 gap-1.5 px-3 text-xs"
        >
          <a href="/api/paddle/portal">
            <ArrowSquareOut size={14} weight="bold" />
            Billing
          </a>
        </Button>
      ) : null}

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="h-9 gap-1.5 px-3 text-xs"
        disabled={isSigningOut}
        onClick={() => void onSignOut()}
      >
        {isSigningOut ? (
          <SpinnerGap size={14} className="animate-spin" />
        ) : (
          <SignOut size={14} weight="bold" />
        )}
        Sign out
      </Button>
    </div>
  )
}

function DownloadGroupCard({ group }: { group: DownloadGroup }) {
  const PlatformIcon = getPlatformIcon(group.platform)

  return (
    <section className="rounded-2xl border border-border bg-white p-5 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-accent/8 text-accent">
          <PlatformIcon size={20} weight="fill" />
        </div>
        <div>
          <h3 className="font-semibold text-lg tracking-tight">
            {group.platform}
          </h3>
          {group.note ? (
            <p className="text-muted-foreground text-sm leading-relaxed">
              {group.note}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-3">
        {group.items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-xl border border-border bg-background px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-medium text-sm">{item.label}</p>
              <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.18em]">
                {item.description}
              </p>
            </div>

            {item.href ? (
              <Button
                asChild
                className="h-10 gap-2 bg-accent px-4 text-accent-foreground text-sm hover:bg-accent/90"
              >
                <a href={item.href}>
                  <DownloadSimple size={16} weight="bold" />
                  Download
                </a>
              </Button>
            ) : (
              <Button
                type="button"
                disabled
                className="h-10 gap-2 bg-accent px-4 text-accent-foreground text-sm"
              >
                <DownloadSimple size={16} weight="bold" />
                Coming soon
              </Button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function EmptyAccessState({
  email,
  isRefreshing,
  onRefresh,
  onSignOut,
  isSigningOut,
}: {
  email: string
  isRefreshing: boolean
  isSigningOut: boolean
  onRefresh: () => Promise<void>
  onSignOut: () => Promise<void>
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
      <section className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8">
        <Badge
          variant="outline"
          className="mb-5 gap-1.5 border-accent/25 bg-accent/5 px-3 font-mono text-[11px] text-accent"
        >
          <EnvelopeSimple size={12} weight="bold" />
          Signed in
        </Badge>

        <h1 className="mb-3 font-bold text-3xl tracking-tight md:text-4xl">
          No license found yet
        </h1>
        <p className="max-w-md text-base text-muted-foreground leading-relaxed">
          We could not find any license keys for{" "}
          <span className="font-medium text-foreground">{email}</span>. If you
          just completed checkout, give the webhook a few seconds and refresh
          this page.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button
            asChild
            className="h-10 gap-2 bg-accent px-4 text-accent-foreground text-sm hover:bg-accent/90"
          >
            <Link href="/checkout">
              <ArrowSquareOut size={16} weight="bold" />
              Get lifetime access
            </Link>
          </Button>

          <Button
            type="button"
            variant="outline"
            className="h-10 gap-2 px-4 text-sm"
            disabled={isRefreshing}
            onClick={() => void onRefresh()}
          >
            {isRefreshing ? (
              <SpinnerGap size={16} className="animate-spin" />
            ) : (
              <ArrowClockwise size={16} weight="bold" />
            )}
            Refresh access
          </Button>

          <Button
            type="button"
            variant="outline"
            className="h-10 gap-2 px-4 text-sm"
            disabled={isSigningOut}
            onClick={() => void onSignOut()}
          >
            {isSigningOut ? (
              <SpinnerGap size={16} className="animate-spin" />
            ) : (
              <SignOut size={16} weight="bold" />
            )}
            Sign out
          </Button>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8">
        <p className="mb-3 font-bold font-mono text-accent text-xs uppercase tracking-widest">
          Access works by email
        </p>
        <h2 className="mb-3 font-bold text-2xl tracking-tight">
          Bought with another email?
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Sign out and log in with the same email used during Paddle checkout.
          That email is the source of truth for showing license keys, downloads,
          and billing.
        </p>
      </section>
    </div>
  )
}

function SignedOutPanel({
  email,
  formError,
  hasSentCode,
  isSendingCode,
  isVerifyingCode,
  onEmailChange,
  onReset,
  onSendCode,
  onVerifyCode,
  otp,
  onOtpChange,
}: {
  email: string
  formError: string | null
  hasSentCode: boolean
  isSendingCode: boolean
  isVerifyingCode: boolean
  onEmailChange: (value: string) => void
  onOtpChange: (value: string) => void
  onReset: () => void
  onSendCode: () => Promise<void>
  onVerifyCode: () => Promise<void>
  otp: string
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
      <section className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8">
        <Badge
          variant="outline"
          className="mb-5 gap-1.5 border-accent/25 bg-accent/5 px-3 font-mono text-[11px] text-accent"
        >
          <Key size={12} weight="bold" />
          Passwordless access
        </Badge>

        <h1 className="mb-3 font-bold text-3xl tracking-tight md:text-4xl">
          Sign in to your downloads
        </h1>
        <p className="max-w-md text-base text-muted-foreground leading-relaxed">
          Use the same email you used at checkout. We will send a 6-digit code
          so you can view your license key, billing, and download links.
        </p>

        <div className="mt-8 space-y-3">
          <div className="rounded-xl border border-border bg-background px-4 py-4">
            <p className="font-medium text-sm">No password required</p>
            <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
              Buy first, sign in later. Your checkout email is all you need.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background px-4 py-4">
            <p className="font-medium text-sm">License tied to email</p>
            <p className="mt-1 text-muted-foreground text-sm leading-relaxed">
              If your license does not appear, double-check the email used in
              Paddle checkout.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8">
        <div className="mb-6">
          <p className="mb-2 font-bold font-mono text-accent text-xs uppercase tracking-widest">
            Account access
          </p>
          <h2 className="font-bold text-2xl tracking-tight">
            {hasSentCode ? "Enter your code" : "Send a sign-in code"}
          </h2>
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="account-email">Email address</FieldLabel>
            <Input
              id="account-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
              className="h-11 rounded-lg bg-background px-3 text-sm"
              placeholder="you@example.com"
            />
            <FieldDescription>
              Use the exact email you entered during checkout.
            </FieldDescription>
          </Field>

          {hasSentCode ? (
            <Field>
              <FieldLabel htmlFor="account-otp">Verification code</FieldLabel>
              <InputOTP
                id="account-otp"
                maxLength={6}
                pattern={REGEXP_ONLY_DIGITS}
                value={otp}
                onChange={onOtpChange}
                containerClassName="justify-start"
              >
                <InputOTPGroup className="gap-2">
                  <InputOTPSlot
                    index={0}
                    className="rounded-lg border text-sm"
                  />
                  <InputOTPSlot
                    index={1}
                    className="rounded-lg border text-sm"
                  />
                  <InputOTPSlot
                    index={2}
                    className="rounded-lg border text-sm"
                  />
                  <InputOTPSlot
                    index={3}
                    className="rounded-lg border text-sm"
                  />
                  <InputOTPSlot
                    index={4}
                    className="rounded-lg border text-sm"
                  />
                  <InputOTPSlot
                    index={5}
                    className="rounded-lg border text-sm"
                  />
                </InputOTPGroup>
              </InputOTP>
              <FieldDescription>
                We sent a 6-digit code to {email}.
              </FieldDescription>
            </Field>
          ) : null}

          <FieldError>{formError}</FieldError>
        </FieldGroup>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {hasSentCode ? (
            <>
              <Button
                type="button"
                className="h-11 gap-2 bg-accent px-5 text-accent-foreground text-sm hover:bg-accent/90"
                disabled={otp.length !== 6 || isVerifyingCode}
                onClick={() => void onVerifyCode()}
              >
                {isVerifyingCode ? (
                  <SpinnerGap size={16} className="animate-spin" />
                ) : (
                  <EnvelopeSimple size={16} weight="bold" />
                )}
                Verify and sign in
              </Button>

              <Button
                type="button"
                variant="outline"
                className="h-11 gap-2 px-5 text-sm"
                disabled={isSendingCode}
                onClick={() => void onSendCode()}
              >
                {isSendingCode ? (
                  <SpinnerGap size={16} className="animate-spin" />
                ) : (
                  <ArrowClockwise size={16} weight="bold" />
                )}
                Resend code
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="h-11 px-2 text-sm"
                onClick={onReset}
              >
                Use a different email
              </Button>
            </>
          ) : (
            <Button
              type="button"
              className="h-11 gap-2 bg-accent px-5 text-accent-foreground text-sm hover:bg-accent/90"
              disabled={isSendingCode}
              onClick={() => void onSendCode()}
            >
              {isSendingCode ? (
                <SpinnerGap size={16} className="animate-spin" />
              ) : (
                <EnvelopeSimple size={16} weight="bold" />
              )}
              Send sign-in code
            </Button>
          )}
        </div>

        <div className="mt-8 border-border border-t pt-6">
          <Button asChild variant="outline" className="h-11 gap-2 px-5 text-sm">
            <Link href="/checkout">
              <ArrowSquareOut size={16} weight="bold" />
              Get lifetime access
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default function AccountPage() {
  const { data: session, isPending: isSessionPending } = useSession()
  const [accountData, setAccountData] = useState<AccountData | null>(null)
  const [accountError, setAccountError] = useState<string | null>(null)
  const [email, setEmail] = useState("")
  const [formError, setFormError] = useState<string | null>(null)
  const [hasSentCode, setHasSentCode] = useState(false)
  const [isLoadingAccount, setIsLoadingAccount] = useState(false)
  const [isSendingCode, setIsSendingCode] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [isVerifyingCode, setIsVerifyingCode] = useState(false)
  const [otp, setOtp] = useState("")

  const loadAccount = useCallback(async () => {
    setIsLoadingAccount(true)
    setAccountError(null)

    try {
      const response = await fetch("/api/account", {
        cache: "no-store",
      })

      if (!response.ok) {
        if (response.status === 401) {
          setAccountData(null)
          return
        }

        throw new Error("We could not load your account data.")
      }

      const data = (await response.json()) as AccountData
      setAccountData(data)
    } catch (error) {
      setAccountError(
        error instanceof Error
          ? error.message
          : "We could not load your account data.",
      )
    } finally {
      setIsLoadingAccount(false)
    }
  }, [])

  useEffect(() => {
    if (!session?.user.email) {
      setAccountData(null)
      setAccountError(null)
      return
    }

    void loadAccount()
  }, [loadAccount, session?.user.email])

  async function handleSendCode() {
    const normalizedEmail = normalizeEmail(email)

    if (!normalizedEmail) {
      setFormError("Enter the email used at checkout.")
      return
    }

    setIsSendingCode(true)
    setFormError(null)

    try {
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email: normalizedEmail,
        type: "sign-in",
      })

      if (error) {
        setFormError(error.message ?? "We could not send your sign-in code.")
        return
      }

      setEmail(normalizedEmail)
      setHasSentCode(true)
      setOtp("")
    } catch {
      setFormError("We could not send your sign-in code.")
    } finally {
      setIsSendingCode(false)
    }
  }

  async function handleVerifyCode() {
    const normalizedEmail = normalizeEmail(email)

    if (!normalizedEmail || otp.length !== 6) {
      setFormError("Enter the 6-digit code we sent you.")
      return
    }

    setIsVerifyingCode(true)
    setFormError(null)

    try {
      const { error } = await authClient.signIn.emailOtp({
        email: normalizedEmail,
        otp,
        name: getDefaultNameForEmail(normalizedEmail),
      })

      if (error) {
        setFormError(error.message ?? "We could not verify your code.")
        return
      }

      setHasSentCode(false)
      setOtp("")
    } catch {
      setFormError("We could not verify your code.")
    } finally {
      setIsVerifyingCode(false)
    }
  }

  async function handleSignOut() {
    setIsSigningOut(true)

    try {
      await authClient.signOut()
      setAccountData(null)
      setHasSentCode(false)
      setOtp("")
    } finally {
      setIsSigningOut(false)
    }
  }

  function handleResetEmailFlow() {
    setHasSentCode(false)
    setOtp("")
    setFormError(null)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm" className="-ml-2">
            <Link href="/" className="inline-flex items-center gap-1.5">
              <ArrowLeftIcon aria-hidden className="size-4" />
              Back to website
            </Link>
          </Button>
        </div>

        {isSessionPending ? (
          <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <SpinnerGap size={16} className="animate-spin" />
              Checking your session...
            </div>
          </div>
        ) : !session ? (
          <SignedOutPanel
            email={email}
            formError={formError}
            hasSentCode={hasSentCode}
            isSendingCode={isSendingCode}
            isVerifyingCode={isVerifyingCode}
            onEmailChange={setEmail}
            onOtpChange={setOtp}
            onReset={handleResetEmailFlow}
            onSendCode={handleSendCode}
            onVerifyCode={handleVerifyCode}
            otp={otp}
          />
        ) : isLoadingAccount && !accountData ? (
          <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <SpinnerGap size={16} className="animate-spin" />
              Loading your licenses and downloads...
            </div>
          </div>
        ) : accountError ? (
          <div className="rounded-2xl border border-destructive/20 bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
            <p className="font-medium text-sm">
              We hit a snag loading your account.
            </p>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
              {accountError}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="outline"
                className="h-10 gap-2 px-4 text-sm"
                onClick={() => void loadAccount()}
              >
                <ArrowClockwise size={16} weight="bold" />
                Try again
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-10 gap-2 px-4 text-sm"
                disabled={isSigningOut}
                onClick={() => void handleSignOut()}
              >
                {isSigningOut ? (
                  <SpinnerGap size={16} className="animate-spin" />
                ) : (
                  <SignOut size={16} weight="bold" />
                )}
                Sign out
              </Button>
            </div>
          </div>
        ) : !accountData || accountData.licenses.length === 0 ? (
          <EmptyAccessState
            email={session.user.email}
            isRefreshing={isLoadingAccount}
            isSigningOut={isSigningOut}
            onRefresh={loadAccount}
            onSignOut={handleSignOut}
          />
        ) : (
          <div className="space-y-8">
            <section className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <Badge
                    variant="outline"
                    className="mb-4 gap-1.5 border-accent/25 bg-accent/5 px-3 font-mono text-[11px] text-accent"
                  >
                    <Key size={12} weight="bold" />
                    Account access
                  </Badge>
                  <h1 className="font-bold text-3xl tracking-tight md:text-4xl">
                    Your license and downloads
                  </h1>
                  <p className="mt-3 max-w-2xl text-base text-muted-foreground leading-relaxed">
                    Signed in as{" "}
                    <span className="font-medium text-foreground">
                      {accountData.email}
                    </span>
                    .
                    {accountData.downloads.version
                      ? ` Current version: ${accountData.downloads.version}.`
                      : " Download links appear below as they are configured."}
                  </p>
                </div>

                <DashboardActions
                  canOpenBilling={Boolean(accountData.billingCustomerId)}
                  isSigningOut={isSigningOut}
                  onSignOut={handleSignOut}
                />
              </div>
            </section>

            <section className="space-y-4">
              {accountData.licenses.map((license) => (
                <div
                  key={license.id}
                  className="rounded-2xl border border-border bg-white p-5 shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="mb-2 font-bold font-mono text-accent text-xs uppercase tracking-widest">
                        License key
                      </p>
                      <p className="overflow-x-auto rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm leading-relaxed">
                        {license.licenseKey}
                      </p>
                      <p className="mt-3 text-muted-foreground text-sm">
                        Purchased on{" "}
                        {DATE_FORMATTER.format(new Date(license.createdAt))}
                      </p>
                    </div>
                    <CopyLicenseButton licenseKey={license.licenseKey} />
                  </div>
                </div>
              ))}
            </section>

            <section>
              <div className="mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="mb-2 font-bold font-mono text-accent text-xs uppercase tracking-widest">
                    Downloads
                  </p>
                  <h2 className="font-bold text-2xl tracking-tight">
                    Pick your operating system
                  </h2>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 gap-1.5 px-3 text-xs"
                  disabled={isLoadingAccount}
                  onClick={() => void loadAccount()}
                >
                  {isLoadingAccount ? (
                    <SpinnerGap size={14} className="animate-spin" />
                  ) : (
                    <ArrowClockwise size={14} weight="bold" />
                  )}
                  Refresh
                </Button>
              </div>

              <div className="grid gap-4">
                {accountData.downloads.groups.map((group) => (
                  <DownloadGroupCard key={group.platform} group={group} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  )
}
