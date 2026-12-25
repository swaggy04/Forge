# Forge Performance Report

## Scope
- **Type:** Local production performance smoke measurement (not production deployment).
- **Date:** 2026-12-24
- **App:** Next.js 16.2.2 production build (`npm run build` + `next start -p 3210`).
- **Tool:** Lighthouse CLI (headless Chrome) via `npx lighthouse`.
- **Page measured:** Landing page `http://127.0.0.1:3210/` (public).

## Commands
```powershell
cd L:\Forge\forge
npm run build
npx next start -p 3210
npx --yes lighthouse http://127.0.0.1:3210/ --output=json --output-path=./lighthouse-landing2.json --chrome-flags="--headless=new --no-sandbox" --quiet
```

## Result (Landing page, run: `lighthouse-landing2.json`)
| Category / Metric | Value |
|---|---:|
| Performance | 71 |
| Accessibility | 85 |
| Best Practices | 96 |
| SEO | 83 |
| First Contentful Paint (FCP) | 2.8 s |
| Largest Contentful Paint (LCP) | 4.1 s |
| Total Blocking Time (TBT) | 370 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 4.8 s |
| Time to Interactive (TTI, lab) | 4.1 s |

## Evidence / Conditions
- Lighthouse run warning: **"The tested device appears to have a slower CPU than Lighthouse expects..."** (can negatively affect performance score).
- Single audited URL: landing page only.
- A prior Lighthouse run (`lighthouse-landing.json`) was also captured but exported without category aggregates; its audit metrics showed variability (FCP 2.6s, LCP 5.3s, TBT 1,880ms, CLS 0, SI 6.4s), reinforcing that this environment is noisy and single-run scores should not be treated as stable production SLOs.

## Build / Bundle Baseline
- `npm run build` passed.
- Next build output (post-fix): compiled successfully; static generation completed for 7 routes; routes: `/`, `/_not-found`, `/about` (static), `/editor`, `/resume`, `/sign-in/[[...sign-in]]`, `/sign-up/[[...sign-up]]` (dynamic), plus Proxy (middleware).
- Build did not emit a First Load JS size table in captured output (Turbopack output format); bundle-size metric marked **partially unavailable** from this run.

## Not Measured (unavailable / blocked)
- Authenticated pages Lighthouse (dashboard/editor) — requires valid Clerk session/test account.
- Real-user field metrics (RUM), production CDN/edge performance.
- API/DB latency under real Neon/Postgres load.
- CPU/heap profiling under realistic authenticated interaction (no safe test data/session).

## Interpretation
- CLS is excellent (0).
- Best Practices is strong (96).
- Performance is moderate (71) with LCP/TBT as main lab bottlenecks in this run.
- Accessibility/SEO have room for improvement (85/83) but were not remediated in this pass (no UI redesign; no verified user-facing a11y audit loop).
