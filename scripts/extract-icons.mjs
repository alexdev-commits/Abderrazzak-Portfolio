import fs from "node:fs";

const s = fs.readFileSync("docs/research/live-js/archive-page.js", "utf8");
const i = s.indexOf("1365:function");
const end = s.indexOf("},4533:function", i);
const m = s.slice(i, end);
const cases = m.split("case").slice(1);
let out = "";
for (const c of cases) {
  const name = c.match(/^\s*"([^"]+)"/)?.[1];
  const paths = [...c.matchAll(/d:\s*"([^"]+)"/g)].map((x) => x[1]);
  const attrs = c.slice(0, c.indexOf("children"));
  out += `\n===== ${name} =====\nATTRS: ${attrs.slice(0, 600)}\n`;
  for (const p of paths) out += `PATH: ${p}\n`;
}
fs.writeFileSync("docs/research/icons-parsed.txt", out);
console.log("names:", cases.map((c) => c.match(/^\s*"([^"]+)"/)?.[1]).join(", "));
console.log(out.slice(0, 3000));
