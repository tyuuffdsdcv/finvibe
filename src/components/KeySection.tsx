'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { allowParallax, playWhileVisible, scrollReveal, settleForReducedMotion } from '@/lib/motion'
import { setupSection } from '@/lib/section-setup'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

const k = t.keySection
const TAGLINES = k.taglines

export default function KeySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => setupSection(() => {
    const ctx = gsap.context(() => {
      gsap.from('.key-word', { yPercent: 110, stagger: 0.07, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.key-tagline', start: 'top 82%', toggleActions: 'play none none reverse' } })
      // Looping glow + ring: only animate while the section is on screen.
      const loops = [
        gsap.to('.key-glow-core', { scale: 1.4, opacity: 0.9, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true }),
        gsap.to('.key-ring', { rotation: 360, duration: 28, ease: 'none', repeat: -1, transformOrigin: '50% 50%', paused: true }),
      ]
      playWhileVisible(sectionRef.current, loops)
      if (allowParallax()) gsap.to('.key-img-inner', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.key-body').forEach((el) => { scrollReveal(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, { start: 'top 95%', end: 'top 60%' }) })
      scrollReveal('.key-img-wrap', { scale: 0.04, opacity: 0, borderRadius: '50%' }, { scale: 1, opacity: 1, borderRadius: '0%' }, { start: 'top 90%', end: 'top 65%', scrub: 1.5 })
      gsap.from('.key-side-line', { scaleY: 0, stagger: 0.1, duration: 1, ease: 'power3.out', transformOrigin: 'top', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } })
    }, sectionRef)
    settleForReducedMotion(ctx)

    return () => ctx.revert()
  }), [])

  return (
    <section ref={sectionRef} className="relative bg-navy overflow-hidden">
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 1.2 }} viewport={{ once: true }} className="origin-left h-px w-full bg-white/[0.06]" />
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-0 items-center min-h-[90vh]">
        <div className="py-20 lg:py-0 flex flex-col justify-center pr-0 lg:pr-16 xl:pr-24">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="mb-10">
            <Image src="/images/mt5.webp" alt="MT5" width={1024} height={1024} sizes="64px" className="h-16 w-auto select-none pointer-events-none" />
          </motion.div>
          <h2 className="key-tagline mb-10">
            {TAGLINES.map((word, i) => (
              <span key={i} className="overflow-hidden inline-block mr-[0.3em] last:mr-0">
                <span className={`key-word inline-block font-heading leading-[0.92] tracking-tight uppercase text-[clamp(2.6rem,5vw,5.5rem)] ${i === TAGLINES.length - 1 ? 'text-lime' : 'text-white'}`}>{word}</span>
              </span>
            ))}
          </h2>
          <p className="key-body font-body text-white/45 text-base leading-relaxed max-w-md mb-10">{k.body}</p>
          <div className="key-body mt-6 flex flex-nowrap gap-2 w-full max-w-full">
            <a href="https://download.terminal.free/cdn/mobile/mt5/ios?server=FinVibes-Trade" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1.5 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[10px] uppercase tracking-[0.18em] px-2.5 py-2.5 transition-all duration-300 flex-1 min-w-0 justify-center whitespace-nowrap"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>{k.downloads[0].label}</a>
            <a href="https://download.terminal.free/cdn/mobile/mt5/android?server=FinVibes-Trade" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1.5 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[10px] uppercase tracking-[0.18em] px-2.5 py-2.5 transition-all duration-300 flex-1 min-w-0 justify-center whitespace-nowrap"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.341a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zm-11.046 0a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zM8.343 5.038l-.963-1.668a.2.2 0 00-.274-.073.2.2 0 00-.073.274l.976 1.692A5.99 5.99 0 0012 4.44c1.44 0 2.754.508 3.791 1.35l.976-1.693a.2.2 0 00-.073-.273.2.2 0 00-.274.073l-.963 1.668A5.96 5.96 0 0012 4.44a5.96 5.96 0 00-3.657 1.198zM9.6 7.32a.48.48 0 110-.96.48.48 0 010 .96zm4.8 0a.48.48 0 110-.96.48.48 0 010 .96zM6.48 8.16h11.04v8.64a.96.96 0 01-.96.96H7.44a.96.96 0 01-.96-.96V8.16z"/></svg>{k.downloads[1].label}</a>
            <a href="https://download.terminal.free/cdn/web/fin.vibes.capital/mt5/finvibes5setup.exe" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1.5 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[10px] uppercase tracking-[0.18em] px-2.5 py-2.5 transition-all duration-300 flex-1 min-w-0 justify-center whitespace-nowrap"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>{k.downloads[2].label}</a>
            <a href="https://webtrade.finvibescapital.com/terminal?utm_campaign=webterminal&utm_source=finvibescapital.com&mode=demo&lang=en&theme-mode=0&theme=greenRed&marketwatch=XAUUSD,XAGUSD%2CEURUSD%2CGBPUSD%2CUSDCHF%2CUSOIL%2CUKOIL%2CDJ30" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-1.5 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[10px] uppercase tracking-[0.18em] px-2.5 py-2.5 transition-all duration-300 flex-1 min-w-0 justify-center whitespace-nowrap"><svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14.7 14.7 0 0 1 0 18M12 3a14.7 14.7 0 0 0 0 18"/></svg>WEBTRADER</a>
          </div>
        </div>
        <div className="key-img-wrap relative flex items-center justify-center h-[550px] lg:h-full min-h-[500px]">
          <div className="key-side-line absolute left-0 top-0 w-px h-full bg-white/[0.04] origin-top" />
          <div className="key-glow-core absolute w-[380px] h-[380px] rounded-full bg-lime/[0.09] blur-[90px] glow-blob" />
          <div className="absolute w-[280px] h-[280px] rounded-full bg-lime/[0.06] blur-[50px] glow-blob" />
          <div className="key-ring absolute w-[460px] h-[460px] rounded-full border border-dashed border-lime/[0.08]" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-lime/[0.05]" style={{ borderStyle: 'dotted' }} />
          <div className="key-img-inner relative z-10 w-[340px] md:w-[440px] lg:w-[500px] xl:w-[560px]" style={{ maskImage: 'radial-gradient(ellipse 70% 68% at 50% 56%, black 25%, rgba(0,0,0,0.7) 50%, transparent 72%)', WebkitMaskImage: 'radial-gradient(ellipse 70% 68% at 50% 56%, black 25%, rgba(0,0,0,0.7) 50%, transparent 72%)' }}>
            <Image src="/images/aa.webp" alt="FinVibe - The Key to Strategic Growth" width={1376} height={768} sizes="(max-width: 768px) 340px, (max-width: 1024px) 440px, (max-width: 1280px) 500px, 560px" className="w-full h-auto select-none pointer-events-none" />
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} viewport={{ once: true }} className="absolute bottom-8 right-0 md:right-4 max-w-[200px] bg-navy/90 md:bg-navy/70 border border-lime/15 p-5 md:backdrop-blur-md"><p className="font-body text-xs text-white/50 leading-relaxed italic">&ldquo;{k.quote}&rdquo;</p></motion.div>
          <div className="absolute top-8 right-0 font-body text-[10px] uppercase tracking-[0.35em] text-white/15 text-right leading-relaxed">Fin<span className="text-lime/40">Vibe</span><br />2024</div>
        </div>
      </div>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} transition={{ duration: 1.2 }} viewport={{ once: true }} className="origin-right h-px w-full bg-white/[0.06]" />
    </section>
  )
}
