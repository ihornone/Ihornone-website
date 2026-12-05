import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Bot,
  ChevronRight,
  CloudUpload,
  CreditCard,
  GitBranch,
  Globe,
  LayoutGrid,
  PenTool,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  'app-window': AppWindow,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  bot: Bot,
  'chevron-right': ChevronRight,
  'cloud-upload': CloudUpload,
  'credit-card': CreditCard,
  'git-branch': GitBranch,
  globe: Globe,
  'layout-grid': LayoutGrid,
  'pen-tool': PenTool,
  smartphone: Smartphone,
  websites: Globe,
  'telegram-bots': Bot,
  'mobile-apps': Smartphone,
}

export function ServiceIcon({
  name,
  size = 22,
  className = '',
}: {
  name?: string
  size?: number
  className?: string
}) {
  const Comp = (name ? ICONS[name] : undefined) ?? LayoutGrid
  return <Comp size={size} strokeWidth={2} className={`shrink-0 ${className}`} aria-hidden="true" />
}
