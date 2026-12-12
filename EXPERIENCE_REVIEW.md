# Full-site experience review · December 11, 2026

Baseline ce3b963. A new branch starts from the deployed release. No production changes in this pass.

## Priorities before editing
1. Prevent misleading decisions. Keep the requested sale method on a fresh start, preserve populated drafts, separate displayed offers from counter amounts, and distinguish email state from the owner's manual queue status. Keep accepted terms, signatures, customer ownership, notifications and payout rules unchanged.
2. Reduce phone travel. The 390 px homepage measures 3,953 px and repeats the shop, directory and offer prompts. The directory asks visitors to filter an empty upcoming set. Give them an explicit archive, retain filters, shorten contact and footer navigation, show where they are in the reviews, and keep the four real slabs.
3. Make longer tasks easier. Review photo paging, CSV replacement, progress and required fields, request and decision links, private notes, keyboard focus, policy navigation, shipping, recovery and authentication. Use specific action labels and preserve every decision path.
4. Compare the full pages again, exercise the changed interactions against isolated test data, run repository checks and document gaps.

Baseline captures cover 18 public, fallback and signed-out states and 8 protected component fixtures at 390, 768 and 1440. Each had one main heading and no horizontal page overflow. The authenticated screens use synthetic data. The disconnected build does not render Clerk's hosted widget.


## Assessment

The original identity works. The white background keeps attention on four recognizable slabs, the grader logos are readable and the blue primary action is easy to find. The weaknesses appeared later. An empty selection could redirect a fresh seller down the wrong path, short reviews had too much space between the quote and author, and owners could see an old workflow label after sending an offer. Several small links looked usable but had short touch targets.

A larger product gallery would push the sale choices down the screen. A form-first homepage would hide the business and the distinction between direct purchase and consignment. I kept the collector storefront and shortened the distance to the next decision. The visual system uses the existing system font, dark navy type, one blue action hierarchy, white and pale backgrounds, shared gutters and 44 px action targets. Desktop uses a centered measure and horizontal comparisons. Phone layouts stack the choices and keep the same order.

## Implementation by journey and priority

| Area | Priority | Finding and change |
|---|---|---|
| Home, navigation, shop, FAQ and footer | Medium | Removed repeated directory and contact blocks. Kept the directory in navigation and the footer. The shop now puts directions, phone and email together. The account link reflects a signed-in Clerk session. At 390 px the home page went from 3,953 to 3,132 px. |
| Reviews | Medium | A single quote fits a phone. Tablet and desktop use two and three. The position reflects swipes, paging and resizing. Author and date follow the quote. The feed still uses the existing dated snapshot. |
| Sell and saved drafts | High | Explicit sale links override an empty selection. Photos, contact information or collection edits preserve a populated draft. Selecting a method alone no longer starts an account autosave. CSV replacement asks for confirmation when populated. The form now explains certificate requirements for imported rows. |
| Contact, photos, review and receipt | High | Added upload progress, automatic paging to the latest photos and links back to completed steps. Kept larger editing previews and compacted the read-only grid. In the 13-photo walkthrough the review step shrank from 2,608 to 1,738 px at 390 px. The receipt skips sign-in advice for a known account. |
| Consignment | Medium | Added immediate access to rates and clarified inspection timing, pricing before fees, seller approval and the alternative direct path. The phone page went from 2,399 to 2,111 px. No fee, payment or acceptance rules changed. |
| Card shows | Medium | When no upcoming dates exist, label the archive and show it immediately. Explicit upcoming searches still work. Keep search and location when moving to past shows. Back to search focuses the field. The default now returns actual listings rather than the former short empty state. The same 390 px archive went from 6,260 to 5,666 px. |
| Privacy and direct terms | Medium | Added links to key topics and removed a duplicate standalone heading. Terms in the agreement are unchanged. Inspection links take visitors to the relevant section. |
| Sign-in, signup and recovery | Medium | Verified real Clerk development screens separately from disconnected fallback pages. Kept authentication intact. Added a route back to requests for invalid direct links. Increased the tappable area on draft errors, missing pages and failed offer links. |
| Account, drafts and request detail | High | Kept saved work first. Show the seller’s counter separately from the original price. Give actionable direct and consignment records their own review link. Preserve request history and avoid prompting another response for closed or paid requests. This adds 48 px to the sample inbox on a phone. |
| Direct and consignment approvals | High | Jump links identify the actual choices. The buyer sale and initial arrangement have different response options. All terms and consent remain visible. Counter, change and decline forms still require a separate action. |
| Tracking | Medium | Only refer to the live carrier link when a tracking URL exists. Preserve the unsaved-change warning, separate seller and shop confirmations and accepted inspection deadline. |
| Owner portal | High | Separate current email state from manual status. The authenticated list query matches both version and amount. Show failures including expired send leases and restore search focus on clear. The editor retains private notes, seller-facing messages, photos and the explicit send action. “Offer sent” does not establish delivery. |

