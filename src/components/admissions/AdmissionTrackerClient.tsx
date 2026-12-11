'use client';

import React, { useState } from 'react';
import { CheckCircle2, Clock, FileCheck, Search } from 'lucide-react';
import {
  DEMO_ADMISSION_RECORDS,
  type DemoApplicationRecord,
} from '@/data/mock/admission-tracker';
import { DemoBadge } from '@/components/ui/DemoBadge';

export function AdmissionTrackerClient() {
  const [refInput, setRefInput] = useState('RSV-DEMO-2026-1042');
  const [record, setRecord] = useState<DemoApplicationRecord | null>(
    DEMO_ADMISSION_RECORDS[0]
  );
  const [searched, setSearched] = useState(false);

  function handleLookup(targetRef?: string) {
    const q = (targetRef ?? refInput).trim().toUpperCase();
    const match =
      DEMO_ADMISSION_RECORDS.find((r) => r.referenceNo.toUpperCase() === q) ??
      null;
    setRecord(match);
    setSearched(true);
  }

  return (
    <div className="space-y-8">
      {/* Demo Notice Banner */}
      <div className="bg-red-50/70 border border-red-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <DemoBadge variant="demo" label="DEMO MODE · PREVIEW INTERFACE" />
          <p className="text-sm text-[#141B29] pt-1">
            This tracker uses <strong>fictional sample data</strong> to preview
            the admission tracking workflow. Live application status tracking
            requires backend database and SMS/email gateway integration.
          </p>
        </div>
      </div>

      {/* Lookup Bar */}
      <div className="bg-white border border-[#E2E6EC] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#525E70] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              placeholder="Enter sample reference (e.g. RSV-DEMO-2026-1042)"
              className="w-full border border-[#E2E6EC] pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#172C50]"
            />
          </div>
          <button
            type="button"
            onClick={() => handleLookup()}
            className="bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.16em] px-6 py-3 transition-colors"
          >
            Check Sample Status
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#525E70] font-medium">Try sample IDs:</span>
          {DEMO_ADMISSION_RECORDS.map((r) => (
            <button
              key={r.referenceNo}
              type="button"
              onClick={() => {
                setRefInput(r.referenceNo);
                handleLookup(r.referenceNo);
              }}
              className="px-3 py-1 bg-[#FAF8F5] border border-[#E2E6EC] hover:border-[#A92332] text-[#172C50] font-mono"
            >
              {r.referenceNo}
            </button>
          ))}
        </div>
      </div>

      {/* Result Card */}
      {!record ? (
        <div className="bg-white border border-[#E2E6EC] p-8 text-center text-sm text-[#525E70]">
          {searched
            ? 'No sample record matched that reference number. Select one of the sample IDs above.'
            : 'Enter a sample reference ID to preview the status tracker.'}
        </div>
      ) : (
        <div className="bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E6EC] pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-bold text-[#A92332]">
                  {record.referenceNo}
                </span>
                <DemoBadge variant="sample" />
              </div>
              <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
                {record.studentName}
              </h2>
              <p className="text-sm text-[#525E70]">
                Applying for <strong>{record.applyingClass}</strong> · Session{' '}
                {record.session} · Submitted {record.submittedDate}
              </p>
            </div>
            <div className="bg-[#172C50] text-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em]">
              {record.currentStatus}
            </div>
          </div>

          {/* Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-4 flex items-start gap-3">
              <FileCheck className="w-5 h-5 text-[#172C50] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#525E70]">
                  Document Verification
                </p>
                <p className="text-sm font-medium text-[#172C50] mt-1">
                  {record.documentStatus}
                </p>
              </div>
            </div>
            <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-4 flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#A92332] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#525E70]">
                  Admission Decision Status
                </p>
                <p className="text-sm font-medium text-[#172C50] mt-1">
                  {record.decisionStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Progress Timeline */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#172C50]">
              Application Progress Timeline (Sample)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {record.timeline.map((step) => (
                <div
                  key={step.step}
                  className={`p-4 border ${
                    step.completed
                      ? 'bg-[#172C50] text-white border-[#172C50]'
                      : 'bg-[#FAF8F5] text-[#525E70] border-[#E2E6EC]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        step.completed ? 'text-[#A92332] brightness-150' : 'text-[#525E70]/40'
                      }`}
                    />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {step.date}
                    </span>
                  </div>
                  <p className="text-xs font-semibold">{step.step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
