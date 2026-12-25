# Forge Resume Metrics (Verified)

Only metrics backed by executed commands/artifacts are listed. Measured on 2026-12-25 (local environment: Windows, Node 22, Chrome 159 headless, Lighthouse 12.8.2).

## Verified Metrics — Static / Automated

| Area | Metric | Result | How measured | Evidence |
|---|---|---:|---|---|
| Automated testing | Total tests | 26 passed / 0 failed (5 files) | `npx vitest run --coverage` | Vitest output, `tests/*` |
| Code quality | TypeScript | Pass | `npx tsc --noEmit` | command exit 0 |
| App build | Production build | Pass (Next.js 16.5.3, Turbopack) | `npx next build` | build output |
| Coverage (v8, scoped) | Statements / Branches / Functions / Lines | 68.26% / 53.29% / 51.51% / 68.78% | `npx vitest run --coverage` | Vitest coverage report |
| Coverage (scoped) | `app/(main)/resume/actions.ts` | 100 / 83.33 / 100 / 100 | same | Vitest coverage report |
| Coverage (scoped) | `lib/utils.ts` | 89.47 / 60.93 / 88.88 / 93.33 | same | Vitest coverage report |
| Dependency security | `npm audit --omit=dev` | 4 high (transitive `effect` through Prisma tooling; fix requires breaking Prisma 7 upgrade) | `npm audit --omit=dev` | npm audit output (down from 33 vulnerabilities: 1 low, 10 moderate, 19 high, 3 critical) |
| Security / correctness | Issues found & fixed | 6 fixed (owner-scoped save/delete, AI auth guard, PII log removal, Gemini prompt serialization, revalidation path, preview blob handling) | code audit + regression tests | `docs/SECURITY_AUDIT.md`, `tests/*` |
| Hardening | AI rate limit | DB-backed, 10 requests / 60 s per user | implementation + tests | `lib/rate-limit.ts`, `prisma/schema.prisma` (`RateLimitBucket`) |

## Verified Metrics — Real-Environment (2026-12-25)

### 1. End-to-End flow (real browser, real Clerk test auth, real Next.js production server, PostgreSQL)

Tooling: Playwright 1.66.1 driving system Chrome (headless), `next build` + `next start` on `http://localhost:3000`, Clerk **Development** instance (`forge`, `pk_test_`/`sk_test_` keys), disposable test user `forge2004+clerk_test@example.com` (+ Clerk test code `424242`). App database for this run: local PostgreSQL 19 test instance (`forge_test`, schema from `prisma db push`) because the local ISP DNS refuses `*.aws.neon.tech` lookups.

| Step | Result |
|---|---:|
| Guest landing page shows auth-aware Sign in CTA (`h1 = Forge`, href `/sign-in`) | PASS |
| Unauthenticated `/resume` redirects to `/sign-in?redirect_url=...` | PASS |
| Sign in with Clerk test user (password + device verification code `424242`) | PASS (3.9 s) |
| Authenticated `/resume` dashboard loads (empty state) | PASS |
| Create resume from empty state opens `/editor` | PASS (221 ms) |
| Autosave creates resume row and sets `resumeId` in URL | PASS (1.6 s browser, row visible in DB +6 ms) |
| Reload editor: saved title persists (DB -> SSR) | PASS (1.6 s) |
| Personal info autosave to DB + live preview update | PASS (1.56 s from last field to DB visible; includes 1.5 s debounce) |
| Reload editor: personal info persists (DB -> SSR) | PASS |
| Dashboard lists created resume with title | PASS |
| Authenticated landing page shows signed-in state (0 "Sign in" links, 9 dashboard/editor links) | PASS |
| Console errors / failed requests / HTTP >= 400 responses during flow | 0 / 0 / 0 |

Artifact: `e2e-result.json` (temp measurement folder).

### 2. Authenticated Lighthouse (mobile, simulated throttling, local production build)

Session cookies captured from the Playwright login were sent with `lighthouse --extra-headers`. Both runs ended on the requested URL (no redirect to `/sign-in`, `redirects` score 1) with signed-in content rendered.

