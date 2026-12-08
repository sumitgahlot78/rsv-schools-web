# API Endpoint Inventory — RSV Group of Schools

**API Root:** `https://rsvschools.com/wp-json/` (42 Namespaces, 437 Routes)

## 1. Publicly Accessible Endpoints Used by the Application
- `GET /wp-json/wp/v2/pages?slug=<slug>` — Individual page content & metadata (51 total pages)
- `GET /wp-json/wp/v2/pages?per_page=1&_fields=id` — Total page count via `X-WP-Total`
- `GET /wp-json/wp/v2/pages?per_page=100&_fields=slug,modified` — Static params & `sitemap.xml`
- `GET /wp-json/wp/v2/posts?_embed&per_page=<n>&page=<p>` — Paginated blog/news posts (5 total)
- `GET /wp-json/wp/v2/posts?_embed&slug=<slug>` — Individual news article
- `GET /wp-json/wp/v2/media?per_page=<n>&page=<p>&mime_type=<mime>` — Paginated media library (619 total: 449 JPEG, 85 PNG, 43 PDF, 34 SVG, 5 MP4, 3 GIF)
- `GET /wp-json/wp/v2/categories?per_page=100` — Blog categories (8 total)
- `GET /wp-json/wp/v2/tags?per_page=100` — Blog tags (22 total)
- `GET /wp-json/wp/v2/search?search=<q>&per_page=20` — Site-wide search

## 2. Form Submission Endpoints (Server-Side Proxy)
- `POST https://rsvschools.com/wp-admin/admin-ajax.php` (`action=forminator_submit_form_custom-forms`) via `/api/forms/submit` for Forminator `4933` (Admission), `4477` (Careers), `4454` (Contact).

## 3. Authenticated / Restricted Endpoints (Not Called Without Auth)
- `/wp/v2/menus`, `/wp/v2/menu-locations`, `/wp/v2/settings`, `/wp/v2/themes`, `/wp/v2/plugins`, `/wp/v2/elementor_library`, `/wp/v2/templates`, `/wp/v2/font-families`, `/wpforms/v1/forms` (`401`)
- `/wp/v2/users`, `/contact-form-7/v1/contact-forms` (`403`)
- `/SBR/v1/reviews/google` (`404`)
