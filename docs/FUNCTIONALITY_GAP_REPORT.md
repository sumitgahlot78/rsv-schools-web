# Functionality Gap Report — Website A vs Website B

| Functionality | Website B (`rsvschools.com`) | Website A (`rsv.journeysafari.com`) | Gap / Issue | Priority |
| :--- | :--- | :--- | :--- | :---: |
| **Admission Application (`4933`)** | Forminator form on `/aadmission-form/` | `/aadmission-form` → `/api/forms/submit` → WP `admin-ajax.php` | Complete; add quick modal trigger for visitors on other pages | P2 |
| **Online Fee Payment** | Redirect to `studybase.in/login` | `/pay-fee` + Header CTA → `https://app.studybase.in/login` | Complete (`200 OK`) | — |
| **Careers & CV Upload (`4477`)** | Forminator form on `/careers/` | `/careers` → `/api/forms/submit` (`multipart/form-data`) | Complete | — |
| **Contact Form & Map (`4454`)** | Forminator form + Google Map | `/contact-us` + Google Map embed | Complete | — |
| **Global Quick Enquiry (`3892`)** | Brave Popup modal on all pages | Missing quick modal (links to `/aadmission-form`) | Add `QuickEnquiryModal` accessible from Header/CTA | P2 |
| **Site-Wide Search** | WP `?s=` | `/search` exists, not linked in Header | Add Search button/link in `SiteHeader.tsx` | P2 |
| **Mandatory Public Disclosure** | Static PDF list | Searchable/filterable PDF Hub + inline preview | Complete (upgraded) | — |
| **Alumni Portal** | `https://alumni.rsvschools.com/` (unreachable) | `/rsv-alumni` (Video + Portal link) | External subdomain down on school DNS/hosting | P1 |
| **Instagram Community Showcase** | 20-post Smash Balloon grid | Link in Header/Footer only | Add dedicated `@rsvhrsec` community highlight on Homepage | P2 |
| **404 Error Page** | WP 404 | Default Next.js 404 | Add branded `src/app/not-found.tsx` | P2 |
