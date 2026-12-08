# Hosting and releases

The production wiki is a static VitePress build hosted by AWS Amplify Hosting.
It has no backend, database, server credentials, or story-editor write access.
Only `docs/.vitepress/dist` is published. Node dependencies, source scripts,
verification notes, and Git metadata are not uploaded as website files.

## Before a release

1. Review current application behavior and update the content review record.
2. Run `npm ci`, `npm run check`, and `npm run build`.
3. Preview the built site and check desktop and phone-sized layouts.
4. Commit and push the reviewed source to the GitHub repository.
5. Zip the **contents** of `docs/.vitepress/dist`, not its parent directory.

## Publish

Use the authenticated AWS Amplify console's manual deployment for this wiki's
`main` branch, or the supported CreateDeployment → upload ZIP → StartDeployment
API sequence. Never put an AWS credential or pre-signed upload URL in the repo.

Wait for the job to succeed. Check the homepage, a guide, API code examples,
search, screenshots, and a direct deep link at the actual HTTPS website.
Record the source commit and archive checksum in a release receipt.

The custom domain uses two DNS records at the external DNS provider: the ACM
certificate-validation CNAME and the `wiki` hosting CNAME returned by Amplify.
Keep the validation record in place for certificate renewal. Other application
DNS records must remain unchanged.

## Rollback

Rebuild the selected prior verified Git commit and redeploy its static output
as a new manual release. Do not restore or migrate a database. Generated local
deployment archives may be removed after live verification; source and release
checks remain in Git.

## GitHub backup

The public repository is the canonical source:
https://github.com/bingomanatee/non-linear-wiki

Every accepted documentation update should be committed and pushed. A local
working tree alone is not a completed backup. The retired Wiki.js service is
stopped with automatic restart disabled. Its database and uploaded content
remain in private backups; the database backup was restored in isolation
and verified before retirement. These backups are not public site files.


## Current publication

The December 7, 2026 release publishes the current editor guides, API and MCP
content from `fe57d724dd79b05aab901fe80f0d707f5913931e`. It does not import the
older Wiki.js articles. The public wiki remains a read-only static site at
<https://wiki.nonlinearstory.com/>.

Amplify job 7 succeeded, and all 344 deployed files returned HTTP 200 with
SHA-256 hashes matching the built output. Source and generated documents
were checked for local host URLs. Local content, API and example checks and
the static build passed. Manual desktop and narrow-screen visual review
remains open; no browser inspection was authorized for this release.

See [the release receipt](verification/current-static-release.json) for the
source revision, archive checksum and verification manifest hashes.
