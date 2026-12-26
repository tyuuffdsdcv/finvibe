"use client";

import { useRef } from 'react';
import { motion, useAnimate } from 'framer-motion';
import { runWhileVisible } from '@/lib/run-while-visible';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollReveal, settleForReducedMotion } from '@/lib/motion';
import { setupSection } from '@/lib/section-setup';
import { useEffect } from 'react';
import t from '@/data/text.json'

const pt = t.partners

gsap.registerPlugin(ScrollTrigger);

// Inline SVG logos - no external files needed
const LOGOS = [
  {
    id: 'mastercard',
    label: 'Mastercard',
    svg: (
      <svg viewBox="0 0 60 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-10 w-auto">
        <circle cx="22" cy="19" r="18" fill="#EB001B" />
        <circle cx="38" cy="19" r="18" fill="#F79E1B" />
        <path d="M30 5.8a18 18 0 0 1 0 26.4A18 18 0 0 1 30 5.8z" fill="#FF5F00" />
      </svg>
    ),
  },
  {
    id: 'visa',
    label: 'Visa',
    svg: (
      <svg viewBox="0 0 80 28" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 md:h-8 w-auto">
        <text x="0" y="24" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="30" fill="white" letterSpacing="-1">VISA</text>
      </svg>
    ),
  },
  {
    id: 'tether',
    label: 'Tether (USDT)',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-10 w-auto">
        <polygon points="30,2 58,16 58,44 30,58 2,44 2,16" fill="#26A17B" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="28" fill="white">₮</text>
      </svg>
    ),
  },
  {
    id: 'neteller',
    label: 'Neteller',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-10 w-auto">
        <rect width="60" height="60" rx="12" fill="#6DBE45" />
        <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="32" fill="white">N</text>
      </svg>
    ),
  },
  {
    id: 'skrill',
    label: 'Skrill',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-10 w-auto">
        <rect width="60" height="60" rx="12" fill="#862165" />
        <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="26" fill="white">⯮⯮</text>
      </svg>
    ),
  },
];

// Duplicate for seamless loop
const TRACK = [...LOGOS, ...LOGOS, ...LOGOS];

export default function Partners() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [trackRef, animateTrack] = useAnimate<HTMLDivElement>();

  // Logo marquee: started only when the section nears the viewport and paused
  // whenever it is off screen or the tab is in the background. Same motion as
  // before (18s linear loop over one third of the track).
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let controls: ReturnType<typeof animateTrack> | null = null;
    return runWhileVisible(
      el,
      () => {
        if (!controls) {
          controls = animateTrack(
            el,
            { x: ['0%', '-33.333%'] },
            { duration: 18, ease: 'linear', repeat: Infinity },
          );
        } else {
          controls.play();
        }
      },
      () => controls?.pause(),
      '200px 0px',
    );
  }, [trackRef, animateTrack]);

  useEffect(() => setupSection(() => {
    const ctx = gsap.context(() => {
      gsap.from('.partners-heading-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.partners-header',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.utils.toArray<HTMLElement>('.partners-body').forEach((el) => {
        scrollReveal(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, { start: 'top 95%', end: 'top 60%' });
      });
    }, sectionRef);
    settleForReducedMotion(ctx);

    return () => ctx.revert();
  }), []);

  return (
    <section ref={sectionRef} id="partners" className="relative bg-navy overflow-hidden py-24 md:py-32">
      {/* Subtle dot texture */}
      <div className="absolute inset-0 bg-dot opacity-10 pointer-events-none" />

      {/* ── Header ── */}
      <div className="partners-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-16 text-center">
        <p className="partners-body font-body text-[11px] uppercase tracking-[0.3em] text-white/70 mb-6">
          {pt.eyebrow}
        </p>

        <h2 className="overflow-hidden mb-6">
          <span className="inline-block clip-line overflow-hidden">
            <span className="partners-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight uppercase text-white">
              {pt.heading}
            </span>
          </span>
        </h2>

        <p className="partners-body font-body text-white/50 text-base leading-relaxed max-w-xl mx-auto">
          {pt.subtext}
        </p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.06]"
        />
      </div>

      {/* ── Marquee ── */}
      <div className="partners-body relative w-full overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-64 z-10 bg-gradient-to-r from-navy via-navy/80 to-transparent pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-64 z-10 bg-gradient-to-l from-navy via-navy/80 to-transparent pointer-events-none" />

        <div
          ref={trackRef}
          className="flex items-center gap-8 md:gap-16 w-max"
        >
          {TRACK.map((logo, i) => (
            <div
              key={`${logo.id}-${i}`}
              className="flex items-center justify-center px-4 py-2 md:px-8 md:py-4 cursor-default select-none"
              title={logo.label}
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
