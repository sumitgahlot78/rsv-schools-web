# Functionality Mapping — RSV Group of Schools

| Original Functionality | Original Mechanism | New Implementation | Status |
| :--- | :--- | :--- | :---: |
| **Admission Application** | Forminator Form `4933` on `/aadmission-form/` | `/aadmission-form` (`AdmissionFormClient.tsx`) → `/api/forms/submit` → WP `admin-ajax.php` | COMPLETE |
| **Careers Application + CV Upload** | Forminator Form `4477` on `/careers/` | `/careers` (`CareersFormClient.tsx`) → `/api/forms/submit` (multipart/form-data) → WP `admin-ajax.php` | COMPLETE |
| **Contact Us Form** | Forminator Form `4454` on `/contact-us/` | `/contact-us` (`ContactFormClient.tsx`) → `/api/forms/submit` → WP `admin-ajax.php` | COMPLETE |
| **Online Fee Payment** | External link to `studybase.in/login` on `/pay-fee/` | `/pay-fee` → verified CTA to `https://app.studybase.in/login` + Fee Structure PDF | COMPLETE |
| **Alumni Showcase & Portal** | YouTube `Ih2zxfbOUkw` + `alumni.rsvschools.com` | `/rsv-alumni` (YouTube embed + Alumni Portal link) & `/alumni` 307 redirect | COMPLETE |
| **Mandatory Public Disclosure** | Static links on `/mandatory-public-disclosure/` | Searchable, filterable hub with inline PDF preview & download for all 43+ PDFs | COMPLETE |
| **News / Blog** | WP Posts on `/blog/` | `/blog` (paginated + categories) & `/blog/[slug]` | COMPLETE |
| **Photo Gallery** | Elementor gallery on `/photo-gallery/` | `/photo-gallery` (paginated `/wp/v2/media` + lightbox) | COMPLETE |
| **Site Search** | WP `?s=` search | `/search` powered by `/wp-json/wp/v2/search` | COMPLETE |
| **Campus Map** | Google Maps iframe on `/contact-us/` | Responsive Google Maps embed on `/contact-us` | COMPLETE |
