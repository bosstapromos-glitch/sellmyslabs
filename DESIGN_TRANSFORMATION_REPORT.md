# SellMySlabs · Design transformation

Local upgrade branch `upgrade/collector-studio` starts at production source `48368fe`. The previous checkout remains intact. No environment files were copied. The original Next.js 16 App Router build generated 28 static pages and all 66 tests passed. React 19, CSS modules and global CSS serve the public site, Clerk and owner authentication, Neon records, Blob photos, transactional emails, offer snapshots and shipment steps. The site records payment progress. It has no customer checkout.

## Assessment and plan recorded before implementation

The existing four real slabs, official grader marks, private photo storage, saved drafts, explicit approval and manual shipping stages are strong. Keep those, the white and blue identity, and all URLs. Baseline screenshots at 390, 768 and 1440 covered public pages, redirects and unavailable states, plus isolated component fixtures. No horizontal page overflow at these widths. A mobile Lighthouse run on the local build measured 100 performance, 96 accessibility, 100 best practices, 100 SEO, LCP 1.52 s and CLS 0. The stars had invalid accessible naming. The disconnected build excludes Clerk and hosted latency.

| Priority | Where and observed cost | Planned response |
|---|---|---|
| High | Public navigation changes between pages. Secondary pages lose menu access on phones. | One public header with current location and keyboard dismissal. Preserve focused task navigation. |
| High | The first mobile request screen can end before the first item. Required phone conflicts with the privacy text. | Compact method choices, disclose policy details on request, improve error recovery and correct the description. |
| High | Offer response options follow long terms. A duplicate account link competes with the amount. Owner detail pushes photos far down. | Prioritize payout, add in-page response navigation, keep all acceptance controls and terms, compact owner contact and photo review. |
| High | npm flagged Next.js and transitive cross-spawn. Consignment private URLs lack the explicit header coverage of purchase links. | Test compatible updates separately and extend private response headers. |
| Medium | Four small scans in a large box, repeated selling prompts, oversized review tiles and repeated shop information dilute the opening. | Art direct the real slabs, combine the process and selling comparison, simplify reviews and visit details. |
| Medium | Directory repeats the brand and clips date choices. No upcoming local listings. Account repeats labels and status badges. | Lead with filters and useful fallback, preserve date accuracy, tighten the draft and decision hierarchy. |
| Medium | Public, legal and task screens have different fonts, blues and margins. | Shared type, spacing, focus and control rules, readable policy sections, consistent state messaging. |

## Creative choice

A catalog grid makes comparison easy but repeats the original thumbnail problem. A dark auction treatment gives contrast but suggests bidding and makes the white form feel disconnected. The selected collector’s desk uses an overlapping hand of four photographed slabs, deep ink and cobalt on white, compact printed-label details, and simple ruled lists for decisions and records. The photos carry the personality. On small screens, reaching the action and seeing the item at the same time take precedence over decoration.

## Verification plan

Inspect composition, then refine type and spacing, then test interactions, overflow, accessibility and performance on a production build. Use a separate synthetic component harness for protected states. No production writes, emails, identity changes, real offers or deployments.

## Result and release decision · December 11, 2026

**Ready for a private staging review. Production is unchanged.** The user can now see the collection, choose a selling method and read the inspection window within the first 844 pixels at 390 px wide. The primary action begins around 535 px down the screen, previously around 680 px. In the portal the first screen prioritizes a draft or a decision. The shop sees the reference, contact preference, asking total and photo access together. These are observed layout changes. Actual completion rates are unknown.

### Comparison gallery

| Surface | Original | Upgrade |
|---|---|---|
| Home, 1440 | [Desktop](docs/design/before-home-1440.jpg) | [Desktop](docs/design/after-home-1440.jpg) · [Entire page](docs/design/after-home-full-1440.jpg) |
| Home, 768 | [Tablet](docs/design/before-home-768.jpg) | [Tablet](docs/design/after-home-768.jpg) |
| Home, 390 | [Phone](docs/design/before-home-390.jpg) | [Phone](docs/design/after-home-390.jpg) · [Entire page](docs/design/after-home-full-390.jpg) |
| Submission, 390 | [Consignment](docs/design/before-sell-method-consignment-390.jpg) | [Consignment](docs/design/after-sell-method-consignment-390.jpg) · [Direct](docs/design/after-sell-direct-390.jpg) · [Contact](docs/design/after-contact-390.jpg) · [Success](docs/design/after-success-390.jpg) |
| Customer account, 390 | [Requests](docs/design/before-fixture-view-account-390.jpg) | [Requests](docs/design/after-fixture-view-account-390.jpg) · [Tracking](docs/design/after-fixture-view-tracking-390.jpg) |
| Buyer offer, 390 | [Payout](docs/design/before-fixture-view-sale-390.jpg) | [Payout](docs/design/after-fixture-view-sale-390.jpg) |
| Owner, 390 | [Inbox](docs/design/before-fixture-view-inbox-390.jpg) | [Inbox](docs/design/after-fixture-view-inbox-390.jpg) · [Review](docs/design/after-review-390.jpg) · [Editor](docs/design/after-editor-390.jpg) · [Note and photo](docs/design/after-offer-note-390.jpg) |
| Owner, 1440 | [Inbox](docs/design/before-fixture-view-inbox-1440.jpg) | [Inbox](docs/design/after-fixture-view-inbox-1440.jpg) |
| Shows, 768 | [Search](docs/design/before-card-shows-768.jpg) | [Search](docs/design/after-card-shows-768.jpg) |
| Consignment, 1440 | [Service](docs/design/before-consignment-1440.jpg) | [Service](docs/design/after-consignment-1440.jpg) |

