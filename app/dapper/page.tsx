import Link from 'next/link'
import Folio from '../Folio'
import Chapters from './Chapters'

export const metadata = {
  title: 'Selected work at Dapper Labs',
  description: 'Notes on prototyping, working with AI, and rolling out web and mobile products at Dapper Labs.',
  alternates: { canonical: '/dapper' },
}

export default function Dapper() {
  return <Folio back>
    <header className="grid md:grid-cols-3 gap-y-3 border-t border-black/15 py-8 md:pb-16">
      <p className="text-sm text-neutral-600">2022–present</p>
      <h1 className="md:col-span-2 text-[clamp(2rem,4vw,5rem)] leading-none tracking-[-.055em]">Selected work at Dapper Labs</h1>
    </header>
    <Chapters />
    <Link className="md:ml-[33.333%] inline-block py-3 text-(--accent)" href="/">← Back to portfolio</Link>
  </Folio>
}
