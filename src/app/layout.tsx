import type { Metadata } from "next"
import { JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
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
        spaceGrotesk.variable,
        jetbrainsMono.variable,
      )}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  )
}
