import type { HTMLAttributes } from 'react'

export type BadgeVariant = 'default' | 'lilac' | 'dark-outline' | 'outline'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default: 'border-[#141416]/10 bg-[#FAF9F7] text-[#141416]',
  lilac: 'border-[#D09AFC]/35 bg-[#D09AFC]/20 text-[#D09AFC]',
  'dark-outline': 'border-white/10 bg-white/5 text-white/75',
  outline: 'border-[#D09AFC] bg-[#D09AFC] text-[#141416]',
}

export function Badge({ variant = 'default', className = '', ...props }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide whitespace-nowrap',
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}
