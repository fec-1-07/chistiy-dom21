import sharp from "sharp";
import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
mkdirSync(dir, { recursive: true });

const svg = `
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#f4f0e8"/>
  <rect x="24" y="24" width="464" height="464" fill="none" stroke="#0a0a0a" stroke-width="24"/>
  <text x="256" y="220" font-family="Arial" font-size="120" font-weight="bold" text-anchor="middle" fill="#0a0a0a">21</text>
  <rect x="80" y="280" width="352" height="80" fill="#c8ff00" stroke="#0a0a0a" stroke-width="12"/>
</svg>`;

for (const size of [192, 512]) {
  const buf = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
  writeFileSync(join(dir, `icon-${size}.png`), buf);
}
console.log("icons ok");
