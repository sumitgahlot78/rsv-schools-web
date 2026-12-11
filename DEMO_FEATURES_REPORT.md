# Demo Features Report — RSV Group of Schools

All demo workflows are isolated in `src/data/mock/` and clearly marked in the UI with `<DemoBadge />` (`DEMO`, `SAMPLE DATA`, `SAMPLE NOTICE`, `COMING SOON`, `CONTENT PENDING APPROVAL`).

1. **Admission Application Status Tracker (`/admissions/tracker`)**:
   - Mock Data: `src/data/mock/admission-tracker.ts` (`RSV-DEMO-2026-1042`, `RSV-DEMO-2026-1089`).
   - UI Label: `DEMO MODE · PREVIEW INTERFACE` + `SAMPLE DATA`.
2. **Parent & Alumni Testimonials Placeholder (`/`)**:
   - UI Label: `CONTENT PENDING APPROVAL` — *"Parent & Alumni Stories Coming Soon"*. Zero fabricated quotes or names.
3. **Alumni Registration & Directory Preview (`/rsv-alumni`)**:
   - Mock Data: `src/data/mock/alumni-directory.ts` (3 fictional profiles).
   - UI Label: `DEMO MODE · NOT SAVED TO DATABASE` & `SAMPLE DATA · FICTIONAL PROFILES`.
4. **Parent & Student Dashboard Preview (`/portal`)**:
   - Mock Data: `src/data/mock/student-portal.ts`.
   - Real Studybase Login (`https://app.studybase.in/login`) is clearly separated above the `DEMO DASHBOARD PREVIEW · SAMPLE DATA` tabs.
5. **Dynamic Notices & Exam Schedule Preview (`/notices`)**:
   - Mock Data: `src/data/mock/notices-demo.ts`.
   - Real official PDFs are displayed above with `OFFICIAL RSV CIRCULARS & DOCUMENTS`; sample notices and exam schedule are badged `SAMPLE DATA` / `SAMPLE NOTICE` / `COMING SOON`.
