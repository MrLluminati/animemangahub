# AMW-TV-02.1 — Isolated implementation and validation receipt

Date: 2026-12-29. Base: PR #42 head `908470b47311ef20b2e8a05a0fec0a237b6f62cd`, main `e644b9760764b4fac4c5bade31cac1642af51687`. No repository-side write.

## Exact scope
Node 24.24.0 (.nvmrc and CI), Next 16.5.3, React/React DOM 19.3.1, ESLint 9.39.5, eslint-config-next 16.5.3, PostCSS 8.5.35, types/node 24.19.5, types/react 19.3.4, types/react-dom 19.3.0. TypeScript 5.6.3 and Tailwind 3.4.14 retained. Assessed lockfile reused unchanged (SHA-256 `0f1fe5d738e13ff2afdf2bed6c862f0a92089b8c93ab757f839d6c48a61f3c29`). Async params/searchParams across seven routes, async metadata, React JSX config, flat ESLint, generated route types. No content edits. Six narrowly scoped performance-rule exceptions preserve existing search and hydration behavior; review during interaction QA.

## Evidence
- Reconciled 85 source/config/doc/icon files and 11 active brand assets against Git blob identities; remaining unused-in-test brand assets were not retrieved, not removed from the repository.
- `npm ci --ignore-scripts` exit 0; `npm run lint` final exit 0; `npm run type-check` (typegen and tsc) final exit 0; `npm run build` exit 0 (Turbopack, 24 static pages).
- `npm audit --json` and `npm audit --omit=dev --json`: both exit 0, zero findings at time of execution.
- Compiled local `next start`: 43/43 route, catalog, cross-reference, policy, sitemap/RSS, draft and asset tests against synthetic loopback catalog service; two fresh requests remained HTTP 200 after service outage.
- Independent fixture copy built 25 static pages; synthetic published article, homepage/list/category/sitemap/RSS discovery, canonical, JSON-LD and RSS escaping passed 8/8. Candidate content unchanged. Build-time loopback URL and generated output are QA-only.
- Browser interaction suite could not start: system Chromium absent; Playwright official browser download blocked/unavailable. No browser interaction pass claimed.
- ESLint 9.39.5 registry install warning: version no longer supported. Keep assessed pin in this patch; reassess ESLint 10 support before final acceptance. No audit finding does not establish absence of vulnerabilities.

## Holds
TV-02.2 backend/Express and production-start fix; TV-02.3 database validation and Prisma; TV-02.4 editorial source and homepage canonical; TV-02.5 clean CI (including normal install scripts), actual browser interaction checks, hosting/runtime and full regression. Both deployment jobs still `if: false`. No merge, deployment, release/tag, publication, staging secret or paid service approved.
