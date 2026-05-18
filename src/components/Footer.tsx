'use client'
import { motion } from 'framer-motion'

const NAV_COLS = [
  {
    title: 'Markets',
    links: ['Forex', 'Shares', 'Indices', 'Commodities', 'Metals'],
  },
  {
    title: 'Platform',
    links: ['MetaTrader 5', 'WebTrader', 'Mobile App', 'Copy Trading', 'API Access'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Why FinVibe', 'Careers', 'Press', 'Legal'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact Us', 'Live Chat', 'Education', 'Blog'],
  },
]

export default function Footer() {
  return (
    <footer className="relative bg-navy border-t border-white/[0.06] overflow-hidden">
      {/* Subtle bg */}
      <div className="absolute inset-0 bg-dot opacity-15" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-20">

        {/* ── Top: Logo + Nav ── */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">

          {/* Brand col */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6 group">
              <div className="w-8 h-8 rounded-full border-2 border-lime flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-lime" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.65 10A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
                </svg>
              </div>
              <span className="font-heading text-lg tracking-wider text-white uppercase">
                Fin<span className="text-lime">Vibe</span>
              </span>
            </a>
            <p className="font-body text-sm text-white/35 leading-relaxed mb-6 max-w-xs">
              Not just a brokerage. A premium growth ecosystem built for modern investors.
            </p>
            <div className="flex gap-3">
              {['𝕏', 'in', 'f', 't'].map((s, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, borderColor: 'rgba(206,255,0,0.5)' }}
                  className="w-8 h-8 border border-white/[0.12] flex items-center justify-center text-white/40 hover:text-lime text-xs transition-colors duration-300 font-heading"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {NAV_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading text-[11px] uppercase tracking-[0.25em] text-white/50 mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-white/30 hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* ── Separator ── */}
        <div className="w-full h-px bg-white/[0.06] mb-8" />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="font-body text-xs text-white/25">
            © 2025 FinVibe. All rights reserved. Regulated Financial Services.
          </div>
          <div className="flex flex-wrap gap-6">
            {['Privacy Policy', 'Terms of Service', 'Risk Disclosure', 'Cookie Policy'].map((l) => (
              <a
                key={l}
                href="#"
                className="font-body text-xs text-white/25 hover:text-white/60 transition-colors duration-300"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Risk warning */}
        <p className="mt-8 font-body text-[11px] text-white/15 leading-relaxed max-w-3xl">
          Risk Warning: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
          A high percentage of retail investor accounts lose money when trading CFDs.
          You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
        </p>

      </div>
    </footer>
  )
}
