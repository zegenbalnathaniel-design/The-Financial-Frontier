#!/usr/bin/env node
// Publishes one monthly report to The Financial Frontier, end to end.
//
//   npm run publish-report -- 2026-12             # check → PDF → build → commit → push → verify live
//   npm run publish-report -- 2026-12 --dry-run   # everything except commit/push/verify
//   npm run publish-report -- 2026-12 --skip-pdf  # reuse the PDF already built for this issue
//   npm run publish-report -- 2026-12 --no-verify # don't wait for the live site
//
// It expects the content to exist already (see ADDING-A-REPORT.md):
//   content/reports/YYYY-MM.json   — the site's data for the issue
//   content/issues/YYYY-MM.mjs     — the full 35+ page PDF edition
//
// Pushing to main is what publishes: Vercel builds and deploys the production site from it.
// Set FF_SITE_URL to verify against a different deployment.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = resolve(new URL("..", import.meta.url).pathname);
const SITE = (process.env.FF_SITE_URL ?? "https://the-financial-frontier-h9aw.vercel.app").replace(/\/$/, "");
const MIN_PAGES = 35;

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
const flag = (f) => args.includes(f);
const DRY = flag("--dry-run"), SKIP_PDF = flag("--skip-pdf"), SKIP_BUILD = flag("--skip-build"), NO_VERIFY = flag("--no-verify");

const c = { dim: "\x1b[2m", red: "\x1b[31m", green: "\x1b[32m", gold: "\x1b[33m", bold: "\x1b[1m", off: "\x1b[0m" };
const step = (n, msg) => console.log(`\n${c.bold}${c.gold}[${n}]${c.off} ${c.bold}${msg}${c.off}`);
const ok = (msg) => console.log(`  ${c.green}✓${c.off} ${msg}`);
const warn = (msg) => console.log(`  ${c.gold}!${c.off} ${msg}`);
const die = (msg) => { console.error(`\n${c.red}✗ ${msg}${c.off}\n`); process.exit(1); };
const run = (cmd, argv, opts = {}) => execFileSync(cmd, argv, { cwd: ROOT, stdio: "inherit", ...opts });
const out = (cmd, argv) => execFileSync(cmd, argv, { cwd: ROOT, encoding: "utf8" }).trim();
// On macOS, use the keychain directly — some setups have a broken helper earlier in the chain.
const git = (argv, opts) => (process.platform === "darwin"
  ? run("git", ["-c", "credential.helper=", "-c", "credential.helper=osxkeychain", ...argv], opts)
  : run("git", argv, opts));

if (!slug || !/^\d{4}-(0[1-9]|1[0-2])$/.test(slug)) {
  die("Usage: npm run publish-report -- YYYY-MM [--dry-run] [--skip-pdf] [--skip-build] [--no-verify]");
}

const jsonPath = join(ROOT, "content/reports", `${slug}.json`);
const issuePath = join(ROOT, "content/issues", `${slug}.mjs`);
const readReport = () => JSON.parse(readFileSync(jsonPath, "utf8"));

// ── 1. Validate the content ──────────────────────────────────────────────────────────────
step(1, `Checking content for ${slug}`);
if (!existsSync(jsonPath)) die(`Missing content/reports/${slug}.json — copy last month's and edit it.`);
if (!existsSync(issuePath)) die(`Missing content/issues/${slug}.mjs — every issue needs the full ${MIN_PAGES}+ page edition.`);

let report;
try { report = readReport(); } catch (e) { die(`content/reports/${slug}.json is not valid JSON: ${e.message}`); }

