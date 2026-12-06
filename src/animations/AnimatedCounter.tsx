import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { DURATIONS, EASING, VIEWPORT } from './config'

export interface AnimatedCounterProps {
  /** Кінцеве числове значення */
  to: number
  /** Початкове значення (дефолт 0) */
  from?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

export function AnimatedCounter({
  to,
  from = 0,
  prefix = '',
  suffix = '',
  duration = DURATIONS.slow,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, VIEWPORT.default)
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(from)

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return

    const controls = animate(from, to, {
      duration,
      ease: EASING.apple,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })

    return () => controls.stop()
  }, [from, to, duration, isInView, prefersReducedMotion])

  const value = prefersReducedMotion ? to : display

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  )
}
