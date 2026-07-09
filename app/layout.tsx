import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Custom Packaging Lane — Cinematic Custom Packaging & Printing',
  description:
    'Custom Packaging Lane designs and manufactures award-winning custom packaging for luxury, beauty, cannabis, food & retail brands. Foil, embossing, spot UV — hand-finished.',
  keywords: ['custom packaging', 'luxury packaging', 'mailer boxes', 'rigid boxes', 'cosmetic packaging'],
  openGraph: {
    title: 'Custom Packaging Lane',
    description: 'Packaging that opens like a moment.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="grain">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
