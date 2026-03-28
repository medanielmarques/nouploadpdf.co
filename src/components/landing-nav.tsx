"use client"

import { FileX, List } from "@phosphor-icons/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navLinkClassName = cn(
  "rounded-lg px-3 py-2.5 font-medium text-[13px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
)

export function LandingNav() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-border/60 border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
        >
          <div className="flex size-7 items-center justify-center rounded-lg bg-foreground text-background">
            <FileX size={15} weight="bold" />
          </div>
          <span className="font-semibold text-sm tracking-tight">
            NoUploadPDF
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-6">
          <div className="hidden items-center gap-6 sm:flex">
            <Link
              href="/#pricing"
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
            <Link
              href="/account"
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              My downloads
            </Link>

            <Link
              href="https://nouploadpdf.featurebase.app"
              target="_blank"
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Feedback
            </Link>
            <Link
              href="/#faq"
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
            >
              FAQ
            </Link>
          </div>

          <Button asChild size="sm" className="h-8 shrink-0 px-3.5 text-xs hidden sm:flex">
            <Link href="/checkout">Get lifetime access</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="shrink-0 sm:hidden"
                aria-label="Open menu"
              >
                <List className="size-5" weight="bold" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader className="text-left">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav
                className="flex flex-col gap-0.5 px-2 pb-4"
                aria-label="Mobile navigation"
              >
                <SheetClose asChild>
                  <Link href="/account" className={navLinkClassName}>
                    Sign in
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    href="https://nouploadpdf.featurebase.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={navLinkClassName}
                  >
                    Feedback
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
