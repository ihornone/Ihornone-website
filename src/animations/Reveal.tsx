import type { ReactNode } from 'react'
import { m, type ViewportOptions } from 'motion/react'
import { VIEWPORT } from './config'
import { REVEAL_VARIANTS, type RevealVariantName } from './variants'

export interface RevealProps {
  children: ReactNode
  variant?: RevealVariantName
  viewport?: ViewportOptions
  /** 'inView' — при появі у viewport (дефолт), 'mount' — одразу при завантаженні */
  trigger?: 'inView' | 'mount'
  /** Передайте true, щоб повністю вимкнути анімацію на цьому елементі */
  disabled?: boolean
  className?: string
}

export function Reveal({
  children,
  variant = 'fadeUp',
  viewport = VIEWPORT.default,
  trigger = 'inView',
  disabled = false,
  className,
}: RevealProps) {
  if (disabled) {
    return <div className={className}>{children}</div>
  }

  if (trigger === 'mount') {
    return (
      <m.div
        variants={REVEAL_VARIANTS[variant]}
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
      variants={REVEAL_VARIANTS[variant]}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={className}
    >
      {children}
    </m.div>
  )
}
