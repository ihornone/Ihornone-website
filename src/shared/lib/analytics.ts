export interface AttributionData {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  utmTerm?: string
  referrer?: string
  aiSource?: string
  landingPage?: string
}

const STORAGE_KEY = 'ihornone_attribution_v1'

const AI_REFERRERS: readonly [string, string][] = [
  ['chatgpt.com', 'chatgpt'],
  ['chat.openai.com', 'chatgpt'],
  ['perplexity.ai', 'perplexity'],
  ['claude.ai', 'claude'],
  ['gemini.google.com', 'gemini'],
  ['copilot.microsoft.com', 'copilot'],
]

declare global {
  interface Window {
    numo?: { track?: (event: string, data?: Record<string, unknown>) => void }
    umami?: { track?: (event: string, data?: Record<string, unknown>) => void }
  }
}

function detectAiSource(referrer: string, utmSource?: string): string | undefined {
  const haystack = `${referrer} ${utmSource ?? ''}`.toLowerCase()
  for (const [domain, label] of AI_REFERRERS) {
    if (haystack.includes(domain) || haystack.includes(label)) return label
  }
  return undefined
}

/**
 * Фіксує first-touch UTM-мітки, referrer та AI-реферали в sessionStorage.
 * Викликається один раз при ініціалізації застосунку.
 */
export function captureAttribution(): void {
  if (typeof window === 'undefined') return
  try {
    const params = new URLSearchParams(window.location.search)
    const utmSource = params.get('utm_source')?.trim().toLowerCase() || undefined
    const utmMedium = params.get('utm_medium')?.trim().toLowerCase() || undefined
    const utmCampaign = params.get('utm_campaign')?.trim().toLowerCase() || undefined
    const utmContent = params.get('utm_content')?.trim().toLowerCase() || undefined
    const utmTerm = params.get('utm_term')?.trim().toLowerCase() || undefined

    const existingRaw = sessionStorage.getItem(STORAGE_KEY)
    const hasNewUtm = Boolean(utmSource || utmMedium || utmCampaign)
    if (existingRaw && !hasNewUtm) return

    const referrer =
      document.referrer && !document.referrer.startsWith(window.location.origin)
        ? document.referrer
        : undefined
    const aiSource = detectAiSource(referrer ?? '', utmSource)

    const data: AttributionData = {
      utmSource,
      utmMedium,
      utmCampaign,
      utmContent,
      utmTerm,
      referrer,
      aiSource,
      landingPage: window.location.pathname,
    }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))

    if (aiSource) {
      trackEvent('ai_referral_visit', { source: aiSource, landing: window.location.pathname })
    }
  } catch {
    // sessionStorage може бути заблокований у приватному режимі
  }
}

export function getAttribution(): AttributionData {
  if (typeof window === 'undefined') return {}
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AttributionData) : {}
  } catch {
    return {}
  }
}

/**
 * Безпечний програмний виклик події аналітики (сумісний з numo / Umami).
 */
export function trackEvent(eventName: string, data?: Record<string, string | number | boolean>): void {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.numo?.track === 'function') {
      window.numo.track(eventName, data)
    } else if (typeof window.umami?.track === 'function') {
      window.umami.track(eventName, data)
    }
  } catch {
    // Не ламаємо UI, якщо трекер заблокований adblocker-ом
  }
}
