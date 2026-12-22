import { NextRequest, NextResponse } from 'next/server';

const WP_BASE = process.env.WP_SITE_URL || 'https://rsvschools.com';

const FORM_CONFIG: Record<string, { formId: string; pageSlug: string; pageId: string }> = {
  admission: { formId: '4933', pageSlug: 'aadmission-form', pageId: '4934' },
  careers: { formId: '4477', pageSlug: 'careers', pageId: '3431' },
  contact: { formId: '4454', pageSlug: 'contact-us', pageId: '800' },
};

export async function POST(req: NextRequest) {
  try {
    const incoming = await req.formData();
    const formType = String(incoming.get('formType') || '');
    const config = FORM_CONFIG[formType];

    if (!config) {
      return NextResponse.json(
        { success: false, message: 'Invalid form type specified.' },
        { status: 400 }
      );
    }

    // Fetch live Forminator nonce from the corresponding public WP page
    const pageRes = await fetch(`${WP_BASE}/${config.pageSlug}/`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!pageRes.ok) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unable to reach the school form server. Please call +91-6378127075.',
        },
        { status: 502 }
      );
    }

    const html = await pageRes.text();
    const nonceMatch = html.match(/name=["']forminator_nonce["'][^>]*value=["']([^"']+)["']/i)
      || html.match(/value=["']([^"']+)["'][^>]*name=["']forminator_nonce["']/i);
    const nonce = nonceMatch?.[1];

    if (!nonce) {
      return NextResponse.json(
        {
          success: false,
          message: 'Form security token unavailable. Please submit directly or contact rsvenquiry@gmail.com.',
        },
        { status: 502 }
      );
    }

    const wpFormData = new FormData();
    for (const [key, value] of incoming.entries()) {
      if (key !== 'formType') {
        wpFormData.append(key, value);
      }
    }
    wpFormData.set('form_id', config.formId);
    wpFormData.set('page_id', config.pageId);
    wpFormData.set('form_type', 'default');
    wpFormData.set('current_url', `${WP_BASE}/${config.pageSlug}/`);
    wpFormData.set('render_id', '0');
    wpFormData.set('action', 'forminator_submit_form_custom-forms');
    wpFormData.set('forminator_nonce', nonce);

    const submitRes = await fetch(`${WP_BASE}/wp-admin/admin-ajax.php`, {
      method: 'POST',
      body: wpFormData,
      signal: AbortSignal.timeout(12000),
      headers: {
        Referer: `${WP_BASE}/${config.pageSlug}/`,
      },
    });

    const json = (await submitRes.json().catch(() => null)) as {
      success?: boolean;
      data?: { message?: string };
    } | null;

    if (!submitRes.ok || !json?.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            json?.data?.message ||
            'Submission could not be completed. Please verify all required fields or call +91-6378127075.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: json.data?.message || 'Your submission has been received by RSV Group of Schools.',
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message:
          err instanceof Error
            ? err.message
            : 'Network error while submitting form.',
      },
      { status: 500 }
    );
  }
}
