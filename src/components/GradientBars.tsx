'use client'
import React, { CSSProperties } from 'react'

interface GradientBarsProps {
  numBars?: number
  gradientFrom?: string
  gradientTo?: string
  animationDuration?: number
}

export default function GradientBars({
  numBars = 18,
  gradientFrom = 'rgba(206,255,0,0.18)',
  gradientTo = 'transparent',
  animationDuration = 2.4,
}: GradientBarsProps) {
  const barHeight = (index: number, total: number) => {
    const position = index / (total - 1)
    const distanceFromCenter = Math.abs(position - 0.5)
    return 30 + 70 * Math.pow(distanceFromCenter * 2, 1.2)
  }

  return (
    <>
      <style>{`
        @keyframes pulseBar {
          0%   { transform: scaleY(var(--initial-scale)); }
          100% { transform: scaleY(calc(var(--initial-scale) * 0.65)); }
        }
      `}</style>

      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="flex h-full w-full" style={{ transform: 'translateZ(0)' }}>
          {Array.from({ length: numBars }).map((_, i) => {
            const scale = barHeight(i, numBars) / 100
            return (
              <div
                key={i}
                style={{
                  flex: `1 0 calc(100% / ${numBars})`,
                  maxWidth: `calc(100% / ${numBars})`,
                  height: '100%',
                  background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})`,
                  transformOrigin: 'bottom',
                  animation: `pulseBar ${animationDuration}s ease-in-out infinite alternate`,
                  animationDelay: `${i * 0.1}s`,
                  '--initial-scale': scale,
                } as CSSProperties}
              />
            )
          })}
        </div>
      </div>
    </>
  )
}
