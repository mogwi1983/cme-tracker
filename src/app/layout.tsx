import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rodriguez Kids Family Hub',
  description: 'The Rodriguez family hub - schedules, wishlists, events & more',
  metadataBase: new URL('https://rodriguezkids.com'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-rodriguez-sky/20 via-white to-rodriguez-mint/20">
        {children}
      </body>
    </html>
  )
}