| Page | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index | TTI |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/resume` | 78 | 89 | 79 | 92 | 946 ms | 2,470 ms | 806 ms | 0 | 946 ms | 5,906 ms |
| `/editor?resumeId=...` | 74 | 91 | 79 | 92 | 946 ms | 3,023 ms | 863 ms | 0 | 946 ms | 6,196 ms |

Prior unauthenticated landing run (same method, earlier build): Performance 71 / Accessibility 85 / Best Practices 96 / SEO 83; FCP 2.8 s, LCP 4.1 s, TBT 370 ms, CLS 0, SI 4.8 s, TTI 4.1 s.

Key Lighthouse findings (opportunities for next pass):
- Accessibility: unnamed icon buttons (`button-name` = 0 for mobile menu trigger, card action menu, preview toggle) and low contrast on `#8A837B`/`#6A655F` helper text over warm backgrounds (`color-contrast` = 0).
- Performance: `total-blocking-time` (score 0.36 on `/resume`, 0.36 on `/editor`), unused JS ~254 KiB (`/resume`) and ~309 KiB (`/editor`), main-thread work 3.2–3.3 s on simulated mobile CPU.
- Best Practices: third-party cookie `_cfuvid` from Clerk's Cloudflare frontend; `robots.txt` audit warning.

Artifacts: `lighthouse-auth-resume.json`, `lighthouse-auth-editor.json` (temp measurement folder).

### 3. Real database latency — Neon test database (public network round-trip)

Target: `DATABASE_URL_TEST` pooled endpoint (Neon PostgreSQL 18.7, `us-east-2`, pooler host `ep-rough-fog-bnyr3wy1-pooler...`), reached from this machine over the public internet with TLS (verified). Local ISP DNS refused `*.aws.neon.tech`, so the benchmark resolved the endpoint through DNS-over-HTTPS and connected with `pg` 8.23.1 using the real hostname for SNI/certificate validation. Schema was applied to this empty disposable test DB and the benchmark rows were deleted afterwards (`rowsLeftInResumes: 0`).

| Operation | Samples | Avg | p50 | p95 | Min | Max |
|---|---:|---:|---:|---:|---:|---:|
| New connection (TCP + TLS + auth) | 5 | 1,841 ms | 1,754 ms | 2,258 ms | 1,596 ms | 2,258 ms |
| `SELECT 1` round-trip (warm) | 30 | 302 ms | 307 ms | 357 ms | 258 ms | 359 ms |
| Resume insert/upsert | 15 | 292 ms | 307 ms | 354 ms | 258 ms | 354 ms |
| Resume select by id + userId | 15 | 296 ms | 306 ms | 355 ms | 258 ms | 355 ms |
| Resume delete by id + userId | 15 | 294 ms | 305 ms | 352 ms | 260 ms | 352 ms |

First warm-up run (cold pooled compute): `SELECT 1` max 2,565 ms, average 365 ms. Artifact: `bench-neon-result.json`.

### 4. Gemini and Vercel Blob latency (real calls, `gemini-2.5-flash` and Blob public store)

Run with explicit owner approval using the existing `GEMINI_API_KEY` and `BLOB_READ_WRITE_TOKEN` in `.env`; no secrets were printed. Test blobs were uploaded under `resume_photos/forge-latency-test-*.png` and deleted immediately (all returned HTTP 404 after deletion).

Gemini (`@google/genai` `models.generateContent`, `gemini-2.5-flash`, same prompt shape as `generateSummary`, 133 input tokens per call):

| Metric | n | Avg | p50 | p95 | Min | Max |
|---|---:|---:|---:|---:|---:|---:|
| Gemini generateContent latency | 5 | 3,495 ms | 3,484 ms | 4,789 ms | 2,048 ms | 4,789 ms |

- 5 / 5 calls succeeded (0 failures), each returning 198–250 characters of non-empty text (38–45 output tokens).

Vercel Blob (`@vercel/blob` `put` with `access: "public"`, 1×1 PNG, 70 bytes):

