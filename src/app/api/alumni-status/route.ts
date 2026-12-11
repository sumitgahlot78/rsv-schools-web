import { NextResponse } from 'next/server';
import { SCHOOL_CONTACT } from '@/lib/navigation';

export async function GET() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(SCHOOL_CONTACT.alumniPortal, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timer);
    return NextResponse.json({
      available: res.ok,
      status: res.status,
      url: SCHOOL_CONTACT.alumniPortal,
    });
  } catch (err) {
    clearTimeout(timer);
    return NextResponse.json({
      available: false,
      status: 0,
      url: SCHOOL_CONTACT.alumniPortal,
      reason: err instanceof Error ? err.message : 'Connection failed',
    });
  }
}
