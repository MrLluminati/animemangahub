# AMW-TV-02.2 — Isolated backend security and production startup receipt

Date: 2026-12-29. Exact base: PR #42 head `908470b47311ef20b2e8a05a0fec0a237b6f62cd`, main `e644b9760764b4fac4c5bade31cac1642af51687`. No repository-side write. Continues AMW-TV-02.1.

## Implementation
- Verified all 24 backend source/config/SQL files against exact Git blob hashes before copy. Reused assessed dependency lock unchanged (SHA-256 `551ee36f9fcbe3e353af9baa1ab93e826ab9932f20c879970aa8f45917560884`). Express 4.22.3, @types/node 24.19.5; transitive body-parser 1.20.9, path-to-regexp 0.1.13, proxy-addr 2.0.8, qs 6.16.3, brace-expansion 1.1.22, semver 7.8.6. Retain Prisma/client 5.21.1, TypeScript 5.6.3; retain assessed @types/express 5.0.0 provisionally despite major mismatch with runtime Express 4 (type checks pass).
- Correct package `main` and `start` to `dist/src/index.js`, consistent with tsconfig rootDir/outDir. No backend application, schema, migration or seed files altered.

## Evidence
- Node v24.24.0; normal `npm ci --no-audit --no-fund` exit 0; npm reported three Prisma lifecycle scripts not covered by allowScripts, so explicitly ran `npm run generate` exit 0. `npm run type-check` and `npm run build` exit 0; `npm start` actually started the compiled app with production environment.
- `npm audit --json` and `npm audit --omit=dev --json`: both exit 0, zero findings as of execution. Not proof of absence of vulnerabilities.
- `backend_smoke.py`: 46/46 API assertions passed. Temporary SQLite fixture created using the unmodified migration SQL directly; no Prisma migration was attempted, no persistent database affected. Local synthetic Jikan-compatible service covered health/CORS/Helmet, validation, catalog filters, detail, cross-references, search deduplication and ordering, top-three suggestions, real cache persistence, cache clear rejection and upstream outage fallbacks. No live Jikan dependency or production data.
- Public cache stats currently expose recent cache keys (which may contain search queries); require review/restriction before public deployment. Production cache-clearing rejection verified, but diagnostics read access deliberately unchanged to preserve current API scope.
- Prior TV-02.1 patch SHA-256 `54aca179c8034d046fbe326be6e5bdd01deed632b13a2b2dfec3b2f2b3f56476`, retained unchanged. Its separately saved candidate ZIP SHA-256 `9711a905a09928c4f9ea9cec23fad028c20c1787b677a684f576499fcaff5095` retained. No synthetic fixture data or generated compiled output in source patch.

## Holds
AMW-TV-02.3 actual Prisma migration (prior migration failure not closed), TV-02.4 source requirements and canonical/privacy diagnostics review, TV-02.5 normal CI and browser interaction (environment blocked), hosting compatibility, all merge/tag/release/deployment/publishing gates. Both deployment jobs still `if: false`.
