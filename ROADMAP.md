# Revenue-first execution plan — approved 2026-12-30

This active plan supersedes earlier sequencing below; all historical records remain evidence. Baseline `02ba8669294a8604772c4bf3f5135bcf5ea7b255`; AMW-TV-02 closed at 100% following PR #42 and CI #105. Strict non-explicit, anti-piracy policy applies. Direct Markdown publishing precedes Editor Studio, accounts, community, subscriptions and catalog expansion.

| Checkpoint | Scope and proposed target | Status |
|---|---|---|
| AMW-RR-01 | Documentation and historical release reconciliation, Dec 30–Jan 1 | Documentation candidate, separate review/merge held |
| AMW-RR-02.1 | Read-only hosting and domain feasibility | Assessed; purchase/provisioning/DNS held |
| AMW-RR-02.2+ | Commercial hosting selection, exact-runtime rehearsal, persistent DB/restore, policy/rights/retention clearance, Dec 30–Jan 3 | Pending separate authorization |
| AMW-RR-03 | Editorial production in parallel, Dec 30–Jan 10 | Eight unsourced substantive drafts; example not counted; zero published |
| AMW-RR-04 | Controlled launch, Jan 3–7 subject to clearance | Held |
| AMW-RR-05 | AdSense readiness review/application, Jan 8–12 if eligible | Held |
| AMW-RR-06 | Revenue activation after external approval | Held |

Targets are conditional, not deadlines guaranteed by providers. Preserve legacy AMW-001–012 identifiers and prior roadmap below. AMW-002 publishing engine implemented; AMW-003 editorial layouts and homepage partial; AMW-004 sitemap/RSS/canonicals/robots implemented, live verification and indexing held; AMW-005 provisional policies exist, final review pending; AMW-006–009 require the readiness steps above; AMW-010–012 deferred. Proposed initial editorial target 30 (12 evergreen, 6 legal-access, 6 verified news, 6 original reviews/culture); 25–35 is internal readiness target, not AdSense requirement. Three reviewed articles and one rights-cleared short daily only if quality/capacity permits.

Historical beta.16 tag remains absent; intended target PR #40 merge `e631d7121fdcbbc7d6ba1924f18372d28795506d`, separate from current accepted application baseline. Do not create/move tags or assign a new release version without separate approval. All merge, tagging, expenditure, release, hosting/DNS, database migration, deployment, publication, indexing, analytics and monetisation gates preserved. See `docs/AMW-RR-01.md` and `docs/AMW-RR-02.1.md`.

---

## Historical revenue-first plan (2026-12-20; retained)

# Revenue-first execution plan — approved 2026-12-20

This section supersedes the sequencing and active priorities in the historical roadmap below. Preserve the existing catalog and strict non-explicit, anti-piracy policy. Launch an English-language editorial publication with integrated catalog discovery. Direct Git-based publishing precedes any Editor Studio, accounts, community or premium subscription development.

| ID | Deliverable | Status |
|---|---|---|
| AMW-001 | Release verification and roadmap synchronization | In progress; beta.16 tag unresolved |
| AMW-002 | Direct Markdown/MDX article publishing, validated metadata, safe rendering | Next |
| AMW-003 | Editorial homepage, article and category layouts | Planned |
| AMW-004 | Canonicals, sitemap, RSS, structured data, crawler controls, IndexNow | Planned |
| AMW-005 | Publisher, privacy, editorial, copyright and content safety policies | Planned |
| AMW-006 | Commercial-use-compatible hosting, HTTPS, domain and production secrets | Planned |
| AMW-007 | Analytics, consent, Google Search Console and Bing Webmaster Tools | Planned |
| AMW-008 | Original editorial content population and social distribution | Planned |
| AMW-009 | AdSense readiness audit and application | Planned |
| AMW-010 | Social distribution automation | Deferred until publishing works |
| AMW-011 | Advertising performance optimization | After approval |
| AMW-012 | Catalog expansion and retention features | After launch |

## Launch gates

