import { chromium } from "playwright";
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const page = await context.newPage();
const logs = [];
page.on("console", (m) => logs.push(`${m.type()}: ${m.text()}`));
page.on("pageerror", (e) => logs.push(`pageerror: ${e.message}`));
await page.goto("https://abderrazzak-portfolio.vercel.app/", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1000);
const info = await page.evaluate(() => {
  const nav = document.querySelector(".nav");
  const a = nav?.querySelector("a[href]");
  const keys = a ? Object.keys(a).filter((k) => k.startsWith("__react")) : [];
  return {
    nav: !!nav,
    navClass: nav?.className,
    links: [...(nav?.querySelectorAll("a") ?? [])].map((x) => ({ href: x.getAttribute("href"), cls: x.className })),
    reactKeys: keys,
    sections: [...document.querySelectorAll("main section")].map((s) => ({ id: s.id, top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight })),
    hydrated: !!document.querySelector("next-route-announcer"),
  };
});
// click nav link and wait
await page.click('.nav a[href="#experience"]');
await page.waitForTimeout(2500);
const afterClick = await page.evaluate(() => ({
  y: scrollY,
  hash: location.hash,
  active: document.querySelector(".nav a.active")?.getAttribute("href") ?? null,
  classes: [...document.querySelectorAll(".nav a")].map((x) => x.className),
}));
// own IO
const ownIO = await page.evaluate(async () => {
  return await new Promise((resolve) => {
    const events = [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => events.push([e.target.id, e.isIntersecting]));
      resolve(events);
    }, { rootMargin: "0% 0% -70% 0%", threshold: 0 });
    document.querySelectorAll("main section").forEach((s) => io.observe(s));
    setTimeout(() => resolve(events), 800);
  });
});
console.log(JSON.stringify({ info, afterClick, ownIO, logs: logs.slice(0, 20) }, null, 2));
await browser.close();
