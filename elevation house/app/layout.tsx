import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LanguageSelector from '@/components/common/LanguageSelector';
import FloatingChatButton from '@/components/common/FloatingChatButton';
import { Toaster } from 'react-hot-toast';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'House Plan Generator - 2D & 3D Floor Plans',
  description: 'Professional house plan generator for creating 2D floor plans, 3D models, and elevations',
  keywords: 'house plan, floor plan, 3D model, architecture, home design',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans`}>
        <Providers>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
          <LanguageSelector />
          <FloatingChatButton />
          <Toaster position="top-right" />
        </Providers>
      </body>
    </html>
  );
}

