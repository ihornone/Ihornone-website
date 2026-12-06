export interface SheetLeadPayload {
  name: string
  contactMethod: string
  contact: string
  message: string
  promoCode?: string
  discountPercent?: number
  pageUrl?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  referrer?: string
  aiSource?: string
  createdAt: string
}

export interface SheetPromoCode {
  code: string
  discountPercent: number
  isPublic?: boolean
  source?: string
  title?: string
  description?: string
  badge?: string
  active?: boolean
}

const WEBHOOK_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL as string | undefined
const WEBHOOK_SECRET = import.meta.env.VITE_GOOGLE_SHEETS_SECRET as string | undefined

export async function appendLeadToSheets(payload: SheetLeadPayload): Promise<boolean> {
  if (!WEBHOOK_URL) {
    console.warn('VITE_GOOGLE_SHEETS_WEBHOOK_URL is not configured')
    return false
  }

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'add_lead',
        secret: WEBHOOK_SECRET || '',
        ...payload,
      }),
      signal: AbortSignal.timeout(15000),
    })

    if (!res.ok) return false
    const result = (await res.json().catch(() => null)) as { ok?: boolean } | null
    return result?.ok === true
  } catch (err) {
    console.warn('Google Sheets webhook failed:', err)
    return false
  }
}

export async function fetchPromocodesFromSheets(): Promise<SheetPromoCode[]> {
  if (!WEBHOOK_URL) return []

  try {
    const url = new URL(WEBHOOK_URL)
    url.searchParams.set('action', 'get_promocodes')
    if (WEBHOOK_SECRET) url.searchParams.set('secret', WEBHOOK_SECRET)

    const res = await fetch(url.toString(), { signal: AbortSignal.timeout(10000) })
    if (!res.ok) return []
    const data = (await res.json().catch(() => null)) as { ok?: boolean; promocodes?: SheetPromoCode[] } | null
    if (!data?.ok || !Array.isArray(data.promocodes)) return []
    return data.promocodes.filter((p) => p.active !== false)
  } catch (err) {
    console.warn('Failed to fetch promocodes from Google Sheets:', err)
    return []
  }
}
