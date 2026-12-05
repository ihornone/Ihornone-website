
  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function PortfolioHero({ title }: { title: string }) {
  return (
    <section className="w-full pt-28 pb-8 sm:pt-36 sm:pb-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5">
        <h1 className="m-0 text-center text-3xl font-black leading-[1.15] tracking-tight text-[#141416] sm:text-4xl md:text-5xl lg:text-6xl">
          {title}
        </h1>
      </div>
    </section>
  )
}
