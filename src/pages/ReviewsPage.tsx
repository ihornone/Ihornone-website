import { Reveal } from '../animations'
import { ReviewsMasonry } from '../features/reviews/Masonry'

const REVIEW_PHOTOS = [
  '/images/reviews/photo_2026-07-25_17-55-58.jpg',
  '/images/reviews/photo_2026-07-25_17-59-35.jpg',
  '/images/reviews/photo_2026-10-02_15-09-24.jpg',
]

export function ReviewsPage() {
  return (
    <div className="overflow-x-clip">
      <section className="w-full pb-6 pt-28 sm:pb-8 sm:pt-36">
        <Reveal trigger="mount" className="mx-auto flex max-w-4xl items-center justify-center px-4 text-center">
          <h1 className="m-0 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#141416] sm:text-5xl lg:text-6xl">Відгуки клієнтів</h1>
        </Reveal>
      </section>
      <div className="mx-auto w-full max-w-[1600px] space-y-16 px-4 pb-16 pt-2 sm:space-y-24 sm:px-8 sm:pb-24 sm:pt-4 lg:px-12 xl:px-16">
        <ReviewsMasonry photos={REVIEW_PHOTOS} />
      </div>
    </div>
  )
}
