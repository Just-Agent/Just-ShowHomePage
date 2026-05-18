# GitHub Pages Publish Guide

## Option A: publish this package as the repository root

```bash
python scripts/smoke.py
git add .
git commit -m "release: final polish homepage library"
git push
```

Then set GitHub Pages to deploy from the default branch root.

## Option B: merge into an existing `Just-ShowHomePage` repo

Recommended mapping:

```text
src/index.html          -> repo root index.html or docs/index.html
designs/               -> docs/designs/ or designs/
assets/                -> assets/
reports/               -> docs/reports/ or reports/
data/                  -> data/
scripts/smoke.py       -> scripts/smoke.py
.nojekyll              -> .nojekyll
robots.txt             -> robots.txt
site.webmanifest       -> site.webmanifest
404.html               -> 404.html
```

## Pre-push checks

```bash
python scripts/smoke.py
python -m http.server 4173
```

Open:

```text
http://localhost:4173/src/index.html
http://localhost:4173/designs/index.html
```

## GitHub Pages notes

- `.nojekyll` prevents GitHub Pages from hiding folders that begin with underscores.
- This package uses no external runtime dependency.
- Official source URLs are retained for attribution and research traceability.
- The prototypes use neutral placeholder visuals and original code while replicating observable effects.
