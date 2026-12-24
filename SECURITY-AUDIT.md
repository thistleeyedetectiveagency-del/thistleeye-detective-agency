# Security audit

## Scope

Static client-side site files in this folder were reviewed on 19 December 2026.

## Findings

- No server-side code, database, authentication flow, or file-upload endpoint is present.
- No `eval`, `document.write`, `innerHTML`, `javascript:` URLs, or inline event-handler attributes were found.
- External WhatsApp links opened in a new tab use `rel="noreferrer"`.
- A restrictive Content Security Policy is included in both the page and `_headers`, along with `X-Frame-Options`, `nosniff`, referrer, permissions, and frame restrictions in `_headers`.
- The contact form does not send to a server or store data; it opens the visitor's email client with the entered details. This avoids a server-side storage risk, but users should avoid entering highly sensitive evidence or credentials into the form.
- The Gmail address, phone number, and WhatsApp number are public by design and should be treated as public contact information.
- Google Fonts is the only third-party asset dependency. It receives a browser request when the page loads; self-host the fonts if reducing third-party requests is required.
- Input lengths are bounded in the browser before the mailto URL is generated. This is not server-side validation because the site has no server endpoint.
- The canonical domain currently assumes `https://www.thistleeyedetectiveagency.com/`; change it if the final domain differs.

## Deployment notes

Use HTTPS hosting, keep the security headers enabled, and re-run a browser security scan after connecting any form, analytics, CRM, or third-party widget.
