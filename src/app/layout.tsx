import './globals.css'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import WhatsAppFloat from '@/components/WhatsAppFloat'

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://odhisika.dev'),
  title: 'Francis Odhisika | Full-Stack Developer & Crypto Trader',
  description: 'Professional portfolio of Francis Odhisika - Full-stack web/mobile developer and cryptocurrency/forex trader with 3+ years of experience building scalable applications and profitable trading strategies.',
  keywords: ['web developer', 'full-stack developer', 'crypto trader', 'forex trader', 'Next.js', 'React', 'Node.js', 'mobile developer'],
  authors: [{ name: 'Francis Odhisika', url: 'https://github.com/Odhisika' }],
  creator: 'Francis Odhisika',
  publisher: 'Francis Odhisika',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://odhisika.dev',
    title: 'Francis Odhisika | Full-Stack Developer & Crypto Trader',
    description: 'Professional portfolio showcasing enterprise-grade web applications, mobile solutions, and trading systems. Specializing in React, Next.js, Node.js, and algorithmic trading.',
    siteName: 'Francis Odhisika Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Francis Odhisika - Full-Stack Developer & Crypto Trader',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Francis Odhisika | Full-Stack Developer & Crypto Trader',
    description: '3+ years building scalable web apps and profitable trading strategies. React • Next.js • Node.js • Crypto Trading',
    images: ['/og-image.jpg'],
    creator: '@Odhisika',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://odhisika.dev" />
      </head>
      <body className={plusJakartaSans.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <WhatsAppFloat />
        </ThemeProvider>
      </body>
    </html>
  )
}