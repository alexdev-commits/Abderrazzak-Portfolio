import fs from "node:fs";

const html = fs.readFileSync("docs/research/archive.html", "utf8");
const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]);
console.log("SCRIPTS\n" + scripts.join("\n"));
const links = [...html.matchAll(/<link[^>]*href="([^"]+)"[^>]*>/g)].map((m) => m[0]);
console.log("\nLINKS\n" + links.join("\n"));

const start = html.indexOf('<div id="__next">');
const end = html.indexOf('<script id="__NEXT_DATA__"');
const body = html.slice(start, end);
const pretty = body.replace(/></g, ">\n<");
fs.writeFileSync("docs/research/archive.body.html", body);
const lines = pretty.split("\n");
console.log("\nBODY LINES", lines.length);
console.log(lines.slice(0, 110).join("\n"));
