import Link from 'next/link'
import { highlights, introduction, stories } from './portfolio'
import Folio from './Folio'
import StoryBody from './StoryBody'
import ChapterRedirect from './ChapterRedirect'

export default function Home() {
  return <Folio>
    <ChapterRedirect slugs={stories.map(story => story.slug)} />
    <section id="introduction" className="grid md:grid-cols-3 border-t border-black/15 pt-6 md:pt-8 pb-12 md:pb-16 gap-y-5">
      <h2 className="text-sm text-neutral-600 md:pt-1">About me</h2>
      <div className="md:col-span-2">
        <p className="text-[clamp(1.7rem,3.32vw,5rem)] tracking-[-.048em] leading-[1.105] font-[440] text-balance">{introduction.lead}</p>
        <div className="max-w-[53ch] text-[clamp(1.1rem,1.5vw,1.6rem)] leading-[1.45] text-pretty">
          <StoryBody story={introduction} />
        </div>
      </div>
    </section>
    <section className="grid md:grid-cols-3 border-t border-black/15">
      <h2 className="text-sm text-neutral-600 pt-6">How I work</h2>
      <div className="md:col-span-2 divide-y divide-black/15">
        {highlights.map(({title, text}, i) => <article key={title} className="grid md:grid-cols-4 gap-y-2 py-6">
          <h3 className="text-base md:pr-4 font-medium">
            <span aria-hidden className="text-(--accent) tabular-nums mr-3 md:block md:mb-1">0{i+1}.</span>
            {title}
          </h3>
          <p className="md:col-span-3 max-w-[49ch] text-[clamp(1.05rem,1.35vw,1.5rem)] leading-[1.45] text-pretty">{text}</p>
        </article>)}
        <Link href="/dapper" className="group flex justify-between items-center py-7 gap-4 text-[clamp(1.45rem,2.35vw,3rem)] leading-tight tracking-[-.04em] text-[#203aff] hover:no-underline!">
          Read about my time at Dapper Labs
          <span aria-hidden className="mr-1 motion-safe:transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  </Folio>
}
