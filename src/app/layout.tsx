import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { QuickContactBar } from '@/components/ui/QuickContactBar';
import { SCHOOL_CONTACT } from '@/lib/navigation';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://rsv.journeysafari.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'RSV Group of Schools, Bikaner | CBSE Education & Holistic Excellence Since 1959',
  description:
    'Established in 1959, RSV Group of Schools in Bikaner (CBSE Affiliation No. 1730214) offers quality co-educational English-medium education from Nursery to Class XII.',
  icons: {
    icon: SCHOOL_CONTACT.faviconUrl,
    apple: SCHOOL_CONTACT.faviconUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SCHOOL_CONTACT.name,
    images: [
      {
        url: SCHOOL_CONTACT.faviconUrl,
        width: 512,
        height: 512,
        alt: 'RSV Group of Schools Official Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RSV Group of Schools, Bikaner | CBSE Education & Holistic Excellence Since 1959',
    description:
      'Established in 1959, RSV Group of Schools in Bikaner (CBSE Affiliation No. 1730214) offers quality co-educational English-medium education from Nursery to Class XII.',
    images: [SCHOOL_CONTACT.faviconUrl],
  },
};

const SCHOOL_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: SCHOOL_CONTACT.name,
  url: SITE_URL,
  logo: `${SITE_URL}${SCHOOL_CONTACT.logoUrl}`,
  foundingDate: '1959',
  identifier: {
    '@type': 'PropertyValue',
    name: 'CBSE Affiliation Number',
    value: SCHOOL_CONTACT.cbseAffiliation,
  },
  telephone: SCHOOL_CONTACT.admissionPhone,
  email: SCHOOL_CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5-D-97, Sector 5, Jai Narayan Vyas Colony',
    addressLocality: 'Bikaner',
    addressRegion: 'Rajasthan',
    postalCode: '334001',
    addressCountry: 'IN',
  },
  sameAs: [SCHOOL_CONTACT.instagram, SCHOOL_CONTACT.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SCHOOL_JSON_LD).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141B29]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <QuickContactBar />
      </body>
    </html>
  );
}
