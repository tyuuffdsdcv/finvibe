'use client'
import { useEffect } from 'react'

export default function DebugCSS() {
  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const computed = getComputedStyle(root)

    // CSS custom properties from @theme
    const vars: Record<string, string> = {}
    ;['--color-navy', '--color-lime', '--color-mid', '--font-heading', '--font-body', '--spacing'].forEach(
      (v) => { vars[v] = computed.getPropertyValue(v).trim() || '❌ missing' }
    )

    // Check a probe element to see if Tailwind utilities are generating styles
    const probe = document.createElement('div')
    probe.className = 'px-6 mx-auto max-w-screen-lg flex hidden'
    probe.style.visibility = 'hidden'
    probe.style.position = 'absolute'
    body.appendChild(probe)
    const probeStyles = getComputedStyle(probe)

    const utilities: Record<string, string> = {
      'px-6 → paddingLeft':       probeStyles.paddingLeft   || '❌ not applied',
      'mx-auto → marginLeft':     probeStyles.marginLeft    || '❌ not applied',
      'max-w-screen-lg → maxWidth': probeStyles.maxWidth    || '❌ not applied',
      'flex → display':           probeStyles.display       || '❌ not applied',
      'hidden → display':         (() => {
        const h = document.createElement('div')
        h.className = 'hidden'
        h.style.visibility = 'hidden'
        h.style.position = 'absolute'
        body.appendChild(h)
        const d = getComputedStyle(h).display
        body.removeChild(h)
        return d || '❌ not applied'
      })(),
    }

    body.removeChild(probe)

    const allVarsOk = Object.values(vars).every(v => v !== '❌ missing')
    const allUtilsOk = Object.values(utilities).every(v => !v.includes('❌'))

    console.group('%c[DebugCSS] Theme variables', 'color: #ceff00; font-weight: bold')
    Object.entries(vars).forEach(([k, v]) =>
      console.log(`%c${k}%c = ${v}`, 'color:#7c7c7c', 'color:white')
    )
    console.log(allVarsOk ? '%c✅ All vars present' : '%c❌ Some vars missing', 'color:' + (allVarsOk ? 'lime' : 'red'))
    console.groupEnd()

    console.group('%c[DebugCSS] Tailwind utilities', 'color: #ceff00; font-weight: bold')
    Object.entries(utilities).forEach(([k, v]) =>
      console.log(`%c${k}%c → ${v}`, 'color:#7c7c7c', v.includes('❌') ? 'color:red' : 'color:white')
    )
    console.log(allUtilsOk ? '%c✅ Tailwind generating classes' : '%c❌ Tailwind NOT generating classes - check @source in globals.css', 'color:' + (allUtilsOk ? 'lime' : 'red'))
    console.groupEnd()

    if (!allVarsOk || !allUtilsOk) {
      console.warn('[DebugCSS] Issues detected - see groups above')
    }
  }, [])

  return null
}
