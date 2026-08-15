'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import t from '@/data/text.json'
import {
  ACCOUNT_URLS,
  HEADER_LINKS,
  HEADER_MENUS,
  type NavLink,
} from '@/lib/navigation'

const NAV_CTA = t.navbar.cta

/** Shared type/colour treatment for every top-level entry in the desktop bar. */
const TOP_LEVEL =
  'font-body text-sm uppercase tracking-widest transition-colors duration-300'

function Chevron({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 10 6"
      aria-hidden="true"
      className={`w-2.5 h-2.5 flex-shrink-0 transition-transform duration-300 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M1 1l4 4 4-4" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [entered, setEntered] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  /** id of the open desktop dropdown, or null. Only one may be open at a time. */
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  /** id of the expanded mobile accordion group, or null. */
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  const desktopNavRef = useRef<HTMLDivElement>(null)
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const panelRefs = useRef<Record<string, HTMLUListElement | null>>({})

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > 60)
      if (currentY > lastY && currentY > 80) {
        setHidden(true)
        // The bar slides out of view on scroll-down; an open panel would ride
        // out with it, so it is dismissed alongside.
        setOpenMenu(null)
      } else {
        setHidden(false)
      }
      lastY = currentY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Dismiss an open dropdown on any interaction outside the desktop bar —
  // pointer for mouse/touch, focusin for keyboard tabbing past the last item.
  useEffect(() => {
    if (!openMenu) return

    const closeIfOutside = (event: Event) => {
      if (!desktopNavRef.current?.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }

    document.addEventListener('pointerdown', closeIfOutside)
    document.addEventListener('focusin', closeIfOutside)
    return () => {
      document.removeEventListener('pointerdown', closeIfOutside)
      document.removeEventListener('focusin', closeIfOutside)
    }
  }, [openMenu])

  // Escape closes whichever surface is open, returning focus to the dropdown
  // trigger so keyboard users are not dropped back at the top of the document.
  useEffect(() => {
    if (!openMenu && !menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (openMenu) {
        triggerRefs.current[openMenu]?.focus()
        setOpenMenu(null)
      } else {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [openMenu, menuOpen])

  const focusFirstItem = (id: string) => {
    requestAnimationFrame(() => {
      panelRefs.current[id]?.querySelector<HTMLAnchorElement>('a[href]')?.focus()
    })
  }

  const onTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    id: string
  ) => {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    setOpenMenu(id)
    focusFirstItem(id)
  }

  /** Roving arrow-key focus between the linked entries of an open panel. */
  const onPanelKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]')
    )
    if (items.length === 0) return
    event.preventDefault()
    const current = items.indexOf(document.activeElement as HTMLAnchorElement)
    const next =
      event.key === 'ArrowDown'
        ? (current + 1) % items.length
        : (current - 1 + items.length) % items.length
    items[next].focus()
  }

  return (
    <header>
      <motion.nav
        aria-label="Primary"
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
          <Link href="/" className="flex items-center" aria-label="FinVibe Capital — home">
            <img src="/logo/Logo _Acid Green-1.svg" alt="FinVibe" className="h-9 w-auto" />
          </Link>

          {/* Desktop links. The switch is lg, not md: four dropdown triggers
              plus both CTAs overflow the row between 768px and ~860px, so
              tablet widths use the accordion instead. */}
          <div ref={desktopNavRef} className="hidden lg:flex items-center gap-8">
            {HEADER_MENUS.map((menu) => {
              const isOpen = openMenu === menu.id
              return (
                <div key={menu.id} className="relative">
                  <button
                    type="button"
                    ref={(el) => {
                      triggerRefs.current[menu.id] = el
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`nav-menu-${menu.id}`}
                    onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                    onKeyDown={(event) => onTriggerKeyDown(event, menu.id)}
                    className={`hover-line flex items-center gap-1 ${TOP_LEVEL} ${
                      isOpen ? 'text-navy' : 'text-navy/60 hover:text-navy'
                    }`}
                  >
                    {menu.label}
                    <Chevron className={isOpen ? 'rotate-180' : ''} />
                  </button>

                  <ul
                    id={`nav-menu-${menu.id}`}
                    ref={(el) => {
                      panelRefs.current[menu.id] = el
                    }}
                    onKeyDown={onPanelKeyDown}
                    hidden={!isOpen}
                    className="absolute left-0 top-full mt-4 min-w-[13rem] bg-white border border-gray-100 shadow-sm py-2"
                  >
                    {menu.items.map((item) => (
                      <li key={item.label}>
                        <DropdownItem item={item} onNavigate={() => setOpenMenu(null)} />
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}

            {HEADER_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`hover-line ${TOP_LEVEL} text-navy/60 hover:text-navy`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={ACCOUNT_URLS.login}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-navy text-white font-heading text-xs uppercase tracking-widest px-6 py-3 hover:bg-navy/90 transition-colors duration-300"
            >
              Login
            </a>
            <a
              href={ACCOUNT_URLS.register}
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
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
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
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            // justify-start + overflow-y-auto replace the previous centring:
            // the accordion adds enough rows that a centred, non-scrolling
            // column would push entries off-screen on short viewports.
            className="fixed inset-0 z-40 bg-navy flex flex-col items-center justify-start gap-8 pt-24 pb-16 overflow-y-auto"
          >
            <nav aria-label="Mobile" className="flex flex-col items-center gap-8 w-full px-6">
              {HEADER_MENUS.map((menu, i) => {
                const isOpen = openGroup === menu.id
                return (
                  <motion.div
                    key={menu.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex flex-col items-center w-full"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`nav-mobile-${menu.id}`}
                      onClick={() => setOpenGroup(isOpen ? null : menu.id)}
                      className={`flex items-center gap-3 font-heading text-4xl uppercase transition-colors duration-300 ${
                        isOpen ? 'text-lime' : 'text-white hover:text-lime'
                      }`}
                    >
                      {menu.label}
                      <Chevron className={isOpen ? 'rotate-180' : ''} />
                    </button>

                    {/* No `flex`/`block` utility here: those would out-rank the
                        UA `[hidden] { display: none }` rule and leave the panel
                        permanently open. Centring is done with text-center. */}
                    <ul
                      id={`nav-mobile-${menu.id}`}
                      hidden={!isOpen}
                      className="mt-5 space-y-3 text-center"
                    >
                      {menu.items.map((item) => (
                        <li key={item.label}>
                          <MobileItem item={item} onNavigate={() => setMenuOpen(false)} />
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              })}

              {HEADER_LINKS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (HEADER_MENUS.length + i) * 0.08 }}
                >
                  <Link
                    href={item.href}
                    className="font-heading text-4xl uppercase text-white hover:text-lime transition-colors duration-300"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <a
                href={ACCOUNT_URLS.login}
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
                href={ACCOUNT_URLS.register}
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
    </header>
  )
}

function DropdownItem({ item, onNavigate }: { item: NavLink; onNavigate: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="block px-5 py-2 font-body text-sm text-navy/60 hover:bg-lime/15 hover:text-navy transition-colors duration-300"
    >
      {item.label}
    </Link>
  )
}

function MobileItem({ item, onNavigate }: { item: NavLink; onNavigate: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="font-body text-lg uppercase tracking-widest text-white/60 hover:text-lime transition-colors duration-300"
    >
      {item.label}
    </Link>
  )
}
