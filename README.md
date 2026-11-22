# EMCA Homes — Kitwe & Lusaka Executive Apartments Portal

Production-ready, eco-friendly static web portal for **EMCA Homes** (Kitwe & Lusaka, Zambia), engineered for **GitHub → Netlify** continuous deployment with **VibeSec** security hardening.

## Architecture & Engineering Standards
- **Zero-Framework Eco Stack**: Pure semantic HTML5, modern CSS3, and vanilla ES2020 JavaScript (`index.html`, `styles.css`, `app.js`) — zero server runtime, zero bundler overhead, and ultra-low carbon per pageview on Netlify’s global edge CDN.
- **Responsive Across All Viewports**: Tested breakpoints for Desktop (`1280px+`), Tablet (`<=1024px`, `<=900px`), Mobile (`<=720px`, `<=640px`), and Compact Phones (`<=400px`).
- **Environmentally Friendly Optimizations**:
  - Unused legacy/stock media stripped; all 18 genuine EMCA Homes assets progressive-compressed.
  - Immutable 1-year edge caching (`Cache-Control: public, max-age=31536000, immutable`) on `/assets/*` via `netlify.toml`.
  - Background canvas automatically pauses on hidden tabs (`visibilitychange`), honors `prefers-reduced-motion` and `navigator.connection.saveData`, and caps mobile DPR at `1.5`.
- **VibeSec Hardening**:
  - Strict `Content-Security-Policy`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` in `netlify.toml`.
  - `Object.freeze()` on core property/link catalogs, strict `escapeHtml`/`escapeAttr`/`safeMediaSrc`/`safeExternalUrl` sanitizers, zero inline `on*=` event handlers, `rel="noopener noreferrer"` on all external links, and integer minor-unit (Ngwee) Stay Estimator arithmetic with live Zambian `USD/ZMW` exchange rate bounds checking (`[10..60]`).

## SDLC Deployment (GitHub → Netlify)
1. Push this repository to GitHub (`main` branch).
2. In **Netlify** → **Add new site** → **Import an existing project** → select your GitHub repository.
3. Build command: *(leave empty — zero build step)* · Publish directory: `.` (auto-detected from `netlify.toml`).
4. Click **Deploy site** — security headers and immutable eco-caching activate automatically.
