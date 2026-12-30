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
