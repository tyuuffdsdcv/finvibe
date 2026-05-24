'use client'
import MagicRings from './MagicRings'

const MISSION_TEXT =
  'Our mission is to empower traders with the tools, speed, and confidence they need to succeed in fast-moving financial markets by providing a secure, transparent, and high-performance trading environment. Through advanced technology, ultra-fast execution, and competitive conditions, we enable traders to focus on making smarter decisions and growing their capital without unnecessary barriers.'

export default function MissionHero() {
  return (
    <section className="relative w-full h-screen min-h-[680px] overflow-hidden bg-navy flex items-center justify-center">

      {/* MagicRings — full-section background, pointer events on so mouse follow works */}
      <div className="absolute inset-0">
        <MagicRings
          color="#ceff00"
          colorTwo="#00ffcc"
          ringCount={5}
          speed={0.7}
          attenuation={9}
          lineThickness={2}
          baseRadius={0.3}
          radiusStep={0.12}
          scaleRate={0.12}
          opacity={0.85}
          noiseAmount={0.04}
          ringGap={1.6}
          fadeIn={0.7}
          fadeOut={0.5}
          followMouse={true}
          mouseInfluence={0.2}
          parallax={0.05}
        />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6 px-6 max-w-3xl w-full pointer-events-none select-none">

        <div className="flex items-center gap-2.5">
          <span className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-lime/70">
          </span>
        </div>

        <h1 className="font-heading text-[clamp(1.8rem,4vw,5.5rem)] font-black uppercase leading-[0.9] tracking-tight">
          <span className="block text-white">Empowering</span>
          <span className="block text-lime">Traders</span>
          <span className="block text-white/20">Worldwide</span>
        </h1>

        <div className="w-10 h-px bg-lime/30" />

        <p className="font-body text-base md:text-lg leading-relaxed text-white/70 max-w-2xl">
          {MISSION_TEXT}
        </p>
      </div>
    </section>
  )
}
