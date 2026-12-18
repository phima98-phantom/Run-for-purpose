# Runs for Purpose

Statische Website zu Philips Spendenlauf für die MS-Forschung beim Zurich Marató Barcelona 2027 (EN/DE/ES).

- `index.html`: die komplette Seite (Inhalt, Styles, Sprachumschalter)
- `fonts/`: selbst gehostete Schriften (eingebunden per @font-face direkt in index.html) (Big Shoulders Display, Manrope; SIL Open Font License), keine Anfragen an Google Fonts
- `philip.jpg`, `philip-avatar.jpg`: Fotos

Hosting: Cloudflare Workers mit Static Assets (`wrangler.jsonc`), kein Build-Schritt. `staging` = Vorschau, `main` = live. Nicht öffentliche Dateien stehen in `.assetsignore`.
