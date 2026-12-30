# AI_HANDOFF.md - Current Agent Context

Last updated: 2026-12-30

This file is the operational handoff for the next AniManga Wire development session. Durable decisions belong in `docs/DECISIONS.md`; machine-local setup belongs in `docs/SETUP_NOTES.md`.

---

## 2026-12-30 — Accepted main baseline and active revenue-first track

- AMW-TV-02 closed at 100% by owner approval after controlled PR #42 merge and CI #105 success. Accepted application baseline: `02ba8669294a8604772c4bf3f5135bcf5ea7b255`. Exact validated candidate `fa2f390e27021af84ec09c1025a4a7946a5ad9ca`; pre-merge CI #104 passed. The merged Git tree equals the candidate tree `497daa2a6decef9f202019bef715d0d6c60ee5b6`.
- Main protection active; required GitHub Actions `Lint & Type Check`, up-to-date branch, PR and conversation resolution; no bypass, force pushes/deletions, auto-merge disabled. Zero mandatory external approvals for sole maintainer; separate owner merge authorization remains necessary. Both deployment jobs skipped.
- Accepted isolated evidence: 202/202 final regression assertions; four zero-finding audits; preserved earlier migration, publication and outage evidence. Temporary ESLint 9.39.5 lifecycle exception and incompatible ESLint 10 nested peers remain technical debt, not resolved.
- Stable historical tag beta.15 points to `5b0c52b5ac2284348c684360cff8a4d10e705488`. Beta.16 reference absent (404); historical intended target is PR #40 merge `e631d7121fdcbbc7d6ba1924f18372d28795506d`, not current main. No tag/release created; additional release version and historical-tag decision require owner authorization.
- Owner approved consolidated release-readiness assessment and revenue-first roadmap. RR-01 documentation reconciliation and RR-02.1 read-only feasibility are authorized; no approval for new application changes, hosting expenditure, DNS changes, deployment, database migration, content publication, indexing, analytics or advertising.
- Current priorities: commercial hosting/domain and legal/privacy/rights clearance; editorial production (eight substantive unsourced drafts plus example, zero published; 25–35 original approved articles internal target); controlled launch; AdSense readiness/application after approval. See `docs/AMW-RR-01.md` and `docs/AMW-RR-02.1.md`.
- Historical entries below remain evidence of their original checkpoints, not current status.

## 2026-12-29 — AMW-TV-02.5 cumulative isolated candidate

TV-02.4 accepted; TV-02.5 locally validated, including clean installs, 202/202 final assertions, real Chromium interaction, corrected mobile hero clipping and four zero-finding audits. No lockfile/schema/content/workflow changes. ESLint 10 probe lint passes with incompatible nested peers; retain assessed pin provisionally pending explicit tooling decision. PR #42 remains draft at original revision; baseline CI #103 is not candidate CI. Await explicit owner approval for controlled application to draft PR and candidate CI, no merge/deploy. See `docs/AMW-TV-02.5.md`.

## 2026-12-29 — AMW-TV-02.4 cumulative isolated candidate

Owner accepted TV-02.3; TV-02.4 candidate validated 198/198. Require valid sources before publication, keep all nine drafts unmodified, catalog/search noindex pending rights and safety review, detailed cache stats and mutation development-only, production cache event keys omitted. Target-host retention/legal/browser/CI/merge/release holds remain. Next TV-02.5; see `docs/AMW-TV-02.4.md`.

## 2026-12-29 — AMW-TV-02.3 cumulative isolated candidate

Migration diagnosis and disposable database validation passed with dedicated clean migration environment; inherited RUST_LOG=warn reproduced engine failure. 39/39 corrected migration, 8/8 path/debug, 6/6 expected logging and 46/46 actual migrated-DB API checks passed. Retain Prisma 5.21.1 provisionally; target-host preflight and separate approval still required. Preserve prior evidence and all holds. See `docs/AMW-TV-02.3.md`. Next AMW-TV-02.4.

## 2026-12-29 — AMW-TV-02.2 cumulative isolated candidate

Exact PR #42 baseline remains unchanged. Backend dependency remediation and production startup corrected in cumulative patch; normal npm start and 46/46 synthetic API checks passed. Temporary SQL-created fixture deliberately did not establish Prisma migration success. Next AMW-TV-02.3. Preserve TV-02.1 browser/tooling holds, public cache diagnostic review, editorial/SEO and CI/release gates. See `docs/AMW-TV-02.2.md`.

## 2026-12-29 isolated candidate handoff

