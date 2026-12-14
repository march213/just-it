/* ─── Metric cards ────────────────────────── */

export type Metric = {
  /** Numeric value (e.g. 1.6) */
  num: number
  /** Display suffix/prefix (e.g. '%', 's') */
  suffix: string
  prefix?: string
  label: string
  sub: string
}

export const METRICS: Metric[] = [
  { num: 1.6, suffix: '%', label: 'FTUE conversion',  sub: 'Dapper Labs · up from ~0.4%' },
  { num: 17,  suffix: '%', label: 'DAU increase',     sub: 'Bunch' },
  { num: 3,   suffix: 's', label: 'App load time',    sub: 'Bunch · down from 7s' },
  { num: 20,  suffix: '%', label: 'Faster signup',    sub: 'Rocketbank · +15% conversion' },
]

/* ─── Highlight stories ────────────────────────────────────────────── */

export type Story = {
  title: string
  body: string
}

export const STORIES: Story[] = [
  {
    title: 'The Marketplace',
    body: 'Started from a blank slate on the UX for Dapper\u2019s marketplace — the full buy/sell/offer cycle. Architected a purchase state machine, built live listings with real-time polling, and kept iterating post-launch until it felt right.',
  },
  {
    title: 'The Conversion Problem',
    body: 'First-time user conversion was stuck at 0.4%. Stripped friction at every step — simplified flows, measured drop-off, iterated fast. Took it to 1.6%, a 4\u00D7 lift that changed how the team thought about onboarding.',
  },
  {
    title: 'The Contentful Migration',
    body: 'Single-handedly migrated the content infrastructure across four products in 5 days. When an unexpected deploy triggered a production issue mid-migration, diagnosed the root cause in real-time, coordinated the fix, and delivered the complete migration on schedule.',
  },
]

/* ─── Testimonials ─────────────────────────────────────────────────── */

export type Testimonial = {
  quote: string
  role: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Jane is an x-factor on any team. She drives excellence within every facet of building our products. Her relentless drive for understanding challenges us to build the best products for our users.',
    role: 'Senior Engineering Manager',
  },
  {
    quote: 'Inspiring to see the energy and dedication you\u2019ve put in here\u2026 you\u2019ve really shown up and established yourself as one of our most impactful engineers.',
    role: 'Staff Software Engineer',
  },
  {
    quote: 'Front-end heroine! Always jumping in to push quick wins and striving to create a quality product. Very thankful to be working so close with you!',
    role: 'Product Designer',
  },
  {
    quote: 'Very lucky to be your teammate. Thank you for raising the bar every day.',
    role: 'Director of Product',
  },
  {
    quote: 'Jane consistently impresses with her fast and impactful contributions\u2026 proactive problem solving, adaptability, and attention to details make her a highly respected teammate.',
    role: 'Company-wide announcement · Promotion to Senior Engineer, Oct 2023',
  },
]

/* ─── Stack ────────────────────────────────────────────────────────── */

export const STACK = 'TypeScript, React, Next.js, React Native, Expo, Go, GraphQL, SQL, Mixpanel'

export type Job = {
  company: string
  role: string
  dates: string
  bullets: [highlight: string, detail: string][]
}

export const JOBS: Job[] = [
  {
    company: 'Dapper Labs',
    role: 'Senior Software Engineer',
    dates: 'May 2022 – Present',
    bullets: [
      ['Founding engineer on the platform team.', 'Built shared infrastructure for NBA Top Shot, NFL ALL DAY, Dapper Market, Disney Pinnacle, and a React Native app.'],
      ['Led the marketplace redesign', 'for NBA Top Shot and NFL ALL DAY, from early prototypes to a shared checkout system for web and mobile.'],
      ['Quadrupled first-time conversion', 'from roughly 0.4% to 1.6% by measuring where users left onboarding and simplifying those steps.'],
      ['Led four product rollouts', 'and established criteria the team adopted for expanding access. Built an AI workflow to prepare dashboards and daily updates, then used early feedback and usage data to recommend next steps.'],
      ['Built seven AI review tools for the team', 'to flag duplicate code, accessibility issues, missing analytics, and inconsistencies between web and mobile.'],
      ['Gave operations control over featured content', 'by moving campaign settings to the server. The team can now change promotions without waiting for an app release.'],
    ],
  },
  {
    company: 'Lazer Technologies',
    role: 'Senior Software Engineer',
    dates: 'Jul 2021 – May 2022',
    bullets: [
      ['Built web and mobile products', 'in React and React Native with product and design teams.'],
    ],
  },
  {
    company: 'Bunch',
    role: 'Full Stack Engineer',
    dates: 'Oct 2019 – Sep 2021',
    bullets: [
      ['Cut app startup time from 7 seconds to 3', 'by profiling and optimizing the React Native app.'],
      ['Led work on chat, the feed, and video reactions', 'that contributed to a 17% increase in daily active users.'],
    ],
  },
  {
    company: 'Axept Global',
    role: 'Intermediate Frontend Engineer',
    dates: 'Dec 2017 – Oct 2019',
    bullets: [
      ['Led a team of three', 'that shipped a travel insurance comparison site in six months. Reusing the foundation I built, we delivered a second platform in four.'],
    ],
  },
  {
    company: 'Rocketbank',
    role: 'Frontend Engineer',
    dates: 'Apr 2017 – Dec 2017',
    bullets: [
      ['Rebuilt registration', 'so applicants could finish 20% faster. Conversion increased by 15%.'],
    ],
  },
]
