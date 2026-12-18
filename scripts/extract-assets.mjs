import fs from "node:fs";

function extract(file) {
  const html = fs.readFileSync(file, "utf8");
  const urls = new Set();
  for (const m of html.matchAll(/(?:src|href|srcSet|content)="([^"]+)"/g)) {
    const v = m[1];
    for (const part of v.split(",")) {
      let u = part.trim().split(" ")[0];
      if (u.startsWith("/_next/image?url=")) {
        const q = new URLSearchParams(u.split("?")[1]);
        u = q.get("url");
      }
      if (u && (u.startsWith("/images/") || u.startsWith("/favicon/") || u.startsWith("/resume") || u.startsWith("/og") || u.startsWith("/_next/static/media/"))) {
        urls.add(u);
      }
    }
  }
  return [...urls].sort();
}

const main = extract("docs/research/live.html");
const archive = extract("docs/research/archive.html");
console.log("MAIN ASSETS", main.length);
console.log(main.join("\n"));
console.log("\nARCHIVE ASSETS", archive.length);
console.log(archive.join("\n"));

const css = fs.readFileSync("docs/research/live.css", "utf8");
const cssUrls = new Set();
for (const m of css.matchAll(/url\(([^)]+)\)/g)) cssUrls.add(m[1].replace(/["']/g, ""));
console.log("\nCSS URLS");
console.log([...cssUrls].join("\n"));

const ahtml = fs.readFileSync("docs/research/archive.html", "utf8");
const body = ahtml.match(/<body[\s\S]*<\/body>/)?.[0] ?? "";
console.log("\nARCHIVE BODY LENGTH", body.length);
const text = ahtml.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, "\n").replace(/\n\s*\n/g, "\n").trim();
console.log("\nARCHIVE TEXT\n" + text);
