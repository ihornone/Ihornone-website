const DEFAULT_ITEMS = [
  'Astro & Next.js',
  'TypeScript',
  'Telegram Bot API',
  'React & React Native',
  'Node.js & Bun',
  'PostgreSQL & D1',
  'Tailwind CSS',
  'Monobank & Stripe',
  'Cloudflare Edge',
  'OpenAI & Claude LLM',
] as const

export function Marquee() {
  return (
    <section
      className="marquee relative overflow-hidden border-b border-[#141416]/10 bg-white py-5 sm:py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      aria-label="Стек технологій"
    >
      <div className="marquee-track flex w-max will-change-transform">
        {[false, true].map((hidden, groupIdx) => (
          <div
            key={groupIdx}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
            aria-hidden={hidden ? true : undefined}
          >
            {DEFAULT_ITEMS.map((item) => (
              <div
                key={`${groupIdx}-${item}`}
                className="inline-flex select-none items-center rounded-xl border border-[#141416]/10 bg-[#FAF9F7] px-3.5 py-2"
              >
                <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-[#141416]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
