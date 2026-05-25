'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function RegisterSection() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <section className="relative bg-navy min-h-screen flex items-start overflow-hidden pt-36 pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(163,230,53,0.12)_0%,transparent_60%),radial-gradient(ellipse_60%_50%_at_-10%_80%,rgba(163,230,53,0.08)_0%,transparent_55%),linear-gradient(160deg,#0d1f0f_0%,#0a1628_40%,#060e1a_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.06] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-lime/[0.05] blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Breadcrumb */}
        <div className="flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em] text-white/25 mb-14">
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left: Branding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pt-2"
          >
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-5">Client Portal</p>
            <h1 className="font-heading text-[clamp(2.5rem,5.5vw,6.5rem)] leading-[0.88] tracking-tight uppercase text-white">
              WELCOME<br /><span className="text-lime">BACK</span>
            </h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="origin-left mt-6 mb-8 w-24 h-0.5 bg-lime"
            />
            <p className="font-body text-white/40 text-base leading-relaxed max-w-sm">
              Access your FinVibe Capital trading account. Manage positions, monitor performance, and trade with confidence.
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-3">
              {[
                { v: '300+', l: 'Instruments' },
                { v: '150+', l: 'Countries' },
                { v: '24/7', l: 'Support' },
              ].map(s => (
                <div key={s.l} className="border border-white/[0.08] bg-white/[0.03] p-4">
                  <div className="font-heading text-2xl text-lime leading-none">{s.v}</div>
                  <div className="font-body text-[10px] uppercase tracking-widest text-white/30 mt-1">{s.l}</div>
                </div>
              ))}
            </div>

            {/* Decorative ring */}
            <div className="mt-14 hidden lg:block w-[160px] h-[160px] opacity-[0.1]">
              <div className="animate-spin-slow w-full h-full">
                <svg viewBox="0 0 160 160" className="w-full h-full" fill="none">
                  <circle cx="80" cy="80" r="72" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="5 12" />
                  <circle cx="80" cy="80" r="48" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="3 7" />
                  <circle cx="80" cy="8" r="3" fill="#ceff00" />
                  <circle cx="152" cy="80" r="3" fill="#ceff00" />
                  <circle cx="80" cy="152" r="3" fill="#ceff00" />
                  <circle cx="8" cy="80" r="3" fill="#ceff00" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Right: Login + registration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {/* Login card */}
            <div className="relative">
              <div className="absolute -inset-px border border-white/[0.18]" />
              <div className="relative bg-[#0f2645] p-8 md:p-10">
                <h2 className="font-heading text-xl uppercase tracking-tight text-white mb-8">
                  Welcome! Please login
                </h2>

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block font-body text-[11px] uppercase tracking-widest text-white/85 mb-2">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-transparent border border-white/[0.3] text-white font-body text-sm px-4 py-3 outline-none focus:border-lime transition-colors duration-300 placeholder:text-white/50"
                    />
                  </div>

                  <div>
                    <label className="block font-body text-[11px] uppercase tracking-widest text-white/85 mb-2">Password</label>
                    <div className="relative">
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        required
                        placeholder="••••••••"
                        className="w-full bg-transparent border border-white/[0.3] text-white font-body text-sm px-4 py-3 pr-12 outline-none focus:border-lime transition-colors duration-300 placeholder:text-white/50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors duration-300"
                        aria-label={showPass ? 'Hide password' : 'Show password'}
                      >
                        {showPass ? (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <a
                      href="#"
                      className="font-body text-[11px] uppercase tracking-widest text-white/60 hover:text-lime transition-colors duration-300"
                    >
                      Forgot your password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="group w-full flex items-center justify-center gap-3 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-8 py-4 hover:bg-white transition-colors duration-300"
                  >
                    Login
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Registration options */}
            <div className="relative">
              <div className="absolute -inset-px border border-white/[0.18]" />
              <div className="relative bg-[#0f2645] p-8">
                <p className="font-body text-sm text-white/70 mb-6">
                  Not yet registered to{' '}
                  <span className="text-white">finvibescapital</span>?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="/register"
                    className="group flex items-center justify-center gap-2 bg-navy text-white font-heading text-[11px] uppercase tracking-widest px-6 py-4 hover:bg-navy/80 transition-all duration-300"
                  >
                    Open Real Account
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                  <a
                    href="/register"
                    className="group flex items-center justify-center gap-2 border border-white/30 text-white/70 font-heading text-[11px] uppercase tracking-widest px-6 py-4 hover:border-white hover:text-white transition-all duration-300"
                  >
                    Open Demo Account
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
