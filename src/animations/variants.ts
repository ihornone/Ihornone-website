import type { Variants } from 'motion/react'
import { DELAY_CHILDREN, DISTANCES, DURATIONS, EASING, STAGGER } from './config'

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: DISTANCES.md,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.base,
      ease: EASING.apple,
    },
  },
}

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      duration: DURATIONS.base,
      ease: EASING.apple,
    },
  },
}

export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATIONS.base,
      ease: EASING.apple,
    },
  },
}

export const slideLeft: Variants = {
  hidden: {
    opacity: 0,
    x: DISTANCES.lg,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: DURATIONS.base,
      ease: EASING.apple,
    },
  },
}

export const slideRight: Variants = {
  hidden: {
    opacity: 0,
    x: -DISTANCES.lg,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: DURATIONS.base,
      ease: EASING.apple,
    },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: STAGGER.base,
      delayChildren: DELAY_CHILDREN,
    },
  },
}

/** Фабрика stagger-контейнера з налаштовуваним інтервалом */
export function createStaggerContainer(
  staggerChildren: number = STAGGER.base,
  delayChildren: number = DELAY_CHILDREN,
): Variants {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }
}

/** Маска для послівної появи заголовків (усередині overflow-hidden) */
export const wordMask: Variants = {
  hidden: {
    y: '100%',
    opacity: 0,
  },
  show: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: DURATIONS.base,
      ease: EASING.apple,
    },
  },
}

export type RevealVariantName = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight'

export const REVEAL_VARIANTS: Record<RevealVariantName, Variants> = {
  fadeUp,
  fadeIn,
  scaleIn,
  slideLeft,
  slideRight,
}
