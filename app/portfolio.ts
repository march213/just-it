// Edit the profile and ordered Folio chapters here. Keep slugs stable for shared links.
export const profile = {
  name: 'Jane Molodetskaya',
  role: 'Senior Software Engineer',
  city: 'Toronto',
  country: 'Canada',
  timeZone: 'America/Toronto',
  email: 'info@janemolodetskaya.com',
  resume: '/resume',
  socials: {
    GitHub: 'https://github.com/march213',
    LinkedIn: 'https://www.linkedin.com/in/jane-molodetskaya-799bb757/',
  },
}

export const email = 'mailto:' + profile.email
export const socials = Object.entries(profile.socials)

type LinkedParagraph = { parts: (string | { name: string; href: string })[] }

export type Story = {
  slug: string
  label: string
  title: string
  company: string
  context: string
  lead: string
  blocks: (string | LinkedParagraph | { heading: string } | { example: 'listings' | 'checkout' })[]
}

export const introduction: Story = {
  slug: 'introduction',
  label: 'Introduction',
  title: 'How I lead as an engineer',
  company: 'Dapper Labs',
  context: '2022–present',
  lead: 'I’m a senior software engineer at Dapper Labs, where I was one of the founding engineers on the platform team.',
  blocks: [
    { parts: [
      'The platform we built powers ',
      { name: 'NBA Top Shot', href: 'https://nbatopshot.com/' },
      ', ',
      { name: 'NFL ALL DAY', href: 'https://nflallday.com/' },
      ', ',
      { name: 'Dapper Market', href: 'https://dapper.market/' },
      ', ',
      { name: 'Disney Pinnacle', href: 'https://disneypinnacle.com/' },
      ', and our React Native app.',
    ] },
    'Colleagues across the company come to me with a rough idea or a project that’s stuck between teams. I help us decide what to build, lead the engineering, and use the results to guide what we do next.',
  ],
}

export const stories: Story[] = [
  {
    slug: 'platform',
    label: 'Platform',
    title: 'What four products should share',
    company: 'Dapper Labs',
    context: 'Web & mobile',
    lead: 'I started out building ways for basketball and football fans to collect digital cards. Later, I became one of the founding engineers on the team building the platform behind four marketplaces.',
    blocks: [
      'One question came up again and again. What should work the same way everywhere, and what should each team control?',
      'Take an auction. You can follow it on the web and check the result on your phone. When I brought auctions to React Native, I put the rules for deciding who won in one shared function. The website can animate the standings and the app can show a line of text. They’ll agree on the winner.',
      'For the operations team, the problem was almost the reverse. Changing which collectibles we featured meant waiting for an app release. I moved those choices into settings the team controls. They can now change the lineup and rearrange the page themselves.',
    ],
  },
  {
    slug: 'rollouts',
    label: 'Launches',
    title: 'Who decides when a release is ready?',
    company: 'Dapper Labs',
    context: 'Release planning',
    lead: 'Several projects had made it to internal testing and stopped there. We knew who built them. We hadn’t decided who would take them to the next group of users.',
    blocks: [
      'I took over four rollouts and proposed a plan the team adopted. Before each release, we agree on who gets access first, what we’ll measure, and what would make us pause.',
      'One rule we settled on was to wait until at least half the test group had tried the feature. A quiet feedback channel means very little if hardly anyone has used it.',
      'I set up analytics and built an AI skill to help me create dashboards and post daily updates. I compare the numbers with what early users tell us, then recommend opening access to the next group or explain what we need to fix first.',
      { heading: 'What happens after launch' },
      'When I rebuilt onboarding at Dapper Labs, I tracked where new users dropped out. I simplified those steps, checked the numbers, and used the next point of friction to decide what to tackle. First-time conversion rose from about 0.4% to 1.6%.',
    ],
  },
  {
    slug: 'review',
    label: 'Team',
    title: 'What I taught our coding agents to look for',
    company: 'Dapper Labs',
    context: 'AI-assisted development',
    lead: 'Reviewing code written by AI agents, I kept finding new versions of things we’d already built.',
    blocks: [
      'I’d seen how expensive those extra copies could be. When a calendar date appeared a day early for users in the Americas, I traced the same issue across roughly 30 screens. I moved date formatting into one shared function and updated those screens to use it.',
      'If I spot something like that in a teammate’s work, I’ll pick it up and fix it. But I also want the next person who builds a screen to find the fix before they write another version.',
      'I turned my own review checklist into seven tools the team can run. One asks an agent to find existing code before it starts. Others check for differences between web and mobile, accessibility issues, and missing analytics.',
      'I also changed our definition of done. When we ship a feature, we ship the analytics to measure it.',
    ],
  },
  {
    slug: 'details',
    label: 'Design',
    title: 'Just before and just after you tap',
    company: 'Dapper Labs',
    context: 'Interaction design',
    lead: 'I led the marketplace redesign for NBA Top Shot and NFL ALL DAY. Two decisions about timing shaped how it feels to buy a digital card.',
    blocks: [
      { heading: 'Before you tap' },
      'I’d built a prototype that let fans see other collectors’ activity in real time. Trying it together gave us ideas for making a busy marketplace feel alive. It also made me think about when a list should stay still.',
      'Imagine you’re reaching for card #552. Two cheaper copies go up for sale. Watch where your finger would land if the list sorted itself.',
      { example: 'listings' },
      'I built a banner that lets buyers see when new listings arrive. They decide when to move the rows.',
      { heading: 'After you tap' },
      'Now you’ve tapped Buy. A second of silence here is enough to make you wonder whether to tap again.',
      { example: 'checkout' },
      'I built one checkout flow for web and mobile. Both respond immediately to your tap. Both wait for the server to confirm the sale before telling you the card is yours.',
    ],
  },
]
