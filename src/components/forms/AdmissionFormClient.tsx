'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';

export function AdmissionFormClient() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('formType', 'admission');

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
      setFeedback('Unable to submit at the moment. Please call +91-6378127075.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E6EC] p-6 sm:p-10 space-y-8"
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A92332]">
          Student &amp; Parent Application
        </span>
        <h2 className="font-serif-display text-3xl font-semibold text-[#172C50] mt-1">
          Admission Enquiry &amp; Registration Form
        </h2>
        <p className="text-sm text-[#525E70] mt-1">
          All fields marked with * are required. Submissions are delivered directly to the RSV Admissions Office.
        </p>
      </div>

      {/* Student Details */}
      <div className="space-y-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172C50] border-b border-[#E2E6EC] pb-2">
          1. Student Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Student Name *
            </label>
            <input
              name="name-1"
              type="text"
              required
              placeholder="Full name of student"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Date of Birth *
            </label>
            <input
              name="date-1"
              type="date"
              required
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Gender
            </label>
            <select
              name="select-1"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#172C50]"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Transgender">Transgender</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Category
            </label>
            <select
              name="select-2"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#172C50]"
            >
              <option value="">Select Category</option>
              {['General', 'OBC', 'SBC', 'SC', 'ST', 'Minority', 'Physically-Challenged', 'EWS', 'MBC', 'Others'].map(
                (c) => (
                  <option key={c} value={c}>{c}</option>
                )
              )}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Religion
            </label>
            <select
              name="select-3"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#172C50]"
            >
              <option value="">Select Religion</option>
              {['Hinduism', 'Islam', 'Sikhism', 'Jainism', 'Christianity', 'Judaism', 'Gnosticism', 'Others'].map(
                (r) => (
                  <option key={r} value={r}>{r}</option>
                )
              )}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Mobile Number *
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
              Email *
            </label>
            <input
              name="email-1"
              type="email"
              required
              placeholder="student@example.com"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              National Identity (Aadhaar / ID) *
            </label>
            <input
              name="name-2"
              type="text"
              required
              placeholder="ID Number"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Residential Address *
            </label>
            <input
              name="name-3"
              type="text"
              required
              placeholder="Complete residential address"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Admission Session *
            </label>
            <input
              name="name-4"
              type="text"
              required
              defaultValue="2026-2027"
              placeholder="2026-2027"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Select Class *
            </label>
            <select
              name="select-4"
              required
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#172C50]"
            >
              <option value="">Choose Class</option>
              {[
                'Nursery', 'L.K.G', 'U.K.G', 'FIRST', 'SECOND', 'THIRD',
                'FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH', 'EIGHTH', 'NINTH', 'ELEVENTH',
              ].map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Previous School *
            </label>
            <input
              name="name-5"
              type="text"
              required
              placeholder="Name of previous school (or N/A for Nursery)"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
        </div>
      </div>

      {/* Parent Details */}
      <div className="space-y-5">
        <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172C50] border-b border-[#E2E6EC] pb-2">
          2. Parent / Guardian Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Parent / Guardian Name *
            </label>
            <input
              name="name-6"
              type="text"
              required
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Parent Phone *
            </label>
            <input
              name="phone-2"
              type="tel"
              required
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Parent Email Address *
            </label>
            <input
              name="email-2"
              type="email"
              required
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172C50] mb-1.5">
              Occupation *
            </label>
            <input
              name="name-7"
              type="text"
              required
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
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
        className="inline-flex items-center gap-2.5 bg-[#A92332] hover:bg-[#881A27] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.16em] px-8 py-4 transition-colors"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Application...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Admission Form</span>
          </>
        )}
      </button>
    </form>
  );
}
