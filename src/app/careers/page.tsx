import type { Metadata } from 'next';
import { Phone, Mail, MapPin } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CareersFormClient } from '@/components/forms/CareersFormClient';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Careers & Recruitment | RSV Group of Schools, Bikaner',
  description:
    'Join the faculty and staff at RSV Group of Schools, Bikaner. Submit your resume and application online.',
  alternates: { canonical: '/careers' },
};

export default function CareersPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Join Our Faculty"
        title="Careers at RSV Group of Schools"
        description="We invite passionate educators and academic leaders to shape young minds in Bikaner."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Careers' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <CareersFormClient />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#172C50] text-white p-6 sm:p-8 border-t-4 border-[#A92332] space-y-4">
              <h3 className="font-serif-display text-2xl font-semibold">
                HR Department
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                For recruitment queries or interview schedules, contact our HR
                desk directly:
              </p>
              <div className="space-y-2.5 text-sm">
                <a
                  href={`tel:${SCHOOL_CONTACT.hrPhone}`}
                  className="flex items-center gap-2.5 hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#A92332] brightness-150" />
                  <span>{SCHOOL_CONTACT.hrPhone}</span>
                </a>
                <a
                  href={`mailto:${SCHOOL_CONTACT.email}`}
                  className="flex items-center gap-2.5 hover:underline"
                >
                  <Mail className="w-4 h-4 text-[#A92332] brightness-150" />
                  <span>{SCHOOL_CONTACT.email}</span>
                </a>
                <div className="flex items-start gap-2.5 text-white/75 pt-1">
                  <MapPin className="w-4 h-4 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                  <span>{SCHOOL_CONTACT.address}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
