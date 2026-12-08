---
name: publish-report
description: Research, write, build and publish The Financial Frontier's monthly report (site data + full 35+ page PDF edition) and deploy it to the live site. Use when the user says "publish <month>'s report", "do the December issue", or runs /publish-report.
argument-hint: "[YYYY-MM or month name — defaults to last month]"
---

# Publish a monthly report

Argument: `$ARGUMENTS` — the month to publish (e.g. `2026-12` or `December`). If empty, use the
calendar month before today. Call it `SLUG` (`YYYY-MM`) below.

The house rules (also in memory): every issue is a **full Issue-01-format edition, at least 35
pages**, and **every figure is sourced** — no invented numbers. When sources disagree, give the
range and say so. Things that haven't happened yet (a decision due after publication) are
described as upcoming, never guessed.

## 1. Set up

- Work on a branch, not `main`: `git switch -c issue/SLUG` (or a worktree).
- Find the previous issue: newest `content/reports/*.json` by `publishedAt`. Next
  `issueNumber` = previous + 1. `publishedAt` = today (YYYY-MM-DD).
- Read the previous `content/issues/<prev>.mjs` end to end — it is the template for structure,
  tone and length of every page. `scripts/pdf/render.mjs` lists the block types.

## 2. Research the month (WebSearch, run searches in parallel)

Cover at least: US GDP / jobs / CPI / Fed; euro area (HICP flash, ECB); UK (CPI, BoE); Japan;
China (activity, trade); India (GDP, CPI, RBI); Gulf / oil & OPEC+; Africa (SARB, Nigeria);
Latin America (Brazil, Mexico); APAC central banks (RBA, BoK); S&P 500 / Nasdaq / Dow monthly
returns; Treasury yields; dollar index & majors; Brent; gold; bitcoin & ETF flows; the month's
AI story; climate/trade; one company and one country worth a spotlight. Note the URL for every
figure you keep. Drop anything you can't source.

## 3. Write the content

1. `cp content/issues/<prev>.mjs content/issues/SLUG.mjs` and rewrite every page for the new
   month (cover lines, editor's letter, regions, markets, dashboard, spotlights, charts,
   infographic, explainer, vocabulary, lighter side, history/month ahead/diary, sources).
2. `cp content/reports/<prev>.json content/reports/SLUG.json` and update: `slug`,
   `issueNumber`, `month`, `publishedAt`, `title`, `standfirst`, `tags`, `editorsNote`,
   12 `indicators`, 6 `highlights`, `charts` (`growthForecast`, `growthVsInflation`,
   `activityIndex` + `activityTitle`, `policy`), `countrySnapshot`, `sources`. **Delete the old
   `pdf` and `pageCount`** — the build fills them in.

## 4. Build and check the PDF

```bash
npm run pdfs -- SLUG
```

The build refuses any page whose text overflows — shorten that page and rerun. Then render
contact sheets (e.g. pypdfium2 → 4 pages per PNG) and **look at every page**: no clipped text,
no empty boxes, charts match the numbers, page references in the diary/vocabulary are right.

## 5. Publish

```bash
npm run publish-report -- SLUG --dry-run   # validate + PDF page count + next build
npm run publish-report -- SLUG             # …then commit, push to main, wait until live
```

`publish-report` validates the JSON (slug, unique issue number, sources, ≥35 pages), builds the
site, commits only this issue's three files, pushes `HEAD:main` (Vercel deploys production from
`main`) and polls `/reports/SLUG` and the PDF on the live site until both return 200. If it says
`origin/main` has moved, `git pull --rebase origin main` and run it again.

## 6. Confirm and report

Open `https://the-financial-frontier-h9aw.vercel.app/reports/SLUG` in the browser and check the
homepage shows the new issue as the feature. Tell the user the title, page count, the live URLs,
and anything you left out or gave as a range because sources disagreed.
