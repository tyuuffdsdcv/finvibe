'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading words - play on enter, reverse on leave
      gsap.from('.cta-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.cta-headline',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

      // Sub + buttons - scrub in/out
      gsap.utils.toArray<HTMLElement>('.cta-sub, .cta-buttons').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        )
      })

      // Background glow expand
      gsap.from('.cta-glow', {
        scale: 0.3,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })

      // Bull image parallax
      gsap.to('.cta-bull', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="relative bg-navy overflow-hidden py-28 md:py-40">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Glow */}
      <div className="cta-glow absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] bg-lime/[0.07] blur-[120px] rounded-full animate-pulse-glow" />
      </div>

      {/* Bull image */}
      <div className="cta-bull absolute right-0 bottom-0 w-[40%] max-w-125 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/bull-with-arrow-pointing-right (1).png"
          alt=""
          className="w-full h-auto mix-blend-screen"
        />
      </div>

      {/* Top separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="absolute top-0 left-0 right-0 origin-left h-px bg-white/[0.06]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-6 h-px bg-lime" />
          <span className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
            Your Move
          </span>
        </motion.div>

        {/* Headline */}
        <div className="cta-headline mb-10">
          {[['YOUR'], ['MONEY,'], ['OUR', 'MISSION']].map((line, li) => (
            <div key={li} className="flex flex-wrap gap-x-[0.25em]">
              {line.map((word) => (
                <div key={word} className="overflow-hidden">
                  <span className="cta-word block font-heading text-[clamp(3.5rem,9vw,9.5rem)] leading-[0.88] tracking-tighter uppercase text-white">
                    {word === 'MISSION' ? (
                      <span className="text-lime">{word}</span>
                    ) : word}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <p className="cta-sub mb-12 text-white/40 font-body text-lg leading-relaxed max-w-lg">
          You deserve the best. Trade with ultra-low commissions, lightning-fast execution, and the security of a globally trusted broker. Make your move today.
        </p>

        <div className="cta-buttons flex flex-wrap gap-4 mb-24">
          <motion.a
            href="https://my.finvibescapital.com/login"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 bg-lime text-navy font-heading text-[11px] uppercase tracking-[0.2em] px-10 py-5 hover:bg-white transition-colors duration-300 text-lg"
          >
            Start Trading Now
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </motion.a>
          <motion.a
            href="/platform"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 border border-white/20 text-white font-heading text-[11px] uppercase tracking-[0.2em] px-10 py-5 hover:border-lime/40 hover:text-lime transition-all duration-300"
          >
            Explore Markets
          </motion.a>
        </div>

        {/* Contact info */}
        <div className="pt-10 border-t border-white/[0.06] grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Address', value: 'Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia' },
            { label: 'Phone', value: '(758) 731-0235' },
            { label: 'Email', value: 'info@finvibescapital.com' },
          ].map((c) => (
            <div key={c.label}>
              <div className="font-body text-[11px] uppercase tracking-[0.25em] text-lime/50 mb-2">{c.label}</div>
              <div className="font-body text-white/60 text-sm">{c.value}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
