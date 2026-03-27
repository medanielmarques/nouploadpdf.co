import Link from "next/link"

export default function RefundPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-0 pb-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 font-bold text-4xl text-foreground tracking-tight">
        NoUploadPDF – Refund Policy
      </h1>
      <p className="mb-8 text-muted-foreground text-sm">
        <strong>Last updated:</strong> March 27, 2026
      </p>

      <div className="space-y-6 text-base text-foreground/90 leading-7">
        <p>
          This Refund Policy describes how refunds work for purchases of the
          NoUploadPDF desktop application. All transactions are processed by{" "}
          <strong>Paddle.com</strong>, our authorised reseller and Merchant of
          Record. Paddle&apos;s own{" "}
          <Link
            href="https://www.paddle.com/legal/refund-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:text-accent/80"
          >
            Refund Policy
          </Link>{" "}
          applies to all purchases and is incorporated here by reference.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          1. 14-day refund window
        </h2>
        <p>
          You may request a refund within <strong>14 days</strong> of your
          purchase date. Refund requests are reviewed by Paddle on a
          case-by-case basis; submission within this period does not guarantee a
          refund. Requests submitted after 14 days of the transaction date will
          not be eligible unless required by applicable law.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          2. How to request a refund
        </h2>
        <p>
          Refunds are handled directly by Paddle. To submit a refund request:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Use the &quot;View receipt&quot; link in your purchase confirmation
            email and select &quot;Request refund&quot;; or
          </li>
          <li>
            Visit{" "}
            <Link
              href="https://paddle.net"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:text-accent/80"
            >
              paddle.net
            </Link>{" "}
            and select the &quot;Request refund&quot; option.
          </li>
        </ul>
        <p>
          If you need help locating your order or have questions, contact us at{" "}
          <Link
            href="mailto:hi@danielmarqu.es"
            className="font-medium text-accent hover:text-accent/80"
          >
            hi@danielmarqu.es
          </Link>{" "}
          and we will assist you.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          3. Statutory rights
        </h2>
        <p>
          Nothing in this policy limits any non-waivable rights you may have
          under consumer protection law in your country. Where local law
          provides a longer or unconditional refund or withdrawal right (for
          example, the 14-day statutory withdrawal right in the EU/EEA/UK), that
          right always applies.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          4. Contact
        </h2>
        <p>
          Questions about this Refund Policy:{" "}
          <Link
            href="mailto:hi@danielmarqu.es"
            className="font-medium text-accent hover:text-accent/80"
          >
            hi@danielmarqu.es
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
