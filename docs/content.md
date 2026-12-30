# Content and media

[Project guide](../README.md) · [Architecture](architecture.md) · [Open reviews](maintenance.md)

## Editorial decisions

Bryan's mother, Marlene Tobin, is the person this site honors. Preserve the family's wording, dates, names, photos and tone in **Marlene's Story**. Check proposed edits against family-approved material. Flag conflicts for Bryan rather than silently reconciling them. Never infer medical facts, nonprofit status, tax treatment, fundraising commitments or a person's identity from an image.

The event name and date supplied by Bryan are **MT Hearts Memorial 5K, June 19, 2027**. The current [homepage](../src/pages/index.astro) lists Citrus High School in Inverness, a 5K Run, 1-Mile Walk, Kids Fun Run and Virtual Race. Its statement on proceeds includes the qualifier **after expenses** and names METAvivor and Hernando Elementary School. Treat registration status, allocations and beneficiary wording as time-sensitive copy requiring organizer confirmation. Keep medical education changes tied to reviewed source material.

## Where to make an approved change

| Change | Files and checks |
| --- | --- |
| Event | Review both the hero and purpose section in [index.astro](../src/pages/index.astro). Check both Register links, both Donate links, the sponsor area, and each document or graphic below. |
| Memorial or contact | Review the story section, remembrance link, header mail link and footer video separately. Check printed contact details in the PDFs and final brochure panel. |
| Sponsorship | [Sponsorship guide v3](../public/MT-Hearts-Sponsorship-Guide-v3.pdf) is linked twice from home. Check both pages, including sponsor instructions. |
| Education | [Education trifold v4](../public/MT-Hearts-MBC-mTNBC-Education-Trifold-v4.pdf) opens from **Our Why**. Review both sides and embedded links, including the separate DRC Sports race link. |
| Brochure | [brochure.astro](../src/pages/brochure.astro) orders six PNGs from `1-cover.png` to `6-get-involved.png`. Words are baked into the images. Update approved artwork and text alternatives together. See the [panel four discrepancy](maintenance.md) before sharing. |
| Banner and ribbon | [Image directory](../src/assets/images/) contains `banner.png` for the banner route and `mtnbc-ribbon.png` used three times on home. Preserve decorative empty alt text and descriptive alt text where the ribbon conveys information. |

For a PDF replacement, keep the approved versioned filename, update every matching link, open both pages locally and compare the built copy to the source. Determine whether earlier URLs are printed or shared before retiring files. Anything placed in `public/` ships with the site. Keep drafts, originals containing personal details and private review notes out of that directory.

## Photo review and migration

1. Identify the intended images using the [23 tracked originals](../src/assets/images/gallery/) and the previous carousel in `git show 1b2c062^:src/pages/gallery.astro`. That revision pairs the original filenames with their earlier alt text. Preserve the originals. Adding another local JPEG alone will not update the public gallery.
2. [upload.astro](../src/pages/upload.astro) accepts local or camera input, multiple images and JPG, JPEG, PNG, WebP or HEIC, with a client limit of 15,000,000 bytes per file. A success message acknowledges submission for review. The repository cannot establish how the provider enforces limits, visibility or moderation.
3. Before inviting submissions, confirm with the authorized operator how pending photos stay outside the public list, who checks consent and captions, and how approved photos enter the list. Verify access to pending originals separately from gallery inclusion. Never use a real family photo as a test upload.
4. [gallery.astro](../src/pages/gallery.astro) reads the configured tag list. It uses `context.custom.caption`, then `context.caption`, then `metadata.caption`, then a numbered fallback for alt text. Check descriptive, approved captions and sort order. Delivery requests automatic format and quality with a width of 1600 pixels.
5. With authorization, reconcile the approved list against the original inventory by image and caption. Record counts and unresolved discrepancies without publishing private metadata. Do not infer completeness from a matching count, re-upload missing items automatically or delete Cloudinary assets.

Keep credentials, environment files, raw upload results, private links and personal information out of logs and documentation. Changes to Cloudinary are separate from changes to Git.
