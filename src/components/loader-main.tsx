'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const CHART: [number, number][] = [
  [0,140],[30,122],[60,136],[90,102],[120,116],[150,86],
  [180,100],[210,72],[240,86],[270,58],[300,70],[330,44],
  [360,56],[390,32],[420,44],[450,22],[480,14],[510,22],
  [540,10],[570,6],[600,16],[630,4],[660,2],[700,8],
  [740,2],[780,6],[820,4],[860,8],[900,2],[950,4],[1000,2],
]
const linePath = CHART.map(([x,y],i)=>`${i===0?'M':'L'}${x},${y}`).join(' ')
const areaPath = linePath + ' L1000,160 L0,160 Z'

const VOLS: {x:number;h:number;bull:boolean}[] = [
  {x:2,h:14,bull:true},{x:31,h:20,bull:false},{x:60,h:10,bull:true},
  {x:89,h:26,bull:true},{x:118,h:7,bull:false},{x:147,h:18,bull:true},
  {x:176,h:12,bull:false},{x:205,h:23,bull:true},{x:234,h:16,bull:true},
  {x:263,h:28,bull:false},{x:292,h:9,bull:true},{x:321,h:21,bull:true},
  {x:350,h:15,bull:false},{x:379,h:25,bull:true},{x:408,h:18,bull:true},
  {x:437,h:30,bull:false},{x:466,h:13,bull:true},{x:495,h:20,bull:true},
  {x:524,h:14,bull:false},{x:553,h:27,bull:true},{x:582,h:22,bull:true},
  {x:611,h:10,bull:false},{x:640,h:29,bull:true},{x:669,h:17,bull:true},
  {x:698,h:13,bull:false},{x:727,h:24,bull:true},{x:756,h:11,bull:true},
  {x:785,h:28,bull:false},{x:814,h:17,bull:true},{x:843,h:12,bull:true},
  {x:872,h:22,bull:false},{x:901,h:14,bull:true},{x:930,h:26,bull:true},
  {x:959,h:10,bull:false},{x:975,h:20,bull:true},
]

