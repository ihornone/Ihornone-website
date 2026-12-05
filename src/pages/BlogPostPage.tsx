import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../components/ui/breadcrumb'
import { formatPostDate } from '../features/blog/format'
import { getPostById } from '../features/blog/posts'
import { NotFoundPage } from './NotFoundPage'

export { getPostById }

export function BlogPostPage({ postId }: { postId: string }) {
  const post = getPostById(postId)
  if (!post) return <NotFoundPage />
  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-16 px-4 pt-28 pb-16 sm:space-y-24 sm:px-8 sm:pt-36 sm:pb-24 lg:px-12 xl:px-16">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="/">Головна</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="/blog/">Блог</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{post.title}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header className="space-y-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#141416]/60 sm:text-sm">
          <span className="inline-block rounded-xl bg-[#141416] px-3 py-2 text-[11px] font-black uppercase tracking-wider text-white">{post.category}</span>
          <span>{formatPostDate(post.pubDate)}</span><span>•</span><span>{post.readTime}</span>
        </div>
        <h1 className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-[#141416] sm:text-4xl lg:text-[56px]">{post.title}</h1>
        <p className="m-0 w-full text-base font-normal leading-relaxed text-[#141416]/75 sm:text-lg">{post.description}</p>
      </header>
      <article className="w-full rounded-xl border border-[#141416]/10 bg-white p-6 sm:p-8 md:p-12">
        <div className="ihn-md-prose text-base font-medium leading-relaxed text-[#141416] sm:text-lg" dangerouslySetInnerHTML={{ __html: post.html }} />
        {post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-[#141416]/15 pt-8">
            <span className="mr-1 text-xs font-bold text-[#141416]/50">Теги:</span>
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-[#141416]/20 bg-[#FAF9F7] px-3 py-1 text-xs font-bold text-[#141416]/70">#{tag}</span>
            ))}
          </div>
        )}
      </article>
      <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
        <a href="/blog/" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#141416]/10 px-6 py-3 text-xs font-black text-[#141416] no-underline sm:w-auto">← Всі статті блогу</a>
        <a href="https://t.me/ihornone" target="_blank" rel="noopener noreferrer" data-numo-event="cta_click" data-numo-event-location="blog_post" data-numo-event-label="telegram" className="inline-flex w-full items-center justify-center rounded-xl bg-[#141416] px-6 py-3 text-xs font-black text-white no-underline sm:w-auto">Обговорити статтю в Telegram</a>
      </div>
    </div>
  )
}
