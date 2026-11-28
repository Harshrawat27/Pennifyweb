# Spendler blog

Each post is one Markdown file:

| Language | Folder              | URL                         |
| -------- | ------------------- | --------------------------- |
| English  | `content/blog/en/`  | `spendler.app/blog/<slug>`    |
| German   | `content/blog/de/`  | `spendler.app/de/blog/<slug>` |
| Japanese | `content/blog/ja/`  | `spendler.app/ja/blog/<slug>` |
| French   | `content/blog/fr/`  | `spendler.app/fr/blog/<slug>` |

The file name becomes the URL slug, so use lowercase letters, numbers and dashes only
(`budget-categories.md` → `/blog/budget-categories`). For Japanese posts, use a
romaji or English slug, e.g. `kakeibo-tsukekata.md`.

Copy `_template.md` to start a new post. Files starting with `_` are ignored.

## Frontmatter

```
---
title: Budget Categories: The Complete List (40+ Examples)
description: A full list of budget categories with examples, plus how to pick the right ones for your budget.
date: 2026-11-28
updated: 2026-12-10            # optional
keyword: budget categories      # optional, just for you
translationKey: budget-categories   # optional, same value on each language version
cover: /blog/en-budget-categories.webp  # optional, image in public/blog/ (any of .webp/.png/.jpg)
coverAlt: Budget categories on a phone screen
draft: true                     # optional, drafts only show in `npm run dev`
---
```

- **title**: aim for under 60 characters, with the keyword near the start.
- **description**: 120–155 characters. This is the grey text under the title on Google.
- **cover**: 1200×630 works best (it's also used as the social share image).
- **translationKey**: when the same post exists in several languages, give every
  version the same key. The site then tells Google they are translations (hreflang).

Published posts are added to `sitemap.xml` automatically.

## Scheduling

A post whose `date` is in the future is hidden on the live site until that day
(UTC). It goes live on the first deploy on or after its date. The daily cron in
`vercel.json` triggers that deploy automatically once `DEPLOY_HOOK_URL` and
`CRON_SECRET` are set in Vercel. Links to a post that isn't live yet show as
plain text until it is.

## Header images

Save the image as `public/blog/<lang>-<slug>.png` (or .webp/.jpg). It appears
automatically as the header and the social share image. Until it exists, the
post simply has no header image. Prompts are in the "Publishing Queue" tab of
the blog plan sheet.
