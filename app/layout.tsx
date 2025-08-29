import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: "CareerFit - AI-Powered Job Matching",
  description:
    "Find roles you fit. See gaps. Fix fast. Upload your resume and get instant job matches with AI-powered improvement suggestions.",
  generator: "v0.app",
  keywords: ["job matching", "resume optimization", "AI career", "job search", "resume improvement"],
  authors: [{ name: "CareerFit" }],
  openGraph: {
    title: "CareerFit - AI-Powered Job Matching",
    description: "Find roles you fit. See gaps. Fix fast.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased dark`}>
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
