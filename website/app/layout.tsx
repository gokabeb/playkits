import type React from "react"
import type { Metadata } from "next"
import { Fraunces, DM_Sans, IBM_Plex_Mono, Caveat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
})

export const metadata: Metadata = {
  title: "Playkits.org | Healing through play",
  description:
    "A volunteer-run 501(c)(3) that designs evidence-based playkits for children affected by trauma. 200+ kits delivered. 100% of donations go to kits.",
  keywords: ["trauma-informed play", "playkits", "children", "nonprofit", "polyvagal", "self-regulation"],
  openGraph: {
    title: "Playkits.org | Healing through play",
    description: "Evidence-based playkits for children affected by trauma. 200+ kits delivered, 100% to programs.",
    type: "website",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${plexMono.variable} ${caveat.variable}`}
    >
      <body className="bg-paper font-sans text-ink antialiased">
        <Header />
        {children}
        <Footer />
        <div aria-hidden className="page-grain grain" />
        <Analytics />
      </body>
    </html>
  )
}
