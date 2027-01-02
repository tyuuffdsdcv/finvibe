import type { NextConfig } from "next";

/**
 * Response headers applied to every route.
 *
 * Deliberately excludes Content-Security-Policy: the app loads several inline
 * scripts (GA4, Microsoft Clarity, Tawk.to, JSON-LD) and third-party embeds
 * (TradingView), so a CSP needs a report-only rollout before enforcement.
 */
const isProduction = process.env.NODE_ENV === "production";

const securityHeaders = [
  // Stop browsers from MIME-sniffing a response away from the declared type.
  { key: "X-Content-Type-Options", value: "nosniff" },

  // Send the full URL same-origin, origin-only cross-origin. Preserves the
  // referrer data Google Analytics relies on.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },

  // Block framing by third parties (clickjacking). SAMEORIGIN rather than
  // DENY so first-party embeds keep working.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },

  // Resolve DNS for third-party origins (TradingView, Tawk.to, GA) early.
  { key: "X-DNS-Prefetch-Control", value: "on" },

  // Only geolocation is disabled. `camera` and `microphone` are intentionally
  // left untouched: the Tawk.to widget offers voice/video chat on some plans,
  // and blocking them could silently break support calls.
  { key: "Permissions-Policy", value: "geolocation=()" },

  // Force HTTPS for two years — production only, so `next dev` never pins
  // localhost to HTTPS. No `includeSubDomains`: the trading portal on
  // my.finvibescapital.com is a separate deployment and must opt in itself.
  ...(isProduction
    ? [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]
    : []),
];

/**
 * Static media in /public is referenced by stable, unhashed paths, so it is
 * cached for a week rather than a year — replacing a file under the same name
 * still propagates within days.
 */
const staticAssetCache = [
  {
    key: "Cache-Control",
    value: "public, max-age=604800, stale-while-revalidate=86400",
  },
];

const nextConfig: NextConfig = {
  // Do not advertise the framework in responses.
  poweredByHeader: false,

  experimental: {
    // Off: the global stylesheet is ~129 KB, and with inlining on Next embeds it
    // three times per page (a <style> tag plus twice in the RSC payload), which
    // made every HTML response ~500-590 KB raw / ~80-93 KB gzipped. Linked, the
    // CSS is downloaded once (~22 KB gzipped), cached across pages, and the
    // home page HTML drops to ~177 KB raw / ~32 KB gzipped.
    inlineCss: false,
  },

  // Already the App Router default since 13.5.1; set explicitly so the
  // behaviour is intentional rather than inherited. Development-only feature.
  reactStrictMode: true,

  // Already the default for `next start`; stated explicitly. Vercel performs
  // its own compression at the edge, so this is a no-op there.
  compress: true,

  images: {
    // AVIF first with WebP fallback. Next negotiates via Accept, so browsers
    // that support neither still receive the original format.
    formats: ["image/avif", "image/webp"],

    // Next 16 requires an explicit allowlist of quality values. 75 is the
    // default and the only quality this codebase requests.
    qualities: [75],

    // No `remotePatterns`: every next/image `src` in this codebase is a local
    // path under /images. Add entries here before optimising any remote image.
  },

  /**
   * `/blog` was renamed to `/articles` when the sample post store was replaced
   * with real editorial content. Both redirects are permanent (308), so any
   * ranking or inbound link the old paths accumulated transfers rather than
   * dying at a 404, and the slug redirect keeps deep links to individual posts
   * working. Article slugs were preserved across the move for exactly that
   * reason.
   *
   * `/faq` is not a route this site ever served, but it is the path visitors and
   * external links guess at, so it is pointed at the real one.
   *
   * The next four are the pages of the WordPress site this one replaced. Broker
   * directories still link to some of them and Google has recorded 404s there,
   * so each points at the closest current page.
   *
   * `/ib-portal/*` holds design-only login and register screens: their forms do
   * not submit anywhere, and the "Forgot your password?" link is a 404. The
   * working partner portal is the one the footer links to, so visitors are sent
   * there instead of typing a password into a form that does nothing.
   */
  async redirects() {
    return [
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/blog/:slug", destination: "/articles/:slug", permanent: true },
      { source: "/faq", destination: "/faqs", permanent: true },
      { source: "/mt5", destination: "/platform", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/mission-vision", destination: "/mission", permanent: true },
      { source: "/our-team", destination: "/mission", permanent: true },
      // Temporary (307) so the local screens can be switched back on later.
      {
        source: "/ib-portal/register",
        destination: "https://partner.finvibescapital.com/register",
        permanent: false,
      },
      {
        source: "/ib-portal/:path*",
        destination: "https://partner.finvibescapital.com/login",
        permanent: false,
      },
    ];
  },

  async headers() {
    return [
      {
        // Every route, including /public files — headers are matched before
        // the filesystem.
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/images/:path*",
        headers: staticAssetCache,
      },
      {
        source: "/logo/:path*",
        headers: staticAssetCache,
      },
    ];
  },
};

export default nextConfig;