export default function LoaderMain() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const dotRef  = useRef<SVGCircleElement>(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.from('.ld3-corner', {
        scale: 0.2, opacity: 0, stagger: 0.07, duration: 0.5, ease: 'back.out(2)'
      }, 0)

      tl.from('.ld3-top', { y: -20, opacity: 0, duration: 0.4, ease: 'power3.out' }, 0.2)

      tl.from('.ld3-v', {
        scaleY: 0, stagger: 0.018, duration: 0.3,
        ease: 'power2.out', transformOrigin: '50% 100%'
      }, 0.5)

      const pathEl = pathRef.current
      if (pathEl) {
        const len = pathEl.getTotalLength()
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len })
        const p = { val: 0 }
        tl.to(p, {
          val: 1,
          duration: 2.2,
          ease: 'power2.inOut',
          onUpdate() {
            pathEl.style.strokeDashoffset = String(len * (1 - p.val))
            if (dotRef.current) {
              const pt = pathEl.getPointAtLength(len * p.val)
              dotRef.current.setAttribute('cx', String(pt.x))
              dotRef.current.setAttribute('cy', String(pt.y))
            }
          },
        }, 0.7)
      }

      tl.from('.ld3-area', { opacity: 0, duration: 0.6 }, 2.4)

      tl.from('.ld3-pfill', {
        scaleX: 0, duration: 3.2, ease: 'power1.inOut', transformOrigin: 'left'
      }, 0.5)

      tl.to(wrapRef.current!, {
        opacity: 0, duration: 0.6, ease: 'power2.in',
        onComplete() {
          document.body.style.overflow = ''
          setGone(true)
        },
      }, 4.2)
    }, wrapRef)
    return () => { ctx.revert(); document.body.style.overflow = '' }
  }, [])

  if (gone) return null

  return (
    <>
      <style>{`
        .ld3-wrap {
          position: fixed; inset: 0; z-index: 200;
          background: #000d38;
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-heading, 'Syne', sans-serif);
        }
        .ld3-box {
          position: relative;
          width: min(480px, 88vw);
          display: flex; flex-direction: column; gap: 18px;
        }
        .ld3-corner {
          position: absolute; width: 20px; height: 20px; pointer-events: none;
        }
        .ld3-corner.tl { top: -10px; left: -10px;
          border-top: 2px solid #ceff00; border-left: 2px solid #ceff00; }
        .ld3-corner.tr { top: -10px; right: -10px;
          border-top: 2px solid #ceff00; border-right: 2px solid #ceff00; }
        .ld3-corner.bl { bottom: -10px; left: -10px;
          border-bottom: 2px solid #ceff00; border-left: 2px solid #ceff00; }
        .ld3-corner.br { bottom: -10px; right: -10px;
          border-bottom: 2px solid #ceff00; border-right: 2px solid #ceff00; }
        .ld3-top {
          display: flex; align-items: center; gap: 10px;
        }
        .ld3-logo {
          font-size: 12px; letter-spacing: 0.26em; text-transform: uppercase;
          color: #fff; font-weight: 800;
        }
        .ld3-logo span { color: #ceff00; }
        .ld3-sep { width: 1px; height: 14px; background: rgba(255,255,255,0.1); }
        .ld3-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #ceff00; box-shadow: 0 0 8px #ceff00;
          animation: ld3bl 0.9s infinite;
        }
        @keyframes ld3bl { 0%,100%{opacity:1} 50%{opacity:0.1} }
        .ld3-init {
          font-size: 9px; letter-spacing: 0.26em; text-transform: uppercase;
          color: rgba(206,255,0,0.55);
        }
        .ld3-chart svg { width: 100%; display: block; }
        .ld3-line-el {
          fill: none; stroke: #ceff00; stroke-width: 2;
          filter: drop-shadow(0 0 4px rgba(206,255,0,0.9))
                  drop-shadow(0 0 12px rgba(206,255,0,0.35));
        }
        .ld3-area { fill: url(#ld3g); }
        .ld3-prog {
          height: 2px; background: rgba(255,255,255,0.07); border-radius: 1px;
        }
        .ld3-pfill {
          height: 100%; width: 100%;
          background: linear-gradient(90deg, rgba(206,255,0,0.4), #ceff00);
          box-shadow: 0 0 10px rgba(206,255,0,0.5);
          border-radius: 1px;
        }
      `}</style>

      <div ref={wrapRef} className="ld3-wrap">
        <div className="ld3-box">
          <div className="ld3-corner tl" />
          <div className="ld3-corner tr" />
          <div className="ld3-corner bl" />
          <div className="ld3-corner br" />

          <div className="ld3-top">
            <span className="ld3-sep" />
            <span className="ld3-dot" />
            <span className="ld3-init">Initializing</span>
          </div>

          <div className="ld3-chart">
            <svg viewBox="0 0 1000 160" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="ld3g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#ceff00" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#ceff00" stopOpacity="0"    />
                </linearGradient>
              </defs>

              {VOLS.map((v, i) => (
                <rect
                  key={i} className="ld3-v"
                  x={v.x} y={160 - v.h} width={18} height={v.h}
                  style={{ fill: v.bull ? 'rgba(206,255,0,0.45)' : 'rgba(255,68,102,0.35)' }}
                />
              ))}

              <path className="ld3-area" d={areaPath} />
              <path ref={pathRef} className="ld3-line-el" d={linePath} />

              <circle
                ref={dotRef}
                r="4" cx={CHART[0][0]} cy={CHART[0][1]} fill="#ceff00"
                style={{ filter: 'drop-shadow(0 0 6px #ceff00) drop-shadow(0 0 14px rgba(206,255,0,0.6))' }}
              />
            </svg>
          </div>

          <div className="ld3-prog">
            <div className="ld3-pfill" />
          </div>
        </div>
      </div>
    </>
  )
}
