# Advanced Feature Recommendations — RSV Group of Schools

## Implemented / Ready to Implement Immediately (Frontend + Verified WP API)
1. **Homepage "Why Choose RSV" 5-Pillar Section & Campus Video (`ZfWffGPXv9I`)**: Brings over Website B's core value propositions and official campus video in a luxury editorial layout.
2. **Global Quick Admission Enquiry Modal**: Lets parents enquire from any page without losing their place, wired to `/api/forms/submit` (and linking to the full `/aadmission-form`).
3. **Header Search Access**: Direct access to `/search` from the navigation bar for finding circulars, disclosures, and academic pages.
4. **Canonical SEO & School JSON-LD Schema**: `metadataBase`, `alternates.canonical` across all routes, and authentic `School` structured data (`EducationalOrganization` with Bikaner address, phone, CBSE `1730214`, founded `1959`).
5. **Branded 404 Page (`not-found.tsx`)**: Guides visitors back to Admissions, Mandatory Disclosures, or Search.
6. **WhatsApp / Direct Helpline Quick Action**: Uses verified Admission Helpline (`+91-6378127075`) and Email (`rsvenquiry@gmail.com`).

## Requires School Management Approval / Backend Development
1. **Application Reference Number & Status Tracker**: Requires a backend database (e.g., PostgreSQL/MySQL) + email/SMS gateway instead of stateless WordPress Forminator AJAX.
2. **Authentic Parent & Alumni Testimonials**: Requires verified quotes/approvals from parents/alumni (since `/SBR/v1/reviews/google` returned `404` and no genuine testimonials exist in WP).
3. **Alumni Registration & Directory**: Requires restoring `https://alumni.rsvschools.com/` or creating a dedicated Alumni Forminator/backend form (currently `/rsv-alumni/` on WP embeds the student admission form).
4. **Parent/Student Portal SSO & Fee Receipts**: Handled externally by **Studybase** (`https://app.studybase.in/login`); any deeper integration requires Studybase API credentials.
5. **Dynamic Notice & Exam Schedule CMS**: Currently notices are published as PDFs (`SCHOOL-CIRCULARS-.pdf`) and WP Posts; adding a dedicated `Notices` custom post type in WordPress would enable date-stamped, categorized notice feeds.
