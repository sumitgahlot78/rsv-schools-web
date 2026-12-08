# API Field Mapping — RSV Group of Schools

## 1. `/wp-json/wp/v2/pages`
- `id`, `slug`, `modified`, `title.rendered` → Page title, metadata, and `sitemap.xml`
- `content.rendered` → Parsed by `parseWordPressContent()` (`src/lib/content-parser.ts`) into clean `paragraphs`, `lists`, `tables`, `images`, `pdfs`, `youtubeLinks`, and `iframes`
- `excerpt.rendered` → Fallback summary
- `featured_media`, `parent`, `menu_order` → Checked (`0` across all 51 WP pages; navigation hierarchy sourced from `src/lib/navigation.ts`)
- Unused WP internals: `guid`, `comment_status`, `ping_status`, `class_list`, `_hostinger_reach_plugin_*`, `_links.version-history`

## 2. `/wp-json/wp/v2/posts?_embed`
- `id`, `slug`, `date`, `title.rendered` → Article card & detail header
- `content.rendered` → Clean excerpt (replacing dummy template `excerpt.rendered`) + full article body
- `_embedded['wp:featuredmedia'][0].source_url` → Featured image (fallback to first image in `content.rendered`)
- `categories`, `tags` → Mapped to `getCategories()`

## 3. `/wp-json/wp/v2/media`
- `id`, `title.rendered`, `source_url` → Gallery items & PDF download links (normalized via `normalizeMediaUrl()`)
- `mime_type`, `media_type` → Filtered for `image/jpeg` (Photo Gallery) and `application/pdf` (Mandatory Disclosure Hub)
- `media_details.filesize` → Displayed as KB size badge in Disclosure Hub
