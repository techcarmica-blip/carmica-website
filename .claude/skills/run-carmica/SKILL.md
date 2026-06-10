---
name: run-carmica
description: Run, build, screenshot, and verify the Carmica website (React + Vite). Use when asked to run the app, start the dev server, take a screenshot, verify a page renders, confirm a change works, or check how the site looks.
---

# run-carmica

React 19 + Vite 8 SPA. Driven headlessly via `google-chrome --headless --screenshot`. All routes rewrite to `index.html` — the preview server handles this correctly. No custom driver needed.

**Paths below are relative to the project root** (`/home/dineshkhobragade/Documents/Codes/carr/carmica`).

---

## Prerequisites

```bash
# google-chrome is available at /usr/bin/google-chrome
# No extra apt-get needed — verified 2026-05-21
```

MESA-INTEL and VAAPI warnings from chrome are harmless — ignore them.

---

## Build

```bash
npm run build
# ✓ built in ~1.5s → dist/
```

---

## Run (Agent Path — Screenshot Any Page)

**1. Start the preview server (background)**

```bash
npm run preview -- --port 4173 --host &
sleep 3
curl -s -o /dev/null -w "%{http_code}" http://localhost:4173
# should print 200
```

**2. Screenshot any route**

```bash
google-chrome --headless --disable-gpu \
  --screenshot=screenshot.png \
  --window-size=1280,900 \
  "http://localhost:4173/<route>" 2>/dev/null
```

Replace `<route>` with any path, e.g.:

| Route | URL |
|-------|-----|
| Homepage | `http://localhost:4173` |
| Plans | `http://localhost:4173/plans` |
| Ceramic Coating | `http://localhost:4173/services/ceramic-coating-pune` |
| Kalyani Nagar area | `http://localhost:4173/areas/kalyani-nagar` |
| Contact | `http://localhost:4173/contact` |
| Blog article | `http://localhost:4173/articles/<slug>` |
| Landing page | `http://localhost:4173/lp/<slug>` |

**3. Read the screenshot**

Use the Read tool on the `.png` path — Claude can view it directly.

**4. Stop the server when done**

```bash
kill %1 2>/dev/null || pkill -f "vite preview" 2>/dev/null
```

---

## Run (Human Path — Dev Server)

```bash
npm run dev
# → http://localhost:5173 with HMR
# Ctrl-C to stop
```

Not useful headless — use the preview path above for agent work.

---

## Lint

```bash
npm run lint
```

**Known pre-existing lint errors (6) — do not fix unless asked:**
- `react/no-direct-mutation-state` in `src/seo/` files — 3 errors
- `no-unused-vars` in `src/pages/Plans.jsx` — 2 errors
- `react-refresh/only-export-components` in `src/seo/SEO_ROUTES_CONFIG.jsx` — 1 error

Build succeeds despite lint errors (`vite build` does not run lint).

---

## Gotchas

- **`chromium-cli` is not installed** — use `google-chrome` at `/usr/bin/google-chrome` instead. Same `--headless --screenshot` flags work identically.
- **MESA-INTEL / VAAPI warnings** — printed to stderr on every chrome run. Pipe `2>/dev/null` to suppress. They do not affect screenshots.
- **SPA routing** — all routes (`/plans`, `/areas/kalyani-nagar`, etc.) work via the preview server because Vite handles the SPA rewrite. They will 404 on a plain static file server.
- **Standalone landing pages** — `/lp/signature`, `/lp/signature-black`, `/lp/ceramic-coating-pune` have no navbar/footer (intentional — ad landing pages).
- **Dev server port** — `npm run dev` uses 5173. `npm run preview` uses 4173. Don't mix them up.

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `curl` returns non-200 | Server not ready — increase `sleep` to 5 |
| Screenshot file is 0 bytes or missing | Route 404'd or server not started |
| `VAAPI version is too old` in stderr | Harmless — add `2>/dev/null` to suppress |
| `Port 4173 already in use` | Run `pkill -f "vite preview"` then retry |
| Blank screenshot (white/black page) | JS bundle didn't load — check `dist/` exists, rebuild with `npm run build` |
