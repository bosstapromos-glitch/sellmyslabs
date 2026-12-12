# December 11, 2026 · SellMySlabs experience checks

Central Next Deal 1.0.0, all ten sections reviewed. No local standard pin found. Tier 2 authenticated commercial UI with private submissions and signed offer records. The work is scoped to UX, behavior and affected access boundaries. Real customer data, production systems, outbound communications, charges and infrastructure were outside this pass. No new dependencies.

## Evidence

- [Before](experience-before.json), [after](experience-after.json) and [additional widths](experience-edge.json) record route, viewport, scroll width, page height, main heading count, selected short controls and section heights. The short-control screen flags visible controls shorter than 40 px outside paragraphs, labels and list items. It is a heuristic. No remaining flags in the measured layout matrix.
- 14 page route files plus fallback, draft, directory and sample states. The account URLs went through signed-out recovery. Additional private states use the real components with local fixture data and simulated endpoints. The draft list inside the sample account was visible. The full signed-in all-drafts page, expired sign-in handling, provider outages and every transactional state were not reproduced.
- Measured a separate Clerk test-key build at all eight widths for sign-in and signup. No actual identity verification completed in this pass. The isolated harness uses memory-only storage and a local email sink. It is outside the checked-in app.
- Local browser checks covered menu Escape, FAQ expansion, review controls, inspection and search anchors, show date filtering, CSV parsing, missing input errors, photo paging and reload, editing a completed step, contact validation and focus, consent validation, mock submission and success. Tested one repeated JPEG across 13 file inputs in a batch. No real Blob storage or device-memory benchmark.
- Sample portal checks covered unmatched and matching owner searches, price entry, message and photo controls, enlarged photo focus restoration, direct counter and decline, arrangement change and decline, sale counter and decline, all cancel paths and a mock tracking update with a refresh guard. Verified the $73.09 example. No real sale or offer was made.

## Engineering checks

- `npm run build`, `npm test` (71 pass, zero skipped), `git diff --check`, temporary external ESLint checks of app, lib, proxy and config with hooks and selected correctness rules, and non-strict `tsc --allowJs --checkJs --noEmit` on the main route graph passed. The project has no dedicated lint or type script. These checks do not amount to strict whole-repository typing.
- Route checks returned 401 on signed-out owner submissions, account drafts and two private image APIs. Invalid offer APIs returned 404. Offer responses retained private no-store, no-referrer and noindex protections. Customer identity and existing authorization checks still precede reads. No change to authentication, token generation, pricing, signatures, carrier services, storage, retention or receipt delivery.
- The admin list adds one optional current email state via the existing unique submission/version pair and matching amount. No private message, provider ID or notes are returned by that join. PGlite tests cover current, previous, expired and unmatched sends, separate manual statuses, and an untouched request. Authenticated staging and a real database query plan remain to be checked.
- Recheck on actual phones, screen readers and hosted staging. No formal WCAG or security certification, broad infrastructure or dependency audit, external link crawl, production monitoring, backup restore, AI or cryptographic review was performed. No production change or rollback executed.

See [the release assessment](../../EXPERIENCE_REVIEW.md) for priorities and performance results.
