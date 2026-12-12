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
