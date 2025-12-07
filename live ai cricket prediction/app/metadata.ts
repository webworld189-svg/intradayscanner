import type { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  title: 'Cricket AI Prediction - Live Match Predictions & Analysis',
  description: 'Get AI-powered cricket predictions, live commentary, win probability, and match analysis for worldwide cricket matches.',
  keywords: 'cricket predictions, AI cricket, match analysis, live cricket, cricket commentary',
  openGraph: {
    title: 'Cricket AI Prediction',
    description: 'AI-powered cricket predictions and live match analysis',
    type: 'website',
    siteName: 'Cricket AI Prediction',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cricket AI Prediction',
    description: 'AI-powered cricket predictions and live match analysis',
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
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#00A651',
}

