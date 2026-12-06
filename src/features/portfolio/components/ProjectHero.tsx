import { useState } from 'react'
import { m } from 'motion/react'
import { fadeUp, Reveal, STAGGER, Stagger } from '../../../animations'
import { ArrowButton } from '../../../components/ui'
import { BriefDialog } from '../../home/components/BriefDialog'
import type { ProjectDetail } from '../../../data/projects'

/* ─── Listing ───────────────────────────────────────────────────────────── */
function Passport({ fields }: { fields: { label: string; value: string }[] }) {
  return (
    <Stagger
      trigger="mount"
      stagger={STAGGER.words}
      className="grid grid-cols-2 gap-4 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] p-5 sm:grid-cols-4"
    >
      {fields.map((f) => (
        <m.div key={f.label} variants={fadeUp} className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#141416]/70">{f.label}</div>
          <div className="text-sm font-bold text-[#141416]">{f.value}</div>
        </m.div>
      ))}
    </Stagger>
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
        <Stagger trigger="mount" stagger={STAGGER.base} className="flex flex-col items-start gap-5 lg:col-span-7">
          <m.span variants={fadeUp} className="inline-block rounded-xl bg-[#141416] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white">
            {category}
          </m.span>
          <m.h1 variants={fadeUp} className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-[#141416] sm:text-4xl lg:text-[52px]">
            {project.title}
          </m.h1>
          {project.description && (
            <m.p variants={fadeUp} className="m-0 max-w-xl text-sm font-medium leading-relaxed text-[#141416]/85 sm:text-base lg:text-lg">
              {project.description}
            </m.p>
          )}
          <m.div variants={fadeUp} className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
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
          </m.div>
        </Stagger>
        {project.image && (
          <Reveal trigger="mount" variant="slideLeft" className="flex w-full items-center justify-center lg:col-span-5">
            <div className="aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#141416]/10 bg-[#141416]">
              <img
                src={project.image}
                alt={project.title}
                width={1200}
                height={800}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
          </Reveal>
        )}
      </div>
      <Passport fields={passportFields} />
      <BriefDialog open={open} onOpenChange={setOpen} />
    </section>
  )
}
