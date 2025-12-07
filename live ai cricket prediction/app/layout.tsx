import type { Metadata } from 'next'
import { Inter, Poppins, Roboto_Mono } from 'next/font/google'
import './globals.css'
import MobileBottomNav from '@/components/MobileBottomNav'
import OfflineFallback from '@/components/OfflineFallback'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Cricket AI Prediction - Real-Time AI Cricket Predictions',
  description: 'Get real-time AI-powered cricket match predictions, win probability, ball-by-ball analysis, and live commentary for cricket matches worldwide.',
  keywords: 'cricket, AI predictions, cricket predictions, match analysis, live cricket, cricket stats',
  authors: [{ name: 'Cricket AI Prediction' }],
  openGraph: {
    title: 'Cricket AI Prediction - Real-Time AI Cricket Predictions',
    description: 'Get real-time AI-powered cricket match predictions and analysis',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cricket AI Prediction',
    description: 'Real-Time AI Cricket Predictions',
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f5' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0F1F' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0A0F1F" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${robotoMono.variable} font-body antialiased`}>
        <OfflineFallback>
          <div className="min-h-screen flex flex-col bg-premium-bg pb-20 md:pb-0">
            {children}
            <MobileBottomNav />
          </div>
        </OfflineFallback>
      </body>
    </html>
  )
}
