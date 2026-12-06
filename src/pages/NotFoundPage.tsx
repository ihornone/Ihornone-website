import { STAGGER, Stagger, StaggerItem } from '../animations'
import { ArrowButton } from '../components/ui'

export function NotFoundPage() {
  return (
    <main className="flex min-h-[72vh] items-center justify-center px-4 py-16 sm:px-8 sm:py-24">
      <Stagger trigger="mount" stagger={STAGGER.base} className="flex w-full max-w-md flex-col items-center text-center">
        <StaggerItem>
          <span className="mb-4 inline-block rounded-full border border-[#D09AFC]/50 bg-[#D09AFC]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#141416]">
            Помилка 404
          </span>
        </StaggerItem>
        <StaggerItem>
          <h1 className="mb-3 text-3xl font-extrabold leading-tight tracking-tight text-[#141416] sm:text-4xl">
            Сторінку не знайдено
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p className="mx-auto mb-8 max-w-sm text-sm font-normal leading-relaxed text-[#141416]/75 sm:text-base">
            Можливо, посилання застаріло або адресу було введено неточно.
          </p>
        </StaggerItem>
        <StaggerItem>
          <ArrowButton
            href="/"
            variant="lilac"
            data-numo-event="cta_click"
            data-numo-event-location="404"
            data-numo-event-label="home"
          >
            На головну
          </ArrowButton>
        </StaggerItem>
      </Stagger>
    </main>
  )
}
