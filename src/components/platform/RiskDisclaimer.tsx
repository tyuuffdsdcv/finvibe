'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const RESTRICTED_REGIONS = [
  'United States of America',
  'United Arab Emirates',
  'India',
  'Canada',
  'Israel',
  'New Zealand',
  'Iran',
  'Russia',
  'Myanmar',
  'North Korea (DPRK)',
]

const DISCLAIMER = `An investment in derivatives may mean investors may lose an amount even greater than their original investment. Anyone wishing to invest in any of the products mentioned in finvibescapital.com should seek their own financial or professional advice. Trading of securities, forex, stock market, commodities, options and futures may not be suitable for everyone and involves the risk of losing part or all of your money. Trading in the financial markets has large potential rewards, but also large potential risk. You must be aware of the risks and be willing to accept them in order to invest in the markets. Don't invest and trade with money which you can't afford to lose.

Forex Trading is not allowed in some countries, before investing your money, make sure whether your country is allowing this or not. You are strongly advised to obtain independent financial, legal and tax advice before proceeding with any currency or spot metals trade. Nothing in this site should be read or construed as constituting advice on the part of Fin Vibes Capital Limited or any of its affiliates, directors, officers or employees.`

const LEGAL_NOTE = `FIN VIBES CAPITAL LIMITED acknowledges the critical importance of this legal disclaimer. Accordingly, we abstain from directing our website and services towards individuals in regions where their use may contravene local laws or regulations. Users are solely responsible for ensuring compliance with applicable laws and regulations when accessing our website and services from their respective jurisdictions. Fin Vibes Capital Limited makes no warranty regarding the suitability of the information provided on our website for all jurisdictions.`

export default function RiskDisclaimer() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="risk-disclaimer" className="relative bg-navy border-t border-white/[0.06] py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex-shrink-0 rounded-lg border border-red-500/40 bg-red-500/10 flex items-center justify-center">
              <span className="text-red-400 text-lg">⚠</span>
            </div>
            <div>
              <h2 className="font-heading text-lg uppercase tracking-wide text-white">
                Risk Disclosure &amp; Disclaimer
              </h2>
              <p className="font-body text-xs text-white/40 mt-0.5">
                Important legal information regarding trading risks
              </p>
            </div>
          </div>
          <button
            onClick={() => setExpanded(v => !v)}
            className="flex-shrink-0 self-start flex items-center gap-2 border border-white/15 px-5 py-2.5 font-heading text-[11px] uppercase tracking-widest text-white/50 hover:border-white/30 hover:text-white transition-all duration-300"
          >
            {expanded ? 'Collapse' : 'Read Full Disclaimer'}
            <span
              className="transform transition-transform duration-300"
              style={{ display: 'inline-block', rotate: expanded ? '180deg' : '0deg' }}
            >
              ↓
            </span>
          </button>
        </div>

        {/* Expandable full text */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="disclaimer-text"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              className="overflow-hidden mb-8"
            >
              <div className="border border-red-500/15 bg-red-500/[0.03] p-8 md:p-10">
                <p className="font-body text-sm text-white/45 leading-loose whitespace-pre-line">
                  {DISCLAIMER}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            {
              icon: '💸',
              label: 'Capital at Risk',
              desc: 'You may lose more than your initial investment in certain instruments',
            },
            {
              icon: '📋',
              label: 'Seek Advice',
              desc: 'Always obtain independent financial, legal and tax advice before investing',
            },
            {
              icon: '🌍',
              label: 'Jurisdiction Check',
              desc: 'Ensure forex trading is legal and permitted in your country of residence',
            },
          ].map(item => (
            <div
              key={item.label}
              className="flex gap-4 p-5 border border-white/[0.14] bg-white/[0.05]"
            >
              <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
              <div>
                <div className="font-heading text-xs uppercase tracking-wide text-white/80 mb-1">{item.label}</div>
                <div className="font-body text-xs text-white/55 leading-relaxed">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Restricted regions */}
        <div className="border border-orange-500/20 bg-orange-500/[0.03] p-8 md:p-10 mb-8">
          <h3 className="font-heading text-sm uppercase tracking-widest text-orange-400/80 mb-3 flex items-center gap-2">
            <span>🚫</span> Restricted Regions
          </h3>
          <p className="font-body text-xs text-white/40 leading-relaxed mb-6 max-w-2xl">
            Fin Vibes Capital Limited does not provide services for residents of the following countries. Users are
            solely responsible for ensuring compliance with applicable laws and regulations.
          </p>
          <div className="flex flex-wrap gap-2">
            {RESTRICTED_REGIONS.map(r => (
              <span
                key={r}
                className="font-body text-[11px] border border-orange-500/20 bg-orange-500/[0.04] px-3 py-1.5 text-white/40"
              >
                {r}
              </span>
            ))}
          </div>
        </div>

        {/* Legal note */}
        <div className="border border-white/[0.12] bg-white/[0.04] p-6 md:p-8 mb-8">
          <p className="font-body text-xs text-white/50 leading-loose">{LEGAL_NOTE}</p>
        </div>

        {/* Footer note */}
        <div className="text-center">
          <p className="font-body text-[10px] text-white/40 leading-loose uppercase tracking-[0.15em] max-w-3xl mx-auto">
            Trading involves substantial risk. Always educate yourself before investing real capital.
          </p>
        </div>

      </div>
    </section>
  )
}
