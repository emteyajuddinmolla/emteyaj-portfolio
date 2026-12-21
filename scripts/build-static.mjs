/**
 * Builds the static export that is uploaded to InfinityFree's htdocs
 * (https://emteyajuddinmolla.freedev.app).
 *
 * - Sets NEXT_EXPORT=1 so next.config.ts switches to `output: "export"`.
 * - Temporarily stashes src/app/api during the build: InfinityFree cannot run
 *   server routes, and Next.js static export does not support POST route
 *   handlers. The route is restored immediately afterwards (including on
 *   failure/signals); the exported form posts to the Vercel-hosted API instead.
 * - Points canonical/Open Graph/sitemap URLs at the InfinityFree origin.
 * - Points the exported contact form at the Vercel-hosted API endpoint; the API
 *   accepts that cross-origin request (see src/app/api/contact/route.ts).
 * - Copies the InfinityFree .htaccess files into the export.
 *
 * Override with STATIC_SITE_URL / STATIC_CONTACT_ENDPOINT if the hosts change.
 *
 * Usage: npm run build:static   (output in ./out)
 */
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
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

const apiDir = path.join(root, "src/app/api");
const apiStash = path.join(root, ".static-export-api-stash");
const outDir = path.join(root, "out");

function restoreApi() {
  if (existsSync(apiStash)) {
    if (existsSync(apiDir)) rmSync(apiDir, { recursive: true, force: true });
    mkdirSync(path.dirname(apiDir), { recursive: true });
    renameSync(apiStash, apiDir);
  }
}

// Recover from a previous interrupted run before doing anything else.
restoreApi();

if (!existsSync(apiDir)) {
  console.error("Expected src/app/api to exist before building the static export.");
  process.exit(1);
}

rmSync(outDir, { recursive: true, force: true });
renameSync(apiDir, apiStash);

for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(signal, () => {
    restoreApi();
    process.exit(130);
  });
}

let status = 0;
try {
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
  status = result.status ?? 1;
} catch (error) {
  console.error(error);
  status = 1;
} finally {
  restoreApi();
}

if (status !== 0) {
  process.exit(status);
}

if (!existsSync(path.join(outDir, "index.html"))) {
  console.error("Static export did not produce out/index.html");
  process.exit(1);
}

// The exported /projects page is copied to projects/index.html: the export also
// creates a projects/ directory for the case studies, and without this the
// directory would shadow /projects on Apache/LiteSpeed (see .htaccess).
cpSync(path.join(outDir, "projects.html"), path.join(outDir, "projects/index.html"));

// Root .htaccess: clean URLs, HTTPS/host canonicalisation, headers and 404.
cpSync(path.join(root, "deploy/infinityfree/.htaccess"), path.join(outDir, ".htaccess"));

// Hashed Next.js assets are immutable; let browsers cache them for a year.
const staticDir = path.join(outDir, "_next/static");
if (existsSync(staticDir)) {
  writeFileSync(
    path.join(staticDir, ".htaccess"),
    '<IfModule mod_headers.c>\n  Header set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n',
  );
}

console.log(`\nStatic export ready in out/ (site: ${siteUrl}, contact API: ${contactEndpoint})`);
