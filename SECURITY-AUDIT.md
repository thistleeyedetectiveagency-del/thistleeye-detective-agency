# Security audit

## Scope

Static client-side site files in this folder were reviewed on 19 December 2026.

## Findings

- No server-side code, database, authentication flow, or file-upload endpoint is present.
- No `eval`, `document.write`, `innerHTML`, `javascript:` URLs, or inline event-handler attributes were found.
- External WhatsApp links opened in a new tab use `rel="noreferrer"`.
- A restrictive Content Security Policy is included in both the page and `_headers`, along with `X-Frame-Options`, `nosniff`, referrer, permissions, and frame restrictions in `_headers`.
- The contact form is currently presentation-only: it does not send or store submitted data. Connect it to a trusted HTTPS form endpoint before production use.
- The Gmail address, phone number, and WhatsApp number are configured and the brief form opens the visitor's email app with the submitted details.
- The canonical domain currently assumes `https://www.thistleeyedetectiveagency.com/`; change it if the final domain differs.

## Deployment notes

Use HTTPS hosting, keep the security headers enabled, and re-run a browser security scan after connecting any form, analytics, CRM, or third-party widget.
