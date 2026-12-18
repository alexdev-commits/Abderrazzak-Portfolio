import { chromium } from "playwright";
import fs from "node:fs";

const outDir = "docs/design-references";
const browser = await chromium.launch();
const results = {};

async function run(viewport, reducedMotion) {
  const context = await browser.newContext({ viewport, reducedMotion });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
  page.on("pageerror", (err) => errors.push(`PAGEERROR: ${err.message}`));

  for (const [label, url] of [
    ["live", "https://abderrazzak-portfolio.vercel.app/"],
    ["clone", "http://localhost:3000/"],
  ]) {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(900);
    const key = `${viewport.width}-${reducedMotion}-${label}`;
    const d = {};
    d.afterLoad = await page.evaluate(() => {
      const wrap = document.querySelector(".font-sans");
      const main = document.querySelector("main");
      const header = document.querySelector("header");
      const firstP = document.querySelector("section p");
      return {
        wrapperFont: wrap ? getComputedStyle(wrap).fontFamily : null,
        headerOpacity: header ? getComputedStyle(header).opacity : null,
        mainOpacity: main ? getComputedStyle(main).opacity : null,
        firstPOpacity: firstP ? getComputedStyle(firstP).opacity : null,
        firstPTransform: firstP ? getComputedStyle(firstP).transform : null,
        firstPFilter: firstP ? getComputedStyle(firstP).filter : null,
        rootStyle: document.querySelector("body > div > div")?.getAttribute("style"),
        activeNav: document.querySelector(".nav a.active")?.getAttribute("href") ?? null,
        navLinks: [...document.querySelectorAll(".nav a")].map((a) => ({ href: a.getAttribute("href"), cls: a.className })),
      };
    });

    if (viewport.width >= 1024) {
      // scroll spy checks
      d.scrollSpy = {};
      for (const id of ["experience", "projects", "writing", "about"]) {
        await page.evaluate((id) => {
          const el = document.getElementById(id);
          window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 80);
        }, id);
        await page.waitForTimeout(500);
        d.scrollSpy[id] = await page.evaluate(() => document.querySelector(".nav a.active")?.getAttribute("href") ?? null);
      }
      // spotlight
      await page.mouse.move(700, 400);
      await page.waitForTimeout(150);
      d.spotlight = await page.evaluate(() => {
        const el = document.querySelector(".group\\/spotlight > div");
        return el ? el.getAttribute("style") : null;
      });
      // hover row
      await page.evaluate(() => {
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(400);
      await page.hover("#experience ol > li:first-child");
      await page.waitForTimeout(450);
      d.hover = await page.evaluate(() => {
        const items = [...document.querySelectorAll("#experience ol > li")];
        const firstOverlay = document.querySelector("#experience ol > li:first-child .group > div");
        const overlayStyle = firstOverlay ? getComputedStyle(firstOverlay) : null;
        const navIndicator = document.querySelector(".nav a.active .nav-indicator");
        return {
          opacities: items.map((li) => getComputedStyle(li).opacity),
          overlayBg: overlayStyle ? overlayStyle.backgroundColor : null,
          overlayShadow: overlayStyle ? overlayStyle.boxShadow : null,
          navIndicatorWidth: navIndicator ? getComputedStyle(navIndicator).width : null,
        };
      });
      await page.screenshot({ path: `${outDir}/${label}-desktop-hover.png`, fullPage: false });
      // nav hover
      await page.hover(".nav a:nth-of-type(1)");
      await page.waitForTimeout(200);
      await page.hover(".nav li:nth-child(2) a");
      await page.waitForTimeout(450);
      d.navHover = await page.evaluate(() => {
        const a = document.querySelector(".nav li:nth-child(2) a");
        const indicator = a?.querySelector(".nav-indicator");
        const text = a?.querySelector(".nav-text");
        return {
          indicatorWidth: indicator ? getComputedStyle(indicator).width : null,
          indicatorBg: indicator ? getComputedStyle(indicator).backgroundColor : null,
          textColor: text ? getComputedStyle(text).color : null,
        };
      });
      await page.screenshot({ path: `${outDir}/${label}-desktop-nav-hover.png`, fullPage: false });
    }

    // tardis modal
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(400);
    await page.click('button:has-text("Click to time travel")');
    await page.waitForTimeout(700);
    d.modal = await page.evaluate(() => {
      const overlay = document.querySelector(".DialogOverlay");
      const content = document.querySelector(".DialogContent");
      const title = document.querySelector(".DialogContent h2");
      if (!content) return { present: false, html: document.body.innerHTML.includes("Go back in time") };
      return {
        present: true,
        overlayClass: overlay?.className,
        overlayParentClass: overlay?.parentElement?.className,
        contentClass: content.className,
        title: title?.textContent,
        titleClass: title?.className,
        role: content.getAttribute("role"),
        links: [...content.querySelectorAll("ul a")].map((a) => ({ href: a.getAttribute("href"), label: a.getAttribute("aria-label"), cls: a.className })),
        credit: content.querySelector("a:last-of-type")?.outerHTML,
        closeBtn: content.querySelector("button")?.outerHTML,
        portalChildren: [...(overlay?.parentElement?.children ?? [])].map((c) => c.tagName + "." + c.className),
      };
    });
    d.afterModalOpen = await page.evaluate(() => ({
      bodyOverflow: getComputedStyle(document.body).overflow,
      scrollHeight: document.documentElement.scrollHeight,
    }));
    await page.screenshot({ path: `${outDir}/${label}-${viewport.width}-tardis.png`, fullPage: false });

    if (d.modal.present) {
      // hover a version
      const card = page.locator(".DialogContent ul li a").nth(2);
      await card.hover({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${outDir}/${label}-${viewport.width}-tardis-hover.png`, fullPage: false });
      // close via escape
      await page.keyboard.press("Escape");
      await page.waitForTimeout(1500);
      d.modalClosed = await page.evaluate(() => !document.querySelector(".DialogContent"));
      // reopen and close via button
      await page.click('button:has-text("Click to time travel")');
      await page.waitForTimeout(700);
      await page.click('.DialogContent button[aria-label="Close"]');
      await page.waitForTimeout(1500);
      d.modalClosedByButton = await page.evaluate(() => !document.querySelector(".DialogContent"));
      d.focusAfterClose = await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 40));
      d.afterClose = await page.evaluate(() => ({ bodyOverflow: getComputedStyle(document.body).overflow }));
    }

    // animation check with normal motion: scroll to projects and sample
    if (!reducedMotion) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      d.motion = await page.evaluate(() => {
        const header = document.querySelector("header");
        const firstP = document.querySelector("section p");
        const footer = document.querySelector("footer");
        return {
          headerOpacity: getComputedStyle(header).opacity,
          firstPOpacity: getComputedStyle(firstP).opacity,
          firstPTransform: getComputedStyle(firstP).transform,
          firstPFilter: getComputedStyle(firstP).filter,
          footerOpacity: getComputedStyle(footer).opacity,
          firstPStyle: firstP?.getAttribute("style"),
        };
      });
    }
    results[key] = d;
  }
  results[`${viewport.width}-${reducedMotion}-errors`] = errors;
  await context.close();
}

await run({ width: 1440, height: 900 }, "no-preference");
await run({ width: 1440, height: 900 }, "reduce");
await run({ width: 390, height: 844 }, "no-preference");

await browser.close();
fs.writeFileSync("docs/research/qa-interactions.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2).slice(0, 14000));

