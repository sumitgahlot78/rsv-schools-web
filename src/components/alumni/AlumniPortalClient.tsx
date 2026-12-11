'use client';

import React, { useState } from 'react';
import { CheckCircle2, GraduationCap, MapPin, Send, Briefcase } from 'lucide-react';
import { DEMO_ALUMNI_DIRECTORY } from '@/data/mock/alumni-directory';
import { DemoBadge } from '@/components/ui/DemoBadge';

export function AlumniPortalClient() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  function handleDemoSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSubmittedName(String(data.get('name') || 'Alumni'));
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Demo Alumni Registration Form */}
      <div className="lg:col-span-7 bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <DemoBadge variant="demo" label="DEMO MODE · NOT SAVED TO DATABASE" />
          <h3 className="font-serif-display text-3xl font-semibold text-[#172C50]">
            Alumni Registration Preview
          </h3>
          <p className="text-xs sm:text-sm text-[#525E70]">
            The live alumni directory backend is under development. Submissions
            in this preview are not permanently stored.
          </p>
        </div>

        <form onSubmit={handleDemoSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="name"
              type="text"
              required
              placeholder="Full Name *"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="gradYear"
              type="text"
              required
              placeholder="Graduation / Batch Year (e.g. 2018) *"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="stream"
              type="text"
              required
              placeholder="Class / Stream (e.g. Class XII Science) *"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="contact"
              type="text"
              required
              placeholder="Email or Phone *"
              className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
            <input
              name="profession"
              type="text"
              placeholder="Current Profession (optional)"
              className="sm:col-span-2 w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <textarea
            name="message"
            rows={3}
            placeholder="Message or memories for RSV Group of Schools"
            className="w-full border border-[#E2E6EC] px-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
          />

          {submitted && (
            <div className="bg-amber-50 border border-amber-200 text-amber-950 p-4 text-xs sm:text-sm flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <span>
                <strong>Demo Mode:</strong> Preview confirmation shown for{' '}
                <strong>{submittedName}</strong>. This information is not
                permanently saved because backend database integration is
                pending.
              </span>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.16em] px-7 py-3.5 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Preview Alumni Registration</span>
          </button>
        </form>
      </div>

      {/* Sample Alumni Directory */}
      <div className="lg:col-span-5 bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <DemoBadge variant="sample" label="SAMPLE DATA · FICTIONAL PROFILES" />
          <h3 className="font-serif-display text-2xl font-semibold text-[#172C50]">
            Alumni Directory Preview
          </h3>
        </div>

        <div className="divide-y divide-[#E2E6EC]">
          {DEMO_ALUMNI_DIRECTORY.map((alum) => (
            <div key={alum.id} className="py-4 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-[#172C50] text-sm">
                  {alum.name}
                </h4>
                <span className="text-[11px] font-bold text-[#A92332]">
                  Batch {alum.graduationYear}
                </span>
              </div>
              <p className="text-xs text-[#525E70] flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{alum.stream}</span>
              </p>
              <p className="text-xs text-[#525E70] flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" />
                  {alum.profession}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {alum.city}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
