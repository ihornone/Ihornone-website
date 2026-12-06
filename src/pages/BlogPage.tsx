import { Reveal, STAGGER, Stagger, VIEWPORT } from '../animations'
import { BLOG_POSTS, BlogCard } from '../features/blog'

export function BlogPage() {
  return (
    <>
      <section className="w-full px-4 pt-28 pb-8 sm:pt-36 sm:pb-10">
        <Reveal trigger="mount">
          <h1 className="m-0 mx-auto max-w-4xl text-center text-3xl font-black leading-[1.15] tracking-tight text-[#141416] sm:text-4xl md:text-5xl lg:text-6xl">
            Практичні статті, кейси та думки про технології
          </h1>
        </Reveal>
      </section>
      <div className="mx-auto w-full max-w-[1600px] space-y-16 px-4 pt-2 pb-16 sm:space-y-24 sm:px-8 sm:pt-4 sm:pb-24 lg:px-12 xl:px-16">
        <Stagger
          stagger={STAGGER.fast}
          viewport={VIEWPORT.eager}
          className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </Stagger>
      </div>
    </>
  )
}
