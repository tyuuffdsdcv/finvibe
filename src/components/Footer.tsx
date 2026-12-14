import Link from 'next/link'
import t from '@/data/text.json'
import NavLink from '@/components/NavLink'
import { ACCOUNT_URLS, FOOTER_COLUMNS, MT5_DOWNLOADS, SOCIAL_LINKS } from '@/lib/navigation'

const f = t.footer

/** Platform marks for the MT5 download band, keyed by `mt5.buttons[].icon`. */
const DOWNLOAD_ICONS: Record<string, React.ReactElement> = {
  apple: (
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  ),
  android: (
    <path d="M17.523 15.341a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zm-11.046 0a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zM8.343 5.038l-.963-1.668a.2.2 0 00-.274-.073.2.2 0 00-.073.274l.976 1.692A5.99 5.99 0 0012 4.44c1.44 0 2.754.508 3.791 1.35l.976-1.693a.2.2 0 00-.073-.273.2.2 0 00-.274.073l-.963 1.668A5.96 5.96 0 0012 4.44a5.96 5.96 0 00-3.657 1.198zM9.6 7.32a.48.48 0 110-.96.48.48 0 010 .96zm4.8 0a.48.48 0 110-.96.48.48 0 010 .96zM6.48 8.16h11.04v8.64a.96.96 0 01-.96.96H7.44a.96.96 0 01-.96-.96V8.16z" />
  ),
  windows: (
    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
  ),
}

/**
 * Brand marks for the social row, keyed by `social[].icon`.
 *
 * Same shape as `DOWNLOAD_ICONS` — a bare `<path>` in a shared 24×24 frame —
 * but unlike the platform marks these carry their own official brand colour
 * (see `SOCIAL_FILLS`) rather than inheriting the footer's. Instagram has no
 * flat colour, so it ships its gradient in a `<defs>` alongside its path.
 */
const SOCIAL_ICONS: Record<string, React.ReactElement> = {
  facebook: (
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  ),
  instagram: (
    <>
      <defs>
        {/* Instagram's mark is a corner-to-corner blend, not a flat colour:
            warm yellow at the bottom-left running through magenta to the
            violet-blue at the top-right. `userSpaceOnUse` pins the stops to
            the 24×24 viewBox so the blend is identical at any rendered size. */}
        <linearGradient
          id="finvibe-instagram-gradient"
          x1="0"
          y1="24"
          x2="24"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#FEDA75" />
          <stop offset="0.25" stopColor="#FA7E1E" />
          <stop offset="0.5" stopColor="#D62976" />
          <stop offset="0.75" stopColor="#962FBF" />
          <stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06L12 2.16zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm7.846-10.405a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
    </>
  ),
  youtube: (
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  ),
}

/**
 * Official brand fill per social mark, keyed the same as `SOCIAL_ICONS`.
 *
 * Kept out of the class strings because two of these are exact brand hexes
 * that must not be approximated by a Tailwind palette step, and the third is
 * a paint-server reference rather than a colour at all.
 */
const SOCIAL_FILLS: Record<string, string> = {
  facebook: '#1877F2',
  instagram: 'url(#finvibe-instagram-gradient)',
  youtube: '#FF0000',
}

/** One class string for both states, so a placeholder cannot drift visually. */
const FOOTER_LINK_CLASS =
  'font-body text-sm text-black/35 hover:text-navy transition-colors duration-300'

export default function Footer() {
  return (
    <footer
      className="cv-auto bg-white border-t border-gray-100"
      style={{ '--cv-h': '685px', '--cv-h-sm': '1570px' } as React.CSSProperties}
    >

      {/* Main content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16">
        {/* The brand block takes two of eight desktop tracks and the six link
            columns share the rest. Below lg the brand goes full width and the
            columns fold to three, then two — six across would be unreadably
            narrow at tablet widths. */}
        <div className="grid grid-cols-1 lg:grid-cols-8 gap-10">

          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-5" aria-label="FinVibe Capital — home">
              <img src="/logo/Logo _Acid Green-1.svg" alt="FinVibe" loading="lazy" className="h-9 w-auto" />
            </Link>
            <p className="font-body text-sm text-black/40 leading-relaxed max-w-xs">
              {f.brandTagline}
            </p>

            {/* Closes the brand block: logo, tagline, then the profiles. `mt-6`
                matches the gap the logo already keeps above the tagline, so the
                three sit as one unit rather than as a new section. */}
            <nav aria-label="FinVibe Capital on social media" className="mt-6 flex items-center gap-5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`FinVibe Capital on ${social.label}`}
                  className="hover:opacity-70 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                >
                  {/* Each mark paints itself, so the hover above dims rather
                      than recolours — a colour swap would drop the brand. */}
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill={SOCIAL_FILLS[social.icon]} aria-hidden="true">
                    {SOCIAL_ICONS[social.icon]}
                  </svg>
                </a>
              ))}
            </nav>
          </div>

          {/* Nav columns */}
          {/* Six tracks for the six approved columns. */}
          <nav
            aria-label="Footer"
            className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.id}>
                <h2
                  id={`footer-col-${col.id}`}
                  className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/50 mb-5"
                >
                  {col.title}
                </h2>
                <ul aria-labelledby={`footer-col-${col.id}`} className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <NavLink item={link} className={FOOTER_LINK_CLASS} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

        </div>
      </div>

      {/* MT5 Download band */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/50 mb-0.5">{f.mt5.heading}</p>
            <p className="font-body text-sm text-black/35">{f.mt5.subtext}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {MT5_DOWNLOADS.map((button) => (
              <a
                key={button.icon}
                href={button.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download MetaTrader 5 for ${button.label}`}
                className="group flex items-center gap-2 border border-black/15 text-black/55 hover:border-navy hover:text-navy font-heading text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {DOWNLOAD_ICONS[button.icon]}
                </svg>
                {button.label}
              </a>
            ))}
            <a
              href="https://webtrade.finvibescapital.com/terminal?utm_campaign=webterminal&utm_source=finvibescapital.com&mode=demo&lang=en&theme-mode=0&theme=greenRed&marketwatch=XAUUSD,XAGUSD%2CEURUSD%2CGBPUSD%2CUSDCHF%2CUSOIL%2CUKOIL%2CDJ30"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open WebTrader"
              className="group flex items-center gap-2 border border-black/15 text-black/55 hover:border-navy hover:text-navy font-heading text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a14.7 14.7 0 0 1 0 18M12 3a14.7 14.7 0 0 0 0 18" />
              </svg>
              WebTrader
            </a>
          </div>
        </div>
      </div>

      {/* CTA band */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading text-base uppercase tracking-wider text-navy mb-1">
              {f.ctaBand.heading}
            </p>
            <p className="font-body text-sm text-black/40">
              {f.ctaBand.subtext}
            </p>
          </div>
          <a
            href={ACCOUNT_URLS.register}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-navy hover:text-lime transition-colors duration-300 flex-shrink-0"
          >
            {f.ctaBand.button}
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>

      {/* Risk warning */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-5">
          <p className="font-body text-[11px] text-black/25 leading-relaxed">
            {f.riskWarning}
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-black/30">{f.copyright}</p>
        </div>
      </div>

    </footer>
  )
}
