'use client';

import React, { useState } from 'react';
import { BookOpen, Calendar, CreditCard, GraduationCap, UserCheck } from 'lucide-react';
import { DEMO_STUDENT_PORTAL } from '@/data/mock/student-portal';
import { DemoBadge } from '@/components/ui/DemoBadge';

const TABS = [
  { id: 'profile', label: 'Profile & Attendance', icon: UserCheck },
  { id: 'fees', label: 'Fee Summary', icon: CreditCard },
  { id: 'results', label: 'Exam Results', icon: GraduationCap },
  { id: 'homework', label: 'Homework & Timetable', icon: BookOpen },
] as const;

export function StudentPortalPreview() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('profile');

  return (
    <div className="bg-white border border-[#E2E6EC] p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E6EC] pb-5">
        <div className="space-y-1">
          <DemoBadge variant="sample" label="DEMO DASHBOARD PREVIEW · SAMPLE DATA" />
          <h2 className="font-serif-display text-3xl font-semibold text-[#172C50]">
            Student &amp; Parent Portal Preview
          </h2>
          <p className="text-xs text-[#525E70]">
            For real student accounts, attendance, and fee receipts, please log
            in via the official Studybase portal above.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors ${
                  tab === t.id
                    ? 'bg-[#172C50] text-white border-[#172C50]'
                    : 'bg-[#FAF8F5] text-[#172C50] border-[#E2E6EC] hover:border-[#A92332]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A92332]">
              Sample Student Profile
            </p>
            <p className="text-lg font-bold text-[#172C50]">
              {DEMO_STUDENT_PORTAL.profile.name}
            </p>
            <p className="text-sm text-[#525E70]">
              Admission No: {DEMO_STUDENT_PORTAL.profile.admissionNo}
            </p>
            <p className="text-sm text-[#525E70]">
              Class: {DEMO_STUDENT_PORTAL.profile.classSection} · Session{' '}
              {DEMO_STUDENT_PORTAL.profile.session}
            </p>
          </div>
          <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A92332]">
              Sample Attendance
            </p>
            <p className="text-3xl font-serif-display font-bold text-[#172C50]">
              {DEMO_STUDENT_PORTAL.attendance.percentage}
            </p>
            <p className="text-sm text-[#525E70]">
              {DEMO_STUDENT_PORTAL.attendance.presentDays} /{' '}
              {DEMO_STUDENT_PORTAL.attendance.totalDays} days (Sample)
            </p>
          </div>
        </div>
      )}

      {tab === 'fees' && (
        <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-5 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#A92332]">
            Sample Fee Summary
          </p>
          <p className="text-base font-semibold text-[#172C50]">
            {DEMO_STUDENT_PORTAL.feeSummary.term} —{' '}
            {DEMO_STUDENT_PORTAL.feeSummary.status}
          </p>
          <p className="text-sm text-[#525E70]">
            Real fee payments and receipts are managed exclusively on{' '}
            <code>app.studybase.in</code>.
          </p>
        </div>
      )}

      {tab === 'results' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMO_STUDENT_PORTAL.examResults.map((r) => (
            <div key={r.subject} className="bg-[#FAF8F5] border border-[#E2E6EC] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#525E70]">
                {r.subject}
              </p>
              <p className="text-lg font-bold text-[#172C50] mt-1">{r.score}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'homework' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A92332]">
              Sample Homework
            </p>
            {DEMO_STUDENT_PORTAL.homework.map((h) => (
              <div key={h.subject} className="text-sm">
                <strong className="text-[#172C50]">{h.subject}:</strong>{' '}
                <span className="text-[#525E70]">{h.task}</span>
              </div>
            ))}
          </div>
          <div className="bg-[#FAF8F5] border border-[#E2E6EC] p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A92332] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>Sample Timetable</span>
            </p>
            {DEMO_STUDENT_PORTAL.timetable.map((row) => (
              <div key={row.day} className="text-sm">
                <strong className="text-[#172C50]">{row.day}:</strong>{' '}
                <span className="text-[#525E70]">{row.periods}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
