# AMW-RR-01 — Release and repository reconciliation

Date: 2026-12-30 (IST). Owner accepted the consolidated readiness assessment and authorised documentation-only reconciliation on a separate reviewable branch, and RR-02.1 read-only assessment. No model switch.

## Accepted technical baseline
- AMW-TV-02 formally closed at 100% by owner. Exact candidate `fa2f390e27021af84ec09c1025a4a7946a5ad9ca`, CI #104 run 52589076813 success; previous main `e644b9760764b4fac4c5bade31cac1642af51687`.
- PR #42 merged using merge commit `02ba8669294a8604772c4bf3f5135bcf5ea7b255`, parents previous main and exact candidate. Tree `497daa2a6decef9f202019bef715d0d6c60ee5b6` identical to validated candidate. Post-merge CI #105 run 52679357193 success; lint/type-check successful, both deploy jobs skipped. Main protection independently confirmed effective; full administrative API 403, authenticated settings previously inspected. No bypass, direct pushes, force-push or deletion; require PR, exact GitHub Actions check, up-to-date and resolved conversations; zero external reviewers, separate owner approval. Auto-merge disabled.
- Retain all accepted isolated evidence in docs/AMW-TV-02.1–02.5 and candidate archives. 202/202 final assertions; four zero-finding audits; prior 39/39 migration, 35/35 publication and 4/4 outage/image evidence. No repeated test claims. Target-host smoke and actual production legal/privacy rights gates remain.
- Candidate Node 24.24.0/npm 11.21.3, Next 16.5.3, React 19.3.1, Express 4.22.3, Prisma 5.21.1, ESLint 9.39.5. Temporarily accepted unsupported ESLint lifecycle and ESLint 10 nested peer conflicts, older Actions runtime/install/punycode observations; no dependency changes. Keep lifecycle distinct from vulnerability findings.

## Release reconciliation
| Item | Verified disposition |
|---|---|
| beta.15 ref | Annotated tag object ad9630cb8d578512d2ee1d33e9855d74dced9054, commit 5b0c52b5ac2284348c684360cff8a4d10e705488 |
| beta.16 ref | Exact ref HTTP 404, not created |
| Intended historical beta.16 target | PR #40 final release-status merge `e631d7121fdcbbc7d6ba1924f18372d28795506d` |
| Historical target CI | #89 run 29677269540, exact push revision success, deploy jobs skipped |
| Accepted current application baseline | `02ba8669294a8604772c4bf3f5135bcf5ea7b255`, not beta.16 |
| New release designation | Separate decision after release-readiness, not assigned |

No tag created/moved, no release published. Revalidate exact historical target and owner authorize separately before annotated beta.16 creation; don't run prior instructions that tag latest main. A new beta number is not determined or approved. Historical tags are source rollback points, not confirmed deployable versions. Production rollback must authenticate target artifact and data backup/restore.

## Approved roadmap and gates
RR-01 documentation reconciliation only; RR-02.1 read-only host/domain feasibility; RR-02.2+ propose host choice and isolated production rehearsal; RR-03 editorial preparation; RR-04 controlled launch; RR-05 AdSense readiness/application; RR-06 revenue activation. See ROADMAP.md. The eight substantive drafts are unsourced, 163–252 words; one example template excluded; zero published. Internal target 25–35, proposed 30; no Google-mandated count. Direct Git publishing; account/community/editor studio and paid marketing deferred. Maintain original non-explicit, anti-piracy and commercial rights policies, catalog/search noindex until clearance; no ads on catalog, search, empty/error or unreviewed pages.

All merge, tag, release, spend, provisioning/DNS, production secrets/migrations/deployment, publication, indexing, analytics and monetisation gates held. Documentation branch itself is not main or release candidate; candidate-specific CI and separate owner merge approval required. No local owner worktree touched.

Evidence: https://github.com/MrLluminati/animemangahub/pull/42 ; https://github.com/MrLluminati/animemangahub/actions/runs/52679357193 ; https://github.com/MrLluminati/animemangahub/pull/40 ; https://github.com/MrLluminati/animemangahub/actions/runs/29677269540 .
