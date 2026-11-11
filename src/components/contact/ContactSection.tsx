'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import t from '@/data/text.json'
import { track } from '@/lib/analytics'

const c = t.contact

const INFO_ICONS = [
  <svg key="address" className="w-5 h-5 fill-lime" viewBox="0 0 24 24">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>,
  <svg key="phone" className="w-5 h-5 fill-lime" viewBox="0 0 24 24">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
  </svg>,
  <svg key="email" className="w-5 h-5 fill-lime" viewBox="0 0 24 24">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>,
]

const INFO = c.info.map((item, i) => ({ ...item, icon: INFO_ICONS[i] }))

function FloatingOrb({ className }: { className: string }) {
  return (
    <motion.div
      className={className}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.4, 0.7, 0.4],
      }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

function MagneticCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 20 })
  const springY = useSpring(y, { stiffness: 150, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * 0.08)
    y.set((e.clientY - cy) * 0.08)
  }

  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function AnimatedInput({
  label, type = 'text', value, onChange, placeholder, required, rows,
}: {
  label: string; type?: string; value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder: string; required?: boolean; rows?: number;
}) {
  const [focused, setFocused] = useState(false)
  const hasValue = value.length > 0
  const active = focused || hasValue

  const baseClass =
    'w-full bg-transparent text-white font-body text-sm pt-6 pb-2 px-4 outline-none resize-none peer'
  const wrapClass =
    'relative border border-white/[0.15] transition-all duration-300 ' +
    (focused ? 'border-lime shadow-[0_0_0_1px_rgba(163,230,53,0.25)]' : 'hover:border-white/30')

  return (
    <div className={wrapClass}>
      <motion.label
        animate={active ? { y: -10, scale: 0.75, color: 'rgba(163,230,53,1)' } : { y: 0, scale: 1, color: 'rgba(255,255,255,0.5)' }}
        transition={{ duration: 0.2 }}
        className="absolute left-4 top-4 font-body text-[11px] uppercase tracking-widest origin-left pointer-events-none"
      >
        {label}
      </motion.label>
      {rows ? (
        <textarea
          value={value}
          onChange={onChange}
          required={required}
          rows={rows}
          placeholder={focused ? placeholder : ''}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={baseClass + ' placeholder:text-white/25'}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={focused ? placeholder : ''}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={baseClass + ' placeholder:text-white/25'}
        />
      )}
      {/* scan line on focus */}
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-lime"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: 'left' }}
      />
    </div>
  )
}

