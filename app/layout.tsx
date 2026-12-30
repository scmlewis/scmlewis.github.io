import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1a22" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL("https://scmlewis.github.io"),
  title: "@scmlewis — AI-Assisted Product Builder",
  description: "AI-assisted product builder. I turn messy real-world data into decision tools.",
  openGraph: {
    title: "@scmlewis — AI-Assisted Product Builder",
    description: "AI-assisted product builder. I turn messy real-world data into decision tools.",
    url: "https://scmlewis.github.io",
    siteName: "@scmlewis",
    type: "website",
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
    <html lang="en" className="dark bg-background">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
