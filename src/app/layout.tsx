import type { Metadata } from "next"
import { Instrument_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "NoUploadPDF - Merge, Split & Compress PDFs Locally",
  description:
    "A fast, private PDF tool that runs entirely on your machine. Merge, split, and compress PDFs without uploading a single file. One-time purchase, no subscription.",
  keywords: [
    "PDF",
    "merge PDF",
    "split PDF",
    "compress PDF",
    "local PDF tool",
    "privacy",
    "no upload",
    "desktop PDF",
  ],
  openGraph: {
    title: "NoUploadPDF - Your Files Never Leave Your Machine",
    description:
      "Merge, split, and compress PDFs locally. No uploads, no cloud, no nonsense.",
    type: "website",
    url: "https://nouploadpdf.co",
  },
  twitter: {
    card: "summary_large_image",
    title: "NoUploadPDF - Your Files Never Leave Your Machine",
    description:
      "Merge, split, and compress PDFs locally. No uploads, no cloud, no nonsense.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        instrumentSans.variable,
        jetbrainsMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  )
}