[All captures](docs/design/) include unavailable links, policies and signed-out screens. Private views use synthetic examples in a separate local harness. No real seller records appear. Some early fixtures include a framework development indicator. A plain sell URL can restore the last selected method. Use the named method captures for comparison.

## Design system and implementation map

The shop's real inventory photography and grading labels lead. The white surface, ink (#10233d), cobalt action (#0956d8), secondary text (#506178) and pale blue selection separate content from actions. System fonts avoid a font download. Body and form text generally use 16 px, compact labels 13–14 px, task headings 29–38 px. Only the main marketing headline uses display sizing. An 8 px spacing scale, 18–40 px responsive gutters, 1180 px outer limit and 9 px control radius replace competing local defaults. Thin rules divide long lists. A visible focus indicator, native disclosure, explicit action names and 44–52 px primary control heights take priority over decoration. The reviews respect reduced motion. No new icon pack, animation library, generated photo, typeface or runtime design dependency.

Paths below are under `app/` unless noted. The exact file manifest is available with `git diff --name-status 48368fe..c290a51`.

| Area and files | What changed and why |
|---|---|
| Global shell · `layout.js`, `globals.css`, `components/{Shell.js,LandingHeader.js,CustomerShell.module.css}` | Shared public navigation, active page, Escape and outside dismissal, consolidated footer, safe-area spacing and task hierarchy. Kept the focused task header. Removed stale landing styles. |
| Home · `page.js`, `Home.module.css`, `components/GoogleReviews.{js,module.css}`, `lib/site.js` | Arranged four existing WebPs in a fan and kept the four original grader marks. Prioritized the measured LCP image. Put both selling paths before the grader strip. Combined process and comparison. Shortened shop and FAQ copy. Fixed star semantics and measured review scrolling. Preserved store structured data, FAQ anchors and the existing review snapshot. |
| Sell · `sell/{SellFields.js,SellForm.js,SellForm.module.css,AccountDraftStatus.js,useAccountDraft.js}`, `lib/prepare-photo.js`, `lib/request-json.js` | Compact method and item selection, optional fee details, readable certificate field, problem states on collapsed items, a shorter receipt. Avoid an unavailable account call in guest-only builds. Recover from an inaccessible draft without editing it. Preserve request error status. Release the last resolved photo from the serial queue. The photo limit, required photos, contact rules, pricing and consent remain intact. |
| Consignment · `consignment/page.js`, `components/Consignment.module.css` | Paired seller approval and payout timing with rates and listing fees on desktop. Stack the columns and remove the desktop button margin on phones. No change to pricing math. |
| Customer · `account/{Account.module.css,AccountOverview.js,error.js}`, `components/{ResumeDraft.js,ResumeDraft.module.css,AccountAuth.js}` | Put draft recovery above request history. Align reference, status, offer and next action. Keep empty and detail screens within the same shell. Use the installed framework’s retry action. Match sign-in and sign-up controls to the site. Account and draft routes retain their access checks. |
| Direct and consignment links · `offer/[token]/OfferReview.js`, `consignment/offer/[token]/ConsignmentReview.js`, `components/{ConsignmentOffer.module.css,ShippingProgress.module.css}` | Direct jump to response options, cancellation focus, legible amounts and wrapping fee labels on narrow screens. Preserve full terms, signatures and explicit agreement. Retain seller-entered carrier and tracking, plus manual shop checkpoints. |
| Owner · `admin/{page.js,Workspace.js,Admin.module.css,ShipmentProgress.js}`, `lib/owner-edits.js` | More compact sign-in, searchable references in the inbox, persistent review navigation, contact actions and seller preference, earlier asking price and photos. Restore selection focus. Stabilize initial detail loading and shipment refresh. Keep private notes separate from messages and sales photos. Preserve send conditions and the save-only path. |
| Shows · `card-shows/{page.js,shows.module.css}` | Lead with search and fit date labels into the selector. Keep location, past shows, reset, pagination and direct event URLs. The local directory had no upcoming shows at review time. Check source freshness before launch. |
| Privacy, terms and fallbacks · `privacy/page.js`, `purchase-terms/page.js`, shared shell and CSS | Describe phone and contact preference collection, distinguish direct purchase terms, keep existing inspection and payment policy. Signed-out, bad link and missing pages inherit shared typography. |
| Server and dependencies · `api/admin/submissions/route.js`, `api/consignment/[token]/route.js`, root `next.config.js`, `package.json`, `package-lock.json` | Consolidate duplicate imports, defer database access until a consignment token needs it, extend private response headers, update Next 16.4.2 to 16.5.1 and transitive cross-spawn. |

