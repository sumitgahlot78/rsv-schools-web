# RSV Group of Schools — API-to-Page Content Mapping

This document maps every route in the redesigned website to its WordPress REST API source of truth and specifies how fields are transformed.

---

## 1. Homepage (`/`)

- **Primary API**: `GET /wp-json/wp/v2/pages?slug=home` (`id: 2403`)
- **Supplementary APIs**:
  - `GET /wp-json/wp/v2/posts?_embed&per_page=5` (Latest Achievements & News)
  - `GET /wp-json/wp/v2/media?per_page=100` (Campus & gallery photography, Prospectus PDFs)
- **Content & Integrations Preserved**:
  - Welcome & School Overview (`RSV Group of Schools`, CBSE Nursery–XII, Bikaner)
  - Class X & XII CBSE Board Result highlights (images `2026/05/WhatsApp-Image-2026-05-26-at-10.54.18-AM.jpeg`, `WhatsApp-Image-2026-05-25-at-2.34.00-PM-2.jpeg`)
  - School Video (`https://youtu.be/ZfWffGPXv9I`)
  - Instagram Community Grid (`@rsvhrsec` — 20 reels/posts)
  - Global "Enquire Now" trigger (replaces `brave_popup_3892`)

---

## 2. About Us & Leadership Section

| Frontend Route | API Endpoint | Key Fields Mapped |
| :--- | :--- | :--- |
| `/about` | `GET /wp-json/wp/v2/pages?slug=about` (`1775`) | `title.rendered`, sanitized `content.rendered`, `modified` |
| `/founders-message` | `GET /wp-json/wp/v2/pages?slug=founders-message` (`3950`) | `title.rendered`, portrait image + message text from `content.rendered` |
| `/cmds-message` | `GET /wp-json/wp/v2/pages?slug=cmds-message` (`3951`) | `title.rendered`, portrait image + message text |
| `/ceos-message` | `GET /wp-json/wp/v2/pages?slug=ceos-message` (`3952`) | `title.rendered`, portrait image + message text |
| `/directors-message` (or `/directors-message-academics`) | `GET /wp-json/wp/v2/pages?slug=directors-message-academics` (`3953`) | `title.rendered`, portrait image + message text |
| `/our-mission` | `GET /wp-json/wp/v2/pages?slug=our-mission` (`3954`) | `title.rendered`, structured mission points |
| `/our-vision` | `GET /wp-json/wp/v2/pages?slug=our-vision` (`3955`) | `title.rendered`, structured vision points |

---

## 3. Admissions, Fee Payment & Book Lists

| Frontend Route | API Endpoint | Key Fields & Assets Mapped |
| :--- | :--- | :--- |
| `/admissions/procedure` (`/procedure`) | `GET /wp-json/wp/v2/pages?slug=procedure` (`3703`) | Admission steps, eligibility, documents required |
| `/admissions/fee-structure` (`/fee-structure`) | `GET /wp-json/wp/v2/pages?slug=fee-structure` (`3718`) | Fee tables + `FEE-STRUCTURE-pdfa-1a.pdf` |
| `/admissions/pay-fee` (`/pay-fee`) | `GET /wp-json/wp/v2/pages?slug=pay-fee` (`3705`) | Payment instructions + verified CTA to `https://app.studybase.in/login` |
| `/admissions/book-list` (`/book-list-2025-26`) | `GET /wp-json/wp/v2/pages?slug=book-list-2025-26` (`3706`) + `GET /wp-json/wp/v2/media?parent=3706` | Class-wise 2026–27 Book List PDFs (`BOOK-LIST-NURSERY-2026-27-.pdf` through `XII COMMERCE`) |
| `/admissions/apply` (`/aadmission-form`) | `GET /wp-json/wp/v2/pages?slug=aadmission-form` (`4934`) | Interactive Forminator `4933` fields + `RSV-prospectus_20260210_125441_0000.pdf` + `RSV-Prospectus-Pre-Primary-14.02.25.pdf` |
| `/prospectus` | `GET /wp-json/wp/v2/pages?slug=prospectus` (`4525`) | Prospectus PDF downloads + cleaned page images (rewriting legacy staging domain to `rsvschools.com`) |

---

## 4. Academics, Facilities & Accomplishments

| Section | API Endpoints | Transformation |
| :--- | :--- | :--- |
| **Academics** | `pages?slug=accomplishment-academics`, `courses`, `career-counsling`, `curriculum`, `academics-2` | Clean typography, structured curriculum cards, and downloadable syllabus/course tables |
| **Campus & Facilities** | `pages?slug=school-campus`, `school-building`, `laboratories`, `digital-class`, `library`, `auditoriums`, `music`, `soft-play-area`, `fun-and-learn`, `sports`, `beyond-academics` | Unified Campus & Facilities hub with dedicated subviews, preserving all facility photography |
| **Accomplishments & Programs** | `pages?slug=sports-achievements`, `enrichment-programs`, `industry-exposures`, `industry-expert-program`, `global-conflicts-international-borders`, `a-gateway-to-ima` | Structured showcase cards + detail views |

---

## 5. Mandatory Public Disclosure & Governance Downloads

- **Primary API**: `GET /wp-json/wp/v2/pages?slug=mandatory-public-disclosure` (`4870`) + `GET /wp-json/wp/v2/media?per_page=100` (filtered for `mime_type=application/pdf`).
- **Mapped Documents**: All 15 SARAS/CBSE disclosure PDFs + 7 Governance PDFs (`SMC`, `Annual Report`, `T.C Sample`, `School Circulars`, `Self Affidavit`, `School Strength`, `Fee Committee`), displayed with file size (`media_details.filesize`), preview/download actions, and clean categorization.

---

## 6. Calendars, Gallery, Blog, Careers, Contact & Alumni

| Frontend Route | API Endpoint | Notes |
| :--- | :--- | :--- |
| `/school-calendar`, `/holiday-calendar`, `/activity-calendar` | `GET /wp-json/wp/v2/pages?slug=<slug>` + `FINAL-CALENDAR-2026-pdfa-1b.pdf` | Structured calendar view + PDF download |
| `/photo-gallery` | `GET /wp-json/wp/v2/pages?slug=photo-gallery` + `GET /wp-json/wp/v2/media?media_type=image&per_page=100` | Paginated responsive gallery with lightbox |
| `/blog` & `/blog/[slug]` | `GET /wp-json/wp/v2/posts?_embed&per_page=10&page=<n>`, `/categories`, `/tags` | Category/tag filtering, pagination, featured image from `_embedded['wp:featuredmedia']` |
| `/careers` | `GET /wp-json/wp/v2/pages?slug=careers` (`3431`) | Forminator `4477` (Name, Email, Phone, Applying For, Current CTC, Resume Upload) + HR Phone `+91-7230905777` |
| `/contact-us` | `GET /wp-json/wp/v2/pages?slug=contact-us` (`800`) | Forminator `4454` + Address, Phones, Email, Google Maps Embed |
| `/rsv-alumni` | `GET /wp-json/wp/v2/pages?slug=rsv-alumni` (`4391`) | Alumni Meet 2025 YouTube (`Ih2zxfbOUkw`) + Alumni Portal link/registration |
