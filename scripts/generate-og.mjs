import sharp from "sharp";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const logoPath = join(root, "../public/portfolio-logo.png");
const outPath = join(root, "../public/og-image.png");

const width = 1200;
const height = 630;
const bg = { r: 245, g: 240, b: 232 };

const logo = sharp(logoPath);
const meta = await logo.metadata();
const maxLogoW = 420;
const maxLogoH = 420;
const scale = Math.min(maxLogoW / (meta.width ?? 1), maxLogoH / (meta.height ?? 1), 1);
const logoW = Math.round((meta.width ?? 1) * scale);
const logoH = Math.round((meta.height ?? 1) * scale);

const resizedLogo = await logo.resize(logoW, logoH).png().toBuffer();

const svg = Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="rgb(${bg.r},${bg.g},${bg.b})"/>
  <text x="600" y="480" text-anchor="middle" font-family="Georgia, serif" font-size="52" fill="#1a1a1a">Mithil Mistry</text>
  <text x="600" y="540" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#666" font-style="italic">Engineer · Founder · Researcher</text>
</svg>`);

await sharp(svg)
  .composite([
    { input: resizedLogo, top: Math.round((height - logoH) / 2 - 40), left: Math.round((width - logoW) / 2) },
  ])
  .png()
  .toFile(outPath);

console.log("Wrote", outPath);
