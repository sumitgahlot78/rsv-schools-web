# RSV Group of Schools — API Response Samples & Field Reference

All samples below were captured directly via read-only `GET` requests from `https://rsvschools.com/wp-json/` on `2026-12-07`. Long Elementor HTML strings in `content.rendered` are abbreviated with `... [truncated]` for readability.

---

## 1. Pages (`GET /wp-json/wp/v2/pages`)

### Sample Response (`slug=about`)
```json
{
  "id": 1775,
  "date": "2021-03-16T09:35:24",
  "date_gmt": "2021-03-16T09:35:24",
  "guid": { "rendered": "" },
  "modified": "2026-03-07T08:09:17",
  "modified_gmt": "2026-03-07T08:09:17",
  "slug": "about",
  "status": "publish",
  "type": "page",
  "link": "https://rsvschools.com/about/",
  "title": { "rendered": "About" },
  "content": {
    "rendered": "<div data-elementor-type=\"wp-page\" data-elementor-id=\"1775\" class=\"elementor elementor-1775\">... [truncated]",
    "protected": false
  },
  "excerpt": {
    "rendered": "<p>ABOUT US Late Shri Ram Narayan Swami Founder of RSV Group of Schools... [truncated]",
    "protected": false
  },
  "author": 1,
  "featured_media": 0,
  "parent": 0,
  "menu_order": 0,
  "comment_status": "closed",
  "ping_status": "closed",
  "template": "",
  "meta": { "footnotes": "" },
  "class_list": ["post-1775", "page", "type-page", "status-publish", "hentry", "post-no-thumbnail"],
  "_hostinger_reach_plugin_has_subscription_block": false,
  "_hostinger_reach_plugin_is_elementor": false,
  "_links": {
    "self": [{ "href": "https://rsvschools.com/wp-json/wp/v2/pages/1775", "targetHints": { "allow": ["GET"] } }],
    "collection": [{ "href": "https://rsvschools.com/wp-json/wp/v2/pages" }],
    "about": [{ "href": "https://rsvschools.com/wp-json/wp/v2/types/page" }],
    "author": [{ "embeddable": true, "href": "https://rsvschools.com/wp-json/wp/v2/users/1" }],
    "replies": [{ "embeddable": true, "href": "https://rsvschools.com/wp-json/wp/v2/comments?post=1775" }],
    "version-history": [{ "count": 79, "href": "https://rsvschools.com/wp-json/wp/v2/pages/1775/revisions" }],
    "predecessor-version": [{ "id": 7205, "href": "https://rsvschools.com/wp-json/wp/v2/pages/1775/revisions/7205" }],
    "wp:attachment": [{ "href": "https://rsvschools.com/wp-json/wp/v2/media?parent=1775" }],
    "curies": [{ "name": "wp", "href": "https://api.w.org/{rel}", "templated": true }]
  }
}
```

### Field Classification (Pages)
- **Used**: `id`, `slug`, `link`, `title.rendered`, `content.rendered`, `excerpt.rendered`, `modified`, `featured_media`, `parent`, `menu_order`, `template`.
- **Unused (Internal/Boilerplate)**: `guid`, `comment_status`, `ping_status`, `meta.footnotes`, `class_list`, `_hostinger_reach_plugin_*`, `_links.version-history`, `_links.predecessor-version`, `_links.curies`.
- **Unavailable**: `parent` is `0` on all 51 pages (no WP page hierarchy), `featured_media` is `0` on pages, and Rank Math SEO meta tags are **not** exposed in `/wp/v2/pages` JSON (only in SSR `<head>`).

---

## 2. Posts (`GET /wp-json/wp/v2/posts?_embed`)

### Sample Response (`id=85`)
```json
{
  "id": 85,
  "date": "2025-07-22T04:18:00",
  "date_gmt": "2025-07-22T04:18:00",
  "guid": { "rendered": "https://sienna-nightingale-994985.hostingersite.com/how-to-harness-the-power-of-online-learning-5/" },
  "modified": "2025-07-25T05:22:03",
  "modified_gmt": "2025-07-25T05:22:03",
  "slug": "how-to-harness-the-power-of-online-learning-5",
  "status": "publish",
  "type": "post",
  "link": "https://rsvschools.com/how-to-harness-the-power-of-online-learning-5/",
  "title": { "rendered": "ACHIEVEMENTS" },
  "content": { "rendered": "<div data-elementor-type=\"wp-post\" data-elementor-id=\"85\">... [truncated]", "protected": false },
  "excerpt": {
    "rendered": "<p>With the start of the winter term comes very welcome news for those who study in Germany at degree level: undergraduate tuition fees at all universities in Germany have now been axed.</p>\n",
    "protected": false
  },
  "author": 1,
  "featured_media": 6083,
  "comment_status": "open",
  "ping_status": "open",
  "sticky": false,
  "template": "elementor_header_footer",
  "format": "standard",
  "meta": { "footnotes": "" },
  "categories": [],
  "tags": [32, 33, 41, 48, 49],
  "class_list": ["post-85", "post", "type-post", "status-publish", "format-standard", "has-post-thumbnail"],
  "_embedded": {
    "author": ["..."],
    "wp:featuredmedia": ["..."],
    "wp:term": ["..."]
  }
}
```

