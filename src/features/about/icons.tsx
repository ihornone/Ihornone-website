import {
  ArrowRight,
  BugOff,
  CheckCircle2,
  Code2,
  CreditCard,
  Layers,
  Maximize2,
  Rocket,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'arrow-right': ArrowRight,
  'bug-slash': BugOff,
  'circle-check': CheckCircle2,
  code: Code2,
  'credit-card': CreditCard,
  layers: Layers,
  'maximize-2': Maximize2,
  rocket: Rocket,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  'user-check': UserCheck,
  zap: Zap,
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
