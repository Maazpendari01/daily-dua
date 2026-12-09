// Draws the app icons (green square, gold crescent and star) as PNG files. No downloads.
// Run: npm run icons   -> icons/icon-192.png, icons/icon-512.png
import { writeFileSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { join } from "node:path";

const out = join(import.meta.dirname, "..", "icons");
const BG = [0x17, 0x62, 0x4a], GOLD = [0xf2, 0xc9, 0x6b];

// 5-pointed star polygon around (cx, cy).
const star = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r : R;
  return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
});
const STAR = star(0.665, 0.41, 0.085, 0.035);
function inPoly(x, y, p) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++)
    if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
  return c;
}
// Crescent = big circle minus a shifted circle. Everything inside the maskable safe zone (centre 80%).
const gold = (x, y) => {
  const inA = (x - 0.46) ** 2 + (y - 0.5) ** 2 < 0.27 ** 2;
  const inB = (x - 0.57) ** 2 + (y - 0.44) ** 2 < 0.235 ** 2;
  return (inA && !inB) || inPoly(x, y, STAR);
};

const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
  return Buffer.concat([len, td, c]);
};

function png(size) {
  const S = 4; // 4x4 samples per pixel for smooth edges
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 3);
    for (let x = 0; x < size; x++) {
      let hit = 0;
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) if (gold((x + (sx + 0.5) / S) / size, (y + (sy + 0.5) / S) / size)) hit++;
      const t = hit / (S * S);
      for (let ch = 0; ch < 3; ch++) row[1 + x * 3 + ch] = Math.round(BG[ch] * (1 - t) + GOLD[ch] * t);
    }
    rows.push(row);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(Buffer.concat(rows))), chunk("IEND", Buffer.alloc(0))]);
}

mkdirSync(out, { recursive: true });
for (const size of [192, 512]) writeFileSync(join(out, `icon-${size}.png`), png(size));
console.log("Wrote icons/icon-192.png and icons/icon-512.png");
