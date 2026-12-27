# Hosting and releases

The production wiki is a static VitePress build hosted by AWS Amplify Hosting.
It has no backend, database, server credentials, or story-editor write access.
Only `docs/.vitepress/dist` is published. Node dependencies, source scripts,
verification notes, and Git metadata are not uploaded as website files.

## Before a release

1. Review current application behavior and update the content review record.
2. Run `npm ci`, `npm run check`, and `npm run build`.
3. Preview the built site and check desktop and phone-sized layouts.
4. Merge the reviewed source to `main` on GitHub.

## Publish

A merge to `main` publishes the site. After the checks and build pass, the
`publish` job in `.github/workflows/check.yml` runs `scripts/publish.sh`. It
uploads that same build to Amplify, waits for the job, and confirms that the
live site serves it. If a check, build or upload fails, the live site keeps
its previous version. Rerun the failed job from the repository's Actions tab.

The job uses GitHub's identity for this repository's `main` branch to get
short-lived AWS credentials; no AWS key is stored. Its role may only publish
to this app's `main` branch. The repository variable `AWS_PUBLISH_ROLE` holds
the role's ARN. Deleting that variable turns publishing off.

### By hand

Use this only when the job cannot run. Build from a complete clone, because
page dates come from Git history. Zip the **contents** of
`docs/.vitepress/dist`, not its parent directory. Then use the authenticated
AWS Amplify console's manual deployment for this wiki's `main` branch. Never
put an AWS credential or pre-signed upload URL in the repo.

Wait for the job to succeed. Check the homepage, a guide, API code examples,
search, screenshots, and a direct deep link at the actual HTTPS website.
Record the source commit and archive checksum in a release receipt.

The custom domain uses two DNS records at the external DNS provider: the ACM
certificate-validation CNAME and the `wiki` hosting CNAME returned by Amplify.
Keep the validation record in place for certificate renewal. Other application
DNS records must remain unchanged.

## Rollback

Revert the unwanted commits on `main`; the merge publishes the earlier content
again. Do not restore or migrate a database. Generated local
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

The December 16, 2026 release publishes the native story Wiki API reference,
public TypeScript declarations and updated human/AI guide, including the
normal login/author-token routes for file CRUD, previews, history and polling.
Source: `4b796e36701f5f1e2d633b9a6c7da835171fc34a`.

Amplify job 9 succeeded. All 359 deployed files returned HTTP 200 with SHA-256
hashes matching the built output. Local links, schema examples, TypeScript
checks and the static build passed. No theme or navigation changes were made;
browser inspection was not requested. Prior manual layout review remains open.

See [the release receipt](verification/native-wiki-release.json),
[the continuity guide release](verification/wiki-memory-release.json), and
[the original static publication](verification/current-static-release.json).
Wiki.js backups remain retained; no legacy import or database migration was
performed. Application API deployment is recorded in its owning repository.
