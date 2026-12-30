# DECISIONS.md - Durable Project Decisions

Last updated: 2026-12-30

This file records decisions future agents should preserve unless the project owner explicitly changes direction.

---

## 2026-12-30 — Accepted main baseline and active revenue-first track

- AMW-TV-02 closed at 100% by owner approval after controlled PR #42 merge and CI #105 success. Accepted application baseline: `02ba8669294a8604772c4bf3f5135bcf5ea7b255`. Exact validated candidate `fa2f390e27021af84ec09c1025a4a7946a5ad9ca`; pre-merge CI #104 passed. The merged Git tree equals the candidate tree `497daa2a6decef9f202019bef715d0d6c60ee5b6`.
- Main protection active; required GitHub Actions `Lint & Type Check`, up-to-date branch, PR and conversation resolution; no bypass, force pushes/deletions, auto-merge disabled. Zero mandatory external approvals for sole maintainer; separate owner merge authorization remains necessary. Both deployment jobs skipped.
- Accepted isolated evidence: 202/202 final regression assertions; four zero-finding audits; preserved earlier migration, publication and outage evidence. Temporary ESLint 9.39.5 lifecycle exception and incompatible ESLint 10 nested peers remain technical debt, not resolved.
- Stable historical tag beta.15 points to `5b0c52b5ac2284348c684360cff8a4d10e705488`. Beta.16 reference absent (404); historical intended target is PR #40 merge `e631d7121fdcbbc7d6ba1924f18372d28795506d`, not current main. No tag/release created; additional release version and historical-tag decision require owner authorization.
- Owner approved consolidated release-readiness assessment and revenue-first roadmap. RR-01 documentation reconciliation and RR-02.1 read-only feasibility are authorized; no approval for new application changes, hosting expenditure, DNS changes, deployment, database migration, content publication, indexing, analytics or advertising.
- Current priorities: commercial hosting/domain and legal/privacy/rights clearance; editorial production (eight substantive unsourced drafts plus example, zero published; 25–35 original approved articles internal target); controlled launch; AdSense readiness/application after approval. See `docs/AMW-RR-01.md` and `docs/AMW-RR-02.1.md`.
- Historical entries below remain evidence of their original checkpoints, not current status.

## 2026-12-29 — TV-02.4 provisional candidate controls (owner acceptance pending)

- Publication requires sourced content and valid declared image metadata/files. Editorial authority, accuracy, rights and owner review remain separate.
- Keep unreviewed third-party catalog and search pages noindex/follow while preserving discovery functionality; exclude catalog routes from sitemap until commercial rights/safety review and approval.
- Detailed cache diagnostics/clearing only in explicit development, no raw keys in production cache event logging. Aggregate health remains. Search-cache retention, hosting logs, consent and legal review remain launch gates.

## Product Identity

- Public name: AniManga Wire.
- Legacy repo/folder references may still use AniManga Hub.
- Avoid broad renames because they can churn imports, package metadata, docs history, and deployment settings.
- Only branding assets that pass transparency QA may be committed or published.
- Checkerboard preview JPGs are not production transparent assets.

---

## Safety And Compliance

- The platform is non-explicit and legal-discovery-first.
- Indian legal and cyber-law risk matters because the owner is based in India.
- Foreign hosting, foreign incorporation, or India geo-blocking must not be documented as complete legal shields.
- Public launch needs qualified Indian cyber-law review for content policy, moderation policy, terms, privacy, affiliate disclosures, and legal-link policy.
- Prohibited content and monetization categories are defined in `CLAUDE.md`, `AGENTS.md`, and `docs/content-safety-policy.md`.

---

## Website Product Direction

- The website remains a catalog-first anime and manga discovery app.
- Phase 1 has already shipped core catalog, search, filters, legal discovery links, cache observability, and anime/manga cross-references.
- Anime and manga detail pages use the locked presentation order: Detail Hero → Availability → Related Titles.
- The footer exposes the official YouTube and Instagram profiles through central brand configuration.
- Latest tagged website beta: `v0.1.0-beta.15`.
- Website development is fully resumed.
- The next planned website milestone is `v0.1.0-beta.16`, after focused rebrand completion, validation, and manual QA; it is not released or tagged.

---

## Shorts/Reels Track

- Shorts/Reels production in `shorts/` is an active but separate local-only project track.
- Do not version Shorts source, Remotion code, scripts, templates, documentation, generated posters or thumbnails, sample renders, output/work folders, dependencies, caches, per-Short sources, or experimental QA assets.
- The only approved Shorts-path versioning candidate is the reusable main frame at `shorts/assets/frames/amw-shorts-unified-frame-v1.png`.
- Canonical AniManga Wire branding assets outside `shorts/` remain separate candidates after successful asset QA.
- Generated videos and raw media are local artifacts and should not be committed.

---

## Technical Architecture

- Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS.
- Backend: Node.js, Express, TypeScript, REST API on port 4000.
- Database target: PostgreSQL with Prisma.
- Local development cache currently uses SQLite through Prisma.
- External data sources: Jikan, AniList, MangaDex, Kitsu where appropriate.
- Deployment target remains Vercel for frontend and Railway for backend/database, but deployment is deferred.

---

## Git And Release Discipline

- Work from branches when making code changes.
- Use conventional commits.
- Keep `CHANGELOG.md` current before pushing to `main`.
- Tags are rollback anchors; do not retag or delete release tags without explicit approval.
