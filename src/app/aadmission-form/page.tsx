import type { Metadata } from 'next';
import { Download, Phone, FileText } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { AdmissionFormClient } from '@/components/forms/AdmissionFormClient';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Online Admission Form | RSV Group of Schools, Bikaner',
  description:
    'Apply online for admission to RSV Group of Schools, Bikaner (Nursery to Class IX & XI). Download the school prospectus and submit your registration.',
  alternates: { canonical: '/aadmission-form' },
};

export default function AdmissionFormPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Admissions 2026–27"
        title="Online Admission Form"
        description="Complete the student and parent registration form below for Nursery to Class IX and Class XI (All Streams)."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/procedure' },
          { label: 'Admission Form' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <AdmissionFormClient />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#172C50] text-white p-6 sm:p-8 border-t-4 border-[#A92332] space-y-4">
              <h3 className="font-serif-display text-2xl font-semibold">
                Admissions Helpline
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                For guidance on age criteria, seat availability, or campus
                tours in Bikaner, reach our Admissions Desk:
              </p>
              <a
                href={`tel:${SCHOOL_CONTACT.admissionPhone}`}
                className="inline-flex items-center gap-2 text-base font-semibold text-white hover:underline"
              >
                <Phone className="w-4 h-4 text-[#A92332] brightness-150" />
                <span>{SCHOOL_CONTACT.admissionPhone}</span>
              </a>
              <p className="text-xs text-white/65">
                {SCHOOL_CONTACT.address}
              </p>
            </div>

            <div className="bg-white border border-[#E2E6EC] p-6 space-y-4">
              <h3 className="font-serif-display text-xl font-semibold text-[#172C50]">
                Downloadable Brochures
              </h3>
              <a
                href={SCHOOL_CONTACT.prospectusPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 border border-[#E2E6EC] hover:border-[#A92332] transition-colors group"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-[#172C50] group-hover:text-[#A92332]">
                  <FileText className="w-4 h-4 text-[#A92332]" />
                  <span>School Prospectus (PDF)</span>
                </span>
                <Download className="w-4 h-4 text-[#525E70]" />
              </a>
              <a
                href={SCHOOL_CONTACT.prePrimaryProspectusPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 border border-[#E2E6EC] hover:border-[#A92332] transition-colors group"
              >
                <span className="flex items-center gap-2.5 text-sm font-medium text-[#172C50] group-hover:text-[#A92332]">
                  <FileText className="w-4 h-4 text-[#A92332]" />
                  <span>Pre-Primary Brochure (PDF)</span>
                </span>
                <Download className="w-4 h-4 text-[#525E70]" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