## Three review cycles

1. **Composition.** [Desktop](docs/design/cycle1-desktop.jpg) and [phone](docs/design/cycle1-mobile.jpg) showed excess space between copy, actions and the notice. Switched from expanding rows to content-height rows and rebalanced the photo group. Checked [service layout](docs/design/cycle1-consignment.jpg) against the new homepage.
2. **Controls and hierarchy.** [Form](docs/design/cycle2-sell.jpg), [requests](docs/design/cycle2-account.jpg) and [inbox](docs/design/cycle2-inbox.jpg) exposed a shared height rule on radio inputs and long owner detail spacing. Separated native radio dimensions from tap areas, reduced redundant labels, moved the asking total up and improved error focus. Compared the [updated desktop](docs/design/cycle2-desktop.jpg).
3. **Production build.** The [small phone](docs/design/cycle3-small.jpg) looked aligned, but the measurement found 2 px of overflow at 320 and 1 px at 375. Removed the trailing margin on the full-width link and reran all public checks. Corrected a guest account request, malformed consignment link and ambiguous [draft recovery](docs/design/after-sell-draft-example-390.jpg). Retested recovery at all eight widths and followed Back to selling. Changed the image priority after the first home measurement of 2.36 s LCP. The final run measured 1.66 s.


## Verification evidence

### Objective measurements

Lighthouse 13.8.0 mobile, headless Chrome on loopback, local optimized Next builds with hosted services disconnected. Single final runs, rounded for readability. [Extracted measurements](docs/design/lighthouse.json).

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking | Transferred |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Original home | 100 | 96 | 100 | 100 | 1.52 s | 0 | 7.5 ms | 416,157 B |
| Final home | 100 | 100 | 100 | 100 | 1.66 s | 0 | 8 ms | 415,462 B |
| Final sell | 100 | 100 | 100 | 100 | 0.91 s | 0.014 | 14 ms | 290,727 B |

The homepage's final LCP was about 0.13 s slower than baseline before rounding. These runs meet the lab targets but do not establish a speed improvement. Lighthouse still flags room in image delivery, request chains and render blocking. Real traffic, third-party sign-in, network distance and cold image optimization may change results. No field INP, search rankings, analytics lift or WCAG certification can be inferred. Total blocking time is a different metric from INP.

- **Build and static checks.** `npm run build` passed with 28 static pages. `npm test` passed 66/66 with zero skips, including submission uploads, photo preparation, draft storage, customer isolation, purchase and consignment decisions, delivery state and shipping. `git diff --check` passed. The project has no lint or type script. Temporary ESLint checks covered hooks, duplicate imports and common correctness rules in app, lib, proxy and Next config. An external TypeScript check with allowJs, checkJs, noEmit, bundler resolution, skipLibCheck and strict off passed for layout, home, sell, admin, account overview, directory, policies, consignment, both offer entry points and imports. These narrower checks do not constitute a strict whole-project typecheck.
- **Responsive evidence.** [Public and fallback measurements](docs/design/after-3214.json) and [private component measurements](docs/design/after-3215.json) contain requested path, viewport width, document width, first heading, resolved path and count of main headings. 18 public or signed-out states plus eight fixture states at 320, 375, 390, 430, 768, 1024, 1440 and 1920 px. All 208 had one main H1 and zero horizontal page overflow. Checks include both selling methods, past shows, a missing page, unavailable offers and a blocked draft. Private fixtures cover account, empty list, detail, purchase, arrangement, buyer offer, shipping and inbox. Width checks cannot rule out every clipped child or long localized string.
- **Browser.** Opened and dismissed the mobile menu with Escape and verified focus. Exercised both review directions, FAQ, directory query and reset availability. The final check returned no captured console warnings or errors. A separate HTTP check covered 22 route cases and found no unresolved internal links or fragments among 31 distinct links. External destinations were not crawled.
- **Seller.** In a separate loopback copy using mocked uploads and submission receipt, blocked an empty graded item, missing certificate and absent photo. Added a real local WebP, reloaded and observed the same photo and certificate. Checked name, phone, email, preferred contact and consent, then saw a synthetic request reference. No seller information left the local test harness.
- **Portal.** Verified that the synthetic $100 buyer proposal showed $73.09 after $15 and $0.99 fees at 87%. Opened a direct counter and decline, canceled both, opened and canceled a buyer counter, checked focus return and observed disabled acceptance. Checked that an empty carrier selection blocks shipment. On the shop side, reference search found one request. Opened the photo viewer and dismissed it with Escape. Entered a sample price and note, attached a comparison photo and verified one of three images, the recipient warning and Save & email offer action. Stopped before sending.
- **Privacy and access.** Signed-out admin submissions, account drafts and both protected photo endpoints returned 401. Invalid purchase and consignment APIs returned 404. Offer pages and endpoints returned private no-store, no-referrer and noindex headers. Production dependency audit went from two reported findings to zero during this session. No database migrations, new credentials, environment edits, live offers, emails, payments, external account changes or production deployment. The fixture routes and service doubles live outside the branch.

