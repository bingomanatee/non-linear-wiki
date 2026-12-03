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
working tree alone is not a completed backup. The old Wiki.js service and its
content remain untouched until a separately authorized retirement.
