import Link from 'next/link'
import t from '@/data/text.json'
import { ACCOUNT_URLS, FOOTER_COLUMNS, MT5_DOWNLOADS, type NavEntry } from '@/lib/navigation'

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

/** One class string for both states, so a placeholder cannot drift visually. */
const FOOTER_LINK_CLASS =
  'font-body text-sm text-black/35 hover:text-navy transition-colors duration-300'

/**
 * A footer entry.
 *
 * Entries whose page does not exist yet are declared with `href: null` in the
 * navigation source of truth and render as a plain span: visually identical to
 * a link, but not navigable and not in the tab order, so nothing points at a
 * URL that would 404. It stays a `<span>` rather than a disabled `<button>`
 * because there is no action to perform — announcing it as a control would
 * promise behaviour it does not have.
 */
function FooterLink({ link }: { link: NavEntry }) {
  if (!link.href) {
    return <span className={FOOTER_LINK_CLASS}>{link.label}</span>
  }

  return (
    <Link href={link.href} className={FOOTER_LINK_CLASS}>
      {link.label}
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">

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
                      <FooterLink link={link} />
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
