import fs from "node:fs";
const s = fs.readFileSync("docs/research/live-js/index-6ba611d8c7cb61c9.js", "utf8");
for (const needle of ["0% 0% -70% 0%", "isIntersecting", "querySelectorAll(\".nav\")", ".nav", "IntersectionObserver"]) {
  let i = -1;
  let count = 0;
  while ((i = s.indexOf(needle, i + 1)) !== -1 && count < 8) {
    console.log(`\n== ${needle} @ ${i} ==`);
    console.log(s.slice(Math.max(0, i - 700), i + 1400));
    count++;
  }
}
