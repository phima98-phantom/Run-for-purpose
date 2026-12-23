# Runs for Purpose

Statische Website zu Philips Spendenlauf für die MS-Forschung beim Zurich Marató Barcelona 2027 (EN/DE/ES).

- `index.html`: Inhalt und Styles
- `app.js`: Logik (Sprachumschalter, Routing, Countdown, Spendenstand); separat wegen Content-Security-Policy
- `_headers`: Sicherheits-Header (CSP, HSTS u. a.), noindex für die Vorschau
- `fonts/`: selbst gehostete Schriften (eingebunden per @font-face direkt in index.html) (Big Shoulders Display, Manrope; SIL Open Font License), keine Anfragen an Google Fonts
- `philip.webp`, `philip-avatar.webp`: Fotos (komprimiert; `philip.jpg`, `philip-avatar.jpg` sind die Originale)
- `og-image.jpg`: Vorschaubild beim Teilen (LinkedIn, WhatsApp), 1200 × 630
- `favicon.svg`, `apple-touch-icon.png`: Icons

Hosting: Cloudflare Workers mit Static Assets (`wrangler.jsonc`), kein Build-Schritt. `staging` = Vorschau, `main` = live. Nicht öffentliche Dateien stehen in `.assetsignore`.


Spendenlink: steht in `app.js` (`CONFIG.donateUrl`, Katalanisch: `CONFIG.donateUrlCa`). `donate-qr.svg` enthält dieselbe Adresse: Ändert sich der Link, muss der QR-Code neu erzeugt werden. Anleitung zum Spenden: `#how-to-donate`.
