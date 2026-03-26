import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr"
import Link from "next/link"
import type * as React from "react"
import { Button } from "@/components/ui/button"

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 pt-12 pb-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/" className="inline-flex items-center gap-1.5">
            <ArrowLeftIcon aria-hidden className="size-4" />
            Back to website
          </Link>
        </Button>
      </div>
      {children}
    </>
  )
}
