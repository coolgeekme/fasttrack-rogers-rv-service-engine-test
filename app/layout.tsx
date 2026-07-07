import type { Metadata } from 'next'
import './globals.css'
import config from '../site.config.json'

export const metadata: Metadata = {
  title: config.businessName,
  description: config.tagline,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
