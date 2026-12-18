import sharp from "sharp";
import fs from "node:fs";

const pairs = [
  ["desktop", "desktop.png"],
  ["desktop-archive", "desktop-archive.png"],
  ["tablet", "tablet.png"],
  ["tablet-archive", "tablet-archive.png"],
  ["mobile", "mobile.png"],
  ["mobile-archive", "mobile-archive.png"],
  ["1440-tardis", "1440-tardis.png"],
];

for (const [name, suffix] of pairs) {
  const aPath = `docs/design-references/live-${suffix}`;
  const bPath = `docs/design-references/clone-${suffix}`;
  if (!fs.existsSync(aPath) || !fs.existsSync(bPath)) continue;
  const aMeta = await sharp(aPath).metadata();
  const bMeta = await sharp(bPath).metadata();
  if (aMeta.width !== bMeta.width || aMeta.height !== bMeta.height) {
    console.log(`${name}: SIZE MISMATCH live ${aMeta.width}x${aMeta.height} clone ${bMeta.width}x${bMeta.height}`);
    continue;
  }
  const a = await sharp(aPath).removeAlpha().raw().toBuffer();
  const b = await sharp(bPath).removeAlpha().raw().toBuffer();
  let diffPixels = 0;
  let totalAbs = 0;
  let maxDiff = 0;
  const threshold = 8;
  const significantPixels = [];
  for (let i = 0; i < a.length; i += 3) {
    const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
    if (d > 0) diffPixels++;
    if (d > threshold) {
      significantPixels.push((i / 3) % aMeta.width, Math.floor(i / 3 / aMeta.width), d);
    }
    if (d > maxDiff) maxDiff = d;
    totalAbs += d;
  }
  let bbox = null;
  if (significantPixels.length) {
    let minX = Infinity, minY = Infinity, maxX = -1, maxY = -1;
    for (let i = 0; i < significantPixels.length; i += 3) {
      const x = significantPixels[i], y = significantPixels[i + 1];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    bbox = [minX, minY, maxX, maxY];
  }
  console.log(
    `${name}: ${aMeta.width}x${aMeta.height} diffPixels=${diffPixels} significant(>${threshold})=${significantPixels.length / 3} maxDiff=${maxDiff} meanAbs=${(totalAbs / (a.length / 3)).toFixed(3)} bbox=${JSON.stringify(bbox)}`,
  );

  // write amplified diff image for significant areas
  const diffBuf = Buffer.alloc(a.length);
  for (let i = 0; i < a.length; i += 3) {
    const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
    const v = d > threshold ? 255 : 0;
    diffBuf[i] = v;
    diffBuf[i + 1] = v;
    diffBuf[i + 2] = v;
  }
  await sharp(diffBuf, { raw: { width: aMeta.width, height: aMeta.height, channels: 3 } }).png().toFile(`docs/design-references/diff-${name}.png`);
}
