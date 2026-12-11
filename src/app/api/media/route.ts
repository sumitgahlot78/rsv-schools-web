import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_PREFIX = 'https://rsvschools.com/wp-content/uploads/';

export async function GET(req: NextRequest) {
  const target = req.nextUrl.searchParams.get('url') || '';
  if (!target.startsWith(ALLOWED_PREFIX)) {
    return NextResponse.json({ error: 'Invalid media URL' }, { status: 400 });
  }

  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(target, {
        headers: {
          Accept: 'image/*,*/*;q=0.8',
          'User-Agent': 'Mozilla/5.0 (compatible; RSVSchoolsWeb/1.0)',
        },
        next: { revalidate: 86400 },
      });

      if (res.ok) {
        const contentType = res.headers.get('content-type') || 'image/jpeg';
        const buffer = await res.arrayBuffer();
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            'Content-Type': contentType,
            'Cache-Control':
              'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
          },
        });
      }

      if (res.status < 500 && res.status !== 429) {
        return NextResponse.json({ error: `Upstream ${res.status}` }, { status: res.status });
      }
    } catch {
      // Retry on transient ECONNRESET / socket error
    }

    await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
  }

  return NextResponse.json({ error: 'Upstream media unavailable' }, { status: 502 });
}
