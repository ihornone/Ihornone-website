export const Routes = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  SERVICE_DETAIL: (id: string) => `/services/${id}` as const,
  PORTFOLIO: '/portfolio',
  BLOG: '/blog',
  REVIEWS: '/reviews',
} as const

export const SITE = {
  NAME: 'ihornone',
  TELEGRAM_URL: 'https://t.me/ihornone',
  LOGO_SRC: '/images/logo.webp',
} as const

export interface ServiceNavItem {
  id: string
  title: string
  href: string
}

export const NAV_SERVICES: readonly ServiceNavItem[] = [
  {
    id: 'websites',
    title: 'Веб-сайти & Платформи',
    href: Routes.SERVICE_DETAIL('websites'),
  },
  {
    id: 'telegram-bots',
    title: 'Telegram-боти & WebApps',
    href: Routes.SERVICE_DETAIL('telegram-bots'),
  },
  {
    id: 'mobile-apps',
    title: 'Мобільні застосунки',
    href: Routes.SERVICE_DETAIL('mobile-apps'),
  },
]
