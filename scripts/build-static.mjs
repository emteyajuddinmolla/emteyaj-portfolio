/**
 * Builds the static export that is uploaded to InfinityFree's htdocs
 * (https://emteyajuddinmolla.freedev.app).
 *
 * - Sets NEXT_EXPORT=1 so next.config.ts switches to `output: "export"` and
 *   leaves out the contact API route (route.handler.ts stays on Vercel).
 * - Points canonical/Open Graph/sitemap URLs at the InfinityFree origin.
 * - Points the exported contact form at the Vercel-hosted API endpoint; the API
 *   accepts that cross-origin request (see src/app/api/contact/route.handler.ts).
 * - Copies the InfinityFree .htaccess files into the export.
 *
 * Override with STATIC_SITE_URL / STATIC_CONTACT_ENDPOINT if the hosts change.
 *
 * Usage: npm run build:static   (output in ./out)
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const siteUrl = (process.env.STATIC_SITE_URL || "https://emteyajuddinmolla.freedev.app").replace(
  /\/$/,
  "",
);
const contactEndpoint =
  process.env.STATIC_CONTACT_ENDPOINT || "https://emteyaj-portfolio.vercel.app/api/contact";

const outDir = path.join(root, "out");
rmSync(outDir, { recursive: true, force: true });

const result = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_EXPORT: "1",
    NEXT_PUBLIC_SITE_URL: siteUrl,
    NEXT_PUBLIC_CONTACT_ENDPOINT: contactEndpoint,
  },
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

if (!existsSync(path.join(outDir, "index.html"))) {
  console.error("Static export did not produce out/index.html");
  process.exit(1);
}

// Root .htaccess: clean URLs, HTTPS/host canonicalisation, headers and 404.
cpSync(path.join(root, "deploy/infinityfree/.htaccess"), path.join(outDir, ".htaccess"));

// Hashed Next.js assets are immutable; let browsers cache them for a year.
const staticDir = path.join(outDir, "_next/static");
if (existsSync(staticDir)) {
  mkdirSync(staticDir, { recursive: true });
  writeFileSync(
    path.join(staticDir, ".htaccess"),
    '<IfModule mod_headers.c>\n  Header set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n',
  );
}

console.log(`\nStatic export ready in out/ (site: ${siteUrl}, contact API: ${contactEndpoint})`);
