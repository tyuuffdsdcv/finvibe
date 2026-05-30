'use client'
import Link from 'next/link'

const NAV_COLS = [
  {
    title: 'Markets',
    links: [
      { label: 'Forex',        href: '/platform' },
      { label: 'Shares',       href: '/platform' },
      { label: 'Indices',      href: '/platform' },
      { label: 'Commodities',  href: '/platform' },
      { label: 'Metals',       href: '/platform' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'MetaTrader 5', href: '/platform' },
      { label: 'WebTrader',    href: '/platform' },
      { label: 'Mobile App',   href: '/platform' },
      { label: 'Copy Trading', href: '/platform' },
      { label: 'API Access',   href: '/platform' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us',        href: '/mission' },
      { label: 'Mission & Vision',href: '/mission' },
      { label: 'Why FinVibe',     href: '/#why' },
      { label: 'Careers',         href: '#' },
      { label: 'Press',           href: '#' },
      { label: 'Legal',           href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '/contact' },
      { label: 'Contact Us',  href: '/contact' },
      { label: 'Live Chat',   href: '/contact' },
      { label: 'Education',   href: '#' },
      { label: 'Blog',        href: '#' },
    ],
  },
]

const SOCIALS = [
  { label: '𝕏', href: '#' },
  { label: 'in', href: '#' },
  { label: 'f', href: '#' },
  { label: 't', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">

      {/* Main content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">

          {/* Brand col */}
          <div className="col-span-2">
            <a href="/" className="flex items-center mb-5">
              <img src="/logo/Logo _Acid Green-1.svg" alt="FinVibe" className="h-9 w-auto" />
            </a>
            <p className="font-body text-sm text-black/40 leading-relaxed mb-6 max-w-xs">
              Not just a brokerage. A premium growth ecosystem built for modern investors.
            </p>
            <div className="flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-8 h-8 border border-black/10 flex items-center justify-center text-black/35 hover:border-lime hover:text-navy text-xs transition-all duration-300 font-heading"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {NAV_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/50 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-black/35 hover:text-navy transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>

      {/* MT5 Download band */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/50 mb-0.5">Download MT5</p>
            <p className="font-body text-sm text-black/35">Trade on any device, anywhere.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {/* Mac OS */}
            <a
              href="https://download.terminal.free/cdn/mobile/mt5/ios?server=FinVibes-Trade"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-black/15 text-black/55 hover:border-navy hover:text-navy font-heading text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Mac OS
            </a>
            {/* Android */}
            <a
              href="https://download.terminal.free/cdn/mobile/mt5/android?server=FinVibes-Trade"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-black/15 text-black/55 hover:border-navy hover:text-navy font-heading text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.523 15.341a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zm-11.046 0a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zM8.343 5.038l-.963-1.668a.2.2 0 00-.274-.073.2.2 0 00-.073.274l.976 1.692A5.99 5.99 0 0012 4.44c1.44 0 2.754.508 3.791 1.35l.976-1.693a.2.2 0 00-.073-.273.2.2 0 00-.274.073l-.963 1.668A5.96 5.96 0 0012 4.44a5.96 5.96 0 00-3.657 1.198zM9.6 7.32a.48.48 0 110-.96.48.48 0 010 .96zm4.8 0a.48.48 0 110-.96.48.48 0 010 .96zM6.48 8.16h11.04v8.64a.96.96 0 01-.96.96H7.44a.96.96 0 01-.96-.96V8.16z"/>
              </svg>
              Android
            </a>
            {/* Windows Desktop */}
            <a
              href="https://download.terminal.free/cdn/web/fin.vibes.capital/mt5/finvibes5setup.exe"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-black/15 text-black/55 hover:border-navy hover:text-navy font-heading text-xs uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
              </svg>
              Windows
            </a>
          </div>
        </div>
      </div>

      {/* CTA band */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading text-base uppercase tracking-wider text-navy mb-1">
              Start trading today
            </p>
            <p className="font-body text-sm text-black/40">
              Open your account in minutes. No hidden fees.
            </p>
          </div>
          <a
            href="https://my.finvibescapital.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-navy hover:text-lime transition-colors duration-300 flex-shrink-0"
          >
            Register Now
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>

      {/* Risk warning */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-5">
          <p className="font-body text-[11px] text-black/25 leading-relaxed">
            Risk Warning: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
            A high percentage of retail investor accounts lose money when trading CFDs.
            You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-black/30">© 2025 FinVibe. All rights reserved. Regulated Financial Services.</p>
          <div className="flex flex-wrap gap-6">
            {['Privacy Policy', 'Terms of Service', 'Risk Disclosure', 'Cookie Policy'].map((l) => (
              <a key={l} href="#" className="font-body text-xs text-black/30 hover:text-black/60 transition-colors duration-300">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}
