import { useState } from 'react'
import { ArrowButton } from '../../../components/ui'
import { BriefDialog } from '../../home/components/BriefDialog'
import type { ProjectDetail } from '../../../data/projects'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
function Passport({ fields }: { fields: { label: string; value: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] p-5 sm:grid-cols-4">
      {fields.map((f) => (
        <div key={f.label} className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#141416]/50">{f.label}</div>
          <div className="text-sm font-bold text-[#141416]">{f.value}</div>
        </div>
      ))}
    </div>
  )
}

export function ProjectHero({ project }: { project: ProjectDetail }) {
  const [open, setOpen] = useState(false)
  const { category, link, github, statusBadge } = project
  const passportFields = [
    { label: 'Категорія', value: category },
    { label: 'Статус', value: statusBadge || 'Демо-проєкт' },
    { label: 'Платформа', value: project.platform },
    { label: 'Тип', value: project.type },
    { label: 'Технології', value: project.technologies },
    { label: 'Роль', value: project.role },
    { label: 'Термін', value: project.duration },
    { label: 'Рік', value: project.year },
  ]
  return (
    <section className="relative w-full space-y-8 overflow-hidden rounded-xl border border-[#141416]/10 bg-white p-6 text-left shadow-sm sm:rounded-xl sm:p-8 lg:p-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <span className="inline-block rounded-xl bg-[#141416] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white">
            {category}
          </span>
          <h1 className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-[#141416] sm:text-4xl lg:text-[52px]">
            {project.title}
          </h1>
          {project.description && (
            <p className="m-0 max-w-xl text-sm font-medium leading-relaxed text-[#141416]/85 sm:text-base lg:text-lg">
              {project.description}
            </p>
          )}
          <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            {category === 'Мобільні застосунки' && link && (
              <ArrowButton href={link} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto" data-numo-event="project_link_click" data-numo-event-label="apk">
                Завантажити демо APK
              </ArrowButton>
            )}
            {category === 'Сайти' && link && (
              <ArrowButton href={link} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto" data-numo-event="project_link_click" data-numo-event-label="site">
                {statusBadge?.includes('Комерційний') ? 'Відкрити сайт компанії' : 'Відкрити Live Demo'}
              </ArrowButton>
            )}
            {category === 'Telegram-боти' && link && (
              <ArrowButton href={link} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto" data-numo-event="project_link_click" data-numo-event-label="bot">
                Запустити бота
              </ArrowButton>
            )}
            {github && (
              <ArrowButton href={github} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto" data-numo-event="project_link_click" data-numo-event-label="github">
                Код на GitHub
              </ArrowButton>
            )}
            <ArrowButton variant="lilac" onClick={() => setOpen(true)} className="w-full sm:w-auto" data-numo-event="cta_click" data-numo-event-location="project_hero" data-numo-event-label="brief">
              Замовити схожий проєкт
            </ArrowButton>
          </div>
        </div>
        {project.image && (
          <div className="flex w-full items-center justify-center lg:col-span-5">
            <div className="aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#141416]/10 bg-[#141416]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
          </div>
        )}
      </div>
      <Passport fields={passportFields} />
      <BriefDialog open={open} onOpenChange={setOpen} />
    </section>
  )
}
