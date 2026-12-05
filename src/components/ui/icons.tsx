import {
  AtSign,
  Bot,
  Camera,
  Clock,
  Code2,
  FileText,
  Globe,
  Handshake,
  Heart,
  Layers,
  Mail,
  Send,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react'

interface IconProps {
  size?: number
  className?: string
}

export function LayersIcon({ size = 20, className = '' }: IconProps) {
  return <Layers size={size} className={className} aria-hidden="true" />
}

export function ZapIcon({ size = 20, className = '' }: IconProps) {
  return <Zap size={size} className={className} aria-hidden="true" />
}

export function ShieldCheckIcon({ size = 20, className = '' }: IconProps) {
  return <ShieldCheck size={size} className={className} aria-hidden="true" />
}

export function ClockIcon({ size = 16, className = '' }: IconProps) {
  return <Clock size={size} className={className} aria-hidden="true" />
}

export function FileTextIcon({ size = 20, className = '' }: IconProps) {
  return <FileText size={size} className={className} aria-hidden="true" />
}

export function GlobeIcon({ size = 22, className = '' }: IconProps) {
  return <Globe size={size} className={className} aria-hidden="true" />
}

export function BotIcon({ size = 22, className = '' }: IconProps) {
  return <Bot size={size} className={className} aria-hidden="true" />
}

export function SmartphoneIcon({ size = 22, className = '' }: IconProps) {
  return <Smartphone size={size} className={className} aria-hidden="true" />
}

export function TelegramIcon({ size = 18, className = '' }: IconProps) {
  return <Send size={size} className={className} aria-hidden="true" />
}

export function GithubIcon({ size = 18, className = '' }: IconProps) {
  return <Code2 size={size} className={className} aria-hidden="true" />
}

export function InstagramIcon({ size = 18, className = '' }: IconProps) {
  return <Camera size={size} className={className} aria-hidden="true" />
}

export function ThreadsIcon({ size = 18, className = '' }: IconProps) {
  return <AtSign size={size} className={className} aria-hidden="true" />
}

export function EnvelopeIcon({ size = 16, className = '' }: IconProps) {
  return <Mail size={size} className={className} aria-hidden="true" />
}

export function HeartIcon({ size = 15, className = '' }: IconProps) {
  return <Heart size={size} className={className} aria-hidden="true" />
}

export function HandshakeIcon({ size = 15, className = '' }: IconProps) {
  return <Handshake size={size} className={className} aria-hidden="true" />
}
