import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const page = await context.newPage();

for (const [label, url] of [
  ["live", "https://abderrazzak-portfolio.vercel.app/"],
  ["clone", "http://localhost:3000/"],
]) {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);
  await page.evaluate(() => (document.documentElement.style.scrollBehavior = "auto"));
  const spy = {};
  for (const id of ["experience", "projects", "writing", "about"]) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + 80);
    }, id);
    await page.waitForTimeout(600);
    spy[id] = await page.evaluate(() => ({
      y: Math.round(window.scrollY),
      active: document.querySelector(".nav a.active")?.getAttribute("href") ?? null,
    }));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.hover("#experience ol > li:first-child");
  await page.waitForTimeout(500);
  const rowOpacity = await page.evaluate(() =>
    [...document.querySelectorAll("#experience ol > li > div")].map((el) => getComputedStyle(el).opacity),
  );
  const projectsRowOpacity = await page.evaluate(() => {
    const rows = document.querySelectorAll("#projects ul > li > div");
    return [...rows].map((el) => getComputedStyle(el).opacity);
  });
  // hover a project row
  await page.evaluate(() => {
    const el = document.querySelector("#projects");
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
  });
  await page.waitForTimeout(200);
  await page.hover("#projects ul > li:first-child");
  await page.waitForTimeout(500);
  const projectsHoverOpacity = await page.evaluate(() =>
    [...document.querySelectorAll("#projects ul > li > div")].map((el) => getComputedStyle(el).opacity),
  );
  // external link hover arrow transform
  await page.hover("#projects ul > li:first-child h3 a");
  await page.waitForTimeout(400);
  const arrow = await page.evaluate(() => {
    const svg = document.querySelector("#projects ul > li:first-child h3 a svg");
    const st = getComputedStyle(svg);
    return { transform: st.transform, transition: st.transitionDuration };
  });
  console.log(label, JSON.stringify({ spy, expRowOpacity: rowOpacity, projectsRowOpacity, projectsHoverOpacity, arrow }, null, 2));
}

await browser.close();
