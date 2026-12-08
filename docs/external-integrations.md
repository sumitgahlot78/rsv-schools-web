# External Integrations — RSV Group of Schools

1. **WordPress Headless CMS (`https://rsvschools.com/wp-json/wp/v2/`)**:
   - Read-only ISR integration (`revalidate: 300`) with automatic retry on transient 5xx responses.
2. **WordPress Forminator AJAX (`https://rsvschools.com/wp-admin/admin-ajax.php`)**:
   - Server-side proxy at `/api/forms/submit` fetches live `forminator_nonce` and forwards `admission` (`4933`), `careers` (`4477`), and `contact` (`4454`) submissions securely.
3. **Studybase Online Fee Payment (`https://app.studybase.in/login`)**:
   - Verified `HTTP 200`. Linked from top utility bar, homepage Quick Portals, footer, and `/pay-fee`.
4. **Alumni Portal (`https://alumni.rsvschools.com/`)**:
   - Preserved in `/rsv-alumni` and footer. *Note*: External subdomain currently fails DNS/connection (`fetch failed`) on the school's hosting; requires school IT/DNS restoration.
5. **YouTube**:
   - Campus Video (`ZfWffGPXv9I`) & Alumni Meet 2025 (`Ih2zxfbOUkw`) embedded cleanly.
6. **Social Media**:
   - Instagram (`https://www.instagram.com/rsvhrsec/`, `200 OK`) and Facebook (`https://www.facebook.com/RSVHrSec/`, `200 OK`, fixed footer/header mislink).
7. **Google Maps**:
   - Embedded Bikaner campus map on `/contact-us`.
