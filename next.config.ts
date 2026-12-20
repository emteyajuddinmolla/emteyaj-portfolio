import type { NextConfig } from "next";

/**
 * Two build modes:
 *
 * - Default (`npm run build`): the full Next.js app deployed to Vercel, with
 *   security headers and the server-side contact API at /api/contact.
 * - Static export (`npm run build:static`, via scripts/build-static.mjs): the
 *   static site deployed to InfinityFree at https://emteyajuddinmolla.freedev.app.
 *   InfinityFree only serves static files, so the build script temporarily
 *   stashes src/app/api during that build; the exported contact form posts to
 *   the Vercel-hosted API instead (see NEXT_PUBLIC_CONTACT_ENDPOINT).
 */
const isStaticExport = process.env.NEXT_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = isStaticExport
  ? {
      poweredByHeader: false,
      reactStrictMode: true,
      output: "export",
      trailingSlash: false,
      images: { unoptimized: true },
    }
  : {
      poweredByHeader: false,
      reactStrictMode: true,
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
