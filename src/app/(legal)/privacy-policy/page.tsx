import Link from "next/link"

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-0 pb-12 sm:px-6 lg:px-8">
      <h1 className="mb-4 font-bold text-4xl text-foreground tracking-tight">
        NoUploadPDF – Privacy Policy
      </h1>
      <p className="mb-8 text-muted-foreground text-sm">
        <strong>Last updated:</strong> March 26, 2026
      </p>

      <div className="space-y-6 text-base text-foreground/90 leading-7">
        <p>
          This Privacy Policy describes how DANIEL MARQUES PINTO CONSULTORIA EM
          TECNOLOGIA DA INFORMACAO LTDA, doing business as NoUploadPDF
          (&quot;NoUploadPDF&quot;, &quot;we&quot;, &quot;us&quot;, or
          &quot;our&quot;), collects, uses, and shares personal information when
          you use the nouploadpdf.co website, download or license the
          NoUploadPDF desktop application, and interact with related services
          (collectively, the &quot;Service&quot;).
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Desktop application privacy
        </h2>
        <p>
          The NoUploadPDF desktop application operates with complete privacy:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>
            <strong>Local processing:</strong> All PDF merging, splitting, and
            compression run entirely on your device. Your files are never
            uploaded to our servers or any third party.
          </li>
          <li>
            <strong>No telemetry:</strong> The application includes no
            telemetry, tracking, or analytics whatsoever.
          </li>
          <li>
            <strong>No data collection:</strong> The application does not
            collect, transmit, or share any usage data, file contents, or
            personal information.
          </li>
          <li>
            <strong>Support files:</strong> If you contact support and
            voluntarily attach a file, that is separate from normal product use.
          </li>
        </ul>
        <p>
          The sections below apply only to our website at nouploadpdf.co. The
          desktop application operates independently and privately on your
          device.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Information we collect
        </h2>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>
            <strong>Information you provide:</strong> for example, name, email,
            and billing-related details when you purchase a license or contact
            us.
          </li>
          <li>
            <strong>Transaction data:</strong> our payment partners process card
            and payment details; we typically receive limited information about
            the transaction (such as amount, product, and status).
          </li>
          <li>
            <strong>Website and product usage:</strong> for example, IP address,
            browser or app version, general device or OS type, and interactions
            with our site or update checks, as needed to operate and improve the
            Service and security.
          </li>
          <li>
            <strong>Communications:</strong> content of emails or messages you
            send to us.
          </li>
        </ul>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          How we use information
        </h2>
        <p>We use personal information to:</p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>
            Provide, deliver, and support the Service (including licenses).
          </li>
          <li>Process payments and prevent fraud.</li>
          <li>
            Communicate with you about your purchase, updates, or support.
          </li>
          <li>
            Improve the Service, fix issues, and understand aggregate usage.
          </li>
          <li>Comply with law and enforce our terms.</li>
        </ul>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Sharing of information
        </h2>
        <p>
          We do not sell your personal information. We may share data with
          service providers that help us run the Service (such as payment, email
          delivery, or hosting), only as needed for those purposes. We may also
          disclose information if required by law or to protect rights and
          safety.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Data retention
        </h2>
        <p>
          We retain personal information only for as long as necessary to
          fulfill the purposes described in this Policy, or as required by law.
          Purchase and transaction records are kept for the period required by
          applicable tax and accounting regulations. When information is no
          longer needed, we delete or anonymize it using reasonable means.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Data security
        </h2>
        <p>
          We use reasonable safeguards to protect personal information. No
          method of transmission or storage is completely secure.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Your rights
        </h2>
        <p>
          Depending on where you live, you may have rights to access, correct,
          delete, or restrict certain processing of your personal information.
          To make a request, contact{" "}
          <Link
            href="mailto:hi@danielmarqu.es"
            className="font-medium text-accent hover:text-accent/80"
          >
            hi@danielmarqu.es
          </Link>
          . We may need to verify your request as permitted by law.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Children&apos;s privacy
        </h2>
        <p>
          The Service is not directed at children under 18, and we do not
          knowingly collect personal information from minors in that age group.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          International transfers
        </h2>
        <p>
          We may process information in Brazil and other countries where we or
          our providers operate. By using the Service, you understand that data
          may be transferred to jurisdictions with different privacy rules.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Changes to this Privacy Policy
        </h2>
        <p>
          We may update this Policy from time to time. We will post the updated
          version on this page and adjust the &quot;Last updated&quot; date.
          Continued use of the Service after changes means you accept the
          updated Policy, to the extent permitted by law.
        </p>

        <h2 className="mt-10 font-semibold text-2xl text-foreground">
          Contact
        </h2>
        <p>
          Privacy questions:{" "}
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
