# Local testing

[Project guide](../README.md) · [Release procedure](deployment.md) · [Open items](maintenance.md)

## Build and preview

From the repository root with dependencies already installed, run the following commands. If dependencies are missing, ask before installation. The project has no dedicated test script. A successful build alone cannot verify browser code or remote services.

```sh
git status --short --branch
node --version
npm --version
ASTRO_TELEMETRY_DISABLED=1 npm run build
ASTRO_TELEMETRY_DISABLED=1 npm run preview -- --host 127.0.0.1 --port 45321
```

Keep preview running while testing. Check the printed address. In another terminal at the repository root, use this local-only check. It requests the HTML and PDFs without running scripts, downloading fonts or following redirects. Expect HTTP 200 for each path and no differences from `cmp`.

```sh
for route in / /banner /brochure /gallery /mtnbc /upload \
  /MT-Hearts-Sponsorship-Guide-v3.pdf \
  /MT-Hearts-MBC-mTNBC-Education-Trifold-v4.pdf
do
  curl --noproxy '*' --fail --silent --show-error --output /dev/null \
    --write-out "%{http_code} $route %{content_type}\\n" "http://127.0.0.1:45321$route"
done
for source in public/*.pdf
do
  cmp "$source" "dist/${source##*/}"
done
```

Stop this preview with Ctrl+C. For source development, use the separate background commands in the [README](../README.md). Check status first and leave existing sessions alone.

## Browser checks

Use a browser with third-party requests blocked or intercepted before loading a page unless external access has been approved. For simulated tests, supply fake responses before the page script runs. Use synthetic records without personal details. Do not send forms, email, transactions or uploads.

| Page | What to check |
| --- | --- |
| Home | At narrow and desktop widths check the sticky header, ribbon, event date, story, purpose and footer. Inspect both Register and both Donate targets, sponsor links, gallery links, mail subject, remembrance, video and Our Why. Check keyboard focus, zoom and no clipped text. |
| Brochure | Start at 1 of 6. Go back to 6 and forward to 1. Focus the carousel and test arrow keys, dots and horizontal swipes longer than 45px. Verify the panel, counter and current dot agree. |
| Gallery | Simulate a delayed list, an empty list, a failed request, then two dated records with captions. Check loading, empty and error messages, order, alt text, wraparound, keyboard and swipe controls. Separately check image delivery when authorized. |
| Upload | Block the widget and verify a visible error. Use a stand-in for `window.cloudinary.createUploadWidget` that captures its callback. Simulate success, multiple files, queue completion, close, reopen and failure. Check counts reset and the status mentions review. |
| Banner and pattern | Check that the banner scales without cropping. Check stripe coverage and disable motion in system settings to verify the pattern stops. |
| Documents and assets | Open both PDFs locally, check page count and readable content, inspect printed and embedded links, and verify generated images, CSS and both icons load. |

## Baseline on December 24, 2026

Assessed `82465dd` on `main`, initially clean and matching the local `origin/main` reference. No remote refresh was performed. Existing versions were Node 26.15.1, npm 11.21.3 and Astro 7.1.0.

- **Build passed.** Six static pages and eight optimized WebP images. Output was about 18 MB, mostly the two PDFs.
- **Preview passed.** All six routes returned HTTP 200, including both slash forms for the five nested routes. All 13 unique linked local files matched the build. Both two-page PDFs matched the originals byte for byte. A nonexistent route returned 404.
- **Isolated WebKit checks passed.** At widths of 390 and 1440 pixels, checked home elements, banner and pattern presence, brochure wraparound, dot, arrow key and simulated swipe, gallery sorting, navigation, empty and error responses, and upload widget absence, open, success, multiple files, reset and error callbacks. These were one-time checks of built HTML with external loads blocked, simulated services and time for scripts to initialize.
- **Remaining coverage.** Live fonts and images from external services, Cloudinary permissions, moderation and photo completeness, third-party destinations, host settings and production behavior remain unverified. Full visual, assistive technology and physical device checks are still due. No transactions were performed.
