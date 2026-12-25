# Forge Technical Audit

## Scope
- **Project:** Forge (Next.js resume builder) at `L:\Forge\forge`
- **Date:** 2026-12-24
- **Audit type:** Static code audit + dependency/runtime baseline + mocked integration tests + local production smoke test + Lighthouse CLI (public page)
- **No production data modified.** No secrets printed.

## Architecture Summary
- **Frontend:** Next.js 16.2.2 App Router, React 19, TypeScript, Tailwind v4, shadcn/Radix UI, RHF+Zod.
- **Auth:** Clerk (`@clerk/nextjs`) via `proxy.ts` route matcher; protected app routes under `(main)`.
- **Data:** Prisma 6 + PostgreSQL (`Resume` + `WorkExperience`/`Education`/`ProjectSection`/`Skill`, cascade deletes).
- **AI:** Gemini `gemini-2.5-flash` server actions for summary/work experience/project description.
- **Storage:** Vercel Blob for resume photos.
- **PDF:** `react-to-print` + `PreviewPage` renderer.

## Key User Journeys
1. Landing (`/`) -> sign-in/sign-up (Clerk) -> dashboard (`/resume`).
2. Dashboard loads user-owned resumes; open editor; print; delete.
3. Editor (`/editor`, optional `?resumeId=`) loads owned resume, edits 7 form steps, autosaves via debounced server action.
4. Save/create resume server action validates with Zod, enforces auth/ownership, handles photo upload/delete, persists nested entities.
5. AI generation actions validate input, call Gemini, return text to forms.
6. Print uses hidden `PreviewPage` rendered from selected resume.

## Baseline (before fixes)
| Check | Result |
|---|---|
| `npm run lint` | Failed to run initially because dependencies were not installed (`eslint` missing). After `npm ci`: **0 errors, 25 warnings**. |
| `npx tsc --noEmit` | Initially failed due missing deps / broken generated Prisma client; after `npm ci` + `npx prisma generate`: **PASS**. |
| `npm run build` | **PASS** (Next.js 16.2.2 Turbopack). Compile 12.4s, TS 22.8s, static gen 3.5s, wall clock ~51.5s. |
| Tests | **No test suite existed** (no test script/config). |
| `npm audit --omit=dev` | **33 vulnerabilities** (1 low, 10 moderate, 19 high, 3 critical). |

## Findings (evidence-backed)

### Fixed
- **P1 Security/IDOR defense-in-depth:** `saveResume` updated by `id` only after ownership check (`app/(main)/editor/actions.ts`). Fixed to `where: { id, userId }`. Regression test added.
- **P1 Security/IDOR defense-in-depth:** `deleteResume` deleted by `id` only after ownership check (`app/(main)/resume/actions.ts`). Fixed to `where: { id, userId }`. Regression test added.
- **P1 Data leak/logging:** `saveResume` logged full resume payload (`console.log("received", values)`) including PII/photo metadata. Removed.
- **P1 Cache correctness:** `deleteResume` revalidated `/resumes` but actual route is `/resume`. Fixed.
- **P1 Error handling correctness:** `deleteResume` returned "user is not authenticated" for missing/not-owned resume. Fixed to "Resume not found" (auth still checked first).
- **P1 AI prompt bug:** `generateSummary` serialized skills with `join(", ")` on objects, producing `[object Object]` in prompt (`app/(main)/editor/forms/action.ts`). Fixed to map skill names.
- **P2 Auth hardening:** AI server actions had no explicit auth check. Added `requireUser()` guard to summary/work-exp/project generation actions.
- **P2 Runtime bug:** `components/previewpage.tsx` imported `boolean` from Zod and used it as truthy predicate; also had unused constants. Fixed to `Boolean` and removed dead constants.
- **P2 Autosave consistency:** `useAutoSaveResume` compared unsaved changes without `fileReplacer` but effect used `fileReplacer`; also had unused import. Fixed.
- **P2 Routing/config:** `/about` was treated as protected by middleware while being a public landing section. Added `/about(.*)` to public matcher.

### Open / Not Fully Verifiable
- **Auth UX/E2E:** Real Clerk sign-in/sign-up/session flows not executed (no test credentials used). Protected-route redirect was smoke-tested.
- **DB runtime:** Real Postgres CRUD/latency not executed against a live DB (no safe test DB credentials used). Server actions were verified with mocked Prisma.
- **AI runtime:** Real Gemini calls not executed (no key used). AI actions verified with mocked SDK.
- **Blob runtime:** Real upload/delete not executed (no token used). Logic verified with mocks.
- **Rate limiting:** No rate limiting on AI actions (abuse/cost risk).
- **Autosave race/UX:** Save queue is basic (debounce + guard). It avoids obvious overlapping saves but is not a robust offline/conflict-resolution system.
- **Observability:** No structured logging/monitoring.
- **Tests:** Added focused unit/integration tests; no browser E2E suite for authenticated flows.
- **Lint warnings:** 21 warnings remain (RHF `watch()` incompatibility warnings from React Compiler lint rule, unused vars in some legacy/unused components).

## Architecture/Code Quality Notes
- Good: clear route grouping, Zod validation, owner-filtered DB reads, cascade schema, simple server-action boundaries.
- Risky: mixed naming (`workexpfrom.tsx`), some unused/dead components (`resumecard.tsx`, `resumeitems.tsx`), inconsistent form state merge patterns (`{...resumeData, ...values}` stale snapshot), no automated CI.
- Missing: test script/CI, migration discipline evidence, rate limiting, error telemetry.

## Reproduction Commands
```powershell
cd L:\Forge\forge
npm ci
npx prisma generate
npm run lint
npx tsc --noEmit
npm run build
npm run test
npm run test:coverage
npm audit --omit=dev
```
