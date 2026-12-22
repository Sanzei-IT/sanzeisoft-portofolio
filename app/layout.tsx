import type React from "react"
import { Geist_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

export const metadata = {
  title: "Sanzéi Soft — Independent Digital Studio",
  description: "An independent digital studio in Probolinggo, Indonesia. Thoughtful web experiences, digital craft and creative technology by Sandi Zawabi Alallah.",
  metadataBase: new URL("https://sanzeisoft.com"),
  openGraph: {
    title: "Sanzéi Soft — Independent Digital Studio",
    description: "Thoughtful web experiences, digital craft and creative technology from Probolinggo, Indonesia.",
    type: "website",
    locale: "en_ID",
  },
}

export const viewport = {
  themeColor: "#101110",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${spaceGrotesk.variable} ${geistMono.variable}`}>
    <body className="font-sans">{children}</body>
  </html>
}
