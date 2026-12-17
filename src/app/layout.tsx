import { Inter, Syne } from 'next/font/google';
import Header from '@/components/Header/header';
import PremiumFooter from '@/components/Footer/Footer';
import type { Metadata } from 'next';

import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' });

export const metadata: Metadata = {
  title: 'RF Cameras - Premium Cameras and Lenses',
  description: 'Capture Moments with Premium Cameras.',
  icons: {
    icon: 'https://media.raihsuite.com/RS0009/web/Tittle-logo/Rf-camera-title-logo.png',
    shortcut: 'https://media.raihsuite.com/RS0009/web/Tittle-logo/Rf-camera-title-logo.png',
    apple: 'https://media.raihsuite.com/RS0009/web/Tittle-logo/Rf-camera-title-logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-[#FAFAFA] text-gray-900 selection:bg-brand-700 selection:text-white">
        <Header />
        <main className="flex-grow">{children}</main>
        <PremiumFooter />
      </body>
    </html>
  );
}