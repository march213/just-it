'use client'

import { useEffect, useRef, useState } from 'react'
import { stories as chapters } from '../portfolio'
import StoryBody from '../StoryBody'

const number = (i: number) => String(i + 1).padStart(2, '0')

export default function Chapters() {
  const [active, setActive] = useState(0)
  const content = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = content.current!
    const sections = Array.from(container.children)
    function track() {
      if (window.scrollY <= 0) {
        setActive(0)
        return
      }
      // Hidden sections all report top: 0 until layout is ready.
      if (!container.getClientRects().length) return
      const threshold = window.innerHeight * 0.35
      const next = sections.findIndex(section => section.getBoundingClientRect().top > threshold)
      setActive(next < 0 ? sections.length - 1 : Math.max(0, next - 1))
    }
    const observer = new ResizeObserver(track)
    observer.observe(container)
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [])

  return (
    <div className="grid md:grid-cols-3 items-start border-t border-black/15">
      <nav aria-label="Chapters" className="sticky top-0 z-10 bg-[#fdfdfb] flex md:block justify-between items-center py-2 md:py-8 max-md:border-b border-black/10">
        <span aria-hidden className="hidden md:block [@media(max-height:560px)]:hidden text-[clamp(4rem,7.6vw,10rem)] tracking-[-.08em] leading-[.9] font-[440] mb-12">0<span className="inline-block overflow-hidden align-bottom h-[.9em]">
          <span className="flex flex-col tabular-nums motion-safe:transition-transform duration-200 ease-out" style={{ transform: `translateY(${-active * .9}em)` }}>
            {chapters.map((chapter, i) => <span key={chapter.slug}>{i+1}</span>)}
          </span>
        </span><span className="text-[#fa491e]">.</span></span>
        <span className="hidden min-[480px]:block md:hidden text-sm font-medium">{chapters[active].label}</span>
        <div className="relative flex max-md:w-full min-[480px]:max-md:w-auto justify-between md:flex-col md:items-start">
          <span aria-hidden className="absolute hidden md:flex items-center h-11 text-[#df4115] text-xl pointer-events-none motion-safe:transition-transform duration-200 ease-out"
            style={{transform: `translateY(${active * 2.75}rem)`}}>→</span>
          {chapters.map(({slug, label}, i) => <button key={slug} aria-label={label} aria-current={i===active ? 'location' : undefined}
            onClick={() => content.current!.children[i].scrollIntoView({
              behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
            })}
            className="cursor-pointer text-[15px] h-11 min-w-11 max-[350px]:min-w-0 max-[350px]:flex-1 text-neutral-500 hover:text-black aria-[current=location]:text-[#ba350e] md:aria-[current=location]:text-black md:text-left motion-safe:transition-colors">
            <span className={`inline-block md:w-9 tabular-nums ${active === i ? 'md:invisible underline underline-offset-4' : ''}`}>{number(i)}</span>
            <span className="hidden md:inline">{label}</span>
          </button>)}
        </div>
      </nav>
      <div ref={content} className="md:col-span-2 divide-y divide-black/15">
        {chapters.map((story, i) =>
          <section key={story.slug} id={story.slug} className="scroll-mt-16 md:scroll-mt-0 pt-8 pb-20 md:pb-[clamp(6rem,16svh,14rem)] last:pb-8">
            <h2 className="text-sm mb-6 text-neutral-600">{number(i)} &nbsp; / &nbsp; {story.title}</h2>
            <p className="text-[clamp(1.6rem,7.5vw,2.35rem)] md:text-[clamp(1.85rem,3.32vw,5rem)] tracking-[-.048em] leading-[1.105] font-[440] text-balance">{story.lead}</p>
            <div className="mt-10 md:mt-[clamp(3rem,7svh,6rem)] grid md:grid-cols-4 gap-y-4">
              <p className="text-sm leading-[1.45] text-[#666662] md:pr-4 md:pt-1">{story.context}</p>
              <div className="md:col-span-3 [&>p:first-child]:mt-0 max-w-[44ch] text-[clamp(1.05rem,1.35vw,1.5rem)] leading-[1.52] tracking-[-.022em] text-pretty">
                <StoryBody story={story} />
              </div>
            </div>
          </section>)}
      </div>
    </div>
  )
}