| Operation | n | Avg | p50 | p95 | Min | Max |
|---|---:|---:|---:|---:|---:|---:|
| Upload (`put`) | 3 | 441 ms | 408 ms | 509 ms | 407 ms | 509 ms |
| Public download (`GET` blob URL) | 3 | 411 ms | 383 ms | 512 ms | 337 ms | 512 ms |
| Delete (`del`) | 3 | 336 ms | 309 ms | 405 ms | 293 ms | 405 ms |

- Upload → public GET → delete round-trip: avg ~1.19 s summed across the three operations for a 70-byte image from this machine.
- Artifact: `latency-gemini-blob-result.json` (temp measurement folder).

### 5. Auth behavior

- Guest `/` renders Sign in CTA pointing to `/sign-in`; signed-in `/` replaces it with dashboard/editor links.
- Unauthenticated `/resume` redirects to `/sign-in?redirect_url=http%3A%2F%2Flocalhost%3A3000%2Fresume`.
- Clerk test user `forge2004@example.com` (created in the `forge` Clerk Development app) triggers new-device email verification, which cannot complete because `example.com` receives no mail. Use the `+clerk_test` pattern (`forge2004+clerk_test@example.com`, verification code `424242`) or a real mailbox for interactive sign-in.

## Not Measured / Not Claimed
- Gemini/Blob latency under concurrent load, retries, or production-scale photo sizes (only 5 small Gemini text calls and 3 tiny 70-byte blob operations were measured, using the existing keys rather than separate test keys).
- Gemini/Blob latency via the full UI action path from a deployed Vercel region (calls were made directly from the app machine using the same SDK, model, prompt shape and Blob options).
- Neon database latency for the production `DATABASE_URL` (never touched).
- Multi-run median / p75 Lighthouse scores (single local production run per page; Lighthouse showed CPU-throttling warnings in earlier runs).
- Real Vercel deployment performance, authenticated flows against the hosted URL, and production DB migration apply.

## Resume-Ready Bullets (evidence-backed)
- Built and hardened a full-stack Next.js 16 + TypeScript resume builder with Clerk authentication, Prisma/PostgreSQL persistence, Gemini AI actions, and Vercel Blob photo storage.
- Fixed and regression-tested 6 security/correctness issues (owner-scoped resume update/delete, AI action auth guard, PII log removal, wrong revalidation path, Gemini prompt serialization bug, preview blob handling), reaching 26 passing tests (5 files) and 100% statement/function/line coverage on `app/(main)/resume/actions.ts`.
- Established reproducible quality baselines: production build pass (Next.js 16.5.3), TypeScript pass, Vitest v8 coverage 68.26% statements / 68.78% lines across scoped server/action/validation/lib modules; reduced `npm audit --omit=dev` findings from 33 to 4 high (remaining are transitive Prisma tooling dependencies requiring a breaking major upgrade).
- Verified the full authenticated flow end-to-end (Playwright + real Clerk dev auth + production server + PostgreSQL): 12/12 steps passed covering route protection, sign-in, empty-state dashboard, resume creation, autosave persistence and reload; 0 console errors, 0 failed requests, 0 HTTP 4xx/5xx responses.
- Measured authenticated Lighthouse (mobile, local production build): `/resume` 78 Performance / 89 Accessibility / 79 Best Practices / 92 SEO (LCP 2.47 s, TBT 806 ms, CLS 0); `/editor` 74 / 91 / 79 / 92 (LCP 3.02 s, TBT 863 ms, CLS 0).
- Benchmarked real Neon test-database round-trips from the app machine over public TLS: p50 307 ms for `SELECT 1` and 305–307 ms for resume insert/select/delete; new pooled connections averaged 1.84 s (includes network + TLS + auth).
- Measured real Gemini `gemini-2.5-flash` generation latency (5/5 successful small resume-summary prompts): p50 3.48 s (range 2.05–4.79 s), and Vercel Blob public upload/GET/delete latency on 70-byte images: p50 408 ms / 383 ms / 309 ms with all test blobs deleted afterward.
