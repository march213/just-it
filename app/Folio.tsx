'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { email, profile, socials } from './portfolio'

export default function Folio({ children, back = false }: { children: ReactNode; back?: boolean }) {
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

  return <main className="relative z-10 [--accent:#ba350e] [--surface:#f3f2ef] [--highlight:#ffe2d7] bg-[#fdfdfb] text-[#191917] [font-family:var(--inter)] px-[5vw] md:px-[3vw] pb-32 tracking-[-.03em] selection:bg-[#ffdbcc] [&_:focus-visible]:outline-offset-4 [&_a:hover]:underline underline-offset-4">
    <header className="grid grid-cols-[1fr_auto_auto] md:grid-cols-6 gap-x-3 md:gap-0 pt-6 md:pt-8 pb-10 md:pb-[clamp(4rem,11svh,9rem)] text-[14px] md:text-[15px] leading-[1.22] [&_a]:min-h-11">
      {back ? <Link href="/" className="font-semibold">← Portfolio</Link> :
        <h1 className="font-semibold max-w-[12ch]">{profile.name}</h1>}
      <p className="hidden md:block max-w-[9ch]">{profile.role}</p>
      <p className="hidden md:block">{profile.city}<br/><span className="text-neutral-500 tabular-nums">{time || profile.country}</span></p>
      <Link href={profile.resume}>Résumé ↗</Link>
      <a className="hidden md:block" href={profile.socials.LinkedIn}>LinkedIn ↗</a>
      <a href={email}>Email me ↗</a>
    </header>
    {children}
    <footer className="md:ml-[33.333%] border-t border-black/15 pt-8 mt-16">
      <p className="mb-4 text-sm text-neutral-600">Have a role in mind?</p>
      <a href={email} className="text-[clamp(1.1rem,3vw,4rem)] tracking-[-.045em]">{profile.email} ↗</a>
      <div className="flex gap-6 mt-6 text-sm">{[['Résumé',profile.resume],...socials].map(([name,url]) =>
        <Link key={name} href={url} className="py-3">{name} ↗</Link>)}</div>
    </footer>
  </main>
}
