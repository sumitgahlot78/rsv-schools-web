'use client';

import React, { useState } from 'react';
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

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('formType', 'contact');

    try {
      const res = await fetch('/api/forms/submit', { method: 'POST', body: data });
      const json = (await res.json()) as { success: boolean; message: string };
      if (json.success) {
        setStatus('success');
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
        className="bg-white w-full max-w-lg border-t-4 border-[#A92332] shadow-2xl p-6 sm:p-8 relative"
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
        <h2 className="font-serif-display text-3xl font-semibold text-[#172C50] mt-1">
          Quick Admission Enquiry
        </h2>
        <p className="text-xs text-[#525E70] mt-1 mb-5">
          Submit a quick enquiry or{' '}
          <Link href="/aadmission-form" onClick={onClose} className="text-[#A92332] font-semibold underline">
            open the full registration form
          </Link>
          .
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name-1"
            type="text"
            required
            placeholder="Parent / Student Name *"
            className="w-full border border-[#E2E6EC] px-4 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              name="email-1"
              type="email"
              required
              placeholder="Email Address *"
              className="w-full border border-[#E2E6EC] px-4 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="phone-1"
              type="tel"
              required
              placeholder="Phone Number *"
              className="w-full border border-[#E2E6EC] px-4 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <textarea
            name="textarea-1"
            rows={3}
            placeholder="Class applying for & enquiry message"
            className="w-full border border-[#E2E6EC] px-4 py-2.5 text-sm focus:outline-none focus:border-[#172C50]"
          />

          {status === 'success' && (
            <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 p-3 text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}
          {status === 'error' && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-[#A92332] p-3 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#A92332] hover:bg-[#881A27] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.16em] py-3.5 transition-colors"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Send Enquiry</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
