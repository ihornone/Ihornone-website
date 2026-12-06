import { PROJECTS_DATA } from '../../../data/projects'
import type { ServiceDetail } from '../../../data/services'

const prefixFor = (id: string) => (id === 'telegram-bots' ? 'bot-' : id === 'websites' ? 'web-' : 'mobile-')

export function projectsFor(service: ServiceDetail) {
  return PROJECTS_DATA.filter((p) => p.id.startsWith(prefixFor(service.id)))
}
