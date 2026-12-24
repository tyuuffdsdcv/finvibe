"use client";

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollReveal, settleForReducedMotion } from '@/lib/motion';
import { setupSection } from '@/lib/section-setup';
import dynamic from 'next/dynamic';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

import t from '@/data/text.json'
import { useNearViewport } from '@/lib/use-near-viewport'

const MeshCanvas = dynamic(() => import('./WhyFinVibeMesh'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 z-0" />,
});

const wf = t.whyFinVibe
const STEPS = wf.steps



// --- Main Section ---
export default function WhyFinVibe() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Only mount the live 3D mesh on desktop-width screens (md and up).
  const [showMesh, setShowMesh] = useState(false);
  // Three.js is fetched only once the section nears the viewport.
  const [meshRef, meshNear] = useNearViewport<HTMLDivElement>();
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setShowMesh(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => setupSection(() => {
    const ctx = gsap.context(() => {
      // Heading words - play on enter, reverse on leave (matches About.tsx)
      gsap.from('.why-heading-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.why-section-header',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });

      // Subtitle - scrub in/out (matches About.tsx about-body pattern)
      gsap.utils.toArray<HTMLElement>('.why-body').forEach((el) => {
        scrollReveal(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, { start: 'top 95%', end: 'top 60%' });
      });

      // Step cards - scrub in/out (matches About.tsx about-pillar pattern)
      gsap.utils.toArray<HTMLElement>('.why-step').forEach((card) => {
        scrollReveal(card, { y: 90, opacity: 0 }, { y: 0, opacity: 1 }, { start: 'top 95%', end: 'top 55%' });
      });
    }, sectionRef);
    settleForReducedMotion(ctx);

    return () => ctx.revert();
  }), []);

  return (
    <section ref={sectionRef} id="why" className="relative bg-navy overflow-hidden py-24 md:py-36">
      {/* Three.js gravitational mesh — desktop only. On phones the live 3D
          animation is replaced by a still render of the same mesh, so phones
          never download Three.js or run the animation loop. */}
      <div ref={meshRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />
      {showMesh ? (
        meshNear ? <MeshCanvas /> : <div className="absolute inset-0 z-0" />
      ) : (
        <Image
          src="/images/why-mesh-mobile.webp"
          alt=""
          aria-hidden="true"
          width={750}
          height={1624}
          sizes="100vw"
          className="md:hidden pointer-events-none absolute left-0 top-0 z-0 h-screen w-screen object-cover"
        />
      )}

      {/* Dark overlay so text stays legible over the mesh */}
      <div className="absolute inset-0 z-[1] bg-navy/60" />

      {/* ── Header ── */}
      <div className="why-section-header relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-6 text-center">
        <p className="why-body font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">
          {wf.eyebrow}
        </p>

        <h2 className="mb-8">
          <span className="block overflow-hidden mb-3">
            <span className="clip-line overflow-hidden inline-block">
              <span className="why-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight text-white">
                {wf.heading.line1}
              </span>
            </span>
          </span>

          <span className="block overflow-hidden">
            <span className="clip-line overflow-hidden inline-block">
              <span className="why-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight text-lime">
                {wf.heading.line2}
              </span>
            </span>
          </span>
        </h2>

        <p className="why-body font-body text-white/40 text-base leading-relaxed max-w-xl mx-auto">
          {wf.subtext}
        </p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.06]"
        />
      </div>

      {/* ── Steps ── */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
        {STEPS.map((step) => (
          <div
            key={step.id}
            className="why-step group flex flex-col items-center text-center px-8 py-12 hover:bg-white/[0.03] transition-colors duration-500"
          >
            <span className="font-heading text-[clamp(3.5rem,7vw,6rem)] leading-none text-lime/20 group-hover:text-lime/50 transition-colors duration-500 mb-4 select-none">
              {step.num}
            </span>
            <h3 className="font-heading text-[clamp(1.6rem,2.5vw,2.2rem)] uppercase tracking-tight text-white mb-4 group-hover:text-lime/90 transition-colors duration-500">
              {step.title}
            </h3>
            <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">
              {step.body}
            </p>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="why-body relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 flex justify-center">
        <motion.a
          href="https://my.finvibescapital.com/register"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-3 bg-lime text-navy font-heading text-[13px] uppercase tracking-widest px-8 py-4 hover:bg-lime/90 transition-colors duration-300"
        >
          {wf.cta}
        </motion.a>
      </div>
    </section>
  );
}
