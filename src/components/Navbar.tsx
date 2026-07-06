'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import t from '@/data/text.json'

const { links: NAV_LINKS, cta: NAV_CTA } = t.navbar

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [entered, setEntered] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 60)
      if (currentY > lastY && currentY > 80) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastY = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? '-100%' : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: entered ? 0.4 : 0.6, delay: entered ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setEntered(true)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-white shadow-sm border-b border-gray-100'
            : 'py-6 bg-white shadow-sm border-b border-gray-100'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img src="/logo/Logo _Acid Green-1.svg" alt="FinVibe" className="h-9 w-auto" />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover-line font-body text-sm uppercase tracking-widest text-navy/60 hover:text-navy transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://my.finvibescapital.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-navy text-white font-heading text-xs uppercase tracking-widest px-6 py-3 hover:bg-navy/90 transition-colors duration-300"
            >
              Login
            </a>
            <a
              href="https://my.finvibescapital.com/register"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-6 py-3 hover:bg-white transition-colors duration-300"
            >
              {NAV_CTA}
              <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-navy transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-navy transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-navy transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy flex flex-col items-center justify-center gap-8 pt-24"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={link.href}
                  className="font-heading text-4xl uppercase text-white hover:text-lime transition-colors duration-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <a
                href="https://my.finvibescapital.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white font-heading text-sm uppercase tracking-widest px-8 py-4 inline-block hover:bg-blue-500 transition-colors duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a
                href="https://my.finvibescapital.com/register"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 bg-lime text-navy font-heading text-sm uppercase tracking-widest px-8 py-4 inline-block"
                onClick={() => setMenuOpen(false)}
              >
                {NAV_CTA} →
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
