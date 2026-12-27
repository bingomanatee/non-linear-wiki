# Contributing

The wiki's source is the public
[non-linear-wiki repository](https://github.com/bingomanatee/non-linear-wiki).
Pages are Markdown and assets are files; there is no wiki database.

Use “Suggest an update on GitHub” on a page to propose a correction. Open a pull
request with a short explanation of the behavior you checked. Do not publish
credentials, private account information, or another author's unpublished work.

## Review before copying

An older article is a lead, not proof of current behavior. Check the deployed
page, current help, relevant source, and API response as appropriate. Distinguish
available features from plans. Update the review record with the source and date.

Capture new screenshots when the UI changes. Keep the page header and relevant
controls visible; close transient help and hide credentials. Example empty
states are useful and should not be populated by modifying a real story just
for a screenshot.

## Verify locally

Run `npm run check` and `npm run build`. Inspect the result on desktop and a
narrow viewport. Check navigation, search, images, and code examples. Merging to
`main` publishes the site after the checks and build pass.
