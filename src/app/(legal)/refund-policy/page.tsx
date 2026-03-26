import Link from "next/link"

export default function RefundPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-0 pb-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 font-bold text-4xl text-foreground tracking-tight">
        NoUploadPDF – Refund Policy
      </h1>
      <p className="mb-8 text-muted-foreground text-sm">
        <strong>Last updated:</strong> March 26, 2026
      </p>

      <div className="space-y-6 text-base text-foreground/90 leading-7">
        <p>
          This Refund Policy describes how purchases work for the NoUploadPDF
          desktop application when you buy from DANIEL MARQUES PINTO CONSULTORIA
          EM TECNOLOGIA DA INFORMACAO LTDA, doing business as NoUploadPDF
          (&quot;NoUploadPDF&quot;, &quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;).
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          1. One-time license
        </h2>
        <p>
          NoUploadPDF is sold as a <strong>one-time digital license</strong> for
          desktop software (not a subscription). You receive access through a
          download, license key, activation, or equivalent means offered at
          checkout.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          2. Digital product; no refunds after access
        </h2>
        <p>
          <strong>2.1.</strong> The Service is a{" "}
          <strong>digital product</strong>: you get a copy of the software and
          the right to use it under our{" "}
          <Link
            href="/terms"
            className="font-medium text-accent hover:text-accent/80"
          >
            Terms of Service
          </Link>
          . Delivering that good is complete once you can obtain or run the
          software using the access we provide.
        </p>
        <p>
          <strong>2.2.</strong> Due to the nature of digital products,{" "}
          <strong>
            NoUploadPDF cannot be refunded or exchanged once access is granted
          </strong>
          . Access is considered granted when your purchase is fulfilled—for
          example when a download link, license key, activation code, or
          installer is issued, delivered, or first used (whichever applies to
          your order)—because the product cannot be &quot;returned&quot; like a
          physical item.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          3. Before you buy
        </h2>
        <p>
          Please review the product description on nouploadpdf.co, your platform
          requirements, and our policies. If you are unsure whether the app fits
          your workflow, contact us before purchasing:{" "}
          <Link
            href="mailto:hi@danielmarqu.es"
            className="font-medium text-accent hover:text-accent/80"
          >
            hi@danielmarqu.es
          </Link>
          .
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          4. Third-party checkout and mandatory rights
        </h2>
        <p>
          If you paid through a payment or distribution platform, their terms
          and dispute tools may also apply. Nothing in this policy limits any{" "}
          <strong>non-waivable rights</strong> you may have under consumer law
          in your country (including where a statutory right to withdraw exists
          and has not yet expired, if applicable).
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          5. Contact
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
