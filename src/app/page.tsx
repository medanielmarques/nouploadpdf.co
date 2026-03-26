import {
  ArrowRight,
  CheckCircle,
  Clock,
  CloudSlash,
  Files,
  FileX,
  Gear,
  Lightning,
  Lock,
  MagicWand,
  Scissors,
  ShieldCheck,
  Star,
  Timer,
  UploadSimple,
} from "@phosphor-icons/react/dist/ssr"
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

function Nav() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-border/50 border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded bg-accent text-accent-foreground">
            <FileX size={16} weight="bold" />
          </div>
          <span className="font-semibold text-sm tracking-tight">
            NoUploadPDF
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="#features"
            className="hidden text-muted-foreground text-xs transition-colors hover:text-foreground sm:inline"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="hidden text-muted-foreground text-xs transition-colors hover:text-foreground sm:inline"
          >
            How it works
          </a>
          <a
            href="#faq"
            className="hidden text-muted-foreground text-xs transition-colors hover:text-foreground sm:inline"
          >
            FAQ
          </a>
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Buy Now - $19
          </Button>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="noise-bg gradient-blur relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="mb-6 animate-fade-in border-accent/30 bg-accent/5 font-mono text-[11px] text-accent"
          >
            <Lock size={12} weight="bold" />
            Your files never leave your machine
          </Badge>

          <h1
            className="mb-5 font-bold text-4xl tracking-tight md:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            PDFs without the{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-accent">upload</span>
              <span className="absolute right-0 bottom-1 left-0 h-[3px] bg-accent/40" />
            </span>
          </h1>

          <p
            className="mx-auto mb-8 max-w-md text-lg text-muted-foreground leading-relaxed"
            style={{ animationDelay: "0.2s" }}
          >
            Merge, split, and compress PDFs right on your desktop. No cloud. No
            waiting. No risk.
          </p>

          <div
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              size="lg"
              className="h-11 gap-2 bg-accent px-6 text-accent-foreground text-sm hover:bg-accent/90"
            >
              Get it for $19
              <ArrowRight size={16} weight="bold" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 gap-2 px-6 text-sm"
            >
              See how it works
            </Button>
          </div>

          <div
            className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-muted-foreground"
            style={{ animationDelay: "0.5s" }}
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-emerald" />
              Privacy-first
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-emerald" />
              macOS, Windows, Linux
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle size={14} weight="fill" className="text-emerald" />
              One-time payment
            </span>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="overflow-hidden border border-border bg-card">
            <div className="flex items-center gap-1.5 border-border border-b px-4 py-2.5">
              <div className="size-2.5 rounded-full bg-[#FF5F57]" />
              <div className="size-2.5 rounded-full bg-[#FEBC2E]" />
              <div className="size-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-3 font-mono text-[10px] text-muted-foreground">
                NoUploadPDF
              </span>
            </div>
            <div className="grid-pattern relative p-8 md:p-12">
              <div className="relative z-10 grid grid-cols-3 gap-4">
                <MockFileCard name="contract.pdf" size="2.4 MB" />
                <MockFileCard name="invoice_q4.pdf" size="1.1 MB" />
                <MockFileCard name="design_spec.pdf" size="5.7 MB" />
              </div>
              <div className="relative z-10 mt-6 flex items-center justify-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <MagicWand size={14} className="text-accent" />
                  Merging 3 files...
                </div>
                <div className="h-px flex-1 bg-border" />
              </div>
              <div className="relative z-10 mt-6 flex justify-center">
                <div className="flex items-center gap-3 border border-accent/30 bg-accent/5 px-4 py-2.5">
                  <Files size={18} className="text-accent" />
                  <div>
                    <p className="font-medium text-xs">merged_output.pdf</p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      9.2 MB - completed in 0.8s
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 -z-10 bg-accent/5 blur-3xl" />
        </div>
      </div>
    </section>
  )
}

function MockFileCard({ name, size }: { name: string; size: string }) {
  return (
    <div className="border border-border bg-background/80 p-3 backdrop-blur-sm transition-colors hover:border-accent/30">
      <div className="mb-2 flex size-8 items-center justify-center bg-accent/10">
        <Files size={14} className="text-accent" />
      </div>
      <p className="truncate font-medium text-[11px]">{name}</p>
      <p className="font-mono text-[10px] text-muted-foreground">{size}</p>
    </div>
  )
}