### Subjective assessment

These are editorial judgments out of 100. Each rating considers clarity and task fit (30), execution and consistency (30), resilience across states and devices (25), and strength of verification (15). Scores of 95 and above indicate a locally polished result with strong evidence. Scores of 90–94 indicate a remaining check or tradeoff. Lower ratings indicate a material gap in evidence or usability. No component of this table is a measured conversion rate or compliance score.

| Criterion | Original | Upgrade | Evidence and remaining work |
|---|---:|---:|---|
| Visual craftsmanship | 80 | 95 | Real slab fan, quieter review section and aligned actions |
| Brand originality | 81 | 95 | Actual catalog imagery, original wordmark and shop identity |
| Typography | 82 | 95 | One task title scale, readable labels and consistent amounts |
| Layout and composition | 78 | 95 | Earlier phone actions, better desktop balance and corrected margin |
| User experience | 81 | 93 | Draft recovery and shorter forms. Verify a real cross-device handoff. |
| Interaction quality | 79 | 93 | Keyboard dismissal, validation and focus. Check real slow saves and retries. |
| Mobile experience | 80 | 93 | Eight widths checked. Physical iPhone camera, keyboard, HEIC and memory stress remain. |
| Accessibility | 78 | 92 | Semantics and keyboard fixes. Test with VoiceOver, zoom and high contrast on devices. |
| Performance | 92 | 93 | Lab targets passed. Confirm production field vitals and hosted authentication cost. |
| Conversion effectiveness | 76 | 88 | Earlier choice, clear timing. Measure actual completion and abandonment before judging impact. |
| Component consistency | 76 | 95 | Shared public header, separate focused shell, common controls |
| Code quality | 80 | 92 | Deleted stale CSS, checked hooks and dependencies. Add permanent lint and type tooling in a separate change. |
| Functional integrity | 86 | 92 | Local suite and simulated journeys passed. Connected verification remains. |

## Release handoff

Local branch `upgrade/collector-studio` in a separate checkout. Baseline `48368fe` remains recoverable. The original working tree and its uncommitted files were left alone. The implementation history is `3a09ec4` (plan), `0284f3f` (dependencies and private headers), `08467cc` (product changes), `c290a51` (draft recovery). The following documentation commit contains this report and evidence. Run `git log -5 --oneline` for the complete sequence.

1. Before release, use a private preview with test Clerk, isolated Neon and Blob, and a test mailbox. Verify email-code sign-in, owner routing, account draft listing and cross-device restoration, seller authorization, offer delivery and copies, signed decisions, tracking updates, inspection and payout status. Exercise the real third-party widgets and external links there. The disconnected accounts redirected to sign-in and private fixtures only exercised components. No real purchase agreement was created.
2. Stress-test large collections and spreadsheet import on a physical low-memory iPhone. Include camera interruptions, offline recovery, keyboard obstruction, orientation changes, reduced motion and assistive technology. The single-image browser pass does not prove the 100-photo limit on every device.
3. Confirm show data and review freshness. Collect field vitals and conversion evidence after an approved rollout. Keep the existing production release available for rollback. No production action has been taken.

## Follow-up review of the deployed design

See [the December 11 experience review](EXPERIENCE_REVIEW.md) for the next branch, its mobile upload walkthrough, portal changes, page coverage, comparisons and open release checks. The measurements above describe the earlier design release.
