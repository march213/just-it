import { email, profile } from '@/app/portfolio'
import { JOBS } from '@/lib/data'

import ExportButton from './ExportButton'

export default function WebContent() {
  return <main className="print:hidden relative z-10 [font-family:var(--inter)] tracking-[-.02em] bg-white text-neutral-900 px-6 py-16">
    <article className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <a href="/" className="py-3 hover:underline">← Portfolio</a>
        <ExportButton />
      </div>
      <h1 className="text-4xl tracking-tight">{profile.name}</h1>
      <a className="inline-flex items-center min-h-11 underline" href={email}>{profile.email}</a>
      {JOBS.map(job => <section key={job.company} className="mt-8 pt-5 border-t border-neutral-300">
        <h2 className="text-xl font-bold">{job.company}</h2>
        <p className="mt-1 text-sm">{job.role} · {job.dates}</p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          {job.bullets.map(line => <li key={line}>{line}</li>)}
        </ul>
      </section>)}
    </article>
  </main>
}
