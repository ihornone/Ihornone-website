import { SectionHeader } from '../../../components/ui/section-header'
import type { ProjectTestimonial } from '../../../data/projects'
import { PIcon } from '../ui'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProjectTestimonialCard({ testimonial }: { testimonial?: ProjectTestimonial }) {
  if (!testimonial) return null
  return (
    <div className="w-full space-y-6 rounded-xl border border-[#141416]/10 bg-white p-6 sm:p-8">
      <div className="mb-8 sm:mb-12"><SectionHeader title='Відгук клієнта' /></div>
      <blockquote className="m-0 space-y-4">
        <p className="m-0 text-base font-medium italic leading-relaxed text-[#141416]/90 sm:text-lg md:text-xl">
          «{testimonial.quote}»
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#141416]/20 pt-3">
          <div>
            <strong className="block text-sm font-black text-[#141416] sm:text-base">{testimonial.author}</strong>
            <span className="text-xs font-medium text-[#141416]/70 sm:text-sm">{testimonial.role}</span>
          </div>
          {testimonial.rating && (
            <div className="flex items-center gap-1 text-sm text-[#FAF9F7]">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <PIcon key={i} name="star" size={16} className="text-[#FAF9F7]" />
              ))}
            </div>
          )}
        </div>
      </blockquote>
    </div>
  )
}