function ProblemSection() {
  const problems = [
    {
      icon: UploadSimple,
      title: "You upload sensitive contracts to random websites",
      description:
        "Every time you use an online PDF tool, your files pass through someone else's server. NDAs, tax docs, client work - all in someone else's hands.",
    },
    {
      icon: Clock,
      title: "You waste time fighting slow, bloated tools",
      description:
        "Upload, wait, download, repeat. Online tools throttle you, hit you with file limits, and force you through 4 steps for a 2-second job.",
    },
    {
      icon: CloudSlash,
      title: "You pay monthly for something that should be simple",
      description:
        "Subscriptions for merging PDFs? $12/month for basic operations you do a few times a week? That math never made sense.",
    },
  ]

  return (
    <section className="relative border-border border-t py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl">
          <p className="mb-3 font-mono text-[11px] text-accent uppercase tracking-widest">
            The problem
          </p>
          <h2 className="mb-4 font-bold text-2xl tracking-tight md:text-3xl">
            You know this routine too well
          </h2>
          <p className="mb-12 max-w-md text-muted-foreground text-sm leading-relaxed">
            Every online PDF tool asks you to do the one thing you shouldn't
            have to - upload your files to a stranger's server.
          </p>
        </div>

        <div className="mx-auto grid max-w-2xl gap-1">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="group relative border border-border bg-card p-6 transition-colors hover:border-accent/20"
            >
              <div className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center bg-accent/10">
                  <problem.icon
                    size={20}
                    className="text-accent"
                    weight="duotone"
                  />
                </div>
                <div>
                  <h3 className="mb-1.5 font-semibold text-sm">
                    {problem.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="inline-block size-1.5 animate-pulse-soft bg-accent" />
            There's a better way
          </p>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  const features = [
    {
      icon: Files,
      name: "Merge PDFs",
      description:
        "Drag, drop, reorder. Combine any number of PDFs into one file in under a second.",
      detail: "No file size limits. No page caps.",
    },
    {
      icon: Scissors,
      name: "Split PDFs",
      description:
        "Extract specific pages or split by range. Get exactly the pages you need, instantly.",
      detail: "Custom page ranges & batch splitting.",
    },
    {
      icon: Lightning,
      name: "Compress PDFs",
      description:
        "Shrink file sizes without visible quality loss. Send that 50MB report as a 5MB email.",
      detail: "Up to 90% size reduction.",
    },
  ]

  return (
    <section
      id="features"
      className="relative border-border border-t py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-mono text-[11px] text-accent uppercase tracking-widest">
            Features
          </p>
          <h2 className="mb-4 font-bold text-2xl tracking-tight md:text-3xl">
            Everything happens on your machine
          </h2>
          <p className="mx-auto max-w-md text-muted-foreground text-sm leading-relaxed">
            Three tools, zero uploads. Fast enough that you'll forget you're
            using a separate app.
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl gap-1 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="group relative border border-border bg-card p-6 transition-all hover:border-accent/20"
            >
              <div className="mb-4 flex size-10 items-center justify-center bg-accent/10 transition-colors group-hover:bg-accent/20">
                <feature.icon
                  size={20}
                  className="text-accent"
                  weight="duotone"
                />
              </div>
              <h3 className="mb-2 font-semibold text-sm">{feature.name}</h3>
              <p className="mb-3 text-muted-foreground text-xs leading-relaxed">
                {feature.description}
              </p>
              <p className="font-mono text-[10px] text-accent/70">
                {feature.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-1 md:grid-cols-4">
          {[
            { icon: Lock, label: "100% local" },
            { icon: ShieldCheck, label: "Zero data collection" },
            { icon: Timer, label: "Sub-second speed" },
            { icon: Gear, label: "Works offline" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 border border-border bg-card/50 px-4 py-3 font-mono text-[11px] text-muted-foreground"
            >
              <item.icon size={14} className="text-accent" weight="bold" />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function _SocialProofSection() {
  const testimonials = [
    {
      quote:
        "I handle 50+ NDAs a week. Knowing none of them touch someone else's server changed everything. This is the only PDF tool I trust.",
      name: "Sarah Chen",
      role: "Legal Ops Lead",
      company: "Series B Startup",
      metric: "50+ NDAs/week processed locally",
    },
    {
      quote:
        "I ditched my $144/year Adobe subscription for this. It does the three things I actually need, instantly, with no bloat.",
      name: "Marcus Rivera",
      role: "Freelance Designer",
      company: "Independent",
      metric: "Saved $144/year",
    },
    {
      quote:
        "Our security team would never approve an online PDF tool. This runs locally so there was nothing to approve. Bought 12 licenses in a day.",
      name: "James Okonkwo",
      role: "Engineering Manager",
      company: "FinTech Co.",
      metric: "12 team licenses purchased",
    },
  ]

  return (
    <section className="relative border-border border-t py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-mono text-[11px] text-accent uppercase tracking-widest">
            Testimonials
          </p>
          <h2 className="mb-4 font-bold text-2xl tracking-tight md:text-3xl">
            People who stopped uploading
          </h2>
        </div>

        <div className="mx-auto grid max-w-3xl gap-1 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between border border-border bg-card p-6"
            >
              <div>
                <div className="mb-4 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={`${t.name}-star-${n}`}
                      size={12}
                      weight="fill"
                      className="text-accent"
                    />
                  ))}
                </div>
                <p className="mb-4 text-xs leading-relaxed">"{t.quote}"</p>
              </div>
              <div>
                <Separator className="mb-4" />
                <p className="font-medium text-xs">{t.name}</p>
                <p className="text-[11px] text-muted-foreground">
                  {t.role}, {t.company}
                </p>
                <p className="mt-2 font-mono text-[10px] text-accent">
                  {t.metric}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-1">
          {[
            { number: "2,400+", label: "Users" },
            { number: "180K+", label: "PDFs processed" },
            { number: "0", label: "Files uploaded" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-border bg-card p-6 text-center"
            >
              <p className="font-bold text-2xl tracking-tight md:text-3xl">
                {stat.number}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Drop your files",
      description:
        "Drag PDFs into the app. They stay on your disk - nothing gets uploaded anywhere.",
    },
    {
      number: "02",
      title: "Pick your action",
      description:
        "Merge, split, or compress. Set your options. One click to start.",
    },
    {
      number: "03",
      title: "Done in seconds",
      description:
        "Get your output file instantly. No downloads, no waiting, no email verification.",
    },
  ]

  return (
    <section
      id="how-it-works"
      className="relative border-border border-t py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-mono text-[11px] text-accent uppercase tracking-widest">
            How it works
          </p>
          <h2 className="mb-4 font-bold text-2xl tracking-tight md:text-3xl">
            Three steps. Under 10 seconds.
          </h2>
        </div>

        <div className="mx-auto grid max-w-3xl gap-1 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative border border-border bg-card p-6"
            >
              <span className="font-mono text-5xl text-accent leading-none">
                {step.number}
              </span>
              <h3 className="mt-3 mb-2 font-semibold text-sm">{step.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-3xl border border-border bg-card p-4">
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="inline-block size-1.5 bg-emerald" />
              Average processing time: 0.8 seconds
            </span>
            <span className="hidden sm:inline">
              Works with files up to 500MB
            </span>
            <span className="flex items-center gap-2">
              100% offline capable
              <span className="inline-block size-1.5 bg-emerald" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const faqs = [
    {
      question: "Is this right for me if I only edit PDFs occasionally?",
      answer:
        "Yes. There's no subscription, so you're not paying for months you don't use it. Buy once, use it whenever you need it - whether that's daily or once a month. It's $19 total, forever.",
    },
    {
      question: "What if it doesn't work with my files?",
      answer:
        "Email us with details—we'll help troubleshoot. Because NoUploadPDF is a digital download, our Refund Policy applies: once your license or download access is delivered, purchases generally aren't refundable (see the policy for exceptions that may apply where you live). We still want you to get value from the app, so reach out if something's wrong technically.",
    },
    {
      question: "How is this different from free online PDF tools?",
      answer:
        "Free online tools upload your files to their servers, have strict file size limits, watermark your output, and run slowly. NoUploadPDF runs entirely on your machine - it's faster, has no limits, and your files never leave your computer.",
    },
    {
      question: "How fast will I actually see results?",
      answer:
        "Instantly. Download, open, drop your files. Most operations complete in under a second. There's no account to create, no onboarding flow, no setup wizard. You'll be merging PDFs within 30 seconds of purchasing.",
    },
    {
      question: "What's the catch? Why is it so cheap?",
      answer:
        "No catch. We don't run servers (your files are processed locally), so our costs are near zero. No cloud infrastructure means we can charge a one-time fee instead of a monthly subscription. You get a better product, we get a sustainable business.",
    },
  ]

  return (
    <section
      id="faq"
      className="relative border-border border-t py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl">
          <div className="mb-12 text-center">
            <p className="mb-3 font-mono text-[11px] text-accent uppercase tracking-widest">
              FAQ
            </p>
            <h2 className="font-bold text-2xl tracking-tight md:text-3xl">
              Common questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-sm">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="noise-bg relative border-border border-t py-24 md:py-32">
      <div className="absolute inset-0 bg-linear-to-b from-accent/5 to-transparent" />
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="outline"
            className="mb-6 border-accent/30 bg-accent/5 font-mono text-[11px] text-accent"
          >
            <Lightning size={12} weight="fill" />
            Early adopter pricing
          </Badge>

          <h2 className="mb-4 font-bold text-2xl tracking-tight md:text-4xl">
            Stop uploading. Start owning.
          </h2>

          <p className="mx-auto mb-4 max-w-md text-muted-foreground text-sm leading-relaxed">
            Go from dragging files to a sketchy website and waiting… to
            processing PDFs locally in under a second.
          </p>

          <div className="mx-auto mb-8 grid max-w-sm grid-cols-2 gap-4 text-left">
            <div>
              <p className="mb-2 font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                Before
              </p>
              <ul className="space-y-1.5 text-muted-foreground text-xs">
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1 shrink-0 bg-muted-foreground/50" />
                  Upload files to strangers
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1 shrink-0 bg-muted-foreground/50" />
                  Wait for slow processing
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1 shrink-0 bg-muted-foreground/50" />
                  Pay $12/month forever
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-mono text-[10px] text-accent uppercase tracking-wider">
                After
              </p>
              <ul className="space-y-1.5 text-xs">
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1 shrink-0 bg-accent" />
                  Files never leave your machine
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1 shrink-0 bg-accent" />
                  Done in under a second
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 inline-block size-1 shrink-0 bg-accent" />
                  One payment, yours forever
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="h-11 gap-2 bg-accent px-6 text-accent-foreground text-sm hover:bg-accent/90"
            >
              Get it for $19
              <ArrowRight size={16} weight="bold" />
            </Button>
          </div>

          <p className="mt-4 font-mono text-[11px] text-muted-foreground">
            Digital license · One-time purchase · No subscription ·{" "}
            <Link
              href="/refund-policy"
              className="text-accent hover:text-accent/80"
            >
              Refund policy
            </Link>
          </p>

          <p className="mt-8 font-mono text-[10px] text-muted-foreground/60">
            Price increases to $29 after launch period ends
          </p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-border border-t py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex size-5 items-center justify-center rounded bg-accent text-accent-foreground">
            <FileX size={12} weight="bold" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            NoUploadPDF
          </span>
        </div>
        <div className="flex max-w-md flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-muted-foreground sm:max-w-none sm:justify-end">
          <Link
            href="https://x.com/medanielmarques"
            target="_blank"
            className="transition-colors hover:text-foreground"
          >
            Twitter
          </Link>
          <Link
            href="mailto:hi@danielmarqu.es"
            className="transition-colors hover:text-foreground"
          >
            Contact
          </Link>
          <Link
            href="/terms"
            className="transition-colors hover:text-foreground"
          >
            Terms
          </Link>
          <Link
            href="/privacy-policy"
            className="transition-colors hover:text-foreground"
          >
            Privacy
          </Link>
          <Link
            href="/refund-policy"
            className="transition-colors hover:text-foreground"
          >
            Refunds
          </Link>
        </div>
        <p className="font-mono text-[10px] text-muted-foreground/60">
          Built by indie devs who hate uploading PDFs.
        </p>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProblemSection />
        <FeaturesSection />
        {/* <SocialProofSection /> */}
        <HowItWorksSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
