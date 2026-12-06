import { useEffect, useState, type FormEvent } from 'react'
import { AtSign, Camera, Code2, Globe, Mail, Send } from 'lucide-react'
import { Drawer } from 'vaul'
import { ArrowButton } from '../../../components/ui'
import { getAttribution, trackEvent } from '../../../shared/lib/analytics'
import {
  appendLeadToSheets,
  fetchPromocodesFromSheets,
  type SheetPromoCode,
} from '../../../shared/lib/google-sheets'

export interface BriefDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SOCIAL_LINKS = [
  { label: 'Telegram', href: 'https://t.me/ihornone', icon: Send },
  { label: 'Gmail', href: 'mailto:hello@ihornone.site', icon: Mail },
  { label: 'GitHub', href: 'https://github.com/ihornone', icon: Code2 },
  { label: 'Instagram', href: 'https://instagram.com/ihornone', icon: Camera },
  { label: 'Threads', href: 'https://threads.net/@ihornone', icon: AtSign },
  { label: 'Facebook', href: 'https://facebook.com/ihornone', icon: Globe },
] as const

export function BriefDialog({ open, onOpenChange }: BriefDialogProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false,
  )
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const [promos, setPromos] = useState<SheetPromoCode[]>([])
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!open) return
    trackEvent('brief_open', { page: window.location.pathname })
    fetchPromocodesFromSheets().then((list) => {
      if (list.length) setPromos(list)
    })
  }, [open])

  const normalizedPromo = promoCode.trim().toUpperCase()
  const matchedPromo = normalizedPromo
    ? promos.find((p) => p.code.toUpperCase() === normalizedPromo)
    : undefined

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !contact.trim() || !message.trim()) return

    setStatus('submitting')
    const attribution = getAttribution()
    const ok = await appendLeadToSheets({
      name: name.trim(),
      contactMethod: 'direct',
      contact: contact.trim(),
      message: message.trim(),
      promoCode: matchedPromo ? matchedPromo.code : normalizedPromo || undefined,
      discountPercent: matchedPromo?.discountPercent,
      pageUrl: window.location.href,
      utmSource: attribution.utmSource,
      utmMedium: attribution.utmMedium,
      utmCampaign: attribution.utmCampaign,
      referrer: attribution.referrer,
      aiSource: attribution.aiSource,
      createdAt: new Date().toISOString(),
    })

    if (ok) {
      trackEvent('brief_submit_success', {
        has_promo: Boolean(matchedPromo),
        page: window.location.pathname,
      })
      setStatus('success')
      setName('')
      setContact('')
      setMessage('')
      setPromoCode('')
    } else {
      trackEvent('brief_submit_error', { page: window.location.pathname })
      setStatus('error')
    }
  }

  const formContent = (
    <div className="space-y-5">
      <div>
        <h3 className="m-0 text-xl font-extrabold text-[#141416] sm:text-2xl">
          Короткий бриф
        </h3>
        <p className="m-0 mt-1 text-sm text-[#141416]/70">
          Заповніть форму — відповім у зручному месенджері до 15 хвилин.
        </p>
      </div>

      {status === 'success' ? (
        <div className="space-y-4 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] p-5 text-center">
          <p className="m-0 text-base font-bold text-[#141416]">
            Дякую! Заявку збережено.
          </p>
          <p className="m-0 text-sm text-[#141416]/70">
            Найближчим часом зв&apos;яжуся з вами.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus('idle')
              onOpenChange(false)
            }}
            data-numo-event="brief_close"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-5 py-2.5 text-sm font-bold text-[#141416] transition-colors hover:bg-[#141416] hover:text-white"
          >
            Закрити
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#141416]">Ім&apos;я *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Як до вас звертатися"
              className="w-full rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-4 py-2.5 text-sm text-[#141416] outline-none focus:border-[#141416]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#141416]">
              Зручний спосіб зв&apos;язку *
            </label>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="@telegram, email або номер телефону"
              className="w-full rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-4 py-2.5 text-sm text-[#141416] outline-none focus:border-[#141416]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#141416]">Опис проєкту *</label>
            <textarea
              required
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Що потрібно розробити, які цілі та бажані терміни"
              className="w-full resize-none rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-4 py-2.5 text-sm text-[#141416] outline-none focus:border-[#141416]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#141416]">
              Промокод (необов&apos;язково)
            </label>
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Наприклад: START10"
              className="w-full rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-4 py-2.5 text-sm uppercase text-[#141416] outline-none focus:border-[#141416]"
            />
            {matchedPromo ? (
              <p className="m-0 text-xs font-bold text-[#9333EA]">
                Промокод активовано: знижка {matchedPromo.discountPercent}%
              </p>
            ) : normalizedPromo && promos.length > 0 ? (
              <p className="m-0 text-xs font-semibold text-[#141416]/60">
                Промокод не знайдено
              </p>
            ) : null}
          </div>

          {status === 'error' && (
            <p className="m-0 text-xs font-semibold text-[#9333EA]">
              Не вдалося зберегти в Google Sheets. Перевірте налаштування webhook або напишіть у Telegram.
            </p>
          )}

          <div className="pt-2">
            <ArrowButton
              type="submit"
              variant="lilac"
              disabled={status === 'submitting'}
              className="w-full"
            >
              {status === 'submitting' ? 'Надсилаємо...' : 'Надіслати бриф'}
            </ArrowButton>
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-[#141416]/10 pt-4 sm:grid-cols-3">
            {SOCIAL_LINKS.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  data-numo-event="brief_social_click"
                  data-numo-event-network={s.label}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-3 py-2 text-xs font-semibold text-[#141416] no-underline transition-colors hover:border-[#141416] hover:bg-[#141416] hover:text-[#FAF9F7]"
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{s.label}</span>
                </a>
              )
            })}
          </div>
        </form>
      )}
    </div>
  )

  return (
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      direction={isMobile ? 'bottom' : 'right'}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#141416]/40 backdrop-blur-md" />
        <Drawer.Content
          className={
            isMobile
              ? 'fixed inset-x-0 bottom-0 z-50 flex h-auto max-h-[85dvh] flex-col overflow-x-hidden rounded-t-xl border-t border-[#141416]/10 bg-[#FAF9F7] p-5 text-[#141416] outline-none after:hidden'
              : 'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-x-hidden rounded-l-xl border-l border-[#141416]/10 bg-[#FAF9F7] p-6 text-[#141416] outline-none after:hidden sm:p-8'
          }
        >
          {isMobile && (
            <div className="mx-auto mb-4 h-1.5 w-12 shrink-0 rounded-full bg-[#141416]/20" />
          )}
          <div className="overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-1">
            {formContent}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
