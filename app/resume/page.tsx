import type { Metadata } from 'next'
import ExportButton from '@/components/ExportButton'
import { JOBS, STACK } from '@/lib/data'
import { email, profile, socials } from '../portfolio'
import styles from './resume.module.css'

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Jane Molodetskaya, senior software engineer in Toronto. Product engineering, shared platforms, and technical leadership across web and mobile.',
  alternates: { canonical: '/resume' },
}

export default function ResumePage() {
  return (
    <main className={styles.resume}>
      <nav className="flex items-center justify-between mb-12 print:hidden">
        <a href="/" className="py-3">← Portfolio</a>
        <ExportButton />
      </nav>
      <header>
        <h1>{profile.name}</h1>
        <p className={styles.role}>{profile.role} · {profile.city}, ON</p>
        <address>
          <a href={email}>{profile.email}</a>
          <a href="https://janemolodetskaya.com/">Portfolio</a>
          {socials.map(([name, url]) => <a key={name} href={url}>{name}</a>)}
        </address>
        <p className={styles.summary}>
          I lead web and mobile projects from the first prototype through rollout. At Dapper Labs,
          I helped build the platform behind four products and shaped how our teams decide when
          a release is ready for more users.
        </p>
      </header>
      <section aria-label="Experience">
        {JOBS.map(job => (
          <article key={job.company}>
            <div className={styles.job}>
              <h2>{job.company}</h2>
              <span>{job.role}</span>
              <span>{job.dates}</span>
            </div>
            <ul>
              {job.bullets.map(([highlight, detail]) => (
                <li key={highlight}><strong>{highlight}</strong> {detail}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <dl>
        <dt>Earlier roles</dt>
        <dd>Axept Global · Frontend Engineer (2016–17), Digital Team · Junior Frontend Engineer (2016)</dd>
        <dt>Tools</dt>
        <dd>{STACK}</dd>
        <dt>Education</dt>
        <dd>Moscow Power Engineering Institute · Computer Programming, 2007–2010</dd>
      </dl>
    </main>
  )
}
