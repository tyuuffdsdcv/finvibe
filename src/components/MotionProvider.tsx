'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Makes every Framer Motion animation respect the visitor's OS
 * "reduce motion" setting: movement and scaling are skipped, while simple
 * opacity fades still run.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
