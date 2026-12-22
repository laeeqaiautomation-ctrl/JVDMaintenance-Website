# JVD General Maintenance Installers — Phase 1 Website

A responsive static website starter built with HTML5, CSS and vanilla JavaScript.

## Files

- `index.html` — main website
- `css/styles.css` — responsive design system
- `js/app.js` — mobile navigation, service selection and WhatsApp quote builder
- `privacy.html` — starter privacy notice requiring business review
- `assets/logo/jvd-mark.svg` — simple JVD favicon mark
- `robots.txt` and `sitemap.xml` — launch templates

## Run locally

Open `index.html` in a browser, or use a local static server such as VS Code Live Server.

## Before publishing

1. Replace the project gallery placeholders with genuine, approved JVD project photographs.
2. Verify the Google rating and review count, and add a link to the correct Google Business Profile.
3. Confirm operating hours, service areas, and all service descriptions with Justin.
4. LAUNCH BLOCKER: the privacy notice is still incomplete. Add a named privacy contact, retention period, Information Regulator complaint details and approval date, then have the business review it.
5. Confirm that `+27 65 740 2295` is the intended WhatsApp contact.
6. Add the real production domain to `sitemap.xml`.
7. Configure HTTPS, redirects, security headers, backups and registrar/hosting MFA.
8. Test the site on real iOS Safari, Android Chrome/Samsung Internet, desktop Chrome, Firefox and Edge.
9. Run accessibility, performance and security checks before launch.

## Security notes

- The quote form creates a WhatsApp `wa.me` link in the browser. It does not store enquiries in a website database.
- No API keys, tokens or passwords are included in frontend files.
- Customer text is inserted into a URL using `encodeURIComponent`; it is not injected into HTML.
- Browser-side validation improves usability but is not a security boundary. Validate again server-side if a backend is introduced later.
- Configure the HTTP response headers at the hosting/CDN layer. A static HTML file cannot reliably set all security headers.

Suggested production headers (review CSP against the final deployment and any added integrations):

```http
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Only enable HSTS after HTTPS is fully working on the domain and all subdomains covered by the policy. If Google Maps, analytics, externally hosted images or other third-party integrations are later added, adjust CSP deliberately rather than using broad wildcards or `unsafe-inline`.

## Scope

This package contains Phase 1 only. It does not include FastAPI, n8n, WhatsApp Cloud API, AI transcription, PDF quote generation, a customer database or an admin dashboard.
