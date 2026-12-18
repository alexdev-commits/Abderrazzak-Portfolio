import fs from "node:fs";
import path from "node:path";

const dir = "docs/research/live-js";
for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".js")) continue;
  const s = fs.readFileSync(path.join(dir, file), "utf8");
  for (const key of ["time travel", "Tardis", "tardis", "radial-gradient", "aria-modal", "IntersectionObserver", "opacity:0", "viewBox", "Update", "updated", "last updated", "since", "selected", "scrollIntoView"]) {
    let i = s.indexOf(key);
    if (i >= 0) {
      console.log(`\n===== ${file} :: ${key} @ ${i} =====`);
      console.log(s.slice(Math.max(0, i - 350), i + 650));
    }
  }
}