export default function ContactSection() {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hoverInfo, setHoverInfo] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const loadTimeRef = useRef<number>(0)

  useEffect(() => {
    loadTimeRef.current = Date.now()
  }, [])

  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    const honey = (e.currentTarget.elements.namedItem('_hp') as HTMLInputElement)?.value ?? ''
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          elapsed: Date.now() - loadTimeRef.current,
          honey,
        }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data?.error || 'Something went wrong.'); return }
      setSent(true)
      track('generate_lead', { form_name: 'contact' })
    } catch {
      setError(c.form.errorNetwork)
    } finally {
      setSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  }

  return (
    <section ref={sectionRef} className="relative bg-navy min-h-screen pt-36 pb-24 overflow-hidden">

      {/* Background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(163,230,53,0.12)_0%,transparent_60%),radial-gradient(ellipse_60%_50%_at_-10%_80%,rgba(163,230,53,0.08)_0%,transparent_55%),linear-gradient(160deg,#0d1f0f_0%,#0a1628_40%,#060e1a_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <FloatingOrb className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.06] blur-[140px] pointer-events-none" />
      <FloatingOrb className="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-lime/[0.05] blur-[120px] pointer-events-none" />

      {/* Ticker tape */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: [0, -800] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          {[...Array(6)].map((_, i) => (
            <span key={i} className="font-body text-[9px] uppercase tracking-[0.4em] text-lime/25 py-1">
              {c.ticker}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-20"
        >
          <motion.p variants={itemVariants} className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-5">
            {c.eyebrow}
          </motion.p>
          <div className="overflow-hidden">
            <motion.h1
              variants={{ hidden: { y: '100%' }, visible: { y: 0, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } } }}
              className="font-heading text-[clamp(2.5rem,6vw,7rem)] leading-[0.88] tracking-tight uppercase text-white"
            >
              {c.heading.main}<span className="text-lime">{c.heading.accent}</span>
            </motion.h1>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="origin-left mt-6 w-24 h-0.5 bg-lime"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

          {/* ── Left column ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.p variants={itemVariants} className="font-body text-white/45 text-base leading-relaxed mb-14 max-w-md">
              {c.subtext}
            </motion.p>

            <div className="space-y-4">
              {INFO.map((item, i) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  onMouseEnter={() => setHoverInfo(i)}
                  onMouseLeave={() => setHoverInfo(null)}
                  className="group relative flex gap-5 p-5 border border-white/[0.06] cursor-default overflow-hidden transition-colors duration-300 hover:border-lime/20"
                >
                  {/* Hover fill */}
                  <motion.div
                    className="absolute inset-0 bg-lime/[0.04] pointer-events-none"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoverInfo === i ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                    style={{ transformOrigin: 'left' }}
                  />

                  <div className="relative w-11 h-11 rounded-full border border-lime/25 bg-lime/[0.08] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-lime/20 group-hover:border-lime/50 transition-all duration-300">
                    <motion.div
                      animate={hoverInfo === i ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.6, ease: 'easeInOut' }}
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  <div className="relative">
                    <p className="font-body text-[10px] uppercase tracking-widest text-white/25 mb-1.5">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-white/65 text-sm hover:text-lime transition-colors duration-300 leading-relaxed"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-body text-white/65 text-sm leading-relaxed">{item.value}</p>
                    )}
                  </div>

                  {/* Corner accent */}
                  <motion.div
                    className="absolute bottom-0 right-0 w-6 h-6 pointer-events-none"
                    animate={hoverInfo === i ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="absolute bottom-0 right-0 w-px h-4 bg-lime/60" />
                    <div className="absolute bottom-0 right-0 w-4 h-px bg-lime/60" />
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Contextual internal links */}
            <motion.p
              variants={itemVariants}
              className="font-body text-white/40 text-sm leading-relaxed mt-8 max-w-md"
            >
              You may also find what you need on the{' '}
              <Link href="/platform" className="text-lime hover:text-white transition-colors duration-300">
                MetaTrader 5 platform page
              </Link>
              , or read more{' '}
              <Link href="/mission" className="text-lime hover:text-white transition-colors duration-300">
                about FinVibe Capital
              </Link>
              .
            </motion.p>

            {/* Signature line */}
            <motion.div
              variants={itemVariants}
              className="mt-14 flex items-center gap-4"
            >
              <motion.div
                className="h-px bg-gradient-to-r from-lime/60 to-transparent"
                initial={{ width: 0 }}
                animate={inView ? { width: 48 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
              <span className="font-body text-[10px] uppercase tracking-[0.35em] text-white/20">{c.signature}</span>
            </motion.div>
          </motion.div>

          {/* ── Right column: Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticCard className="relative">
              {/* Animated border glow */}
              <div className="absolute -inset-px overflow-hidden pointer-events-none">
                <motion.div
                  className="absolute inset-0 border border-lime/30"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <div className="absolute -inset-px border border-white/[0.12]" />

              {/* Corner marks */}
              {[
                'top-0 left-0',
                'top-0 right-0 rotate-90',
                'bottom-0 right-0 rotate-180',
                'bottom-0 left-0 -rotate-90',
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className={`absolute ${pos} w-4 h-4 pointer-events-none`}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="absolute top-0 left-0 w-px h-3 bg-lime/70" />
                  <div className="absolute top-0 left-0 w-3 h-px bg-lime/70" />
                </motion.div>
              ))}

              <div className="relative bg-[#061324] p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-lime"
                    animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                  <h2 className="font-heading text-xl uppercase tracking-tight text-white">{c.form.heading}</h2>
                </div>

                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.92, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="py-20 text-center"
                    >
                      <motion.div
                        className="w-16 h-16 rounded-full bg-lime/20 border border-lime/40 flex items-center justify-center mx-auto mb-6"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <svg className="w-7 h-7 fill-lime" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                        </svg>
                      </motion.div>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="font-heading text-lg uppercase text-lime mb-2"
                      >
                        {c.form.success.heading}
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="font-body text-sm text-white/50"
                      >
                        {c.form.success.body}
                      </motion.p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* Honeypot — invisible to humans, filled by bots */}
                      <input name="_hp" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true"
                        style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }} />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <AnimatedInput
                          label={c.form.fields.firstName.label}
                          value={form.firstName}
                          onChange={e => setForm({ ...form, firstName: e.target.value })}
                          placeholder={c.form.fields.firstName.placeholder}
                          required
                        />
                        <AnimatedInput
                          label={c.form.fields.lastName.label}
                          value={form.lastName}
                          onChange={e => setForm({ ...form, lastName: e.target.value })}
                          placeholder={c.form.fields.lastName.placeholder}
                          required
                        />
                      </div>
                      <AnimatedInput
                        label={c.form.fields.phone.label}
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder={c.form.fields.phone.placeholder}
                      />
                      <AnimatedInput
                        label={c.form.fields.email.label}
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder={c.form.fields.email.placeholder}
                        required
                      />
                      <AnimatedInput
                        label={c.form.fields.message.label}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        placeholder={c.form.fields.message.placeholder}
                        required
                        rows={5}
                      />

                      {error && (
                        <p role="alert" className="font-body text-sm text-red-400">{error}</p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={submitting}
                        whileHover={{ scale: submitting ? 1 : 1.01 }}
                        whileTap={{ scale: submitting ? 1 : 0.98 }}
                        className="group relative w-full flex items-center justify-center gap-3 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-8 py-4 overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {/* Shimmer sweep */}
                        <motion.span
                          className="absolute inset-0 bg-white/30 skew-x-12 pointer-events-none"
                          initial={{ x: '-150%' }}
                          whileHover={{ x: '150%' }}
                          transition={{ duration: 0.5, ease: 'easeInOut' }}
                        />
                        <span className="relative">{submitting ? c.form.submitBusy : c.form.submitIdle}</span>
                        {!submitting && (
                          <motion.span
                            className="relative"
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            →
                          </motion.span>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </MagneticCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
