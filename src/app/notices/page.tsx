import type { Metadata } from 'next';
import { Download, FileText } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { DemoBadge } from '@/components/ui/DemoBadge';
import { NoticesClient } from '@/components/notices/NoticesClient';
import { OFFICIAL_DOCUMENTS } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Notices, Circulars & Exam Schedule | RSV Group of Schools',
  description:
    'Official RSV Group of Schools circulars and calendars alongside dynamic notice board and examination schedule previews.',
  alternates: { canonical: '/notices' },
};

export default function NoticesPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Official Announcements"
        title="Notices, Circulars &amp; Schedules"
        description="Download official school circulars and calendars, or preview the categorized notice center."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/mandatory-public-disclosure' },
          { label: 'Notices & Circulars' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {/* Official Documents */}
        <section className="bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <DemoBadge variant="official" label="OFFICIAL RSV CIRCULARS & DOCUMENTS" />
            <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
              Official School Circulars &amp; Calendars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OFFICIAL_DOCUMENTS.map((doc) => (
              <a
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 border border-[#E2E6EC] p-4 hover:border-[#A92332] transition-colors group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <FileText className="w-4 h-4 text-[#A92332] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#172C50] group-hover:text-[#A92332] truncate">
                      {doc.title}
                    </p>
                    <span className="text-[11px] uppercase tracking-wider text-[#525E70]">
                      {doc.category} · PDF
                    </span>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#525E70] group-hover:text-[#A92332] shrink-0" />
              </a>
            ))}
          </div>
        </section>

        <NoticesClient />
      </div>
    </div>
  );
}
