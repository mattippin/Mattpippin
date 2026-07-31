import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AIChatWidget } from '@/components/AIChatWidget';
import { SchemaScript } from '@/components/SchemaScript';
import { SITE } from '@/lib/constants';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name} | Premium Organic Pet Supplies`,
    template: `%s | ${SITE.name}`
  },
  description: SITE.shortDescription,
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  keywords: [
    'organic pet supplies',
    'premium dog food',
    'premium cat food',
    'pet supplements',
    'AI pet product finder',
    'veteran owned pet supply'
  ],
  alternates: {
    canonical: SITE.domain
  },
  openGraph: {
    title: `${SITE.name} | Premium Organic Pet Supplies`,
    description: SITE.shortDescription,
    url: SITE.domain,
    siteName: SITE.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=82',
        width: 1200,
        height: 630,
        alt: 'A happy dog and cat for Mossbark premium pet supplies'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Premium Organic Pet Supplies`,
    description: SITE.shortDescription,
    images: ['https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=82']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1
    }
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f3ea' },
    { media: '(prefers-color-scheme: dark)', color: '#10231c' }
  ],
  colorScheme: 'light dark'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.domain,
    slogan: SITE.tagline,
    email: SITE.supportEmail,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country
    },
    sameAs: [
      'https://www.instagram.com/mossbark',
      'https://www.facebook.com/mossbark',
      'https://www.tiktok.com/@mossbark'
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.domain}/shop?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <html lang="en">
      <body>
        <SchemaScript id="organization-jsonld" data={[organizationSchema, websiteSchema]} />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <AIChatWidget />
        <Analytics />
      </body>
    </html>
  );
}
