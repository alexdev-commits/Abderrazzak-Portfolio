import fs from "node:fs";
import path from "node:path";

const BASE = "https://AbderrazzakElkhatabi.com";
const files = [
  "/favicon/android-chrome-192x192.png",
  "/favicon/android-chrome-512x512.png",
  "/favicon/apple-touch-icon.png",
  "/favicon/favicon-16x16.png",
  "/favicon/favicon-32x32.png",
  "/favicon/site.webmanifest",
  "/favicon/favicon.ico",
  "/favicon/mstile-150x150.png",
  "/favicon/safari-pinned-tab.svg",
  "/favicon/browserconfig.xml",
  "/images/koroks/Elma.png",
  "/images/projects/course-card.png",
  "/images/projects/halcyon.png",
  "/images/projects/spotify-profile.png",
  "/images/projects/v4.png",
  "/images/tardis/rotate.gif",
  "/images/writing/a11y.png",
  "/images/writing/ai-parade.png",
  "/images/writing/algolia-search.jpeg",
  "/images/writing/headless.jpeg",
  "/images/old/v1.png",
  "/images/old/v2.png",
  "/images/old/v3.png",
  "/images/old/v4.png",
  "/resume.pdf",
  "/og.png",
  "/_next/static/media/579e0f95cacfae57-s.p.woff2",
  "/_next/static/media/730e8169368baf37-s.p.woff2",
  "/_next/static/media/828a494e04a45cbd-s.p.woff2",
  "/_next/static/media/84d3493a9fd22f1c-s.p.woff2",
  "/_next/static/media/d593a8df799d4ab1-s.p.woff2",
  "/_next/static/media/d90f295d0c348006-s.p.woff2",
  "/_next/static/media/dc792b508e6f91c7-s.p.woff2",
  "/_next/static/media/f1f0c35b32161446-s.p.woff2",
  "/_next/static/media/fcb100c7607696fd-s.p.woff2",
];

const results = [];
for (let i = 0; i < files.length; i += 4) {
  const batch = files.slice(i, i + 4);
  await Promise.all(
    batch.map(async (f) => {
      const dest = path.join("public", f);
      try {
        const res = await fetch(BASE + f, { headers: { "User-Agent": "Mozilla/5.0" } });
        if (!res.ok) {
          results.push(`MISS ${res.status} ${f}`);
          return;
        }
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        const buf = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(dest, buf);
        results.push(`OK ${buf.length} ${f}`);
      } catch (err) {
        results.push(`ERR ${f} ${err.message}`);
      }
    }),
  );
}
console.log(results.join("\n"));
