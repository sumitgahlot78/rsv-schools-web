'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Home,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export function AlumniStatusCard() {
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState<boolean>(
    SCHOOL_CONTACT.alumniPortalAvailable
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleRetry() {
    setChecking(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/alumni-status', { cache: 'no-store' });
      const data = (await res.json()) as {
        available: boolean;
        status: number;
        reason?: string;
      };
      setAvailable(data.available);
      if (data.available) {
        setStatusMessage('Alumni Portal is now reachable.');
      } else {
        setStatusMessage(
          `Still unavailable (${data.status ? `HTTP ${data.status}` : data.reason || 'Connection reset'}). Please contact the school office for assistance.`
        );
      }
    } catch {
      setAvailable(false);
      setStatusMessage('Unable to check portal status right now.');
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="space-y-4">
      {!available ? (
        <div className="bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 space-y-2">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
            <div>
              <p className="font-bold">Alumni Portal Temporarily Unavailable</p>
              <p className="mt-0.5 leading-relaxed">
                The external portal (<code>alumni.rsvschools.com</code>) is
                currently unreachable. For alumni assistance, call{' '}
                <strong>{SCHOOL_CONTACT.officePhone}</strong> or email{' '}
                <strong>{SCHOOL_CONTACT.email}</strong>.
              </p>
            </div>
          </div>
          {statusMessage && (
            <p className="text-[11px] font-medium text-amber-900 pl-6">
              {statusMessage}
            </p>
          )}
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-950 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
          <span>{statusMessage || 'External Alumni Portal is online.'}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-1">
        {available ? (
          <a
            href={SCHOOL_CONTACT.alumniPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] text-white text-xs font-bold uppercase tracking-[0.15em] px-6 py-3.5 transition-colors"
          >
            <span>Open Alumni Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={handleRetry}
            disabled={checking}
            className="inline-flex items-center gap-2 bg-[#172C50] hover:bg-[#A92332] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.15em] px-5 py-3.5 transition-colors"
          >
            {checking ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Checking Portal...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Portal</span>
              </>
            )}
          </button>
        )}

        <Link
          href="/contact-us"
          className="inline-flex items-center gap-2 border border-[#E2E6EC] hover:border-[#172C50] text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-5 py-3.5 transition-colors"
        >
          <span>Contact Desk</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-[#E2E6EC] hover:border-[#172C50] text-[#525E70] hover:text-[#172C50] text-xs font-bold uppercase tracking-[0.15em] px-4 py-3.5 transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
      </div>
    </div>
  );
}
