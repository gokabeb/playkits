import type React from "react"
import type { Metadata } from "next"
import { Figtree } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { heroFilm } from "@/lib/photos"
import { site } from "@/lib/site"
import "./globals.css"

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "./" },
  title: "Playkits.org | Play kits for children healing from trauma",
  description:
    "A volunteer-run 501(c)(3) that designs evidence-based playkits for children affected by trauma. 200+ kits delivered. 100% of donations go to kits.",
  keywords: ["trauma-informed play", "playkits", "children", "nonprofit", "polyvagal", "self-regulation"],
  openGraph: {
    title: "Playkits.org | Play kits for children healing from trauma",
    description: "Evidence-based playkits for children affected by trauma. 200+ kits delivered, 100% to programs.",
    type: "website",
    siteName: site.orgName,
    url: "./",
    images: [{ url: heroFilm.shareImage, width: 1200, height: 627, alt: heroFilm.alt }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="bg-paper font-sans text-ink antialiased">
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