- Preserve existing catalog routes; editorial pages must render independently of Jikan/backend availability.
- Evaluate hosting compatibility and cost before provisioning; do not use non-commercial hosting for advertising.
- Validate rights to third-party metadata and artwork before commercial use. Exclude unsafe, thin and unverified catalog pages from advertising and indexing as appropriate.
- Publish original, sourced articles with author, publication/update dates, canonical URL, category, summary, image rights and spoiler metadata.
- Start with a proposed three articles and one original short-form video per day, subject to quality and capacity. Target 25–35 substantive articles before an AdSense readiness review; this is an internal benchmark, not a Google requirement.
- Use sitemaps for discovery; manual indexing requests are limited and do not guarantee indexing. Configure search/retrieval crawler access separately from training preferences.
- Target launch by late December 2026 and AdSense application in early January 2027 if ready; approval and revenue are not guaranteed.
- Track organic clicks, indexed pages, page views, engagement, ad revenue and operating costs. Reinvest only after actual revenue supports expansion.
- No paid hosting commitments, production secrets, ad activation or public launch without verified configuration and owner authorization.

## Release note

Main was verified at e631d7121fdcbbc7d6ba1924f18372d28795506d (PR #40). The beta.16 commit lookup returned HTTP 422 on 2026-12-20; verify the tag independently and create it at the documented release commit if absent. Do not move existing tags or touch the owner's dirty local worktree.

---

# Historical feature backlog (retained for reference)

# ROADMAP.md — Feature Backlog

All planned features, prioritized by phase. Items move to `PROGRESS.md` when actively being built.

---

## Vision

AniManga Wire becomes a non-explicit anime and manga culture, legal discovery, catalog, review, and fandom platform. It combines catalog discovery, legal watch/read links, reviews, user tracking, editorial anime culture articles, censorship/media-literacy commentary, safe fandom education, and future community tools with strong moderation.

---

## Phase 1 — MVP Catalog

Core value: search anything, find where to watch/read it.

Status: active. Website development is fully resumed.

- Anime catalog with metadata from Jikan/AniList
- Manga catalog with metadata from MangaDex/Jikan
- Anime detail pages (synopsis, trailer embed, cast, episodes, score)
- Manga detail pages (synopsis, volumes, chapters, author, score)
- "Where to Watch" links (Crunchyroll, Netflix, etc.)
- "Where to Read" links (Viz, MangaDex, etc.)
- Anime ↔ Manga cross-links ("based on the manga by...")
- Ranked search with top-three autocomplete suggestions
- Search sort modes for relevance, popularity, score, and year
- Genre, year, and status filters
- Responsive design (mobile-first through large/TV screens)
- AniManga Wire ink-paper dark/light theme system

---


## Phase 1 Progress Snapshot

Current stable website beta: `v0.1.0-beta.15`

Next planned website milestone: `v0.1.0-beta.16`

Current website track: rebrand completion, maintenance, validation, and manual QA.

Parallel local track: Shorts/Reels production in `shorts/`, excluded from GitHub.

Completed within Phase 1:

- Initial MVP catalog skeleton
- Anime and manga listing pages
- Anime and manga detail pages
- Combined search
- Clickable catalog cards
- Local SQLite caching for Jikan responses
- Cache observability endpoints
- Development-only frontend cache debug panel
- Workflow hardening for idempotent cleanup/tagging
- Genre, year, and status filters
- Official-source "Where to Watch" discovery sections
- Official-source "Where to Read" discovery sections
- AniManga Wire ink-paper theme foundation with dark/light modes and responsive app shell
- Ranked full search
- Top-three autocomplete search suggestions
- Search sort modes for relevance, popularity, score, and year
- Search UI polish for suggestion overlay behavior and sort dropdown
- Dev-console cleanup after `v0.1.0-beta.14`
- Anime ↔ manga cross-reference display
- Cross-reference light-theme readability fix
- Detail-page order: Detail Hero → Availability → Related Titles (implemented in the current development state)
- Accessible footer links for official YouTube and Instagram profiles (implemented in the current development state)

Remaining Phase 1 priorities:

- Complete the remaining AniManga Wire website rebrand maintenance for `v0.1.0-beta.16`.
- Correct and revalidate failed transparent branding candidates.
- Run backend-supported detail-page smoke testing.
- Complete final dark-theme, light-theme, mobile, search, image, availability-link, and related-title-link validation.
- Investigate pre-existing mobile page-wide horizontal overflow.
- Verify a clean release repository before tagging `v0.1.0-beta.16`.
- Catalog pagination and sorting improvements.
- Continue AniManga Wire visual polish across catalog and detail pages.
- Deployment when hosting budget and secrets are ready.

---

## Parallel Local Track — Shorts/Reels Production

Core value: create repeatable AniManga Wire short-form clips for brand growth independently from website development.

Status: active locally and excluded from GitHub.

- Local Shorts workspace in `shorts/`.
- Scripts, templates, Remotion source, documentation, outputs, work files, dependencies, caches, generated assets, and per-Short sources remain local-only.
- The one approved Shorts-path versioning candidate is `shorts/assets/frames/amw-shorts-unified-frame-v1.png`.
- Canonical branding assets remain separate candidates under the normal brand and frontend asset trees after QA.
- Detailed production priorities remain in ignored local documentation.

---
## Content, Safety, and Legal Discovery Tracks

Before expanding community features, AniManga Wire must add and preserve these tracks:

- Content & Culture publication.
- Compliance & Moderation.
- Legal Watch/Read Directory.
- Future Safe Marketplace / Creator Directory with strict safety rules.

Public comments, marketplace submissions, and mature-theme community features must not launch before reporting and moderation tools exist.

---

## Phase 2 — Editorial Content and Guides

Core value: turn AniManga Wire into a safe anime/manga culture publication.

Status: parked until the resumed Phase 1 website work and `v0.1.0-beta.16` milestone are complete.

- Article system
- Article categories and tags
- Author profiles
- Editorial review workflow
- Spoiler flags
- Content rating labels
- Mature-theme non-explicit labels
- Legal platform guide pages
- Safe SEO metadata

---

## Phase 3 — User Accounts & Moderated Community

Core value: make it personal and social.

- Google and Discord login
- User profiles with avatar and bio
- Anime watchlist with statuses (watching / completed / plan to watch / dropped / on hold)
- Manga reading list with statuses + current chapter tracker
- 10-point rating system
- Written reviews (with spoiler toggle)
- Helpful / not helpful votes on reviews
- Discussion threads per title
- Activity feed ("your follows recently rated...")
- Follow other users
- List privacy controls (public / friends / private)

---

## Phase 4 — Monetization

Core value: generate revenue to sustain and grow.

- Ad placements (header, sidebar, between content sections)
- AdSense integration
- Affiliate links to licensed platforms (clearly labeled)
- Premium subscription tier ($3–5/month)
  - Ad-free browsing
  - Advanced filters and sort options
  - Sync across devices
  - Early access to new features
  - Profile badge
- Stripe checkout and subscription management

---

## Phase 5 — Growth & SEO

Core value: acquire users organically and keep them engaged.

- Auto-generated sitemap.xml
- JSON-LD structured data (Google rich results)
- Open Graph + Twitter card meta tags
- Seasonal anime chart (current season at a glance)
- Upcoming releases calendar
- Episode countdown timers
- "You might also like" recommendations (collaborative filtering)
- Top lists (top 100 anime, top 50 manga, by decade, by genre)
- Email newsletter for new season announcements
- React Native mobile app (iOS + Android)
- Push notifications for new episodes
- Import from MyAnimeList (import your existing list)
- Export your list as CSV/JSON

---

## Phase 6 — Licensing & Partnerships

Core value: become a destination, not just a directory.

- Licensed content embedding (video player on-site)
- Studio and publisher partnership portal
- Sponsored "new release" placements
- Premium streaming subscription (for licensed content)
- Creator program (earn revenue for fan reviews/essays)
- Localisation (Japanese, Spanish, French UI)
- API access for third-party developers (paid tier)
- Merchandise affiliate storefront (Right Stuf, CDJapan)

---

## Backlog / Ideas (Unscheduled)

These are good ideas that don't fit current phases yet:

- AI-powered synopsis summaries in plain English
- "Spoiler-free" mode that hides ending info
- Manga reader (would require licensing)
- Anime episode guides with detailed summaries
- Character database with voice actor cross-references
- Studio profiles (every anime by MAPPA, Madhouse, etc.)
- Author/artist profiles
- Community fan lists ("best isekai of the decade")
- Watchparty rooms (watch together with friends)
- OST/soundtrack listings and Spotify links
- Award history (Anime of the Year winners)
- Blu-ray release tracker
- Light novel section (expand beyond manga)
- Visual novel section

---

## Won't Build (Out of Scope)

- Hosting or distributing unlicensed content
- User-submitted piracy links
- Torrent tracking
- Anything that puts the platform at legal risk
- Hentai or pornographic anime hosting
- Pornographic redirects
- Adult anime video indexing
- Explicit thumbnails or screenshots
- Adult ad network monetization
- NSFW commission marketplace
- Sexualized minor-coded content
- Loli/shota content
- Schoolgirl/schoolboy sexualized content
- Teen-coded sexual content
- Incest, rape, coercion, non-consensual sexual themes, bestiality, or abuse-themed sexual content
