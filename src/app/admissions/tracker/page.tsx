import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { AdmissionTrackerClient } from '@/components/admissions/AdmissionTrackerClient';

export const metadata: Metadata = {
  title: 'Admission Application Tracker (Demo) | RSV Group of Schools',
  description:
    'Preview the RSV Group of Schools admission application status tracker (Demo Mode).',
  alternates: { canonical: '/admissions/tracker' },
  robots: { index: false, follow: true },
};

export default function AdmissionTrackerPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Admissions · Demo Preview"
        title="Application Status Tracker"
        description="Preview how parents can track admission application milestones once backend integration is connected."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/procedure' },
          { label: 'Application Tracker' },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <AdmissionTrackerClient />

        <div className="bg-white border border-[#E2E6EC] p-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#525E70]">
            Ready to submit a real admission registration?
          </p>
          <Link
            href="/aadmission-form"
            className="inline-flex items-center gap-2 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3 transition-colors"
          >
            <span>Open Official Admission Form</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
