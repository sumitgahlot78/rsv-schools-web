import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { ContactFormClient } from '@/components/forms/ContactFormClient';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export const metadata: Metadata = {
  title: 'Contact Us | RSV Group of Schools, Bikaner',
  description:
    'Get in touch with RSV Group of Schools, Bikaner. View campus address, office, admission, and HR phone numbers, and campus map.',
  alternates: { canonical: '/contact-us' },
};

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56357.663245343654!2d73.30327832378953!3d28.013655657842698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393fe75ecd945797%3A0x8f356d6251fdea52!2sRSV%20Hr.%20Sec.%20School!5e0!3m2!1sen!2sin!4v1739951739180!5m2!1sen!2sin';

export default function ContactUsPage() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      <PageHero
        eyebrow="Reach Out"
        title="Contact RSV Group of Schools"
        description="We welcome parents, students, and visitors to our Jai Narayan Vyas Colony campus in Bikaner."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#172C50] text-white p-8 border-t-4 border-[#A92332] space-y-6">
              <h3 className="font-serif-display text-3xl font-semibold">
                Campus Directory
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Campus Address</p>
                    <p className="text-white/80 mt-0.5">{SCHOOL_CONTACT.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-white">Telephone Lines</p>
                    <p className="text-white/80">Office: {SCHOOL_CONTACT.officePhone}</p>
                    <p className="text-white/80">Admission: {SCHOOL_CONTACT.admissionPhone}</p>
                    <p className="text-white/80">HR Department: {SCHOOL_CONTACT.hrPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${SCHOOL_CONTACT.email}`}
                      className="text-white/80 hover:text-white"
                    >
                      {SCHOOL_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#A92332] brightness-150 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Affiliation</p>
                    <p className="text-white/80">
                      CBSE Affiliation No. {SCHOOL_CONTACT.cbseAffiliation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Google Maps Embed */}
        <div className="bg-white border border-[#E2E6EC] p-2">
          <iframe
            src={MAP_EMBED}
            title="RSV Hr. Sec. School, Bikaner Location Map"
            className="w-full h-[420px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
