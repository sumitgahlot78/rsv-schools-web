# RSV Group of Schools — API Inventory Report

**Audit Date:** 2026-12-07  
**Target Website:** `https://rsvschools.com/`  
**API Base URL:** `https://rsvschools.com/wp-json/`  
**API Type:** WordPress REST API (42 Namespaces, 437 Registered Routes)  
**Discovery Method:** Read-only `GET` requests only (no admin/mutation/test-submission calls made)

---

## 1. Summary of Discovered Namespaces

From `GET https://rsvschools.com/wp-json/`:

| Namespace | Category | Public Content? | Notes |
| :--- | :--- | :---: | :--- |
| `wp/v2` | WordPress Core REST API | Yes | Primary source for Pages (51), Posts (5), Media (619), Categories (8), Tags (22), Popups (4), Navigation (1), Search |
| `forminator/v1` | Forminator Forms | Partial / Preview | Forms render in HTML (`4933`, `4477`, `4454`) and submit via `wp-admin/admin-ajax.php`; `/preview/forms` returns `400` without params |
| `brave/v1` | Brave Popup Builder | Internal/AJAX | Powers global "ENROLL NOW" enquiry popup (`brave_popup_3892`) |
| `SBR/v1` | Smash Balloon Reviews | No (`404`) | `/SBR/v1/reviews/google` returns `404`; no public review feed exposed |
| `sbc/v1` | Smash Balloon Consent | Utility | Cookie/consent state endpoint |
| `contact-form-7/v1` | Contact Form 7 | No (`403`) | Installed, but live forms use Forminator instead |
| `wpforms/v1` | WPForms | No (`401`) | Installed, endpoints require authentication |
| `hfe/v1` | Header Footer Elementor | No | Admin/builder utility routes |
| `elementskit/v1/*` | ElementsKit Addons | No | Elementor widget builder/template routes |
| `elementor/v1`, `elementor-ai/v1`, `elementor-one/v1`, `elementor-mcp-composer/v1.0.22` | Elementor Core/AI | No | Page builder internal routes |
| `rankmath/v1/*` | Rank Math SEO | No | Admin SEO management routes |
| `hostinger-*` | Hostinger Onboarding/Tools | No | Hosting management routes |
| `akismet/v1`, `objectcache/v1`, `hub-connector/v1`, `wpmudev_pcs/v1`, `nps-survey/v1`, `wp-site-health/v1`, `wp-block-editor/v1` | Platform/Admin | No | Internal plugin/admin utilities |

---

## 2. Publicly Accessible Content Endpoints (`HTTP 200`)

| Endpoint | Total Records | Pagination Required? | Max `per_page` | Notes |
| :--- | :---: | :---: | :---: | :--- |
| `GET /wp-json/wp/v2/pages` | **51** | Yes (`per_page=100` fetches all in 1 page; default `10` requires 6 pages) | 100 | Returns all published pages with Elementor HTML in `content.rendered` |
| `GET /wp-json/wp/v2/posts` | **5** | Recommended (`per_page=10` suffices currently) | 100 | Supports `?_embed` to include `author`, `wp:featuredmedia`, `wp:term` |
| `GET /wp-json/wp/v2/media` | **619** | **Yes (Mandatory)** — requires **7 pages** at `per_page=100` | 100 | Includes 449 JPEG, 85 PNG, 43 PDF, 34 SVG, 5 MP4, 3 GIF |
| `GET /wp-json/wp/v2/categories` | **8** | Optional (`per_page=100`) | 100 | Blog/Post categories |
| `GET /wp-json/wp/v2/tags` | **22** | Optional (`per_page=100`) | 100 | Blog/Post tags |
| `GET /wp-json/wp/v2/popups` | **4** | No | 100 | Popups: `diwali` (7462), `hiring` (5721), `01` inquiry form (3892), `pop` (3890) |
| `GET /wp-json/wp/v2/navigation` | **1** | No | 100 | Flat alphabetical `wp_navigation` block list (`id: 4`) |
| `GET /wp-json/wp/v2/types` | **18** | No | — | Schema of all registered post types (`post`, `page`, `attachment`, `faq`, `popup`, etc.) |
| `GET /wp-json/wp/v2/taxonomies` | **5** | No | — | `category`, `post_tag`, `nav_menu`, `wp_pattern_category`, `faq-group` |
| `GET /wp-json/wp/v2/statuses` | **1** | No | — | `publish` |
| `GET /wp-json/wp/v2/search` | Dynamic | Yes (`per_page`, `page`) | 100 | Cross-content search (`?search=<query>`) |
| `GET /wp-json/wp/v2/faqs` | **0** | No | 100 | Registered CPT, currently empty |
| `GET /wp-json/wp/v2/faq_groups` | **0** | No | 100 | Registered taxonomy, currently empty |
| `GET /wp-json/wp/v2/comments` | **0** | No | 100 | Currently empty |
| `GET /wp-json/wp/v2/blocks` | **0** | No | 100 | Currently empty |
| `GET /wp-json/wp/v2/e-floating-buttons` | **0** | No | 100 | Currently empty |
| `GET /wp-json/wp/v2/elementskit-content` | **0** | No | 100 | Currently empty |
| `GET /wp-json/wp/v2/elementskit-template` | **0** | No | 100 | Currently empty |
| `GET /wp-json/wp/v2/rm_content_editor` | **0** | No | 100 | Currently empty |

---

## 3. Pagination Headers & Behaviour

WordPress REST API collection endpoints support standard pagination query parameters and return total counts in HTTP response headers:
- **Query Params**: `?per_page=100&page=1` (default `per_page=10`, maximum `per_page=100`).
- **Response Headers**:
  - `X-WP-Total`: Total matching records (e.g., `51` for pages, `619` for media).
  - `X-WP-TotalPages`: Total number of pages at current `per_page` (e.g., `7` for media at `per_page=100`).

---

## 4. Authenticated / Restricted Endpoints (`HTTP 401` / `403`)

These endpoints exist in the route index but are locked down and must **not** be called without valid credentials:

| Endpoint | HTTP Status | Error Code | Impact |
| :--- | :---: | :--- | :--- |
| `/wp-json/wp/v2/users` | `403` | `rest_user_cannot_view` | Author profile details unavailable (only `author: 1` ID on posts/pages; `_embed` exposes public author display name if permitted) |
| `/wp-json/wp/v2/menus` | `401` | `rest_cannot_read` | WordPress Classic Navigation Menus are not exposed via REST; must be sourced from live HTML structure or static typed config |
| `/wp-json/wp/v2/menu-locations` | `401` | `rest_cannot_read` | Menu location assignments unavailable via REST |
| `/wp-json/wp/v2/settings` | `401` | `rest_forbidden` | Site-level settings locked |
| `/wp-json/wp/v2/themes` | `401` | `rest_cannot_manage_themes` | Active theme metadata locked |
| `/wp-json/wp/v2/plugins` | `401` | `rest_cannot_view_plugins` | Installed plugins list locked |
| `/wp-json/wp/v2/elementor_library` | `401` | `rest_cannot_read` | Saved Elementor templates locked |
| `/wp-json/wp/v2/templates` & `template-parts` | `401` | `rest_cannot_manage_templates` | Block templates locked |
| `/wp-json/wp/v2/font-families` | `401` | `rest_cannot_read` | Font definitions locked |
| `/wp-json/contact-form-7/v1/contact-forms` | `403` | `wpcf7_forbidden` | CF7 admin form list locked |
| `/wp-json/wpforms/v1/forms` | `401` | `rest_forbidden` | WPForms list locked |
