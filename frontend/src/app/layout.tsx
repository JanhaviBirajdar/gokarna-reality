import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CompareProvider } from '@/components/CompareContext';
import { CompareBar } from '@/components/CompareContextBar';

export const metadata: Metadata = {
  title: {
    default: 'Gokarna Realty | Land & Plots in Pune, Maharashtra',
    template: '%s | Gokarna Realty Pune',
  },
  description:
    'Discover residential, commercial, and agricultural land and plots exclusively in Pune city with Gokarna Realty. Compare plot metrics, explore Pune localities, and book site visits.',
  keywords: [
    'Gokarna Realty',
    'Pune land for sale',
    'Pune plots',
    'NA plots Pune',
    'Residential plots Pune',
    'Commercial land Pune',
    'Agricultural land Pune',
  ],
  openGraph: {
    title: 'Gokarna Realty — Find Your Land. Build Your Future.',
    description: 'Explore land and plots across Pune with Gokarna Realty.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen flex flex-col bg-ivory-100 text-charcoal-900">
        <CompareProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CompareBar />
        </CompareProvider>
      </body>
    </html>
  );
}
