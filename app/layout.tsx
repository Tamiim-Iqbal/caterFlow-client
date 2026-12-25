import type { Metadata } from "next"
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Assistant from "@/components/shared/Assistant"
import { AppToaster } from "@/components/app-toaster"
import { AuthProvider } from "@/app/context/AuthContext"
import { cn } from "@/lib/utils"

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "CaterFlow | Catering Service Management Platform",
    template: "%s | CaterFlow",
  },
  description:
    "Explore catering packages, book events and manage your catering services in one place.",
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
      className={cn("antialiased font-sans", display.variable, body.variable)}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
          <Assistant />
          <AppToaster />
        </ThemeProvider>
      </body>
    </html>
  )
}