## Visual refinement and evidence

1. Captured the initial 26-state matrix at three sizes. Checked the structure after shortening the home, shop and footer and adjusting inbox actions. The single-line quote still left a conspicuous gap. The directory also lacked a convenient way to search again.
2. Corrected quote spacing, review paging and directory focus. Tested the mobile flow using one CSV and 13 copies of a local JPEG. Large previews dominated the review step. Compacted only the review thumbnails, corrected the last page count and simplified the owner status row.
3. Reviewed error recovery and all layout widths. Corrected three short link targets and recaptured the affected states. The public signup and empty-account direct links were subsequently aligned with the homepage destination without changing their appearance.

The local screenshot viewer is in the workspace under `outputs/experience/index.html`. It contains 78 full-page before/after pairs at 390, 768 and 1440 px. The additional width checks used 320, 375, 430, 1024 and 1920 px. The [measurement notes](.next-deal/reports/experience.md) describe coverage, test method and gaps. Private captures use synthetic records.

## Verification

The production build, 71 tests, external correctness and hook lint checks, scoped JavaScript type checks and Git whitespace checks passed. The local route script checked 22 paths and 42 unique internal destinations with no missing links or fragments. All 208 layout cases had a single main heading and no horizontal page overflow. No console errors were captured in the final walkthrough. Clerk displayed its expected development-mode warning.

### Mobile Lighthouse 13.8.0

Local production builds, simulated mobile throttling, separate temporary Chrome profiles, disconnected Clerk. Final run below.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---:|---:|---:|---:|---:|---:|---:|
| Home | 98 | 100 | 100 | 100 | 2.37 s | 0 | 9 ms |
| Sell | 100 | 100 | 100 | 100 | 0.90 s | 0.014 | 11.5 ms |
| Consignment | 100 | 100 | 100 | 100 | 0.90 s | 0 | 2.5 ms |
| Card shows | 100 | 100 | 100 | 100 | 0.91 s | 0 | 12.5 ms |

The directory also measured 2.66 and 2.65 seconds in two earlier passes, both above target. Check feed latency in staging. The earlier release report measured the homepage at 1.66 seconds. This branch measured 2.33–2.37 seconds and transferred about 417 KB. Retest with hosted auth and production caching. The new design has no demonstrated speed increase. Lab results cannot establish field performance, real-user INP, conversion lift or accessibility conformance.

### Editorial assessment

Using the design report’s rubric of clarity and task fit (30), execution and consistency (30), resilience (25) and verification (15), the strongest areas are the submission flow (29 + 29 + 24 + 14 = 96) and navigation (29 + 29 + 24 + 13 = 95). The portal experience (28 + 28 + 23 + 11 = 90) still needs a real authenticated staging walkthrough of all new links and status combinations. The show directory (26 + 28 + 22 + 12 = 88) needs fresh upcoming records and more consistent monitored performance. These ratings express judgment, independently of Lighthouse.

### Release decision

Local candidate on `upgrade/experience-review` from `ce3b963`. No production deployment, account changes, database migrations or real offers. Before release, validate sign-in through to an existing account, saved drafts on two devices, owner delivery history and the mail provider on staging. Check a physical phone with high-resolution HEICs and VoiceOver. Refresh the dated Google review snapshot and show listings through the existing content workflow. Retain the previous release as rollback. Production requires owner approval.
