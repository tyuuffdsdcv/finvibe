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
  const stickyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: stickyRef.current,
          anticipatePin: 1,
        },
      })

      // 1. Label + heading words sweep in
      tl.from('.mb-label', { opacity: 0, y: 20, duration: 0.3 }, 0)
      tl.from('.mb-word', { yPercent: 110, stagger: 0.1, duration: 0.5 }, 0.1)
      tl.from('.mb-divider', { scaleX: 0, duration: 0.4 }, 0.5)

      // 2. Intro paragraph
      tl.from('.mb-intro', { opacity: 0, y: 30, duration: 0.4 }, 0.7)

      // 3. List items slide in one by one
      tl.from('.mb-item', { x: -60, opacity: 0, stagger: 0.15, duration: 0.4 }, 1.0)

      // 4. Progress bars fill after their item appears
      gsap.utils.toArray<HTMLElement>('.mb-fill').forEach((bar, i) => {
        const target = Number(bar.dataset.fill ?? 70)
        tl.fromTo(
          bar,
          { width: '0%' },
          { width: `${target}%`, duration: 0.3, ease: 'power2.out' },
          1.2 + i * 0.15
        )
      })

      // 5. Right image slides in with the heading
      tl.from('.mb-panel', { x: 120, opacity: 0, duration: 0.6, ease: 'power2.out' }, 0.1)

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-white overflow-hidden" style={{ height: '300vh' }}>
      <div ref={stickyRef} className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-lime/[0.08] blur-[120px] pointer-events-none" />

        {/* Full-bleed image on the right half */}
        <div className="mb-panel absolute top-0 right-0 w-[48%] h-full pointer-events-none">
          <Image
            src="/images/guys_.png"
            alt="Traders"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-24">

          {/* Header */}
          <div className="mb-header mb-12 md:mb-16">
            <p className="mb-label font-body text-[11px] uppercase tracking-[0.3em] text-navy/50 mb-6">
              Built for Traders
            </p>
            <div className="overflow-hidden">
              {['DESIGNED', 'FOR', 'GROWTH'].map((w) => (
                <div key={w} className="inline-block overflow-hidden mr-[0.3em] last:mr-0">
                  <span className="mb-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.92] tracking-tight uppercase text-navy">
                    {w}
                  </span>
                </div>
              ))}
            </div>
            <div className="mb-divider origin-left mt-6 w-full h-px bg-navy/[0.1]" />
          </div>

          {/* Intro */}
          <p className="mb-intro font-body text-navy/55 text-base leading-relaxed max-w-2xl mb-12">
            At our core, we believe that trading should be accessible, fair, and efficient for everyone —
            from beginners to experienced professionals.
          </p>

          {/* Content grid — left col only; image is absolute-positioned on the right */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr] gap-16 lg:gap-24 items-start max-w-[52%]">

            {/* Left: list */}
            <div className="space-y-0">
              <p className="font-body text-[11px] uppercase tracking-[0.25em] text-navy/40 mb-4">
                We continuously improve our platform by:
              </p>
              {IMPROVEMENTS.map((item) => (
                <div
                  key={item.num}
                  className="mb-item group border-b border-navy/[0.08] py-6 flex items-center gap-6 cursor-default"
                >
                  <span className="font-heading text-[11px] text-navy/25 uppercase tracking-widest min-w-[2.5rem]">
                    {item.num}
                  </span>
                  <div className="flex-1">
                    <p className="font-body text-navy/60 text-base group-hover:text-navy transition-colors duration-300 mb-3">
                      {item.text}
                    </p>
                    <div className="h-[3px] bg-navy/[0.08] rounded-full overflow-hidden">
                      <div
                        className="mb-fill h-full bg-lime rounded-full"
                        data-fill={item.fill}
                        style={{ width: '0%' }}
                      />
                    </div>
                  </div>
                  <span className="text-navy/15 group-hover:text-navy/50 transition-all duration-300 transform group-hover:translate-x-1 text-lg">
                    →
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
