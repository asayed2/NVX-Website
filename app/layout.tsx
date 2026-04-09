import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Space_Grotesk, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700']
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600']
})

export const metadata: Metadata = {
  title: 'NVX — Venture Capital',
  description: 'Funding the companies the future can\'t afford to miss. Early-stage venture capital for transformative technology.',
  generator: 'Next.js',
  keywords: ['venture capital', 'VC', 'investment', 'startups', 'technology', 'early-stage'],
  authors: [{ name: 'NVX' }],
  openGraph: {
    title: 'NVX — Venture Capital',
    description: 'Funding the companies the future can\'t afford to miss.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NVX — Venture Capital',
    description: 'Funding the companies the future can\'t afford to miss.',
  },
  icons: {
    icon: '/icon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html 
      lang="en" 
      className={`${GeistSans.variable} ${GeistMono.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className={`${GeistSans.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
