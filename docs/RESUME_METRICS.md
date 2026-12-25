# Forge Resume Metrics (Verified)

Only metrics backed by executed commands/artifacts are listed.

## Verified Metrics

| Area | Metric | Result | How measured | Evidence |
|---|---|---:|---|---|
| Automated testing | Total tests (after fixes) | 23 | `npx vitest run` | `tests/*` (5 files), Vitest output (2026-12-24) |
| Automated testing | Pass/fail (after fixes) | 23 passed / 0 failed | `npx vitest run` | Vitest output |
| Automated testing | Baseline before fixes | 17 passed / 5 failed / 22 total | `npx vitest run --reporter=verbose` before fixes | Vitest output |
| Code quality | TypeScript | Pass | `npx tsc --noEmit` | command exit 0 after prisma generate |
| Code quality | ESLint | 0 errors, 21 warnings | `npm run lint` | ESLint output |
| Coverage (v8, scoped) | Statements / Branches / Functions / Lines | 77.35% / 50.00% / 75.00% / 77.35% | `npx vitest run --coverage` | Vitest coverage report |
| Coverage (scoped) | `app/(main)/resume/actions.ts` | 100/100/100/100 | same | Vitest coverage report |
| App build | Production build | Pass | `npm run build` | Next.js 16.2.2 build output |
| Performance (local prod, landing) | Lighthouse Performance / Accessibility / Best Practices / SEO | 71 / 85 / 96 / 83 | Lighthouse CLI against `http://127.0.0.1:3210/` | `lighthouse-landing2.json` |
| Performance (local prod, landing) | FCP / LCP / TBT / CLS / Speed Index | 2.8s / 4.1s / 370ms / 0 / 4.8s | same | `lighthouse-landing2.json` |
| Security | Vulnerabilities found & fixed in code (verified) | 6 fixed | code audit + regression tests | `docs/SECURITY_AUDIT.md`, tests |
| Dependency security | npm audit (`--omit=dev`) | 33 vulns (1 low, 10 moderate, 19 high, 3 critical) | `npm audit --omit=dev` | npm audit output |

## Not Available / Not Claimed
- Real DB query latency (no safe live DB test run).
- Real Gemini/Blob production latency (no real external calls executed).
- Authenticated Lighthouse for `/resume` and `/editor` (no test login session).
- Stable multi-run performance median (only limited local runs; environment showed CPU-throttling warning).

## Resume-Ready Bullets (evidence-backed)
- Built and hardened a full-stack Next.js 16 + TypeScript resume builder with Clerk auth, Prisma/PostgreSQL persistence, Gemini AI actions, and Vercel Blob photo storage.
- Fixed and regression-tested 6 security/correctness issues (owner-scoped resume update/delete, AI action auth guard, PII log removal, wrong revalidation path, and Gemini prompt object-serialization bug), growing automated tests from 0 to 23 passing tests.
- Established reproducible quality baselines: production build pass, TypeScript pass, ESLint 0 errors (21 warnings), and Vitest v8 coverage 77.35% statements / 50% branches across scoped server/action/validation modules.
- Measured local-production Lighthouse (landing page, headless CLI) at Performance 71, Accessibility 85, Best Practices 96, SEO 83 (FCP 2.8s, LCP 4.1s, TBT 370ms, CLS 0), with environment limitations documented.
