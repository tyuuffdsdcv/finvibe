'use client'
import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'
import Ticker from '@/components/Ticker'
import GradientBars from '@/components/GradientBars'

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

const HEADLINE = ['YOUR', 'TRADES', 'MATTER']

function LampBackground({ controls, className }: { controls: ReturnType<typeof useAnimation>; className?: string }) {
  return (
    <div className={cn('absolute inset-x-0 top-[72px] h-[420px] flex items-start justify-center overflow-hidden z-0', className)}>
      <div className="relative flex w-full h-full scale-y-125 items-center justify-center isolate">
        <motion.div
          initial={{ opacity: 0.5, width: '15rem' }}
          animate={controls}
          style={{ backgroundImage: 'conic-gradient(var(--conic-position), var(--tw-gradient-stops))' }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div className="absolute w-[100%] left-0 bg-navy h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute w-40 h-[100%] left-0 bg-navy bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0.5, width: '15rem' }}
          animate={controls}
          style={{ backgroundImage: 'conic-gradient(var(--conic-position), var(--tw-gradient-stops))' }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-cyan-500 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div className="absolute w-40 h-[100%] right-0 bg-navy bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute w-[100%] right-0 bg-navy h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>
        <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-navy blur-2xl" />
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
        <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-50 blur-3xl" />
        <motion.div
          initial={{ width: '8rem' }}
          animate={controls}
          className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-cyan-400 blur-2xl"
        />
        <motion.div
          initial={{ width: '15rem' }}
          animate={controls}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-cyan-400"
        />
        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-navy" />
      </div>
    </div>
  )
}

const itemVariants = {
  hidden: { opacity: 0, y: -28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' as const, delay: i * 0.12 },
  }),
}

let loaderDone = false

export default function Hero() {
  const lampControls = useAnimation()
  const contentControls = useAnimation()

  useEffect(() => {
    const startAnimations = () => {
      lampControls.start({ opacity: 1, width: '30rem', transition: { duration: 0.8, ease: 'easeInOut' } })
      setTimeout(() => contentControls.start('visible'), 800)
    }

    if (loaderDone) {
      startAnimations()
      return
    }

    const onLoaderExit = () => {
      loaderDone = true
      // Wait for loader's 800ms fade-out, then open the lamp
      setTimeout(startAnimations, 800)
    }

    window.addEventListener('loader:exit', onLoaderExit)
    return () => window.removeEventListener('loader:exit', onLoaderExit)
  }, [lampControls, contentControls])

  return (
    <section className="relative w-full h-screen min-h-[680px] overflow-hidden bg-navy">
      {/* Gradient bars */}
      <GradientBars />

      {/* Lamp effect */}
      <LampBackground controls={lampControls} />

      {/* Bottom fade overlay */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy to-transparent z-[2]" />

      {/* Ambient blobs */}
      <div className="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.04] blur-[120px] pointer-events-none z-[1]" />
      <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-lime/[0.03] blur-[80px] pointer-events-none z-[1]" />

      {/* ── Content ── */}
      <div className="relative z-30 h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24 text-center -translate-y-16 lg:translate-y-4 2xl:-translate-y-16">
        {/* Headline words - each word is its own staggered item */}
        <div className="space-y-0">
          {HEADLINE.map((word, i) => (
            <motion.div
              key={word}
              custom={i}
              initial="hidden"
              animate={contentControls}
              variants={itemVariants}
              className="leading-none"
            >
              <span
                className={`block font-heading leading-[0.9] tracking-tight uppercase
                  text-[clamp(2.8rem,4.8vw,5.5rem)]
                  2xl:text-[clamp(2.8rem,4.2vw,5.5rem)]
                  ${i === 2 ? 'text-lime' : 'text-white'}`}
              >
                {word}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          custom={3}
          initial="hidden"
          animate={contentControls}
          variants={itemVariants}
          className="mt-8 w-20 h-0.5 bg-lime mx-auto"
        />

        <motion.p
          custom={4}
          initial="hidden"
          animate={contentControls}
          variants={itemVariants}
          className="mt-6 text-white/50 text-base md:text-lg font-body leading-relaxed max-w-md"
        >
          You deserve the best. Make your move - invest in a secure future today.
        </motion.p>

        <motion.div
          custom={5}
          initial="hidden"
          animate={contentControls}
          variants={itemVariants}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contact"
            className="group flex items-center gap-3 bg-lime text-navy font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-colors duration-300"
          >
            Contact Now
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
          <a
            href="#register"
            className="group flex items-center gap-3 border border-white/40 text-white font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:border-lime/60 hover:text-lime transition-all duration-300"
          >
            Register
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </motion.div>
      </div>

      {/* Ticker pinned to bottom */}
      <div className="absolute bottom-0 inset-x-0 z-30">
        <Ticker />
      </div>
    </section>
  )
}
