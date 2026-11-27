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
cover: /blog/budget-categories.jpg  # optional, put the image in public/blog/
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
