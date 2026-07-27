import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AB INNOVATION — Digital Agency Building Africa\u2019s Best Products',
  description:
    'AB INNOVATION is a premium digital agency crafting world-class web, product, and AI experiences for ambitious brands across Africa and beyond.',
  generator: 'v0.app',
  keywords: [
    'digital agency',
    'web development',
    'UI UX design',
    'branding',
    'AI automation',
    'Africa',
  ],
  openGraph: {
    title: 'AB INNOVATION — Digital Experiences That Drive Growth',
    description:
      'Premium web, product, and AI experiences for ambitious brands across Africa and beyond.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#071d49',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
