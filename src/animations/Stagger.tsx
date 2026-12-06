import { useMemo, type ReactNode } from 'react'
import { m, type Variants, type ViewportOptions } from 'motion/react'
import { DELAY_CHILDREN, STAGGER, VIEWPORT } from './config'
import {
  createStaggerContainer,
  REVEAL_VARIANTS,
  type RevealVariantName,
} from './variants'

export interface StaggerProps {
  children: ReactNode
  stagger?: number
  delayChildren?: number
  /** 'inView' — при появі у viewport (дефолт), 'mount' — одразу при завантаженні (напр. Hero) */
  trigger?: 'inView' | 'mount'
  viewport?: ViewportOptions
  /** Передайте true, щоб повністю вимкнути каскадну анімацію */
  disabled?: boolean
  className?: string
}

export function Stagger({
  children,
  stagger = STAGGER.base,
  delayChildren = DELAY_CHILDREN,
  trigger = 'inView',
  viewport = VIEWPORT.default,
  disabled = false,
  className,
}: StaggerProps) {
  const containerVariants = useMemo<Variants>(
    () => createStaggerContainer(stagger, delayChildren),
    [stagger, delayChildren],
  )

  if (disabled) {
    return <div className={className}>{children}</div>
  }

  if (trigger === 'mount') {
    return (
      <m.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className={className}
      >
        {children}
      </m.div>
    )
  }

  return (
    <m.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={className}
    >
      {children}
    </m.div>
  )
}

export interface StaggerItemProps {
  children: ReactNode
  variant?: RevealVariantName
  /** Передайте true, щоб вимкнути анімацію окремого дочірнього елемента */
  disabled?: boolean
  className?: string
}

export function StaggerItem({
  children,
  variant = 'fadeUp',
  disabled = false,
  className,
}: StaggerItemProps) {
  if (disabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <m.div variants={REVEAL_VARIANTS[variant]} className={className}>
      {children}
    </m.div>
  )
}
