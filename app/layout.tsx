import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Inter_Tight, Italiana } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight' })
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-plex-mono',
})
const italiana = Italiana({ subsets: ['latin'], weight: '400', variable: '--font-italiana' })

export const metadata: Metadata = {
  title: 'Bodhi Lab — We Are Here and Now',
  description:
    'Bodhi Lab is a community exploring Buddhism and artificial intelligence: contemplative practice, mindful technology, and dialogue.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f3f3ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`bg-background ${interTight.variable} ${plexMono.variable} ${italiana.variable}`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
