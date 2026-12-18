import fs from "node:fs";
const s = fs.readFileSync("docs/research/live-js/index-6ba611d8c7cb61c9.js", "utf8");
const idx = s.indexOf("function");
// find module containing "In-page jump links"
const jump = s.indexOf("In-page jump links");
console.log("jump @", jump);
const start = s.lastIndexOf(":function", jump);
console.log(s.slice(start - 20, start + 6500));
