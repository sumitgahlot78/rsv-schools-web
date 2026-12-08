'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

export function CareersFormClient() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('formType', 'careers');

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
      setFeedback('Unable to submit at the moment. Please contact HR at +91-7230905777.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E6EC] p-6 sm:p-10 space-y-6"
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A92332]">
          Faculty &amp; Staff Recruitment
        </span>
        <h2 className="font-serif-display text-3xl font-semibold text-[#172C50] mt-1">
          Submit Your Application
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
            Full Name *
          </label>
          <input
            name="name-1"
            type="text"
            required
            placeholder="Your full name"
            className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
            Email Address *
          </label>
          <input
            name="email-1"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
            Phone Number *
          </label>
          <input
            name="phone-1"
            type="tel"
            required
            placeholder="+91-XXXXXXXXXX"
            className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
            Applying For (Position / Subject) *
          </label>
          <input
            name="name-2"
            type="text"
            required
            placeholder="e.g. PGT Physics, TGT English, Administrative"
            className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
            Current CTC *
          </label>
          <input
            name="text-1"
            type="text"
            required
            placeholder="Current annual CTC"
            className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
            Upload Resume / CV (PDF, DOC)
          </label>
          <input
            name="upload-1"
            type="file"
            accept=".pdf,.doc,.docx"
            className="w-full border border-[#E2E6EC] px-3 py-2.5 text-sm file:mr-3 file:bg-[#172C50] file:text-white file:border-0 file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-wider"
          />
        </div>
      </div>

      {status === 'success' && (
        <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 text-sm">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-[#A92332] p-4 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center gap-2.5 bg-[#172C50] hover:bg-[#A92332] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 transition-colors"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Career Application</span>
          </>
        )}
      </button>
    </form>
  );
}
