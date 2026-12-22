# JVD General Maintenance Installers website

Static Phase 1 site: HTML, CSS and JavaScript, with self-hosted fonts. Enquiries use WhatsApp click-to-chat.

## Confirm with Justin before launch
- Privacy notice wording, that he is the privacy contact, how long enquiries are kept, and Information Officer registration
- Electrical installation registration (or remove electrical work) and plumbing registration
- Operating hours, suburbs served, logo, job photos (with permission) and genuine reviews

## Launch checklist
1. Choose a host that supports security headers (`_headers` works on Netlify and Cloudflare Pages; GitHub Pages ignores it).
2. Connect the domain, force HTTPS and check the headers on the live site.
3. Replace YOUR-DOMAIN in `robots.txt` and `sitemap.xml`; add canonical and og:url tags.
4. Remove the `noindex` line from `index.html` and `privacy.html`.
5. Turn on two-factor authentication for GitHub, the host and the domain account.
6. Test on Android and iPhone, including a real WhatsApp enquiry.
7. Keep the repository as the backup; review the site after any change.
