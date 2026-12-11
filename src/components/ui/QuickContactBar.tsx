import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export function QuickContactBar() {
  const waText = encodeURIComponent(
    'Hello RSV Group of Schools, I would like information regarding admissions for 2026-27.'
  );
  const waHref = `https://wa.me/916378127075?text=${waText}`;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
      <a
        href={`tel:${SCHOOL_CONTACT.admissionPhone}`}
        aria-label="Call Admission Helpline"
        className="w-11 h-11 bg-[#172C50] hover:bg-[#0E1C36] text-white shadow-lg flex items-center justify-center transition-colors"
      >
        <Phone className="w-4 h-4" />
      </a>
      <a
        href={`mailto:${SCHOOL_CONTACT.email}`}
        aria-label="Email RSV School"
        className="w-11 h-11 bg-white border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] shadow-lg flex items-center justify-center transition-colors"
      >
        <Mail className="w-4 h-4" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Admission Enquiry"
        className="inline-flex items-center gap-2 bg-[#A92332] hover:bg-[#881A27] text-white text-xs font-bold uppercase tracking-[0.14em] px-4 h-11 shadow-lg transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
