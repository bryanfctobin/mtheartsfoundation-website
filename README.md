# MT Hearts Foundation website

This site honors Marlene Tobin and supports the MT Hearts Memorial 5K on Saturday, June 19, 2027. The homepage and sponsorship guide list Citrus High School in Inverness, Florida. See the [maintenance backlog](docs/maintenance.md) for earlier material that needs review.

## Project knowledge base

| Task | Start here |
| --- | --- |
| Find a route, integration, or design choice | [Architecture and branding](docs/architecture.md) |
| Maintain memorial copy, event details, PDFs, or photos | [Content and media](docs/content.md) |
| Reproduce the build and check the site locally | [Testing and assessment results](docs/testing.md) |
| Prepare a release or review recovery options | [Deployment procedure](docs/deployment.md) |
| Prioritize migration and maintenance work | [Open items](docs/maintenance.md) |

## Local development

Read [AGENTS.md](AGENTS.md) before making changes. Preserve existing work and keep private material out of the repository. Use Node.js 22.12.0 or later per [package.json](package.json) and npm. If dependencies are missing, ask before installing them with `npm ci`. It replaces the local dependency tree.

From the repository root with dependencies installed, run these commands as needed. The npm script uses the project's Astro CLI.

```sh
git status --short --branch
npm run astro -- dev --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
```

Use `npm run build` to generate the static site in `dist/`. See [local testing](docs/testing.md) for preview commands. Browser visits can contact third parties, including Cloudinary. Use offline checks for private work.

The hosting provider and automatic publishing rules are unconfirmed. Obtain Bryan's explicit approval before committing, pushing, deploying, changing production services, deleting Cloudinary assets, or transmitting project data externally. Never force push, access credentials, or include secrets in changes or logs.

## Theme previews

Run the background dev server above and open these URLs on the port it reports. The preview selector stays on the current page, and internal page links carry the selected theme. **Exit preview** drops the theme parameter.

| Design | Local URL |
| --- | --- |
| Impact (default) | [/](http://127.0.0.1:4321/) |
| Original | [/?theme=original](http://127.0.0.1:4321/?theme=original) |
| Impact preview | [/?theme=impact](http://127.0.0.1:4321/?theme=impact) |
| Momentum | [/?theme=momentum](http://127.0.0.1:4321/?theme=momentum) |

Existing `?theme=community` links open Impact and update the URL while keeping the page, other parameters, and any anchor. A URL without a theme, with an unrecognized theme, or opened with JavaScript disabled uses Impact. Explicit previews require JavaScript and use the same static pages on Vercel. Pages declare their clean production canonical URL and the preview script adds a robots noindex directive when the theme parameter is present. Preview URLs are public once deployed.

Update [campaign.ts](src/data/campaign.ts) to feature a different campaign across both finalists. Change the `featuredCampaign` selection and supply its heading, copy and action links. The date, location, note and secondary action are optional. The shared header and closing donation buttons use `foundationDonation` in [foundation.ts](src/data/foundation.ts), currently set to the RunSignup donation page. Update that value when the foundation has a different donation destination. The original homepage continues to use the Memorial 5K campaign. After edits, build the site and check the featured campaign, donation links and theme navigation on desktop and mobile.
