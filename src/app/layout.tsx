import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkVault — Shorten, Share, Track',
  description: 'Create short links and track their clicks in real time. Free, fast, and yours.',
  openGraph: {
    title: 'LinkVault — Shorten, Share, Track',
    description: 'Create short links and track their clicks in real time.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
