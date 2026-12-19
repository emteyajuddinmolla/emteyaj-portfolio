/**
 * Builds raster assets from SVG sources:
 *  - public/apple-icon.png (180x180) from src/app/icon.svg
 *  - public/images/projects/*.webp from PNG captures in scripts/mockups/captures
 *  - public/og.png from scripts/mockups/captures/og.png (optional)
 *
 * Usage: node scripts/build-assets.mjs
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const captures = path.join(root, "scripts/mockups/captures");
const outDir = path.join(root, "public/images/projects");

async function fileExists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

async function buildAppleIcon() {
  const source = path.join(root, "src/app/icon.svg");
  const target = path.join(root, "public/apple-icon.png");
  await mkdir(path.dirname(target), { recursive: true });
  await sharp(source, { density: 600 })
    .resize(180, 180)
    .flatten({ background: "#14161A" })
    .png()
    .toFile(target);
  console.log("built", path.relative(root, target));
}

async function buildScreenshots() {
  await mkdir(outDir, { recursive: true });
  let entries = [];
  try {
    entries = await readdir(captures);
  } catch {
    console.warn("No captures directory yet:", captures);
    return;
  }

  const pngs = entries.filter((name) => name.endsWith(".png") && name !== "og.png");
  if (pngs.length === 0) {
    console.warn("No PNG captures found.");
  }

  for (const name of pngs) {
    const base = name.replace(/\.png$/, "");
    const target = path.join(outDir, `${base}.webp`);
    await sharp(path.join(captures, name))
      .resize(1440, 900, { fit: "cover", position: "top" })
      .webp({ quality: 86, effort: 6 })
      .toFile(target);
    console.log("built", path.relative(root, target));
  }

  const ogSource = path.join(captures, "og.png");
  if (await fileExists(ogSource)) {
    const ogTarget = path.join(root, "public/og.png");
    await sharp(ogSource).resize(1200, 630, { fit: "cover" }).png({ compressionLevel: 9 }).toFile(ogTarget);
    console.log("built", path.relative(root, ogTarget));
  }
}

await buildAppleIcon();
await buildScreenshots();
