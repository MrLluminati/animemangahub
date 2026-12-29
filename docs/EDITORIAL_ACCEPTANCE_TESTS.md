# Editorial acceptance tests
Pending execution against a staging build.
- Empty registry: article listing and categories return 200 and noindex; no draft in sitemap/RSS.
- Valid published fixture: article returns 200; list, category, homepage, sitemap and RSS contain it; canonical and JSON-LD match.
- Draft and future fixture: absent from discovery and direct route returns 404.
- Invalid slug, date, missing body, malformed metadata: build fails clearly.
- Image: local asset loads, alt and attribution visible.
- Simulate catalog failure: editorial homepage remains available.
- Verify XML escaping, structured data escaping, mobile layout, keyboard navigation and all footer links.
- Remove fixtures before production. Record commit, commands, results and failures; workflow success alone is insufficient.

## AMW-TV-02.4 isolated evidence (2026-12-29)
- Parser rejects published records without valid labelled HTTPS sources and declared missing images; fixture and production HTTP checks passed. Verify actual sources and image rights manually; preserve drafts until approval.
- Empty/fixture sitemap, RSS, canonicals, JSON-LD, draft/future exclusion, development-only cache diagnostics and upstream outage controls passed. Catalog/search noindex pending rights review. Browser QA, real staging and live release remain held. See docs/AMW-TV-02.4.md.
