'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const RESTRICTED = [
  'United States of America', 'United Arab Emirates', 'India', 'Canada',
  'Israel', 'New Zealand', 'Iran', 'Russia', 'Myanmar', 'North Korea (DPRK)',
]

export default function RiskDisclaimer() {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-t border-white/[0.06] bg-navy">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Toggle bar */}
        <button
          onClick={() => setOpen(v => !v)}
          className="w-full flex items-center justify-between py-4 group"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-red-400/70 text-sm">⚠</span>
            <span className="font-heading text-[11px] uppercase tracking-widest text-white transition-colors">
              Risk Disclosure &amp; Disclaimer
            </span>
          </div>
          <span
            className="font-body text-[11px] text-white transition-all duration-300"
            style={{ display: 'inline-block', rotate: open ? '180deg' : '0deg' }}
          >
            ↓
          </span>
        </button>

        {/* Expandable content */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="overflow-hidden"
            >
              <div className="pb-8 space-y-6">

                {/* Main disclaimer */}
                <p className="font-body text-[11px] text-white/80 leading-loose">
                  An investment in derivatives may mean investors may lose an amount even greater than their original investment.
                  Anyone wishing to invest in any of the products mentioned in finvibescapital.com should seek their own financial
                  or professional advice. Trading of securities, forex, stock market, commodities, options and futures may not be
                  suitable for everyone and involves the risk of losing part or all of your money. Trading in the financial markets
                  has large potential rewards, but also large potential risk. You must be aware of the risks and be willing to
                  accept them in order to invest in the markets. Don't invest and trade with money which you can't afford to lose.
                </p>

                <p className="font-body text-[11px] text-white/80 leading-loose">
                  Forex Trading is not allowed in some countries, before investing your money, make sure whether your country is
                  allowing this or not. You are strongly advised to obtain independent financial, legal and tax advice before
                  proceeding with any currency or spot metals trade. Nothing in this site should be read or construed as
                  constituting advice on the part of Fin Vibes Capital Limited or any of its affiliates, directors, officers or employees.
                </p>

                {/* Restricted regions */}
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-widest text-white/80 mb-2.5">
                    Restricted Regions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {RESTRICTED.map(r => (
                      <span key={r} className="font-body text-[10px] border border-white/30 px-2.5 py-1 text-white/80">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Legal note */}
                <p className="font-body text-[11px] text-white/80 leading-loose">
                  FIN VIBES CAPITAL LIMITED does not provide services for residents of the above-listed countries or any
                  jurisdiction where such use would be contrary to local law or regulation. Users are solely responsible for
                  ensuring compliance with applicable laws when accessing our website and services from their respective
                  jurisdictions.
                </p>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
