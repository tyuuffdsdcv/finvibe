'use client'
import React, { useState, useEffect, CSSProperties } from 'react'

export interface CybercoreBackgroundProps {
  beamCount?: number
}

const DEFAULT_BEAM_COUNT = 70

const CybercoreBackground: React.FC<CybercoreBackgroundProps> = ({
  beamCount = DEFAULT_BEAM_COUNT,
}) => {
  const [beams, setBeams] = useState<
    Array<{ id: number; type: 'primary' | 'secondary'; style: CSSProperties }>
  >([])

  useEffect(() => {
    const generated = Array.from({ length: beamCount }).map((_, i) => {
      const riseDur = Math.random() * 3 + 5
      const fadeDur = riseDur
      const type = Math.random() < 0.15 ? 'secondary' : 'primary'
      return {
        id: i,
        type,
        style: {
          left: `${Math.random() * 100}%`,
          width: `${Math.floor(Math.random() * 2) + 1}px`,
          animationDelay: `${Math.random() * 6}s`,
          animationDuration: `${riseDur}s, ${fadeDur}s`,
        },
      }
    })
    setBeams(generated)
  }, [beamCount])

  return (
    <div
      className="cybercore-scene"
      role="img"
      aria-label="Animated cybercore grid background"
    >
      <div className="cybercore-floor" />
      <div className="cybercore-main-column" />
      <div className="cybercore-light-stream-container">
        {beams.map((beam) => (
          <div
            key={beam.id}
            className={`cybercore-light-beam ${beam.type}`}
            style={beam.style}
          />
        ))}
      </div>
    </div>
  )
}

export default CybercoreBackground
