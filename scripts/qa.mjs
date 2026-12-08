import { chromium } from "/opt/freecode-tools/node_modules/playwright/index.mjs";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.QA_URL ?? "http://127.0.0.1:3000/";
const OUT = "test-results";
mkdirSync(OUT, { recursive: true });

const sizes = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1280", width: 1280, height: 800 },
  { name: "1024", width: 1024, height: 768 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
  { name: "320", width: 320, height: 700 },
];

const report = { url: BASE, sizes: {}, checks: [], console: [] };
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/chromium-headless-shell" });

async function audit(page, label) {
  return page.evaluate((name) => {
    const box = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        h: Math.round(r.height),
        bottom: Math.round(r.bottom),
      };
    };
    const overflow = document.documentElement.scrollWidth - window.innerWidth;
    const all = [...document.querySelectorAll("a[href^='#']")];
    const dead = all
      .map((a) => a.getAttribute("href"))
      .filter((href) => href && href !== "#" && !document.querySelector(href));
    const imgs = [...document.images].map((img) => ({
      src: img.getAttribute("src"),
      ok: img.complete && img.naturalWidth > 0,
      w: img.naturalWidth,
    }));
    const smallTargets = [...document.querySelectorAll("a, button")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.height < 44 && !el.closest("p");
      })
      .map((el) => ({
        text: (el.textContent || "").trim().slice(0, 40),
        h: Math.round(el.getBoundingClientRect().height),
      }));
    return {
      name,
      overflow,
      h1: document.querySelectorAll("h1").length,
      h2: [...document.querySelectorAll("h2")].map((h) => h.textContent?.trim()),
      hero: box(".hero"),
      h1box: box("#hero-title"),
      subhead: box(".subhead"),
      primary: box(".hero-actions .btn-primary"),
      preview: box(".preview"),
      trail: box("#trail"),
      studio: box("#studio"),
      close: box("#start"),
      footer: box(".site-footer"),
      deadAnchors: [...new Set(dead)],
      images: imgs,
      smallTargets,
      bodyText: document.body.innerText.slice(0, 1200),
    };
  }, label);
}

for (const size of sizes) {
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") report.console.push(`${size.name}: ${m.text()}`);
  });
  page.on("pageerror", (e) => report.console.push(`${size.name}: ${e.message}`));
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  const data = await audit(page, size.name);
  report.sizes[size.name] = data;
  await page.screenshot({ path: `${OUT}/${size.name}-top.png` });

  if (size.name === "1280") {
    const fold =
      data.h1box && data.subhead && data.primary
        ? data.h1box.y >= 0 &&
          data.subhead.bottom <= 800 &&
          data.primary.bottom <= 800
        : false;
    report.checks.push({
      name: "hero fold at 1280x800",
      pass: fold,
      detail: { h1: data.h1box, subhead: data.subhead, primary: data.primary },
    });
  }

  if (size.name === "390") {
    await page.getByRole("button", { name: "Open menu" }).click();
    const open = await page.locator("#mobile-nav").isVisible();
    const count = await page.locator("#mobile-nav a").count();
    await page.screenshot({ path: `${OUT}/390-menu.png` });
    await page.keyboard.press("Escape");
    const closed = !(await page.locator("#mobile-nav").isVisible().catch(() => false));
    report.checks.push({ name: "mobile menu opens", pass: open, detail: { count } });
    report.checks.push({ name: "mobile menu closes on Escape", pass: closed });
  }

  if (size.name === "1024") {
    await page.getByRole("link", { name: "See how it works" }).first().click();
    await page.waitForTimeout(700);
    const near = await page.evaluate(() => {
      const el = document.querySelector("#trail");
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return Math.abs(r.top) < 80;
    });
    report.checks.push({ name: "how it works anchors to the trail", pass: near });
  }

  if (size.name === "1440") {
    await page.screenshot({ path: `${OUT}/1440-full.png`, fullPage: true });
    const trail = await page.locator("#trail").boundingBox();
    if (trail) {
      for (const [label, fraction] of [
        ["trail-15", 0.15],
        ["trail-45", 0.45],
        ["trail-75", 0.75],
        ["trail-95", 0.95],
      ]) {
        await page.evaluate(
          ([top, h, f]) => window.scrollTo(0, top + h * f),
          [trail.y, trail.height, fraction],
        );
        await page.waitForTimeout(650);
        await page.screenshot({ path: `${OUT}/1440-${label}.png` });
      }
    }
    await page.evaluate(() => {
      document.querySelector("#studio")?.scrollIntoView({ block: "start" });
    });
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/1440-studio.png` });
    await page.evaluate(() => {
      document.querySelector("#start")?.scrollIntoView({ block: "center" });
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/1440-close.png` });
  }
  await context.close();
}

// Reduced motion pass.
const rmContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const rmPage = await rmContext.newPage();
await rmPage.goto(BASE, { waitUntil: "networkidle" });
await rmPage.waitForTimeout(900);
const trail = await rmPage.locator("#trail").boundingBox();
if (trail) {
  await rmPage.evaluate(
    ([top, h]) => window.scrollTo(0, top + h * 0.45),
    [trail.y, trail.height],
  );
  await rmPage.waitForTimeout(700);
}
await rmPage.screenshot({ path: `${OUT}/1440-reduced-trail.png` });
const rmVisible = await rmPage.locator(".hrh-bio").isVisible();
report.checks.push({ name: "reduced motion keeps content visible", pass: rmVisible });
await rmContext.close();

// Copy and structure audit.
const auditContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const auditPage = await auditContext.newPage();
await auditPage.goto(BASE, { waitUntil: "networkidle" });
const text = await auditPage.locator("body").innerText();
const required = [
  "Get paid without chasing invoices",
  "EmberAI sends your invoices, reminds clients when they come due and marks them paid.",
  "The whole billing workflow, in one place.",
  "INV-0142",
  "Costa Design Studio",
  "$2,480.00",
  "Due Dec 15",
  "Brand identity, phase 2",
  "$1,800.00",
  "Icon set, 24 glyphs",
  "$560.00",
  "Print handoff files",
  "$120.00",
  "Sent to billing@costastudio.com",
  "Reminder sent, 7 days before due date",
  "Paid in full, marked paid automatically",
  "Free to start",
  "Invoicing, on autopilot",
];
report.checks.push({
  name: "verbatim copy present",
  pass: required.every((line) => text.includes(line)),
  detail: required.filter((line) => !text.includes(line)),
});
report.checks.push({
  name: "one h1",
  pass: (await auditPage.locator("h1").count()) === 1,
});
report.checks.push({
  name: "no emoji labels",
  pass: !/[\u{1F300}-\u{1FAFF}]/u.test(text),
});
await auditContext.close();

await browser.close();
report.summary = {
  failures: report.checks.filter((c) => !c.pass),
  consoleErrors: report.console,
};
writeFileSync(`${OUT}/qa.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.summary, null, 2));
for (const [name, d] of Object.entries(report.sizes)) {
  console.log(
    name,
    "overflow=" + d.overflow,
    "h1=" + d.h1,
    "imgsOk=" + d.images.filter((i) => i.ok).length + "/" + d.images.length,
    "deadAnchors=" + JSON.stringify(d.deadAnchors),
    "small=" + JSON.stringify(d.smallTargets.slice(0, 6)),
  );
}
