import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TutorMint — Pay for skills, learn instantly",
  description:
    "Book micro tutoring sessions and pay tutors directly with cUSD via MiniPay. Fast, affordable, mobile-first education payments.",
  keywords: ["tutoring", "skills", "learning", "blockchain", "cUSD", "MiniPay", "mobile"],
  generator: "v0.app",
  openGraph: {
    title: "TutorMint — Pay for skills, learn instantly",
    description:
      "Book micro tutoring sessions and pay tutors directly with cUSD via MiniPay. Fast, affordable, mobile-first education payments.",
    type: "website",
    url: "https://tutormint.app",
    siteName: "TutorMint",
  },
  twitter: {
    card: "summary_large_image",
    title: "TutorMint — Pay for skills, learn instantly",
    description:
      "Book micro tutoring sessions and pay tutors directly with cUSD via MiniPay. Fast, affordable, mobile-first education payments.",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0077D1" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
