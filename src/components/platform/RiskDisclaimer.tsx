'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import t from '@/data/text.json'

const rd = t.riskDisclaimer
const RESTRICTED = rd.restricted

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
              {rd.title}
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

                {rd.paragraphs.slice(0, 2).map((para, i) => (
                  <p key={i} className="font-body text-[11px] text-white/80 leading-loose">{para}</p>
                ))}

                {/* Restricted regions */}
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-widest text-white/80 mb-2.5">
                    {rd.restrictedLabel}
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
                  {rd.paragraphs[2]}
                </p>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
