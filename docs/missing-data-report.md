# RSV Group of Schools — Missing Data, Inaccessible Endpoints & Anomalies Report

This report documents every gap, inaccessible API resource, broken link, and content anomaly discovered during the audit of `https://rsvschools.com/`.

---

## 1. Inaccessible / Authenticated API Endpoints

| Endpoint | Status | Impact & Mitigation |
| :--- | :---: | :--- |
| `/wp-json/wp/v2/menus` & `/menu-locations` | `401` | Classic WordPress navigation menus are not publicly readable via REST. **Mitigation**: Navigation hierarchy was extracted from the live `<header>` and `<footer>` HTML and will be modeled in a typed navigation config synced to WP page slugs. |
| `/wp-json/wp/v2/users` | `403` | Author names/bios are not publicly listed. **Mitigation**: Posts return `author: 1`; display institutional attribution ("RSV School") unless `_embed` provides public author info. |
| `/wp-json/wp/v2/settings`, `/themes`, `/plugins`, `/elementor_library`, `/templates` | `401` | Site-wide settings and Elementor templates are protected. **Mitigation**: Site title, contact details, and social links were verified from live HTML. |
| `/wp-json/contact-form-7/v1/contact-forms` | `403` | CF7 admin endpoint locked (not used on live pages; Forminator is used instead). |
| `/wp-json/wpforms/v1/forms` | `401` | WPForms admin endpoint locked (not used on live pages). |
| `/wp-json/SBR/v1/reviews/google` | `404` | No public Google Reviews JSON feed is exposed. |

---

## 2. Empty WordPress Endpoints (0 Records)

- `/wp-json/wp/v2/faqs` (`0` items) and `/wp-json/wp/v2/faq_groups` (`0` items)
- `/wp-json/wp/v2/comments` (`0` items)
- `/wp-json/wp/v2/blocks`, `/e-floating-buttons`, `/elementskit-content`, `/elementskit-template`, `/rm_content_editor` (`0` items each)

---

## 3. Broken External Portals & Staging URL Leaks

1. **Alumni Subdomain Unreachable (`https://alumni.rsvschools.com/`)**:
   - The header `ALUMNI` link points to `https://alumni.rsvschools.com/`, which failed to connect (`fetch failed`) during the audit.
   - Meanwhile, `/alumni/` (`id: 6134`) on `rsvschools.com` is an unedited Hostinger default placeholder page containing links to `hpanel.hostinger.com` and Hostinger support articles.
   - `/rsv-alumni/` (`id: 4391`) contains the Alumni Meet 2025 YouTube video (`https://youtu.be/Ih2zxfbOUkw`) but embeds **Student Admission Form (`4933`)** instead of an Alumni Registration form.
2. **Legacy Staging Domain Leaks (`sienna-nightingale-994985.hostingersite.com`)**:
   - `/prospectus/` (`4525`) contains 20+ image URLs pointing to `https://sienna-nightingale-994985.hostingersite.com/wp-content/uploads/2025/06/rsc-presenter-document-jan-17_page-*.jpg`.
   - `/mandatory-public-disclosure/` (`4870`) contains a `SARAS` link pointing to `https://sienna-nightingale-994985.hostingersite.com/wp-content/uploads/2025/06/MANDATORY-DISCLOSURE-SARAS-2-main.pdf`.
   - `/home/` (`2403`) contains a blog link pointing to `https://sienna-nightingale-994985.hostingersite.com/blog/`.
   - **Mitigation**: Rewrite all `sienna-nightingale-994985.hostingersite.com` URLs to `https://rsvschools.com` in our API parser and verify asset availability.

---

## 4. Mislinked Assets, Typos & Content Mismatches

1. **Header `SELF AFFIDAVIT OF SCHOOL` Mislinked**: Currently points to `SMC-2026-1.pdf` instead of `https://rsvschools.com/wp-content/uploads/2025/06/AFFIDAVIT-.pdf`.
2. **Social Link Mismatch**: One Facebook icon in the header/footer links to `https://www.instagram.com/rsvhrsec/` instead of `https://www.facebook.com/RSVHrSec/`.
3. **Blog Post Metadata Mismatches**:
   - Posts `85`, `100`, `1745`, `97`, `1862` retain dummy template slugs (e.g., `how-to-harness-the-power-of-online-learning-5` for "ACHIEVEMENTS") and dummy `excerpt.rendered` text (e.g., German university tuition fees).
   - **Mitigation**: Preserve the original slugs/routes for compatibility, but generate clean summaries from `content.rendered` instead of displaying dummy template excerpts.
4. **Form `4933` Dropdown Artifacts**: `<select>` fields (`select-1`..`select-4`) contain leftover placeholder options `"one"` and `"two"`.
5. **Typo Slugs & Labels**: `aadmission-form`, `career-counsling`, `AANUAL REPORT`, `PRE PRIMARYY BROCHURE`, `newpage` (unused test page `6101`).
6. **Unmapped API Fields**:
   - `content.rendered` is wrapped in deep Elementor `<div>`/`<section>` markup. In the new frontend, we will parse and extract clean semantic blocks (headings, paragraphs, lists, tables, images, PDFs) rather than rendering raw Elementor CSS/DOM.
   - `featured_media` is `0` on all 51 pages (`pages` do not use WP featured images; images are embedded inside `content.rendered`).
   - Rank Math SEO tags are not exposed in `/wp/v2/` JSON responses.
