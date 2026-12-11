# Website Comparison Report: Website A (`rsv.journeysafari.com`) vs Website B (`rsvschools.com`)

**Audit Date:** 2026-12-11  
**Website A (Current Next.js):** `https://rsv.journeysafari.com/` (`47/47` audited routes returned `HTTP 200`)  
**Website B (Original WordPress):** `https://rsvschools.com/` (`51` pages, `5` posts, `619` media items)

---

## Complete Section-by-Section Comparison Matrix

| Section / Page | Website B (`rsvschools.com`) | Website A (`rsv.journeysafari.com`) | Status | Priority |
| :--- | :--- | :--- | :---: | :---: |
| **Homepage Hero & CTAs** | Slider + "Your Journey Begins Here" | Editorial Hero + Quick Portals + Admissions CTA | COMPLETE | — |
| **Homepage "Why Choose RSV" (5 Pillars)** | Affordability, Academics, Student Life, Holistic Dev, SMART Board | Briefly summarized, dedicated 5-pillar section missing | PARTIAL | P1 |
| **Homepage Campus Video** | Embedded YouTube (`ZfWffGPXv9I`) | Missing on Homepage | MISSING | P1 |
| **Homepage Instagram Community** | `@rsvhrsec` 20-post feed | Footer/Header icon link only | PARTIAL | P2 |
| **Global Enquiry Modal** | Brave Popup `3892` ("ENROLL NOW") | Links to `/aadmission-form` (no modal) | PARTIAL | P2 |
| **About RSV & History (1959–2005)** | `/about/` | `/about` + Homepage timeline | COMPLETE | — |
| **Founder's Message** | `/founders-message/` | `/founders-message` + Homepage tab | COMPLETE | — |
| **CMD's Message** | `/cmds-message/` | `/cmds-message` + Homepage tab | COMPLETE | — |
| **CEO's Message** | `/ceos-message/` | `/ceos-message` + Homepage tab | COMPLETE | — |
| **MD's Message (Academics)** | `/directors-message-academics/` | `/directors-message-academics` + Homepage tab | COMPLETE | — |
| **Our Mission & Our Vision** | `/our-mission/`, `/our-vision/` | `/our-mission`, `/our-vision` | COMPLETE | — |
| **Admission Procedure & Form** | `/procedure/`, `/aadmission-form/` (`4933`) | `/procedure`, `/aadmission-form` (Forminator proxy) | COMPLETE | — |
| **Fee Structure & Pay Fee** | `/fee-structure/`, `/pay-fee/` (`studybase.in`) | `/fee-structure`, `/pay-fee` (`app.studybase.in`) | COMPLETE | — |
| **Book List 2026–27** | `/book-list-2025-26/` | `/book-list-2025-26` (`21` images + PDFs) | COMPLETE | — |
| **Prospectus** | `/prospectus/` (staging URLs) | `/prospectus` (normalized URLs + 2 PDFs) | COMPLETE | — |
| **Academics, Courses, Curriculum, Counselling** | 4 pages | `/accomplishment-academics`, `/courses`, `/curriculum`, `/career-counsling` | COMPLETE | — |
| **Campus & Facilities (11 pages)** | 11 pages | All 11 routes live (`200 OK`) | COMPLETE | — |
| **Achievements & Special Initiatives** | `academics-2`, `sports-achievements`, `enrichment-programs`, `industry-exposures`, `industry-expert-program`, `a-gateway-to-ima` | All 6 routes live (`200 OK`) | COMPLETE | — |
| **Mandatory Public Disclosure** | Static links (1 staging URL) | Searchable/filterable PDF Hub + inline preview (`43+` PDFs) | COMPLETE | — |
| **Calendars (School, Holiday, Activity)** | 3 pages | `/school-calendar`, `/holiday-calendar`, `/activity-calendar` | COMPLETE | — |
| **Photo Gallery** | `/photo-gallery/` | `/photo-gallery` (SSG + Lightbox + pagination) | COMPLETE | — |
| **News / Blog** | `/blog/` + 5 posts | `/blog` + `/blog/[slug]` (clean excerpts) | COMPLETE | — |
| **Careers & Contact Us** | Forminator `4477` & `4454` + Map | `/careers`, `/contact-us` (Forminator proxy + Map) | COMPLETE | — |
| **Alumni** | `alumni.rsvschools.com` (down) + `/rsv-alumni/` | `/rsv-alumni` (Video + Portal link) + `/alumni` redirect | BROKEN (Ext. Subdomain) | P1 |
| **Testimonials / Reviews** | Empty (`SBR/v1/reviews/google` `404`) | Intentionally omitted (no fake data) | COMPLETE | — |
| **SEO Canonicals & School Schema** | Rank Math canonical + JSON-LD | Missing `metadataBase`/canonical on `45` pages + no JSON-LD | PARTIAL | P1 |
| **Header Search Entry** | WP `?s=` | `/search` exists, not linked in Header | PARTIAL | P2 |
