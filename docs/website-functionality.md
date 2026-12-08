# RSV Group of Schools — Website Functionality & Integrations Audit

This document catalogs all interactive functionality and third-party integrations on `https://rsvschools.com/` that must be preserved in the redeveloped website.

---

## 1. Admission Enquiry & Full Admission Form

- **Global Enquiry Popup (`brave_popup_3892` / Form `-OSmtx4ArqbCChofSGu6`)**:
  - Triggered by "ENROLL NOW" / enquiry CTAs across the site.
  - **Fields**: Name (text, required), Email (email, required), Phone (text, required), Message/Address (textarea, required), Class/Grade (select, required: `Nursery`, `LKG`, `UKG`, `Class Grade 1`–`Class Grade 9`, `Class Grade 11`).
- **Full Admission Application Form (`/aadmission-form/`, Forminator ID `4933`)**:
  - Submits via WordPress `admin-ajax.php` (`action=forminator_submit_form_custom-forms`).
  - **Student Fields**: Student Name*, Date of Birth*, Gender, Category (`OBC`, `SBC`, `SC`, `ST`, `Minority`, `Physically-Challenged`, `EWS`, `MBC`, `Others`), Religion, Mobile Number*, Email*, National Identity, Address*, Admission Session*, Select Class, Previous School.
  - **Parent Fields**: Parent's Name*, Phone*, Email Address*, Occupation.
  - **Redevelopment Requirement**: Preserve all fields, clean up legacy `"one"`/`"two"` placeholder options, and proxy submissions securely via a Next.js server-side API route with full loading, validation, error, and success states.

---

## 2. Online Fee Payment (`/pay-fee/`)

- **Mechanism**: External redirect/portal integration with **Studybase** (`https://studybase.in/login` → `https://app.studybase.in/login`, HTTP `200`).
- **Redevelopment Requirement**: Preserve the `/pay-fee` page with clear fee payment instructions, fee structure reference (`FEE-STRUCTURE-pdfa-1a.pdf`), and a prominent, accessible link/button opening `https://app.studybase.in/login` in a secure new tab (`rel="noopener noreferrer"`).

---

## 3. Alumni Portal & Alumni Showcase (`/rsv-alumni/`, `alumni.rsvschools.com`)

- **Current State**:
  - Header links to `https://alumni.rsvschools.com/` (currently unreachable).
  - `/rsv-alumni/` (`id: 4391`) features the **Alumni Meet 2025** YouTube video (`https://youtu.be/Ih2zxfbOUkw`) and currently embeds Forminator `4933`.
- **Redevelopment Requirement**: Preserve the Alumni Meet showcase, maintain the external `https://alumni.rsvschools.com/` portal integration link (with graceful fallback/status note), and provide a clean Alumni page.

---

## 4. Careers & Recruitment (`/careers/`)

- **Forminator ID `4477`**:
  - **Fields**: Name*, Email Address*, Phone*, Applying For*, Current CTC*, Resume/CV File Upload (`upload-1`, optional).
  - **Direct HR Contact**: `+91-7230905777`
- **Redevelopment Requirement**: Preserve `multipart/form-data` resume upload and all fields with client + server validation.

---

## 5. Contact Us & Campus Map (`/contact-us/`)

- **Forminator ID `4454`**:
  - **Fields**: Full Name*, Email Address*, Phone Number*, Message.
- **Campus Details & Map**:
  - Address: `5-D-97, Sector 5, Jai Narayan Vyas Colony, Bikaner, Rajasthan 334001`
  - Office: `0151-2220411` | Admission: `+91-6378127075` | HR: `+91-7230905777` | Email: `rsvenquiry@gmail.com`
  - Embedded Google Map (`RSV Hr. Sec. School`, Bikaner).

---

## 6. Downloads, Mandatory Public Disclosure & Calendars

- **CBSE Mandatory Public Disclosure (`/mandatory-public-disclosure/`)**:
  - 15 SARAS/CBSE compliance PDFs (Affiliation, Trust/Society Registration, State NOC, RTE Recognition, Building Safety, Fire Safety, DEO Self-Certification, Water/Health/Sanitation, Fee Structure, Academic Calendar, SMC, PTA, Last 3-Year Board Results, SARAS 7.0).
- **Governance & Academic Downloads**:
  - School Prospectus (`RSV-prospectus_20260210_125441_0000.pdf`), Pre-Primary Brochure (`RSV-Prospectus-Pre-Primary-14.02.25.pdf`), Class-wise Book Lists (2026–27), Annual Report, T.C Sample Format, School Circulars, Student Strength (2026–27), Fee Committee, School Calendar, Holiday Calendar, Activity Calendar.
- **Redevelopment Requirement**: Every PDF document must remain accessible for inline viewing and direct download.

---

## 7. News, Achievements & Social Feeds (`/blog/`, `/photo-gallery/`)

- **Blog / News (`/blog/`)**: 5 published posts with categories (`8`), tags (`22`), featured images, and pagination support.
- **Photo Gallery (`/photo-gallery/`)**: Campus, event, and student activity photography from `/wp-json/wp/v2/media`.
- **Social Media**: Instagram (`@rsvhrsec`) and Facebook (`RSVHrSec`) integration + YouTube campus/alumni videos.
