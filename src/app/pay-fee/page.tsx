import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, FileText, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { RichContentRenderer } from '@/components/ui/RichContentRenderer';
import { getPageBySlug } from '@/lib/wp-api';
import { parseWordPressContent } from '@/lib/content-parser';
import { OFFICIAL_DOCUMENTS, SCHOOL_CONTACT } from '@/lib/navigation';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Pay Fee Online | RSV Group of Schools, Bikaner',
  description:
    'Pay school fees online securely via the Studybase student portal for RSV Group of Schools, Bikaner.',
  alternates: { canonical: '/pay-fee' },
};

export default async function PayFeePage() {
  const page = await getPageBySlug('pay-fee').catch(() => null);
  const parsed = parseWordPressContent(page?.content.rendered || '');

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Fee Portal"
        title="Pay School Fee Online"
        description="RSV Group of Schools uses the Studybase parent and student portal for secure online fee payments."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/procedure' },
          { label: 'Pay Fee' },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        <div className="bg-white border border-[#E2E6EC] border-t-4 border-t-[#A92332] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#172C50]">
              <ShieldCheck className="w-4 h-4 text-[#A92332]" />
              <span>Official Payment Gateway · Studybase</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#172C50]">
              Proceed to Online Fee Portal
            </h2>
            <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
              You will be redirected to the official Studybase login portal (
              <code className="text-[#172C50]">app.studybase.in</code>) to log in
              with your student credentials and complete fee payment.
            </p>
          </div>

          <a
            href={SCHOOL_CONTACT.payFeePortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 transition-colors shrink-0"
          >
            <span>Open Studybase Portal</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Link
            href="/fee-structure"
            className="bg-white border border-[#E2E6EC] p-6 hover:border-[#172C50] transition-colors flex items-center justify-between group"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#A92332]">
                Reference
              </span>
              <h3 className="font-serif-display text-2xl font-semibold text-[#172C50] mt-1">
                View Fee Structure
              </h3>
            </div>
            <ArrowRight className="w-5 h-5 text-[#525E70] group-hover:text-[#A92332]" />
          </Link>

          <a
            href={OFFICIAL_DOCUMENTS[4].url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-[#E2E6EC] p-6 hover:border-[#172C50] transition-colors flex items-center justify-between group"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#A92332]">
                PDF Document
              </span>
              <h3 className="font-serif-display text-2xl font-semibold text-[#172C50] mt-1">
                Download Fee Schedule
              </h3>
            </div>
            <FileText className="w-5 h-5 text-[#525E70] group-hover:text-[#A92332]" />
          </a>
        </div>

        {parsed.paragraphs.length > 0 && (
          <RichContentRenderer parsed={parsed} showImages={false} />
        )}
      </div>
    </div>
  );
}
