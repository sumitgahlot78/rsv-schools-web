import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'RSV Group of Schools, Bikaner | CBSE Education & Holistic Excellence Since 1959',
  description:
    'Established in 1959, RSV Group of Schools in Bikaner (CBSE Affiliation No. 1730214) offers quality co-educational English-medium education from Nursery to Class XII.',
  icons: {
    icon: SCHOOL_CONTACT.faviconUrl,
    apple: SCHOOL_CONTACT.faviconUrl,
  },
  openGraph: {
    images: [
      {
        url: SCHOOL_CONTACT.faviconUrl,
        width: 512,
        height: 512,
        alt: 'RSV Group of Schools Official Logo',
      },
    ],
  },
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
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141B29]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
