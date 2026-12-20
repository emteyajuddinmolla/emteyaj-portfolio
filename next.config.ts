import type { NextConfig } from "next";

/**
 * Two build modes:
 *
 * - Default (`npm run build`): the full Next.js app deployed to Vercel, with
 *   security headers and the server-side contact API at /api/contact.
 * - Static export (`npm run build:static`, via scripts/build-static.mjs): the
 *   static site deployed to InfinityFree at https://emteyajuddinmolla.freedev.app.
 *   InfinityFree only serves static files, so the API route is omitted from that
 *   build and the exported contact form posts to the Vercel-hosted API instead.
 *
 * The API route file is named `route.handler.ts` (not `route.ts`) so that
 * `pageExtensions` can include it in the Vercel build and omit it from the
 * static export build. The public URL stays /api/contact in the Vercel build.
 */
const isStaticExport = process.env.NEXT_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const baseConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  pageExtensions: isStaticExport ? ["tsx", "ts"] : ["tsx", "ts", "handler.ts"],
};

const nextConfig: NextConfig = isStaticExport
  ? {
      ...baseConfig,
      output: "export",
      trailingSlash: false,
      images: { unoptimized: true },
    }
  : {
      ...baseConfig,
      images: {
        formats: ["image/avif", "image/webp"],
      },
      async headers() {
        return [
          {
            source: "/(.*)",
            headers: securityHeaders,
          },
        ];
      },
    };

export default nextConfig;
