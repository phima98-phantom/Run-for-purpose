# Arbeitsregeln für Claude in diesem Repository

Dieses Repository ist die Website „Runs for Purpose“ (Cloudflare Workers mit Static Assets).

- `main` = LIVE-Umgebung. **Nie direkt auf `main` pushen.**
- Alle Änderungen gehen auf den Branch `staging`. Cloudflare baut daraus automatisch eine Vorschau (Preview-URL des Workers `run-for-purpose`).
- Nach dem Push auf `staging`: Pull Request `staging → main` öffnen (oder bestehenden aktualisieren) und Philip den Vorschau-Link schicken.
- Live geht eine Änderung nur, wenn Philip den Pull Request auf GitHub selbst mergt.
- Jeder neue Blogbeitrag braucht Text auf EN, DE und ES.
- Schriften liegen in `fonts/`; keine externen Google-Fonts-Links einbauen.
- JavaScript gehört in `app.js`, nie inline in `index.html` (die Content-Security-Policy in `_headers` blockiert Inline-Skripte). Externe Ressourcen nur nach Anpassung der CSP.
