# Forge Security Audit

## Scope
- **Date:** 2026-12-24
- **Method:** Static code review + targeted mocked tests + local smoke checks.
- **No secrets read/printed.** No production data modified.

## Threat Surface Reviewed
- Clerk middleware route protection (`proxy.ts`)
- Server actions: `saveResume`, `deleteResume`, AI generation actions
- Prisma data access patterns
- Blob upload/delete handling
- Input validation (Zod schemas)
- Dependency vulnerabilities (`npm audit`)
- Client/server error/log exposure

## Findings

### Fixed (verified by tests/code)
1. **IDOR defense-in-depth gap in resume update**
   - **Issue:** `saveResume` verified ownership with `findUnique({id,userId})` but updated with `update({where:{id}})`.
   - **Risk:** if ownership check were bypassed/regressed, update could target wrong record.
   - **Fix:** `update` now uses `where: { id, userId }`.
   - **Evidence:** `tests/saveResume.test.ts` ("updates using owner-scoped where clause") passes.

2. **IDOR defense-in-depth gap in resume delete**
   - **Issue:** `deleteResume` verified ownership then deleted with `where:{id}`.
   - **Fix:** delete now uses `where:{id,userId}`.
   - **Evidence:** `tests/deleteResume.test.ts` ("deletes owned resume...") passes.

3. **Sensitive payload logging**
   - **Issue:** `saveResume` logged full `values` (`console.log("received", values)`), which can include PII and file metadata.
   - **Fix:** removed payload logging.
   - **Evidence:** code inspection (`app/(main)/editor/actions.ts`).

4. **Missing explicit auth on AI server actions**
   - **Issue:** `generateSummary`, `generateWorkExp`, `generateProjectDescription` had no explicit `auth()` check.
   - **Fix:** added `requireUser()` (Clerk `auth()`) guard to all three.
   - **Evidence:** `tests/ai-actions.test.ts` auth rejection test passes.

5. **Incorrect not-found authorization/error behavior in delete**
   - **Issue:** missing resume returned "user is not authenticated" (misleading; also obscures expected control flow).
   - **Fix:** returns "Resume not found" after auth check.
   - **Evidence:** `tests/deleteResume.test.ts` passes.

6. **Public route mismatch (`/about`)**
   - **Issue:** `/about` page existed but was not in public matcher; middleware forced auth redirect.
   - **Risk:** unintended access control / UX leak of intended public page.
   - **Fix:** added `/about(.*)` to public routes.
   - **Evidence:** smoke test observed redirect before fix; code updated in `proxy.ts`.

## Observed / Remaining Risks
- **Dependency vulnerabilities:** `npm audit --omit=dev` reports 33 vulnerabilities (1 low, 10 moderate, 19 high, 3 critical). Not remediated in this pass (needs dependency upgrade plan/regression testing).
- **No rate limiting / abuse protection** on AI endpoints (cost/DoS risk).
- **No CSRF-specific review beyond Next/Clerk defaults** for server actions (framework provides protections; not pen-tested).
- **No real auth-session E2E** (Clerk login flow, session expiry, multi-user browser isolation) executed.
- **Error messages** are generic in many places but not centrally standardized.
- **`next.config.ts` remote image host** is hardcoded to a specific Vercel Blob host; may break legitimate images or encourage overly specific config.
- **No secrets scan performed with dedicated tool**, but code review found no hardcoded secret values; `.env` exists and was not opened.

## Positive Controls
- Clerk middleware protects non-public routes.
- Server actions check authentication (after fixes, including AI actions).
- DB queries for resume reads/mutations are scoped by user ID in key paths.
- Zod validation used for resume and AI inputs.
- Photo upload schema restricts image MIME and 4MB size.
- Cascade deletes configured in Prisma schema.

## Verification Commands
```powershell
cd L:\Forge\forge
npm run test
npm run lint
npx tsc --noEmit
npm audit --omit=dev
```
