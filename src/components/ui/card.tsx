import type { HTMLAttributes } from 'react'

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={[
        'rounded-xl border border-[#141416]/10 bg-white text-[#141416]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}

export function CardHeader({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={['flex flex-col space-y-1.5', className].filter(Boolean).join(' ')} {...props} />
}

export function CardTitle({ className = '', ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={['font-bold leading-snug tracking-tight', className].filter(Boolean).join(' ')}
      {...props}
    />
  )
}

export function CardDescription({ className = '', ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={['text-sm font-normal leading-relaxed text-[#141416] sm:text-base', className]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  )
}

export function CardContent({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={['flex-1', className].filter(Boolean).join(' ')} {...props} />
}
