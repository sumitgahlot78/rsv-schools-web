import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import {
  DisclosureHubClient,
  type DisclosureDoc,
} from '@/components/resources/DisclosureHubClient';
import { getMediaPage, getPageBySlug, normalizeMediaUrl, stripHtml } from '@/lib/wp-api';
import { parseWordPressContent } from '@/lib/content-parser';
import { OFFICIAL_DOCUMENTS } from '@/lib/navigation';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Mandatory Public Disclosure & Official Documents | RSV Group of Schools',
  description:
    'CBSE SARAS 7.0 Mandatory Public Disclosure, affiliation certificates, safety NOCs, SMC, PTA, annual report, and official school circulars.',
  alternates: { canonical: '/mandatory-public-disclosure' },
};

export default async function MandatoryDisclosurePage() {
  const [page, pdfMedia] = await Promise.all([
    getPageBySlug('mandatory-public-disclosure').catch(() => null),
    getMediaPage(1, 100, 'application/pdf').catch(() => ({
      items: [],
      total: 0,
      totalPages: 1,
    })),
  ]);

  const parsed = parseWordPressContent(page?.content.rendered || '');

  const seenUrls = new Set<string>();
  const documents: DisclosureDoc[] = [];

  const addDoc = (title: string, category: string, url: string, sizeBytes?: number) => {
    const cleanUrl = normalizeMediaUrl(url);
    if (!cleanUrl || seenUrls.has(cleanUrl)) return;
    seenUrls.add(cleanUrl);
    documents.push({
      title: stripHtml(title) || cleanUrl.split('/').pop() || 'Official Document',
      category,
      url: cleanUrl,
      sizeLabel: sizeBytes ? `${Math.round(sizeBytes / 1024)} KB` : undefined,
    });
  };

  for (const pdf of parsed.pdfs) {
    addDoc(pdf.title, 'CBSE / SARAS Disclosure', pdf.url);
  }
  for (const doc of OFFICIAL_DOCUMENTS) {
    addDoc(doc.title, doc.category, doc.url);
  }
  for (const m of pdfMedia.items) {
    const title = stripHtml(m.title.rendered);
    const cat = title.toLowerCase().includes('book')
      ? 'Book Lists'
      : title.toLowerCase().includes('prospectus')
        ? 'Prospectus'
        : 'Official Archive';
    addDoc(title, cat, m.source_url, m.media_details?.filesize);
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="CBSE Affiliation No. 1730214"
        title="Mandatory Public Disclosure &amp; Official Documents"
        description="Searchable repository of all SARAS 7.0 statutory disclosures, safety certificates, circulars, book lists, and governance reports."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/mandatory-public-disclosure' },
          { label: 'Mandatory Public Disclosure' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <DisclosureHubClient documents={documents} />
      </div>
    </div>
  );
}
