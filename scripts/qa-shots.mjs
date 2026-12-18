import { chromium } from "playwright";
import fs from "node:fs";

const outDir = "docs/design-references";
fs.mkdirSync(outDir, { recursive: true });

const targets = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch();
const results = {};

for (const target of targets) {
  const context = await browser.newContext({
    viewport: { width: target.width, height: target.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(`PAGEERROR: ${err.message}`));

  for (const [label, url] of [
    ["live", "https://abderrazzak-portfolio.vercel.app/"],
    ["clone", "http://localhost:3000/"],
  ]) {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(1200);
    // scroll through to trigger lazy load + animations
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(600);
    const data = await page.evaluate(() => {
      const pick = (sel) =>
        [...document.querySelectorAll(sel)].map((el) => {
          const r = el.getBoundingClientRect();
          return {
            text: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120),
            rect: [Math.round(r.x), Math.round(r.y + window.scrollY), Math.round(r.width), Math.round(r.height)],
          };
        });
      return {
        title: document.title,
        scrollHeight: document.documentElement.scrollHeight,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        h1: pick("h1"),
        h2: pick("h2"),
        h3: pick("h3"),
        imgs: [...document.images].map((i) => ({
          alt: i.alt,
          loaded: i.complete && i.naturalWidth > 0,
          nw: i.naturalWidth,
          rect: (() => { const r = i.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y + window.scrollY), Math.round(r.width), Math.round(r.height)]; })(),
        })),
        links: [...document.querySelectorAll("a")].map((a) => ({
          text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60),
          href: a.getAttribute("href"),
          cls: a.className,
          aria: a.getAttribute("aria-label"),
        })),
        font: getComputedStyle(document.body).fontFamily,
        bodyBg: getComputedStyle(document.body).backgroundColor,
        bodyColor: getComputedStyle(document.body).color,
      };
    });
    results[`${target.name}-${label}`] = data;
    await page.screenshot({ path: `${outDir}/${label}-${target.name}.png`, fullPage: true });

    // archive
    await page.goto(
      label === "live" ? "https://abderrazzak-portfolio.vercel.app/archive" : "http://localhost:3000/archive",
      { waitUntil: "networkidle", timeout: 60000 },
    );
    await page.waitForTimeout(800);
    const archive = await page.evaluate(() => ({
      title: document.title,
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      rows: document.querySelectorAll("tbody tr").length,
      firstRow: document.querySelector("tbody tr")?.innerText,
      lastRow: [...document.querySelectorAll("tbody tr")].pop()?.innerText,
      h1: document.querySelector("h1")?.innerText,
      header: document.querySelector("thead")?.innerText,
    }));
    results[`${target.name}-${label}-archive`] = archive;
    await page.screenshot({ path: `${outDir}/${label}-${target.name}-archive.png`, fullPage: false });
  }
  results[`${target.name}-errors`] = errors;
  await context.close();
}

await browser.close();
fs.writeFileSync("docs/research/qa-results.json", JSON.stringify(results, null, 2));
for (const target of targets) {
  for (const label of ["live", "clone"]) {
    const d = results[`${target.name}-${label}`];
    const a = results[`${target.name}-${label}-archive`];
    console.log(`\n== ${target.name} ${label} ==`);
    console.log("title:", d.title, "| scrollH:", d.scrollHeight, "scrollW:", d.scrollWidth, "vw:", d.innerWidth);
    console.log("h1:", JSON.stringify(d.h1), "\nh2:", JSON.stringify(d.h2).slice(0, 400));
    console.log("imgs unloaded:", d.imgs.filter((i) => !i.loaded).length, "of", d.imgs.length);
    console.log("font:", d.font, "bg:", d.bodyBg, "color:", d.bodyColor);
    console.log("archive:", JSON.stringify(a).slice(0, 500));
  }
}

