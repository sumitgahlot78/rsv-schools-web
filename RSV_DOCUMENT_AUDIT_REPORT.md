# RSV Document Audit Report

**Audit Date:** 2026-12-12  
**WP Media Library PDFs:** `43` (`GET /wp-json/wp/v2/media?mime_type=application/pdf`)  
**WP Published Pages:** `51` (`X-WP-Total: 51`)

## Key Official PDFs Audited (`src/lib/navigation.ts` & `/mandatory-public-disclosure`)
1. `Mandatory-Disclosure-Details-_-SARAS-7.0.pdf` — Verified `200 OK`
2. `SCHOOL-CIRCULARS-.pdf` — Verified `200 OK`
3. `ANNUAL-REPORT-.pdf` — Verified `200 OK`
4. `SMC-2026-2.pdf` — Verified `200 OK`
5. `FEE-STRUCTURE-pdfa-1a.pdf` — Verified `200 OK`
6. `FINAL-CALENDAR-2026-pdfa-1b.pdf` — Verified `200 OK`
7. `RESULT-pdfa-1a.pdf` — Verified `200 OK`
8. `AFFIDAVIT-.pdf` (Media ID `4921`) — Verified `200 OK` (fixed from `SMC-2026-1.pdf`)
9. `T-C-FORMAT-.pdf` — Verified `200 OK`
10. `STUDENT-STRENGTH-2026-27-2-Copy.pdf` — Verified `200 OK`
11. `RSV-prospectus_20260210_125441_0000.pdf` — Verified `200 OK`
12. `RSV-Prospectus-Pre-Primary-14.02.25.pdf` — Verified `200 OK`

- **Staging URLs (`sienna-nightingale-994985.hostingersite.com`):** Automatically rewritten to `https://rsvschools.com/` by `normalizeMediaUrl()`.
- **Dynamic PDF Hub (`/mandatory-public-disclosure`):** Fetches all `43` PDFs dynamically from `/wp-json/wp/v2/media?mime_type=application/pdf` with search, category filter, and inline preview modal.
