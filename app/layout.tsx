import type React from "react"
import type { Metadata, Viewport } from "next"
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1016" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL("https://scmlewis.github.io"),
  title: {
    default: "@scmlewis — AI-Assisted Product Builder | Hong Kong Civic Tech & PWAs",
    template: "%s | @scmlewis",
  },
  description:
    "Portfolio of @scmlewis, an AI-assisted product builder in Hong Kong turning messy real-world data into fast, mobile-first decision tools, Hong Kong civic tech apps, and local-first PWAs.",
  keywords: [
    "scmlewis",
    "AI-assisted product builder",
    "Hong Kong civic tech",
    "Hong Kong open data",
    "decision tools",
    "local-first PWA",
    "Sushiro HK Live",
    "ShadeWalk HK",
    "HK.ETA",
    "ParkingHK",
    "ThermaPace",
    "PortfolioLab",
    "TypeScript",
    "Next.js",
    "Python",
    "data analytics portfolio",
  ],
  authors: [{ name: "scmlewis", url: "https://github.com/scmlewis" }],
  creator: "scmlewis",
  publisher: "scmlewis",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "@scmlewis — AI-Assisted Product Builder",
    description:
      "Turning messy real-world data into fast, mobile-first Hong Kong decision tools, civic tech utilities, and local-first PWAs.",
    url: "https://scmlewis.github.io/",
    siteName: "@scmlewis",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "@scmlewis — AI-Assisted Product Builder",
    description:
      "Turning messy real-world data into fast, mobile-first Hong Kong decision tools & local-first PWAs.",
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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary/25 selection:text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <div className="bg-grain pointer-events-none fixed inset-0 z-40 opacity-[0.03] dark:opacity-[0.045]" aria-hidden="true" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
