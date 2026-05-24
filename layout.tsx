import type { Metadata, Viewport } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '788 On The Sea | Luxury Oceanfront Dining in Lagos',
  description: 'Escape the noise of Lagos and indulge in an unforgettable oceanfront dining experience crafted for romance, celebration, and elevated living. Located in Twinwaters, Lekki.',
  keywords: ['luxury restaurant', 'Lagos', 'oceanfront dining', 'seafood', 'fine dining', 'romantic dinner', 'Lekki', 'waterfront'],
  authors: [{ name: '788 On The Sea' }],
  openGraph: {
    title: '788 On The Sea | Luxury Oceanfront Dining',
    description: 'Experience luxury dining by the Atlantic. Fine seafood, Italian cuisine, and unforgettable ocean views.',
    type: 'website',
    locale: 'en_NG',
  },
  twitter: {
    card: 'summary_large_image',
    title: '788 On The Sea | Luxury Oceanfront Dining',
    description: 'Experience luxury dining by the Atlantic.',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a3a2e',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
