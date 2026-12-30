# Prioritized maintenance backlog

[Project guide](../README.md) · [Assessment results](testing.md) · [Content workflow](content.md)

Open items from the December 24, 2026 assessment of `82465dd`. Priorities reflect potential impact on visitors, family photos and releases. These are recommendations for review. No public edits or production actions are authorized by this list.

## P0 · Before wider promotion or the next release

| Issue | Evidence and completion criteria |
| --- | --- |
| Reconcile race details | [Brochure panel four](../src/assets/images/4-memorial-5k.png) and its alt text use **The Marlene Memorial 5K**. The artwork describes plans involving Liberty Park, Wallace Brooks Park and the Withlacoochee State Trail. Home and the sponsorship guide use **MT Hearts Memorial 5K** and Citrus High School. Confirm intended use of the earlier brochure, including any printed links. Obtain approval for corrected artwork and alt text or an archival plan that preserves shared URLs. |
| Confirm registration and donation paths | The education PDF links to `drcsports.com/race/mt-hearts-5k`. Home uses RunSignup. With approval, verify both registration paths lead to the intended June 19, 2027 event and both donation buttons reach the corresponding donation page. Record any intentional redirects. |
| Verify the promise of review before publication | The upload page promises review. The gallery reads a public tag list. Provider controls are outside this checkout. Before publicizing uploads, confirm the moderation owner, pending visibility, preset restrictions, abuse controls and approval steps. Use an approved isolated test environment to show that only reviewed photos reach the list. |
| Establish release and recovery ownership | Confirm the provider, branch and automatic triggers, public URL and working rollback method in the [deployment guide](deployment.md) before any publishing action. |

## P1 · Complete migration checks

- **Reconcile memorial photos.** Commit `1b2c062` switched from 23 local JPEGs to a Cloudinary list. Compare authorized inventory and alt text against the previous carousel. Account for every approved image, duplicate and intentional exclusion. No missing photos have been confirmed.
- **Decide photo order.** The comment requests newest first. The comparator returns `first - second`, which showed the older record first in the local test. Confirm the intended order with Bryan and align the behavior, comment and a two-date regression test.
- **Review upload privacy.** The browser logs the successful widget response and error objects. Review which fields could contain personal or file information. Remove unnecessary logging in an approved change and retest visible status messages.
- **Review names and direct links.** Confirm when to use MT Hearts Foundation versus the longer memorial name in artwork and PDFs. Identify who uses `/banner`, `/brochure`, `/mtnbc` and `/upload` before changing navigation. Check any shared or printed URLs.
- **Check accessibility and recovery.** Verify keyboard focus, motion preferences, phone layouts, screen reader descriptions, image-only brochure access and behavior when JavaScript or a single photo fails. Record reproducible defects and approved fixes.

## P2 · Ongoing maintenance

- Review the Astro favicon, shared title, unused Welcome component and starter SVGs. Confirm approved branding and page descriptions before replacing anything. Preserve unused banner JPG, brochure JPGs and original gallery files pending an archive decision.
- Consider repeatable local route and carousel checks using the existing toolchain. Keep fake responses independent of production services. Review widget updates and dependency compatibility before release.
- Recheck event status, both sets of action links, PDFs and contact details before each promotional push. Obtain approved post-race wording before changing registration or donation messaging. Preserve memorial content through event transitions.
