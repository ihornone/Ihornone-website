import { useEffect, useState } from 'react'
import { motion, MotionConfig } from 'motion/react'
import { Footer, Navbar } from './components/layout'
import { BentoServices } from './features/home/components/BentoServices'
import { CasesSection } from './features/home/components/CasesSection'
import { FaqSection } from './features/home/components/FaqSection'
import { Hero } from './features/home/components/Hero'
import { Marquee } from './features/home/components/Marquee'
import { ReviewsSection } from './features/home/components/ReviewsSection'
import { TurboComparison } from './features/home/components/TurboComparison'
import { Workflow } from './features/home/components/Workflow'
import { getProjectById } from './data/projects'
import { getServiceById } from './data/services'
import { AboutPage } from './pages/AboutPage'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PortfolioPage } from './pages/PortfolioPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { PromocodesPage } from './pages/PromocodesPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { ServicesPage } from './pages/ServicesPage'
import { MokiCornerWidget } from './shared/components/moki'

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <Reveal><Marquee /></Reveal>
      <Reveal><BentoServices /></Reveal>
      <Reveal><TurboComparison /></Reveal>
      <Reveal><CasesSection /></Reveal>
      <Reveal><Workflow /></Reveal>
      <Reveal><ReviewsSection /></Reveal>
      <Reveal><FaqSection /></Reveal>
    </>
  )
}

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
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
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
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
  const matchedService = serviceMatch ? getServiceById(serviceMatch) : undefined

  const projectMatch = path.startsWith('/portfolio/') ? path.slice('/portfolio/'.length) : null
  const matchedProject = projectMatch ? getProjectById(projectMatch) : undefined

  const blogMatch = path.startsWith('/blog/') ? path.slice('/blog/'.length) : null

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'ihornone — Розробка сайтів, Telegram-ботів та мобільних додатків',
      '/services': 'Послуги — ihornone',
      '/portfolio': 'Портфоліо — ihornone',
      '/about': 'Про мене — ihornone',
      '/reviews': 'Відгуки — ihornone',
      '/blog': 'Блог — ihornone',
      '/promocodes': 'Промокоди — ihornone',
      '/privacy': 'Політика конфіденційності — ihornone',
    }
    if (matchedService) {
      document.title = `${matchedService.shortTitle} — ihornone`
    } else if (matchedProject) {
      document.title = `${matchedProject.title} — ihornone`
    } else {
      document.title = titles[path] ?? 'ihornone'
    }
  }, [path, matchedService, matchedProject])

  const renderPage = () => {
    if (path === '/') return <HomePage />
    if (path === '/services') return <ServicesPage />
    if (matchedService) return <ServiceDetailPage service={matchedService} />
    if (path === '/portfolio') return <PortfolioPage />
    if (matchedProject) return <ProjectDetailPage project={matchedProject} />
    if (path === '/about') return <AboutPage />
    if (path === '/reviews') return <ReviewsPage />
    if (path === '/blog') return <BlogPage />
    if (blogMatch) return <BlogPostPage postId={blogMatch} />
    if (path === '/promocodes') return <PromocodesPage />
    if (path === '/privacy') return <PrivacyPage />
    return <NotFoundPage />
  }

  return (
    <MotionConfig reducedMotion="never">
      <div id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
        <Navbar currentPath={path} />
        <motion.main
          key={path}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          {renderPage()}
        </motion.main>
        <Footer />
        <MokiCornerWidget />
      </div>
    </MotionConfig>
  )
}
