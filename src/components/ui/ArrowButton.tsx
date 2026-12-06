import { m, type HTMLMotionProps } from 'motion/react'
import { INTERACTIONS } from '../../animations'

export type ArrowButtonSize = 'sm' | 'md'
export type ArrowButtonVariant = 'light' | 'dark' | 'lilac'

interface ArrowButtonBaseProps {
  children: string
  size?: ArrowButtonSize
  variant?: ArrowButtonVariant
  className?: string
}

type ArrowButtonAsButton = ArrowButtonBaseProps &
  Omit<HTMLMotionProps<'button'>, 'children' | 'className'> & {
    href?: undefined
  }

type ArrowButtonAsLink = ArrowButtonBaseProps &
  Omit<HTMLMotionProps<'a'>, 'children' | 'className'> & {
    href: string
  }

export type ArrowButtonProps = ArrowButtonAsButton | ArrowButtonAsLink

function ArrowUpRightIcon({ size }: { size: ArrowButtonSize }) {
  const dimension = size === 'sm' ? 14 : 16

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const BASE_CLASSES =
  'arrow-button relative inline-flex cursor-pointer select-none items-center border font-medium tracking-tight shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50'

const SIZE_STYLES: Record<
  ArrowButtonSize,
  { button: string; track: string; icon: string }
> = {
  sm: {
    button: 'arrow-button--sm rounded-xl py-1 pl-3.5 pr-11 text-xs leading-7',
    track: 'top-1 right-8 bottom-1 left-1',
    icon: 'h-7 w-7 rounded-xl',
  },
  md: {
    button: 'rounded-xl py-1 pl-4 pr-13 text-sm leading-9',
    track: 'top-1 right-10 bottom-1 left-1',
    icon: 'h-9 w-9 rounded-xl',
  },
}

const VARIANT_STYLES: Record<
  ArrowButtonVariant,
  { button: string; icon: string }
> = {
  light: {
    button: '!bg-[#FAF9F7] !text-[#141416] !border-[#141416]/15',
    icon: '!bg-[#141416] !text-[#FAF9F7]',
  },
  dark: {
    button: '!bg-[#141416] !text-[#FAF9F7] !border-[#141416]',
    icon: '!bg-[#FAF9F7] !text-[#141416]',
  },
  lilac: {
    button: '!bg-[#D09AFC] !text-[#141416] !border-[#D09AFC]',
    icon: '!bg-[#141416] !text-[#FAF9F7]',
  },
}

export function ArrowButton(props: ArrowButtonProps) {
  const { children, size = 'md', variant = 'light', className } = props
  const sizeStyle = SIZE_STYLES[size]
  const variantStyle = VARIANT_STYLES[variant]
  const classes = [BASE_CLASSES, sizeStyle.button, variantStyle.button, className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="arrow-button__label relative z-10 whitespace-nowrap">
        {children}
      </span>

      <span
        aria-hidden="true"
        className={`arrow-button__track pointer-events-none absolute flex items-center ${sizeStyle.track}`}
      >
        <span
          className={`arrow-button__icon flex items-center justify-center ${sizeStyle.icon} ${variantStyle.icon}`}
        >
          <ArrowUpRightIcon size={size} />
        </span>
      </span>
    </>
  )

  if (typeof props.href === 'string') {
    const {
      children: _children,
      size: _size,
      variant: _variant,
      className: _className,
      ...anchorProps
    } = props as ArrowButtonAsLink
    return (
      <m.a
        whileHover={INTERACTIONS.buttonHover}
        whileTap={INTERACTIONS.buttonTap}
        transition={INTERACTIONS.transition}
        className={classes}
        {...anchorProps}
      >
        {content}
      </m.a>
    )
  }

  const {
    children: _children,
    size: _size,
    variant: _variant,
    className: _className,
    type = 'button',
    ...buttonProps
  } = props as ArrowButtonAsButton

  return (
    <m.button
      type={type}
      whileHover={INTERACTIONS.buttonHover}
      whileTap={INTERACTIONS.buttonTap}
      transition={INTERACTIONS.transition}
      className={classes}
      {...buttonProps}
    >
      {content}
    </m.button>
  )
}
