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
          <Link
            href="/register"
            className="group flex items-center gap-2 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-navy hover:text-lime transition-colors duration-300 flex-shrink-0"
          >
            Register Now
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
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
