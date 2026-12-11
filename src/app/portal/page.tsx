import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { StudentPortalPreview } from '@/components/portal/StudentPortalPreview';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Parent & Student Portal | RSV Group of Schools, Bikaner',
  description:
    'Access the official Studybase Parent & Student Portal for RSV Group of Schools and preview portal modules.',
  alternates: { canonical: '/portal' },
  robots: { index: false, follow: true },
};

export default function PortalPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Parent & Student Access"
        title="Parent &amp; Student Portal"
        description="Log in via the official Studybase platform for student records and online fee payments."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/mandatory-public-disclosure' },
          { label: 'Parent & Student Portal' },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="bg-white border border-[#E2E6EC] border-t-4 border-t-[#A92332] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#172C50]">
              <ShieldCheck className="w-4 h-4 text-[#A92332]" />
              <span>Official External Portal · Studybase</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#172C50]">
              Sign In on Studybase
            </h2>
            <p className="text-sm sm:text-base text-[#525E70] leading-relaxed">
              RSV Group of Schools student login, account services, and online
              fee payments are securely handled externally by{' '}
              <strong>Studybase</strong> (<code>app.studybase.in</code>). Never
              enter your real Studybase password into third-party or demo pages.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            <a
              href={SCHOOL_CONTACT.payFeePortal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-bold uppercase tracking-[0.16em] px-7 py-4 transition-colors"
            >
              <span>Parent / Student Login</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/pay-fee"
              className="inline-flex items-center justify-center gap-2 border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] text-xs font-bold uppercase tracking-[0.14em] px-6 py-3 transition-colors"
            >
              <span>Fee Payment Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <StudentPortalPreview />
      </div>
    </div>
  );
}
