'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const INFO = [
  {
    icon: (
      <svg className="w-4 h-4 fill-lime" viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    label: 'Address',
    content: (
      <p className="font-body text-white/65 text-sm leading-relaxed">
        Ground Floor, Rodney Court Building,<br />
        Rodney Bay, Gros Islet, Saint Lucia
      </p>
    ),
  },
  {
    icon: (
      <svg className="w-4 h-4 fill-lime" viewBox="0 0 24 24">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
      </svg>
    ),
    label: 'Phone',
    content: (
      <a href="tel:+17587310235" className="font-body text-white/65 text-sm hover:text-lime transition-colors duration-300">
        (758) 731-0235
      </a>
    ),
  },
  {
    icon: (
      <svg className="w-4 h-4 fill-lime" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    label: 'Email',
    content: (
      <a href="mailto:info@finvibescapital.com" className="font-body text-white/65 text-sm hover:text-lime transition-colors duration-300">
        info@finvibescapital.com
      </a>
    ),
  },
]

export default function ContactSection() {
  const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="relative bg-navy min-h-screen pt-36 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-lime/[0.04] blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-lime/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Breadcrumb */}
        <div className="flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em] text-white/25 mb-14">
          <Link href="/" className="hover:text-white/50 transition-colors duration-300">Home</Link>
          <span className="w-8 h-px bg-lime/30" />
          <span className="text-lime/60">Contact Us</span>
        </div>

        {/* Heading */}
        <div className="mb-16 md:mb-20">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-5">Get In Touch</p>
          <h1 className="font-heading text-[clamp(2.5rem,6vw,7rem)] leading-[0.88] tracking-tight uppercase text-white">
            CONTACT <span className="text-lime">US</span>
          </h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="origin-left mt-6 w-24 h-0.5 bg-lime"
          />
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-body text-white/45 text-base leading-relaxed mb-12 max-w-md">
              Have questions about our platform or services? Reach out and our team will respond within 24 hours.
            </p>

            <div className="space-y-8">
              {INFO.map((item) => (
                <div key={item.label} className="flex gap-5">
                  <div className="w-10 h-10 rounded-full border border-lime/25 bg-lime/[0.08] flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-body text-[11px] uppercase tracking-widest text-white/25 mb-2">{item.label}</p>
                    {item.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative line */}
            <div className="mt-14 flex items-center gap-4">
              <div className="w-12 h-px bg-lime/40" />
              <span className="font-body text-[10px] uppercase tracking-[0.3em] text-white/20">FinVibe Capital</span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              <div className="absolute -inset-px border border-white/[0.08]" />
              <div className="relative bg-white/[0.03] p-8 md:p-10">
                <h2 className="font-heading text-xl uppercase tracking-tight text-white mb-8">Fill Out the Form</h2>

                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-lime/20 border border-lime/40 flex items-center justify-center mx-auto mb-5">
                      <svg className="w-6 h-6 fill-lime" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                    </div>
                    <p className="font-heading text-lg uppercase text-lime mb-2">Message Sent</p>
                    <p className="font-body text-sm text-white/40">We&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-body text-[11px] uppercase tracking-widest text-white/30 mb-2">First Name</label>
                        <input
                          type="text"
                          value={form.firstName}
                          onChange={e => setForm({ ...form, firstName: e.target.value })}
                          required
                          placeholder="John"
                          className="w-full bg-white/[0.05] border border-white/[0.1] text-white font-body text-sm px-4 py-3 outline-none focus:border-lime/50 transition-colors duration-300 placeholder:text-white/20"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-[11px] uppercase tracking-widest text-white/30 mb-2">Last Name</label>
                        <input
                          type="text"
                          value={form.lastName}
                          onChange={e => setForm({ ...form, lastName: e.target.value })}
                          required
                          placeholder="Doe"
                          className="w-full bg-white/[0.05] border border-white/[0.1] text-white font-body text-sm px-4 py-3 outline-none focus:border-lime/50 transition-colors duration-300 placeholder:text-white/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-body text-[11px] uppercase tracking-widest text-white/30 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (758) 000-0000"
                        className="w-full bg-white/[0.05] border border-white/[0.1] text-white font-body text-sm px-4 py-3 outline-none focus:border-lime/50 transition-colors duration-300 placeholder:text-white/20"
                      />
                    </div>

                    <div>
                      <label className="block font-body text-[11px] uppercase tracking-widest text-white/30 mb-2">Email</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white/[0.05] border border-white/[0.1] text-white font-body text-sm px-4 py-3 outline-none focus:border-lime/50 transition-colors duration-300 placeholder:text-white/20"
                      />
                    </div>

                    <div>
                      <label className="block font-body text-[11px] uppercase tracking-widest text-white/30 mb-2">Message</label>
                      <textarea
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        required
                        rows={5}
                        placeholder="How can we help you?"
                        className="w-full bg-white/[0.05] border border-white/[0.1] text-white font-body text-sm px-4 py-3 outline-none focus:border-lime/50 transition-colors duration-300 placeholder:text-white/20 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group w-full flex items-center justify-center gap-3 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-8 py-4 hover:bg-white transition-colors duration-300"
                    >
                      Send Message
                      <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
