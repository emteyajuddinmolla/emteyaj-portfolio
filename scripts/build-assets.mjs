/**
 * Builds raster assets from the portrait and mockup captures:
 *  - public/portrait.webp (640x640) from scripts/mockups/assets/portrait.png
 *  - src/app/icon.png (64x64 favicon) and src/app/apple-icon.png (180x180)
 *    from the same portrait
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

const portraitSource = path.join(root, "scripts/mockups/assets/portrait.png");

async function buildPortraitAssets() {
  const publicTarget = path.join(root, "public/portrait.webp");
  await mkdir(path.dirname(publicTarget), { recursive: true });
  await sharp(portraitSource)
    .resize(640, 640, { fit: "cover" })
    .webp({ quality: 86, effort: 6 })
    .toFile(publicTarget);
  console.log("built", path.relative(root, publicTarget));

  // Favicon: slightly tighter face crop with rounded corners on transparency.
  const iconMask = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" rx="14" fill="#fff"/></svg>',
  );
  const iconTarget = path.join(root, "src/app/icon.png");
  await sharp(portraitSource)
    .extract({ left: 80, top: 10, width: 640, height: 640 })
    .resize(64, 64, { fit: "cover" })
    .composite([{ input: iconMask, blend: "dest-in" }])
    .png({ compressionLevel: 9 })
    .toFile(iconTarget);
  console.log("built", path.relative(root, iconTarget));

  // Home-screen icon: full-bleed square; the platform applies its own mask.
  // The LinkedIn source has faintly rounded transparent corners; flatten onto
  // the backdrop colour so iOS never composites the icon over black.
  const appleTarget = path.join(root, "src/app/apple-icon.png");
  await sharp(portraitSource)
    .resize(180, 180, { fit: "cover" })
    .flatten({ background: "#1f2734" })
    .png({ compressionLevel: 9 })
    .toFile(appleTarget);
  console.log("built", path.relative(root, appleTarget));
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

await buildPortraitAssets();
await buildScreenshots();
