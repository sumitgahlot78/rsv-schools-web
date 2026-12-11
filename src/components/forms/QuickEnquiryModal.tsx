'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export function QuickEnquiryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const firstInputRef = React.useRef<HTMLInputElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstInputRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting' || submittedOnce) return;

    const form = e.currentTarget;
    const raw = new FormData(form);
    const parentName = String(raw.get('parentName') || '').trim();
    const studentName = String(raw.get('studentName') || '').trim();
    const phone = String(raw.get('phone') || '').trim();
    const email = String(raw.get('email') || '').trim();
    const applyingClass = String(raw.get('applyingClass') || '').trim();
    const session = String(raw.get('session') || '').trim();
    const note = String(raw.get('message') || '').trim();

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setStatus('error');
      setFeedback('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    const payload = new FormData();
    payload.append('formType', 'contact');
    payload.append('name-1', `${parentName} (Parent of ${studentName})`);
    payload.append('email-1', email);
    payload.append('phone-1', phone);
    payload.append(
      'textarea-1',
      `Quick Admission Enquiry | Student: ${studentName} | Class: ${applyingClass} | Session: ${session} | Message: ${note}`
    );

    try {
      const res = await fetch('/api/forms/submit', { method: 'POST', body: payload });
      const json = (await res.json()) as { success: boolean; message: string };
      if (json.success) {
        setStatus('success');
        setSubmittedOnce(true);
        setFeedback(json.message);
        form.reset();
      } else {
        setStatus('error');
        setFeedback(json.message);
      }
    } catch {
      setStatus('error');
      setFeedback(`Unable to submit right now. Please call ${SCHOOL_CONTACT.admissionPhone}.`);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0E1C36]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-enquiry-title"
        className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto border-t-4 border-[#A92332] shadow-2xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry modal"
          className="absolute top-4 right-4 p-2 text-[#525E70] hover:text-[#A92332]"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A92332]">
          Admissions 2026–27 · Nursery – IX &amp; XI
        </span>
        <h2 id="quick-enquiry-title" className="font-serif-display text-3xl font-semibold text-[#172C50] mt-1">
          Admission Enquiry
        </h2>
        <p className="text-xs text-[#525E70] mt-1 mb-5">
          Submit a quick enquiry directly to the school office or{' '}
          <Link href="/aadmission-form" onClick={onClose} className="text-[#A92332] font-semibold underline">
            open the full admission registration form
          </Link>
          .
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              ref={firstInputRef}
              name="parentName"
              type="text"
              required
              aria-label="Parent or Guardian Name"
              placeholder="Parent / Guardian Name *"
              className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="studentName"
              type="text"
              required
              aria-label="Student Name"
              placeholder="Student Name *"
              className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="phone"
              type="tel"
              required
              aria-label="Mobile Number"
              placeholder="Mobile Number *"
              className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="email"
              type="email"
              required
              aria-label="Email Address"
              placeholder="Email Address *"
              className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <select
              name="applyingClass"
              required
              aria-label="Applying Class"
              className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#172C50]"
            >
              <option value="">Applying Class *</option>
              {[
                'Nursery', 'LKG', 'UKG', 'Class I', 'Class II', 'Class III',
                'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII',
                'Class IX', 'Class XI (Science)', 'Class XI (Commerce)', 'Class XI (Humanities)',
              ].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              name="session"
              required
              aria-label="Academic Session"
              defaultValue="2026-2027"
              className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#172C50]"
            >
              <option value="2026-2027">Session 2026–2027</option>
              <option value="2027-2028">Session 2027–2028</option>
            </select>
          </div>
          <textarea
            name="message"
            rows={3}
            aria-label="Message or query"
            placeholder="Message or query (optional)"
            className="w-full border border-[#E2E6EC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
          />

          {status === 'success' && (
            <div role="status" aria-live="polite" className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 p-3 text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}
          {status === 'error' && (
            <div role="alert" aria-live="assertive" className="flex items-start gap-2 bg-red-50 border border-red-200 text-[#A92332] p-3 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting' || submittedOnce}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#A92332] hover:bg-[#881A27] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.16em] py-3.5 transition-colors"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : submittedOnce ? (
              <span>Enquiry Submitted</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Admission Enquiry</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