const problems = [];
const need = (cond, msg) => { if (!cond) problems.push(msg); };
need(report.slug === slug, `slug is "${report.slug}", expected "${slug}"`);
need(Number.isInteger(report.issueNumber) && report.issueNumber > 0, "issueNumber must be a positive integer");
need(typeof report.month === "string" && /\d{4}$/.test(report.month), `month should look like "November 2026"`);
need(/^\d{4}-\d{2}-\d{2}$/.test(report.publishedAt ?? "") && !isNaN(Date.parse(report.publishedAt)), "publishedAt must be YYYY-MM-DD");
need(report.publishedAt >= `${slug}-01`, "publishedAt is before the month the issue covers");
for (const k of ["title", "standfirst"]) need(typeof report[k] === "string" && report[k].trim(), `${k} is empty`);
need(Array.isArray(report.tags) && report.tags.length > 0, "add at least one tag");
need(report.indicators?.length >= 4, "add at least 4 indicators");
need(report.highlights?.length >= 3, "add at least 3 highlights");
need(report.sources?.length >= 3, "list at least 3 sources");
for (const s of report.sources ?? []) need(/^https:\/\//.test(s.url ?? ""), `source "${s.name}" needs an https URL`);
need(report.charts && typeof report.charts === "object", "charts block is missing");

// Issue numbers must be unique and the newest issue should be the next number.
const others = readdirSync(join(ROOT, "content/reports"))
  .filter((f) => f.endsWith(".json") && f !== `${slug}.json`)
  .map((f) => JSON.parse(readFileSync(join(ROOT, "content/reports", f), "utf8")));
const clash = others.find((r) => r.issueNumber === report.issueNumber);
need(!clash, `issueNumber ${report.issueNumber} is already used by ${clash?.slug}`);
const maxOther = Math.max(0, ...others.map((r) => r.issueNumber));
if (report.issueNumber !== maxOther + 1) warn(`issueNumber is ${report.issueNumber}; the last published issue is ${maxOther}`);
const newest = others.reduce((a, r) => (r.publishedAt > a ? r.publishedAt : a), "");
if (report.publishedAt <= newest) warn(`publishedAt ${report.publishedAt} is not after the newest issue (${newest}) — it won't be the homepage feature`);

if (problems.length) die(`Fix these in content/reports/${slug}.json:\n  - ${problems.join("\n  - ")}`);
ok(`Issue No. ${String(report.issueNumber).padStart(2, "0")} · ${report.month} · “${report.title}”`);
ok(`${report.indicators.length} indicators, ${report.highlights.length} highlights, ${report.sources.length} sources`);

// ── 2. PDF edition ──────────────────────────────────────────────────────────────────────
step(2, "Building the PDF edition");
if (SKIP_PDF) warn("--skip-pdf: using the PDF already referenced in the JSON");
else run("node", ["scripts/build-report-pdfs.mjs", slug]);
report = readReport();
const pdfRel = report.pdf?.screen;
if (!pdfRel) die("The report JSON has no pdf.screen — the PDF build didn't finish.");
const pdfAbs = join(ROOT, "public", pdfRel);
if (!existsSync(pdfAbs)) die(`PDF not found at public${pdfRel}`);
if ((report.pageCount ?? 0) < MIN_PAGES) die(`The PDF is ${report.pageCount} pages — every issue must be at least ${MIN_PAGES}.`);
ok(`public${pdfRel} · ${report.pageCount} pages · ${(statSync(pdfAbs).size / 1e6).toFixed(1)} MB`);

// ── 3. Production build ─────────────────────────────────────────────────────────────────
step(3, "Building the site (next build)");
if (SKIP_BUILD) warn("--skip-build: not building");
else {
  try { run("npx", ["next", "build"]); } catch { die("next build failed — fix the errors above before publishing."); }
  ok("Site builds");
}

if (DRY) {
  console.log(`\n${c.green}${c.bold}Dry run complete.${c.off} Nothing was committed or pushed.\n`);
  process.exit(0);
}

// ── 4. Commit ───────────────────────────────────────────────────────────────────────────
step(4, "Committing");
const files = [`content/reports/${slug}.json`, `content/issues/${slug}.mjs`, `public${pdfRel}`];
run("git", ["add", "--", ...files]);
const staged = out("git", ["diff", "--cached", "--name-only"]);
if (!staged) warn("Nothing new to commit — the issue is already committed.");
else {
  const msg = `Publish ${report.month} report — Issue ${String(report.issueNumber).padStart(2, "0")}: ${report.title}\n\n` +
    `${report.pageCount}-page PDF edition plus the site data for ${report.month}.`;
  run("git", ["commit", "-m", msg]);
  ok(`Committed ${staged.split("\n").length} file(s)`);
}

// ── 5. Push to main (this is what publishes) ────────────────────────────────────────────
step(5, "Pushing to main");
git(["fetch", "origin", "main"]);
try { out("git", ["merge-base", "--is-ancestor", "origin/main", "HEAD"]); }
catch { die("origin/main has commits this branch doesn't. Run `git pull --rebase origin main`, then publish again."); }
git(["push", "origin", "HEAD:main"]);
const sha = out("git", ["rev-parse", "--short", "HEAD"]);
ok(`main is now ${sha} — Vercel is deploying`);

// ── 6. Verify the live site ─────────────────────────────────────────────────────────────
if (NO_VERIFY) process.exit(0);
step(6, `Waiting for ${SITE}`);
const pageUrl = `${SITE}/reports/${slug}`, pdfUrl = `${SITE}${pdfRel}`;
const deadline = Date.now() + 10 * 60 * 1000;
const status = async (u) => { try { return (await fetch(u, { method: "HEAD", cache: "no-store" })).status; } catch { return 0; } };
for (;;) {
  const [a, b] = await Promise.all([status(pageUrl), status(pdfUrl)]);
  if (a === 200 && b === 200) break;
  if (Date.now() > deadline) die(`Still not live after 10 minutes (page ${a}, pdf ${b}). Check the Vercel dashboard.`);
  process.stdout.write(`  ${c.dim}page ${a || "…"} · pdf ${b || "…"} — retrying in 20s${c.off}\n`);
  await new Promise((r) => setTimeout(r, 20000));
}
ok(pageUrl);
ok(pdfUrl);
console.log(`\n${c.green}${c.bold}Published.${c.off} ${report.month} is live on The Financial Frontier.\n`);
