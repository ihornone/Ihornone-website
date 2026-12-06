import { Clock } from 'lucide-react'
import { m } from 'motion/react'
import { fadeUp, INTERACTIONS } from '../../../animations'
import { formatPostDate } from '../format'
import type { BlogPost } from '../posts'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <m.a
      href={`/blog/${post.id}/`}
      variants={fadeUp}
      whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
      data-numo-event="blog_open"
      data-numo-event-post={post.id}
      className="group block h-full rounded-xl no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D09AFC]"
    >
      <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#141416]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md motion-reduce:transition-none md:p-8">
        <div className="flex flex-1 flex-col space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-block rounded-xl bg-[#141416] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#141416]/60">
              <Clock size={14} aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>
          </div>
          <h2 className="m-0 text-xl font-black leading-snug tracking-tight text-[#141416] transition-colors group-hover:text-[#9333EA] sm:text-2xl">
            {post.title}
          </h2>
          <p className="m-0 line-clamp-3 text-sm font-medium leading-relaxed text-[#141416]/80">
            {post.description}
          </p>
          {post.tags.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl border border-[#141416]/20 bg-[#FAF9F7] px-3 py-1 text-[11px] font-bold text-[#141416]/70"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="mt-6 flex shrink-0 items-center justify-between border-t border-dashed border-[#141416]/15 pt-6">
          <span className="text-xs font-bold text-[#141416]/60">{formatPostDate(post.pubDate)}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#141416] transition-[color,translate] group-hover:translate-x-1 group-hover:text-[#9333EA] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            <span>Читати</span>
            <span>→</span>
          </span>
        </div>
      </article>
    </m.a>
  )
}
