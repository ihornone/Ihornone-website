import { ArrowButton } from '../../../components/ui'
import { Badge } from '../../../components/ui/badge'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

interface CaseProject {
  id: string
  title: string
  category: string
  duration: string
  task: string
  result: string
  image: string
}

const FEATURED_PROJECTS: readonly CaseProject[] = [
  {
    id: 'web-krok-platform',
    title: 'KROK by Sandra — освітня платформа для медиків',
    category: 'Веб-проєкт',
    duration: '28 днів',
    task: 'Замінити розрізнені файли та ручну перевірку оплат на єдину освітню платформу для підготовки до іспитів КРОК-1, 2, 3.',
    result: 'Доступ до курсів відкривається миттєво 24/7 без участі адміністратора, а ШІ-асистент розбирає помилки тестів прямо в інтерфейсі.',
    image: 'https://raw.githubusercontent.com/ihornone-client-repos/portfolio-media/refs/heads/main/krok-by-sandra/cover-image.png',
  },
  {
    id: 'web-sembud',
    title: 'SEMBUD — сайт будівельної компанії',
    category: 'Веб-проєкт',
    duration: '14 днів',
    task: 'Створити корпоративний сайт будівельно-ремонтної компанії з портфоліо робіт, детальним прайсом послуг та CMS для адміністрування.',
    result: 'Зручний каталог обʼєктів, прозорий прайс і швидке оновлення контенту через адмін-панель без участі розробника.',
    image: 'https://raw.githubusercontent.com/ihornone-client-repos/portfolio-media/refs/heads/main/sembud/cover-image.png',
  },
  {
    id: 'mobile-expo-marketplace',
    title: 'Expo Marketplace — мобільний застосунок',
    category: 'Мобільний додаток',
    duration: '24 дні',
    task: 'Створити швидкий кросплатформний мобільний маркетплейс для iOS та Android із безперебійною роботою каталогу.',
    result: 'Єдина кодова база під iOS і Android, стабільне збереження кошика без інтернету та швидкий чекаут у кілька кроків.',
    image: 'https://raw.githubusercontent.com/ihornone-client-repos/portfolio-media/refs/heads/main/Expo-Marketplace/cover-image.png',
  },
]

export function CasesSection() {
  return (
    <section
      id="cases"
      className="w-full rounded-xl bg-[#141416] py-16 text-white sm:rounded-xl sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1600px] space-y-10 px-4 sm:space-y-16 sm:px-8 lg:px-12 xl:px-16">
        <SectionHeader
          eyebrow="Портфоліо та кейси"
          theme="dark"
          title={
            <>
              Реалізовані <HighlightTag className="mx-1">проєкти</HighlightTag>
            </>
          }
          action={{ label: 'Усі проєкти', href: '/portfolio/' }}
        />

        <div className="space-y-6 sm:space-y-12">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isPhotoRight = idx % 2 === 0
            const stickyTop =
              idx === 0
                ? 'top-20 sm:top-24'
                : idx === 1
                  ? 'top-24 sm:top-28'
                  : 'top-28 sm:top-32'

            return (
              <article
                key={project.id}
                className={[
                  'sticky rounded-xl border border-white/10 bg-[#141416] p-5 shadow-[0_-12px_32px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#D09AFC]/50 sm:rounded-xl sm:p-8 lg:p-10',
                  stickyTop,
                ].join(' ')}
              >
                <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={[
                      'order-2 flex h-full flex-col justify-between space-y-5 sm:space-y-6',
                      isPhotoRight ? 'lg:order-1 lg:col-span-5' : 'lg:order-2 lg:col-span-5',
                    ].join(' ')}
                  >
                    <div className="space-y-4 sm:space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="lilac">{project.category}</Badge>
                        <Badge variant="dark-outline">Термін: {project.duration}</Badge>
                      </div>

                      <h3 className="m-0 text-xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                        <a
                          href={`/portfolio/${project.id}/`}
                          className="text-white no-underline transition-colors duration-200 hover:text-[#D09AFC]"
                        >
                          {project.title}
                        </a>
                      </h3>

                      <div className="space-y-3.5 pt-1 text-sm leading-relaxed text-white/85 sm:space-y-4 sm:text-base">
                        <div>
                          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#D09AFC]">
                            Задача
                          </span>
                          <p className="m-0">{project.task}</p>
                        </div>
                        <div>
                          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#D09AFC]">
                            Результат
                          </span>
                          <p className="m-0">{project.result}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-1 sm:pt-2">
                      <ArrowButton
                        href={`/portfolio/${project.id}/`}
                        className="w-full sm:w-auto"
                        data-numo-event="case_open"
                        data-numo-event-project={project.id}
                      >
                        Детальніше про кейс
                      </ArrowButton>
                    </div>
                  </div>

                  <div
                    className={[
                      'order-1',
                      isPhotoRight ? 'lg:order-2 lg:col-span-7' : 'lg:order-1 lg:col-span-7',
                    ].join(' ')}
                  >
                    <a
                      href={`/portfolio/${project.id}/`}
                      className="group/media relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#141416] sm:rounded-xl"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover/media:scale-[1.03] motion-reduce:transition-none"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
