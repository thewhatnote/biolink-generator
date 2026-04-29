import type { Metadata } from 'next';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';

const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export const metadata: Metadata = {
  title: {
    default: 'BioLink — Free Link in Bio Maker | Linktree Alternative',
    template: '%s | BioLink',
  },
  description: 'Create your perfect link in bio page for free. The best Linktree alternative — custom themes, click analytics, no coding needed. Start in 2 minutes.',
  keywords: ['link in bio', 'bio link maker', 'linktree alternative', 'bio link free', 'link in bio page', 'biolink'],
  authors: [{ name: 'BioLink' }],
  creator: 'BioLink',
  metadataBase: new URL('https://biolink.in'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://biolink.in',
    siteName: 'BioLink',
    title: 'BioLink — Free Link in Bio Maker',
    description: 'Create your perfect link in bio page for free. Custom themes, click analytics, no coding needed.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BioLink — Free Link in Bio Maker',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BioLink — Free Link in Bio Maker',
    description: 'Create your perfect link in bio page for free. The best Linktree alternative.',
    images: ['/og-image.png'],
    creator: '@biolink_in',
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
  alternates: {
    canonical: 'https://biolink.in',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {plausibleDomain && (
          <script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.tagged-events.js"
          />
        )}
      </head>
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
