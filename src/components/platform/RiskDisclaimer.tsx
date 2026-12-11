'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import t from '@/data/text.json'

const rd = t.riskDisclaimer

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

                {rd.paragraphs.map((para, i) => {
                  const [, label, rest] = para.match(/^([^:]+:)\s*([\s\S]*)$/) ?? [null, '', para]
                  return (
                    <p key={i} className="font-body text-[11px] text-white/80 leading-loose">
                      {label && <strong className="font-bold">{label}</strong>}{label && ' '}{rest}
                    </p>
                  )
                })}

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
