import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { SPRING } from './config'

export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, SPRING.progress)

  if (prefersReducedMotion) return null

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#D09AFC] via-[#9333EA] to-[#D09AFC] will-change-transform"
    />
  )
}
