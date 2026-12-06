import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, domMax, LazyMotion, m, MotionConfig } from 'motion/react'
import { DISTANCES, DURATIONS, EASING, Reveal, ScrollProgress, VIEWPORT } from './animations'
import { Footer, Navbar } from './components/layout'
import { BentoServices } from './features/home/components/BentoServices'
import { CasesSection } from './features/home/components/CasesSection'
import { FaqSection } from './features/home/components/FaqSection'
import { Hero } from './features/home/components/Hero'
import { Marquee } from './features/home/components/Marquee'
import { ReviewsSection } from './features/home/components/ReviewsSection'
import { TurboComparison } from './features/home/components/TurboComparison'
import { Workflow } from './features/home/components/Workflow'
import { MokiCornerWidget } from './shared/components/moki'
import { captureAttribution } from './shared/lib/analytics'
import { applyPageSeo, buildBreadcrumbsSchema } from './shared/lib/seo'

const AboutPage = lazy(() => import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage })))
const BlogPage = lazy(() => import('./pages/BlogPage').then((mod) => ({ default: mod.BlogPage })))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage').then((mod) => ({ default: mod.BlogPostPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((mod) => ({ default: mod.PortfolioPage })))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((mod) => ({ default: mod.PrivacyPage })))
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((mod) => ({ default: mod.ProjectDetailPage })),
)
const PromocodesPage = lazy(() => import('./pages/PromocodesPage').then((mod) => ({ default: mod.PromocodesPage })))
const ReviewsPage = lazy(() => import('./pages/ReviewsPage').then((mod) => ({ default: mod.ReviewsPage })))
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((mod) => ({ default: mod.ServiceDetailPage })),
)
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage })))

function HomePage() {
  return (
    <>
      <Hero />
      <Reveal variant="fadeIn" viewport={VIEWPORT.eager}><Marquee /></Reveal>
      <BentoServices />
      <TurboComparison />
      <CasesSection />
      <Workflow />
      <ReviewsSection />
      <FaqSection />
    </>
  )
}

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

const STATIC_SEO: Record<string, { title: string; description: string; breadcrumb?: string }> = {
  '/': {
    title: 'ihornone — Розробка сайтів, Telegram-ботів та мобільних додатків',
    description:
      'Повний цикл розробки веб-платформ, Telegram-ботів та мобільних додатків напряму з автором коду. Запуск MVP за 14–28 днів, 30 днів гарантії.',
  },
  '/services': {
    title: 'Послуги розробки сайтів, ботів та додатків — ihornone',
    description:
      'Розробка веб-сайтів від 6 000 грн, Telegram-ботів від 7 500 грн та мобільних додатків від 18 500 грн під ключ. Прозорі терміни та 30 днів гарантії.',
    breadcrumb: 'Послуги',
  },
  '/portfolio': {
    title: 'Портфоліо та реалізовані кейси — ihornone',
    description:
      'Реальні проєкти: веб-платформи, корпоративні сайти, Telegram-боти з оплатами та кросплатформні мобільні застосунки на React Native.',
    breadcrumb: 'Портфоліо',
  },
  '/about': {
    title: 'Про мене — Ігор Пелих (ihornone), Full-Stack розробник',
    description:
      'Full-Stack інженер із 3+ роками досвіду. Прямий контакт без посередників, код у вашому GitHub, запуск MVP за 14–28 днів та 30 днів гарантії.',
    breadcrumb: 'Про мене',
  },
  '/reviews': {
    title: 'Живі відгуки клієнтів — ihornone',
    description:
      'Реальні скриншоти відгуків клієнтів про розробку сайтів, Telegram-ботів та мобільних застосунків напряму з ihornone.',
    breadcrumb: 'Відгуки',
  },
  '/blog': {
    title: 'Блог про розробку, Telegram-боти, MVP та SEO/GEO — ihornone',
    description:
      'Практичні статті про вартість сайтів, запуск MVP за 2–4 тижні, інтеграцію оплат в Україні, Telegram WebApps та AI-оптимізацію (GEO).',
    breadcrumb: 'Блог',
  },
  '/promocodes': {
    title: 'Промокоди на розробку — ihornone',
    description: 'Актуальні промокоди та знижки на розробку веб-сайтів, Telegram-ботів і мобільних додатків.',
    breadcrumb: 'Промокоди',
  },
  '/privacy': {
    title: 'Політика конфіденційності — ihornone',
    description: 'Порядок обробки, зберігання та видалення персональних даних користувачів сайту ihornone.site.',
    breadcrumb: 'Політика конфіденційності',
  },
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname))

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as HTMLElement | null)?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#')) return
      if (anchor.target === '_blank') return

      const url = new URL(href, window.location.origin)
      if (url.origin !== window.location.origin) return

      e.preventDefault()
      const next = normalizePath(url.pathname)
      if (next !== path) {
        window.history.pushState(null, '', url.pathname + url.hash)
        setPath(next)
      }
    }

    window.addEventListener('popstate', onPopState)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('click', onClick)
    }
  }, [path])

  const serviceMatch = path.startsWith('/services/') ? path.slice('/services/'.length) : null
  const projectMatch = path.startsWith('/portfolio/') ? path.slice('/portfolio/'.length) : null
  const blogMatch = path.startsWith('/blog/') ? path.slice('/blog/'.length) : null

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (serviceMatch || projectMatch || blogMatch) return

    const page = STATIC_SEO[path]
    if (page) {
      applyPageSeo({
        title: page.title,
        description: page.description,
        canonicalPath: path,
        jsonLd: page.breadcrumb
          ? buildBreadcrumbsSchema([
              { name: 'Головна', path: '/' },
              { name: page.breadcrumb, path },
            ])
          : undefined,
      })
    } else {
      applyPageSeo({
        title: 'Сторінку не знайдено (404) — ihornone',
        description: 'Запитану сторінку не знайдено.',
        canonicalPath: path,
        noindex: true,
      })
    }
  }, [path, serviceMatch, projectMatch, blogMatch])

  const renderPage = () => {
    if (path === '/') return <HomePage />
    if (path === '/services') return <ServicesPage />
    if (serviceMatch) return <ServiceDetailPage serviceId={serviceMatch} />
    if (path === '/portfolio') return <PortfolioPage />
    if (projectMatch) return <ProjectDetailPage projectId={projectMatch} />
    if (path === '/about') return <AboutPage />
    if (path === '/reviews') return <ReviewsPage />
    if (path === '/blog') return <BlogPage />
    if (blogMatch) return <BlogPostPage postId={blogMatch} />
    if (path === '/promocodes') return <PromocodesPage />
    if (path === '/privacy') return <PrivacyPage />
    return <NotFoundPage />
  }

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />
        <div id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
          <Navbar currentPath={path} />
          <AnimatePresence
            mode="wait"
            initial={false}
            onExitComplete={() => {
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
            }}
          >
            <m.main
              key={path}
              initial={{ opacity: 0, y: DISTANCES.sm }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -DISTANCES.sm / 2 }}
              transition={{ duration: DURATIONS.fast, ease: EASING.apple }}
              className="flex-1"
            >
              <Suspense fallback={<div className="min-h-[60vh]" />}>
                {renderPage()}
              </Suspense>
            </m.main>
          </AnimatePresence>
          <Footer />
          <MokiCornerWidget />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
