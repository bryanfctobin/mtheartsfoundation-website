# Architecture and branding

[Project guide](../README.md) · [Content](content.md) · [Tests](testing.md)

## How the site runs

- [package.json](../package.json) declares Astro as the only direct dependency. The assessed lockfile resolves Astro 7.1.0. [Astro configuration](../astro.config.mjs) uses defaults and [TypeScript](../tsconfig.json) extends Astro's strict settings.
- Each file under [src/pages](../src/pages/) produces a static HTML page in `dist/`. Nested routes build as directories with an `index.html`. Root-relative links assume the site is served from the domain root. No application server, database, CMS, content collection or framework integration appears in this checkout.
- [Layout.astro](../src/layouts/Layout.astro) provides the English document shell, viewport, favicons, shared title and a slot for each page. Navigation lives on the homepage. Styles live alongside each page. The gallery uses global selectors for elements created by browser JavaScript.
- Astro's Image component generates optimized assets under `dist/_astro/` for imported images used in templates. Files in [public](../public/) keep their names at the site root. Keep documentation outside both `public/` and `src/pages/`.

## Route map

| URL | Source and behavior | Reachability from home |
| --- | --- | --- |
| `/` | [index](../src/pages/index.astro) · sticky header, event and ribbon, Marlene's Story, purpose, registration, donation, sponsorship and footer | Entry point |
| `/gallery` | [gallery](../src/pages/gallery.astro) · browser fetches photos and builds a carousel with loading, empty and failure states | Header and footer |
| `/upload` | [upload](../src/pages/upload.astro) · Cloudinary widget, status messages and link to gallery | Direct URL |
| `/brochure` | [brochure](../src/pages/brochure.astro) · six image panels with arrows, dots, keyboard and swipe controls | Direct URL |
| `/banner` | [banner](../src/pages/banner.astro) · full-width banner PNG on a dark background | Direct URL |
| `/mtnbc` | [mtnbc](../src/pages/mtnbc.astro) · animated CSS stripes with a reduced-motion setting | Direct URL |

All six routes ship in the build. A direct URL can be shared or printed even when the homepage has no link to it. The footer's **Our Why** opens a PDF. It does not point to the brochure or stripe page.

## Visual reference

| Element | Existing treatment |
| --- | --- |
| Foundation identity | Soft pink `#eab0c1`, near-black `#090909` and white `#ffffff`. Keep the pink hero, dark story section and white purpose section in sequence. |
| Typography | Arizonia for script headings and Cormorant Garamond for body text on home and upload. Google Fonts imports include weights 500, 600 and 700 for Cormorant. Fallbacks include cursive, Georgia and serif. |
| Awareness artwork | Pink `#ec5f8d`, teal `#008080` and green `#008000`. Home uses the ribbon and a horizontal stripe. The standalone pattern uses diagonal stripes with white separators. |
| Interaction | Preserve visible keyboard focus, responsive button stacking, gallery controls, legible fallbacks and reduced-motion rules. Check the 600px breakpoint and the brochure's 420px and 640px breakpoints. |

## Browser and external services

| Surface | Connection | Maintenance implication |
| --- | --- | --- |
| Register and Donate | Two pairs of links to distinct RunSignup race and donation paths | Check both pairs after a race update. Transactions happen off site. |
| Contact and memorial links | Contact opens a mail client. Remembrance goes to chasdavis.com and Memorial Video to bryantobin.com. | Preserve link destinations and the contact subject. There is no site form handler. |
| Home and upload | Google Fonts stylesheet and font files | Offline rendering uses local fallbacks. |
| Gallery | Browser requests a public Cloudinary tag list from res.cloudinary.com and transformed photos from the same host | The build can succeed even if the list is empty or unavailable. The local JPEGs provide no automatic fallback. |
| Upload | Browser loads the Cloudinary widget from upload-widget.cloudinary.com using its `latest` script and a configured preset | Uploads go directly to Cloudinary. The widget and provider settings can change independently of the static site. See [review workflow](content.md). |

Astro references from [AGENTS.md](../AGENTS.md) include [routing](https://docs.astro.build/en/guides/routing/), [components](https://docs.astro.build/en/basics/astro-components/), [scoped styles](https://docs.astro.build/en/guides/styling/) and [content collections](https://docs.astro.build/en/guides/content-collections/).
