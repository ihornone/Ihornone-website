import {
  ArrowRight,
  BugOff,
  CheckCircle2,
  CreditCard,
  Maximize2,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'arrow-right': ArrowRight,
  'bug-slash': BugOff,
  'circle-check': CheckCircle2,
  'credit-card': CreditCard,
  'maximize-2': Maximize2,
  'shield-check': ShieldCheck,
  'user-check': UserCheck,
}

export function Icon({
  name,
  size = 18,
  strokeWidth = 2,
  className = '',
}: {
  name: string
  size?: number
  strokeWidth?: number
  className?: string
}) {
  const Comp = ICONS[name] ?? ArrowRight
  return <Comp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />
}