PR #42 remains open/draft at `908470b47311ef20b2e8a05a0fec0a237b6f62cd`; the AMW-TV-02.1 patch is not committed or deployed. Apply only against the exact authenticated baseline after owner authorization. Browser QA, ESLint support review, backend remediation, Prisma migration and consolidated acceptance are open. Synthetic test content is excluded. See `docs/AMW-TV-02.1.md`.

## Current Repository State

- Product: AniManga Wire.
- Repository: `MrLluminati/animemangahub`.
- Website development: fully resumed.
- Deployment: disabled until hosting and production secrets are configured.
- Previous stable tag: `v0.1.0-beta.15` at `5b0c52b5ac2284348c684360cff8a4d10e705488`.
- Release documentation merged through PR #39 at `b4acf0af1f7166c4301f888f2d108253f7d01e49`.
- Planned tag: `v0.1.0-beta.16`.
- Remaining release action: create and push the annotated tag from updated `main` after the final status-sync pull request passes CI and merges.
- The beta.16 tag did not exist when release preparation began.

---

## Merged Milestones

### PR #36 - Shorts workspace boundary

- Merge commit: `c3780f8f5db18b5036d2652eb2b4531a8ea0a9e6`.
- The Shorts/Reels production workspace remains local-only.
- The sole versioned Shorts exception is `shorts/assets/frames/amw-shorts-unified-frame-v1.png`.

### PR #37 - Website rebrand completion

- Merge commit: `83d1d8bf027ab6483f8e58309e15393e72b65251`.
- Completed the public AniManga Wire rebrand while preserving the catalog-first website.
- Added Hero → Availability → Related Titles ordering and official footer social links.
- Fixed mobile header shrink behavior, horizontal overflow, and search-suggestion keyboard order.

### PR #38 - Corrected transparent branding

- Merge commit: `708e2d4186096ba61df080dd5f0e5b094e20d384`.
- Added validated light-, dark-, and brand-red-surface masters.
- Added deterministic profile and watermark derivatives.
- Synchronized canonical, Codex-ready, and frontend aliases.
- Added theme-aware logo selection through the existing theme context.

### PR #39 - beta.16 release documentation

- Merge commit: `b4acf0af1f7166c4301f888f2d108253f7d01e49`.
- Added the beta.16 release record.
- Refreshed operational handoff, preserved build history, and documented tag and rollback procedures.
- Documentation-only scope passed frontend lint and frontend/backend type-check CI.

---

## Release Validation

The beta.16 candidate passed:

- PR #37, PR #38, and PR #39 CI.
- Frontend type-check and lint.
- Frontend production build.
- Backend type-check.
- Browser QA at `1440×900`, `1280×720`, `390×844`, `375×667`, and `360×800` in light and dark themes.
- Mobile navigation, theme persistence, accessible names, logo visibility, and horizontal-overflow checks.
- Search input, Search button, native keyboard activation, suggestion activation, and keyboard traversal.
- Pillow and Windows System.Drawing decoding for corrected PNGs.
- Zero hidden RGB beneath alpha zero and zero outer-border alpha for production transparent assets.
- Byte-identical alias verification against declared canonical sources.

### Jikan status

- Direct Jikan requests returned repeated `504` responses during July 18 live-search retries.
- The complete search UI and navigation flow passed against a temporary Jikan-compatible service boundary outside the repository.
- On July 19, Jikan v4 anime endpoints returned populated JSON responses again.
- Temporary upstream availability is treated as an external-service condition rather than an application regression.

---

## Branding Source Position

- Approved profile master: `1254×1254` transparent raster family.
- Approved full-logo master: `1916×821` transparent raster family.
- Surface variants: light, dark, and brand red.
- Generic compatibility aliases map to approved light-surface masters.
- A genuine vector or layered editable source is not currently available.

---

## Local Worktree Boundary

The owner has an intentionally dirty local worktree on `chore/review-local-amw-updates`.

- Do not reset, clean, overwrite, push, or copy it into release work.
- Remote GitHub operations are not proof of its current local fingerprint.

---

## Release Action

After the final status-sync pull request is merged and CI passes, run from the clean local repository:

```powershell
git checkout main
git pull origin main
pwsh .\scripts\dev-workflow.ps1 -Action tag -TagName "v0.1.0-beta.16" -TagMessage "AniManga Wire rebrand completion and corrected transparent branding"
```

The annotated tag must point to updated `main`. Do not move a tag that already exists at a different commit.

---

## Next Product Work After beta.16

- Catalog pagination and sorting improvements.
- Continued catalog and detail-page visual polish.
- Optional Arrow Up/Down active-suggestion highlighting.
- Hosting and production-secret setup when deployment is intentionally enabled.
- Future creation of a genuine editable/vector branding source.
