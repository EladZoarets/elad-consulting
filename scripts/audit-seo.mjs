#!/usr/bin/env node
/**
 * Repeatable SEO checks.
 * Static checks always run.
 * HTTP checks run when AUDIT_BASE_URL is set, for example http://127.0.0.1:3000
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const failures = [];
const notes = [];

function fail(message) {
  failures.push(message);
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry === ".git") continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

const sourceFiles = walk(root).filter((file) => /\.(ts|tsx|js|mjs)$/.test(file) && !file.includes("/docs/"));
const copyFiles = sourceFiles.filter((file) => /\/(lib|app|components)\//.test(file));

for (const file of copyFiles) {
  const text = readFileSync(file, "utf8");
  if (text.includes("—")) fail(`Em dash found in ${file.replace(root, "")}`);
  if (/\bמתזמר|\bתזמור/.test(text)) fail(`Forbidden Hebrew orchestration term in ${file.replace(root, "")}`);
}

const requiredDocs = [
  "docs/seo/initial-audit.md",
  "docs/seo/implementation-plan.md",
  "docs/seo/technical-seo.md",
  "docs/seo/structured-data.md",
  "docs/seo/content-strategy.md",
  "docs/seo/geo-strategy.md",
  "docs/seo/search-intent-mapping.md",
  "docs/seo/external-actions.md",
  "docs/seo/validation-report.md",
];

for (const doc of requiredDocs) {
  try {
    readFileSync(join(root, doc), "utf8");
  } catch {
    fail(`Missing ${doc}`);
  }
}

const siteCopy = readFileSync(join(root, "lib/site-copy.ts"), "utf8");
if (!siteCopy.includes("אלעד זוארץ | מרצה ומומחה להטמעת בינה מלאכותית")) {
  fail("Hebrew homepage identity line is missing");
}
if (!siteCopy.includes("Elad Zoarets | AI Transformation Expert, Speaker and Consultant")) {
  fail("English homepage identity line is missing");
}

async function checkHttp(base) {
  const origin = base.replace(/\/$/, "");
  const paths = [
    "/he",
    "/en",
    "/he/about",
    "/en/about",
    "/he/talks",
    "/he/ai-speaker",
    "/en/agentic-sdlc",
    "/he/perspectives",
    "/he/faq",
    "/he/case-studies/agentic-sdlc",
    "/he/contact?service=talk",
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
  ];

  for (const path of paths) {
    const response = await fetch(`${origin}${path}`, { redirect: "manual" });
    if (path.startsWith("/he/contact")) {
      if (response.status !== 200) fail(`${path} returned ${response.status}`);
      const html = await response.text();
      if (!html.includes('rel="canonical"') || !html.includes("/he/contact")) {
        fail("Contact query URL is missing the clean canonical");
      }
      continue;
    }
    if (response.status !== 200) fail(`${path} returned ${response.status}`);
  }

  const home = await fetch(`${origin}/he`).then((res) => res.text());
  if (!home.includes("אלעד זוארץ")) fail("Hebrew homepage HTML is missing the name");
  if (!home.includes("application/ld+json")) fail("Hebrew homepage is missing JSON-LD");
  if (!home.includes('lang="he"') || !home.includes('dir="rtl"')) fail("Hebrew homepage is missing lang/dir");
  if (!/<h1[\s>]/.test(home)) fail("Hebrew homepage is missing an H1");

  const english = await fetch(`${origin}/en`).then((res) => res.text());
  if (!english.includes('lang="en"') || !english.includes('dir="ltr"')) fail("English homepage is missing lang/dir");

  const robots = await fetch(`${origin}/robots.txt`).then((res) => res.text());
  if (!robots.includes("Sitemap:")) fail("robots.txt is missing the sitemap");
  if (!robots.includes("OAI-SearchBot")) fail("robots.txt does not name OAI-SearchBot");

  const sitemap = await fetch(`${origin}/sitemap.xml`).then((res) => res.text());
  if (!sitemap.includes("/he/ai-speaker")) fail("Sitemap is missing /he/ai-speaker");
  if (sitemap.includes("?service=")) fail("Sitemap includes a query URL");

  const root = await fetch(`${origin}/`, { redirect: "manual", headers: { "user-agent": "Googlebot" } });
  if (![301, 308].includes(root.status)) fail(`Root Googlebot redirect status is ${root.status}`);
  const location = root.headers.get("location") || "";
  if (!location.endsWith("/he") && !location.endsWith("/he/")) fail(`Root Googlebot redirect location is ${location}`);

  notes.push(`HTTP checks ran against ${origin}`);
}

const base = process.env.AUDIT_BASE_URL;
if (base) {
  await checkHttp(base);
} else {
  notes.push("HTTP checks skipped. Set AUDIT_BASE_URL to run them.");
}

if (failures.length) {
  console.error("SEO audit failed:");
  for (const item of failures) console.error(`- ${item}`);
  process.exit(1);
}

console.log("SEO audit passed.");
for (const note of notes) console.log(note);
