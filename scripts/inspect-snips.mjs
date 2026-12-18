import fs from "node:fs";
const s = fs.readFileSync("docs/research/live-js/index-6ba611d8c7cb61c9.js", "utf8");
const show = (label, key, before = 200, after = 400) => {
  const i = s.indexOf(key);
  console.log(`\n--- ${label} @ ${i} ---`);
  if (i >= 0) console.log(s.slice(Math.max(0, i - before), i + after));
};
show("codepen", '"codepen"');
show("tardis img", "/images/old/v1.png", 350, 300);
show("tardis screenshot label", "Screenshot of AbderrazzakElkhatabi.com", 350, 200);
show("root", "lg:flex lg:justify-between", 250, 250);