### Field Classification (Posts)
- **Used**: `id`, `date`, `modified`, `slug`, `link`, `title.rendered`, `content.rendered`, `excerpt.rendered` (note: contains template placeholder text on some posts—prefer extracting clean text from `content.rendered` when excerpt is mismatched), `featured_media`, `categories`, `tags`, `sticky`, `_embedded['wp:featuredmedia']`, `_embedded['wp:term']`.
- **Unused**: `guid` (contains old staging URL), `comment_status`, `ping_status`, `format`, `meta.footnotes`, `class_list`.

---

## 3. Media (`GET /wp-json/wp/v2/media`)

### Sample Image (`id=7463`)
```json
{
  "id": 7463,
  "date": "2026-09-01T...",
  "slug": "...",
  "type": "attachment",
  "title": { "rendered": "..." },
  "alt_text": "",
  "media_type": "image",
  "mime_type": "image/jpeg",
  "media_details": {
    "width": 1280,
    "height": 1600,
    "file": "2026/09/d29370e8-bf5a-4f8a-9b6c-40afa32302a8.jpg",
    "filesize": 120624,
    "sizes": {
      "full": {
        "file": "d29370e8-bf5a-4f8a-9b6c-40afa32302a8.jpg",
        "width": 1280,
        "height": 1600,
        "mime_type": "image/jpeg",
        "source_url": "https://rsvschools.com/wp-content/uploads/2026/09/d29370e8-bf5a-4f8a-9b6c-40afa32302a8.jpg"
      }
    }
  },
  "post": null,
  "source_url": "https://rsvschools.com/wp-content/uploads/2026/09/d29370e8-bf5a-4f8a-9b6c-40afa32302a8.jpg"
}
```

### Sample PDF (`id=7457`)
```json
{
  "id": 7457,
  "date": "2026-08-21T11:43:00",
  "slug": "getselfcertificationpdf-2",
  "type": "attachment",
  "title": { "rendered": "GetSelfCertificationPdf" },
  "alt_text": "",
  "media_type": "file",
  "mime_type": "application/pdf",
  "media_details": {
    "sizes": {
      "thumbnail": { "source_url": "https://rsvschools.com/wp-content/uploads/2026/08/GetSelfCertificationPdf-pdf-106x150.jpg" },
      "medium": { "source_url": "https://rsvschools.com/wp-content/uploads/2026/08/GetSelfCertificationPdf-pdf-212x300.jpg" },
      "large": { "source_url": "https://rsvschools.com/wp-content/uploads/2026/08/GetSelfCertificationPdf-pdf-724x1024.jpg" }
    },
    "filesize": 145077
  },
  "post": null,
  "source_url": "https://rsvschools.com/wp-content/uploads/2026/08/GetSelfCertificationPdf.pdf"
}
```

### Field Classification (Media)
- **Used**: `id`, `title.rendered`, `alt_text`, `caption.rendered`, `media_type`, `mime_type`, `source_url`, `media_details.width`, `media_details.height`, `media_details.filesize`, `media_details.sizes`, `post`, `date`.
- **Unused**: `guid`, `comment_status`, `ping_status`, `template`, `class_list`, `meta`.

---

## 4. Search (`GET /wp-json/wp/v2/search?search=RSV`)

```json
{
  "id": 4391,
  "title": "RSV ALUMNI",
  "url": "https://rsvschools.com/rsv-alumni/",
  "type": "post",
  "subtype": "page",
  "_links": {
    "self": [{ "embeddable": true, "href": "https://rsvschools.com/wp-json/wp/v2/pages/4391" }],
    "about": [{ "href": "https://rsvschools.com/wp-json/wp/v2/types/page" }],
    "collection": [{ "href": "https://rsvschools.com/wp-json/wp/v2/search" }]
  }
}
```
