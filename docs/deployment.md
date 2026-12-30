# Deployment and recovery

[Project guide](../README.md) · [Local checks](testing.md) · [Release blockers](maintenance.md)

## What is established

The existing build command is `npm run build`. Its output is a static `dist/` directory with six HTML routes, generated assets, favicons and public PDFs. Serve the directory contents from the site root. A host needs to resolve paths such as `/gallery` and `/upload` to the corresponding directory index. Preview is local and temporary.

The assessed checkout tracks `origin/main`. It contains no deployment script, tracked CI workflow or hosting configuration identifying the provider. A host may be connected to Git outside the repository. A push could publish immediately. The domain printed in project materials does not establish where the site is hosted.

## Before the first release

Record only non-sensitive answers here once Bryan confirms them.

| Item to confirm | Current evidence |
| --- | --- |
| Hosting project, production URL, domain and DNS operator | Materials reference `mtheartsfoundation.com`. Live routing and ownership unverified. |
| Release trigger, branch and preview behavior | Unknown. Check whether a push or merge starts a production release before either action. |
| Build root, runtime, command and output | Local root, Node engine minimum 22.12.0, npm lockfile, `npm run build`, `dist/`. Confirm actual host values. |
| Previous successful release, rollback method and operator | Unknown. Identify a recoverable version and the authorized operator before publication. |

## Release checklist

1. Confirm the intended revision, scope, target and approvals. Review `git status --short --branch`, staged and unstaged diffs, and new files. Exclude local configuration, private data and unapproved content.
2. Run the [test checklist](testing.md). Resolve or explicitly record exceptions for event details, PDFs, links and gallery moderation. Check the output directory for unintended files.
3. Obtain explicit approval for each applicable action, including commit, push, external transfer and deployment. For an automatic production trigger, obtain deployment approval **before** the triggering action. Never force push.
4. Follow the confirmed host workflow only. For an approved static upload, publish only the tested contents of `dist/`. For a connected build, compare the release revision and build settings with the reviewed version. Do not upload the working directory.
5. After an authorized release, check HTTPS, direct route refreshes, both PDFs, generated assets, contact and event destinations, and the approved gallery. Avoid real uploads, registrations, donations and email. Record the revision, release reference, time, operator and results without secret values.

## Recovery

If verification fails, pause further releases. Capture the affected URLs, symptoms and last successful revision. Request explicit approval for rollback. Use the confirmed host's previous good release or rebuild the reviewed prior revision in an isolated checkout. Recheck affected routes and record the outcome. A site rollback cannot restore Cloudinary content, undo a submission, or reverse changes to other services. Investigate those separately with the authorized operator.
