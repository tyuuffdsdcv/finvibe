'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const IMPROVEMENTS = [
  { num: '01', text: 'Enhancing execution speed and stability', fill: 88 },
  { num: '02', text: 'Expanding market access across global instruments', fill: 76 },
  { num: '03', text: 'Providing trader-focused features and tools', fill: 92 },
  { num: '04', text: 'Delivering responsive and reliable support', fill: 82 },
]

export default function MissionBuilt() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading words clip-reveal
      gsap.from('.mb-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.mb-heading',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

      // Label fade-up
      gsap.fromTo('.mb-label',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: '.mb-label', start: 'top 90%', end: 'top 65%', scrub: 1 } }
      )

      // Divider expand
      gsap.fromTo('.mb-divider',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '.mb-divider', start: 'top 90%', end: 'top 65%', scrub: 1 } }
      )

      // Intro paragraph
      gsap.fromTo('.mb-intro',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: '.mb-intro', start: 'top 95%', end: 'top 65%', scrub: 1 } }
      )

      // List items slide in individually
      gsap.utils.toArray<HTMLElement>('.mb-item').forEach((el) => {
        gsap.fromTo(el,
          { x: -60, opacity: 0 },
          { x: 0, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 65%', scrub: 1 } }
        )
      })

      // Progress bars fill as item enters
      gsap.utils.toArray<HTMLElement>('.mb-fill').forEach((bar) => {
        const target = Number(bar.dataset.fill ?? 70)
        gsap.fromTo(bar,
          { width: '0%' },
          { width: `${target}%`, ease: 'none',
            scrollTrigger: { trigger: bar, start: 'top 95%', end: 'top 65%', scrub: 1 } }
        )
      })

      // Right image panel
      gsap.fromTo('.mb-panel',
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: '.mb-panel', start: 'top 90%', end: 'top 45%', scrub: 1 } }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy overflow-hidden py-24 lg:py-0 lg:min-h-screen lg:flex lg:items-center">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-lime/[0.08] blur-[120px] pointer-events-none" />

      {/* Desktop full-bleed right image - absolute, same as original */}
      <div className="mb-panel hidden lg:block absolute top-0 right-0 w-[48%] h-full pointer-events-none">
        <Image
          src="/images/guys_.png"
          alt="Traders"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">


        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="mb-label font-body text-[11px] uppercase tracking-[0.3em] text-white/50 mb-6">
            Built for Traders
          </p>
          <div className="mb-heading overflow-hidden">
            {['DESIGNED', 'FOR', 'GROWTH'].map((w) => (
              <div key={w} className="inline-block overflow-hidden mr-[0.3em] last:mr-0">
                <span className="mb-word inline-block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.92] tracking-tight uppercase text-white">
                  {w}
                </span>
              </div>
            ))}
          </div>
          <div className="mb-divider origin-left mt-6 w-full h-px bg-white/[0.1]" />
        </div>

        {/* Content - constrained to left half on desktop */}
        <div className="lg:max-w-[52%]">
          <p className="mb-intro font-body text-white/55 text-base leading-relaxed mb-12">
            At our core, we believe that trading should be accessible, fair, and efficient for everyone -
            from beginners to experienced professionals.
          </p>

          <div className="space-y-0">
            <p className="font-body text-[11px] uppercase tracking-[0.25em] text-white/40 mb-4">
              We continuously improve our platform by:
            </p>
            {IMPROVEMENTS.map((item) => (
              <div
                key={item.num}
                className="mb-item group border-b border-white/[0.08] py-6 flex items-center gap-6 cursor-default"
              >
                <span className="font-heading text-[11px] text-white/25 uppercase tracking-widest min-w-[2.5rem]">
                  {item.num}
                </span>
                <div className="flex-1">
                  <p className="font-body text-white/60 text-base group-hover:text-white transition-colors duration-300 mb-3">
                    {item.text}
                  </p>
                  <div className="h-[3px] bg-white/[0.08] rounded-full overflow-hidden">
                    <div
                      className="mb-fill h-full bg-lime rounded-full"
                      data-fill={item.fill}
                      style={{ width: '0%' }}
                    />
                  </div>
                </div>
                <span className="text-white/15 group-hover:text-white/50 transition-all duration-300 transform group-hover:translate-x-1 text-lg">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
