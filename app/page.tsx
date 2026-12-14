'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { email, profile, socials, introduction, stories } from './portfolio'
import StoryBody from './StoryBody'

const chapters = [introduction, ...stories]
const number = (i: number) => String(i + 1).padStart(2, '0')

export default function Folio() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const clock = new Intl.DateTimeFormat('en-CA', {
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: profile.timeZone
    })
    const tick = () => setTime(clock.format(new Date()))
    tick()
    const timer = setInterval(tick, 10000)
    return () => clearInterval(timer)
  }, [])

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

  return <main className="relative z-10 [--accent:#ba350e] [--surface:#f3f2ef] [--highlight:#ffe2d7] bg-[#fdfdfb] text-[#191917] [font-family:var(--inter)] px-[5vw] md:px-[3vw] pb-32 tracking-[-.03em] selection:bg-[#ffdbcc] [&_:focus-visible]:outline-offset-4 [&_a:hover]:underline underline-offset-4">
    <header className="grid grid-cols-[1fr_auto_auto] md:grid-cols-6 gap-x-3 md:gap-0 pt-6 md:pt-8 pb-10 md:pb-[clamp(4rem,11svh,9rem)] text-[14px] md:text-[15px] leading-[1.22] [&_a]:min-h-11">
      <h1 className="font-semibold max-w-[12ch]">{profile.name}</h1>
      <p className="hidden md:block max-w-[9ch]">{profile.role}</p>
      <p className="hidden md:block">{profile.city}<br/><span className="text-neutral-500 tabular-nums">{time || profile.country}</span></p>
      <Link href={profile.resume}>Résumé ↗</Link>
      <a className="hidden md:block" href={profile.socials.LinkedIn}>LinkedIn ↗</a>
      <a href={email}>Email me ↗</a>
    </header>
    <div className="grid md:grid-cols-3 items-start border-t border-black/15">
      <nav aria-label="Chapters" className="sticky top-0 z-10 bg-[#fdfdfb] flex md:block justify-between items-center py-2 md:py-8 max-md:border-b border-black/10">
        <span aria-hidden className="hidden md:block text-[clamp(4rem,7.6vw,10rem)] tracking-[-.08em] leading-[.9] font-[440] mb-12">0<span className="inline-block overflow-hidden align-bottom h-[.9em]">
          <span className="flex flex-col tabular-nums motion-safe:transition-transform duration-200 ease-out" style={{ transform: `translateY(${-active * .9}em)` }}>
            {chapters.map((chapter, i) => <span key={chapter.slug}>{i+1}</span>)}
          </span>
        </span><span className="text-[#fa491e]">.</span></span>
        <span className="hidden min-[360px]:block md:hidden text-sm font-medium">{chapters[active].label}</span>
        <div className="relative flex max-md:w-full min-[360px]:max-md:w-auto justify-between md:flex-col md:items-start">
          <span aria-hidden className="absolute hidden md:flex items-center h-11 text-[#df4115] text-xl pointer-events-none motion-safe:transition-transform duration-200 ease-out"
            style={{transform: `translateY(${active * 2.75}rem)`}}>→</span>
          {chapters.map(({slug, label}, i) => <button key={slug} aria-label={label} aria-current={i===active ? 'location' : undefined}
            onClick={() => content.current!.children[i].scrollIntoView({
              behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
            })}
            className="cursor-pointer text-[15px] h-11 min-w-11 text-neutral-500 hover:text-black aria-[current=location]:text-[#ba350e] md:aria-[current=location]:text-black md:text-left motion-safe:transition-colors">
            <span className={`inline-block md:w-9 tabular-nums ${active === i ? 'md:invisible underline underline-offset-4' : ''}`}>{number(i)}</span>
            <span className="hidden md:inline">{label}</span>
          </button>)}
        </div>
      </nav>
      <div ref={content} className="md:col-span-2 divide-y divide-black/15">
        {chapters.map((story, i) =>
          <section key={story.slug} id={story.slug} className="scroll-mt-16 md:scroll-mt-0 pt-8 pb-20 md:pb-[clamp(6rem,16svh,14rem)] last:pb-8">
            <h2 className={i===0 ? 'sr-only' : 'text-sm mb-6 text-neutral-600'}>{number(i)} &nbsp; / &nbsp; {story.title}</h2>
            <p className="text-[clamp(1.6rem,7.5vw,2.35rem)] md:text-[clamp(1.85rem,3.32vw,5rem)] tracking-[-.048em] leading-[1.105] font-[440] text-balance">{story.lead}</p>
            <div className="mt-10 md:mt-[clamp(3rem,7svh,6rem)] grid md:grid-cols-4 gap-y-4">
              <p className="text-sm leading-[1.45] text-[#666662] md:pr-4 md:pt-1">{story.company}<br className="hidden md:block"/><span className="md:hidden"> · </span>{story.context}</p>
              <div className="md:col-span-3 [&>p:first-child]:mt-0 max-w-[44ch] text-[clamp(1.05rem,1.35vw,1.5rem)] leading-[1.52] tracking-[-.022em] text-pretty">
                <StoryBody story={story} />
              </div>
            </div>
          </section>)}
      </div>
    </div>
    <footer className="md:ml-[33.333%] border-t border-black/15 pt-8 mt-16 min-h-[35svh]">
      <p className="mb-4 text-sm text-neutral-600">Have a role in mind?</p>
      <a href={email} className="text-[clamp(1.1rem,3vw,4rem)] tracking-[-.045em]">{profile.email} ↗</a>
      <div className="flex gap-6 mt-6 text-sm">{[['Résumé',profile.resume],...socials].map(([name,url]) =>
        <Link key={name} href={url} className="py-3">{name} ↗</Link>)}</div>
    </footer>
  </main>
}
