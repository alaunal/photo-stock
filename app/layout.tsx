import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { ErrorBoundary } from "@/components/error-boundary"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "PixaGallery - Free Photos, Illustrations & Videos",
  description: "Discover and download high-quality free photos, illustrations, and videos from Pixabay",
  generator: "v0.app",
  keywords: ["free photos", "stock images", "illustrations", "videos", "pixabay", "download"],
  authors: [{ name: "PixaGallery" }],
  openGraph: {
    title: "PixaGallery - Free Photos, Illustrations & Videos",
    description: "Discover and download high-quality free photos, illustrations, and videos from Pixabay",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ErrorBoundary>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
            <Suspense>{children}</Suspense>
            <Toaster />
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
