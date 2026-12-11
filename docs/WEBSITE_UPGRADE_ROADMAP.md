# Website Upgrade Roadmap — RSV Group of Schools

## Controlled Implementation Phases

- **Phase A (Completed):** Dual-website audit (`rsv.journeysafari.com` vs `rsvschools.com`), 47-route status/SEO check, gap & accuracy reports.
- **Phase B (Immediate Execution — P1/P2 Upgrades):**
  1. Add `metadataBase: new URL('https://rsv.journeysafari.com')`, `alternates.canonical`, and verified `School` JSON-LD structured data in `src/app/layout.tsx` and dynamic pages.
  2. Add the missing **5-Pillar "Why Choose RSV School Bikaner"** section and **Official Campus Video (`https://www.youtube.com/embed/ZfWffGPXv9I`)** + **Instagram `@rsvhrsec` Community Highlight** to `HomeClient.tsx`.
  3. Add **Quick Admission Enquiry Modal** (`QuickEnquiryModal.tsx`) + **Header Search** link in `SiteHeader.tsx`.
  4. Add branded `src/app/not-found.tsx`.
- **Phase C (Verification & Deployment):**
  1. Run `npx tsc --noEmit` and `npm run build`.
  2. Push to GitHub `main` → auto-deploy to Render (`https://rsv.journeysafari.com/`).
  3. Verify live routes, canonicals, JSON-LD, and mobile/desktop responsiveness.
- **Phase D (Requires Hostinger / School IT Action):**
  1. Copy `wp-content/uploads/` from Hostinger File Manager into `public/wp-content/uploads/` to eliminate `ERR_CONNECTION_RESET`.
  2. Restore `https://alumni.rsvschools.com/` DNS/hosting.
