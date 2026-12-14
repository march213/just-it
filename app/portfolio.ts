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
  title: 'About me',
  company: 'Dapper Labs',
  context: '2022–present',
  lead: 'I’m a senior software engineer at Dapper Labs and one of the founding engineers on our platform team.',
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
    'Sometimes I start with a rough idea. Other times I pick up a teammate’s prototype. Either way, I lead the work through launch and use feedback from the first users to decide what to change.',
  ],
}

export const stories: Story[] = [
  {
    slug: 'details',
    label: 'Design',
    title: 'Buying a card',
    company: 'Dapper Labs',
    context: 'Interaction design',
    lead: 'I built a prototype that showed what other collectors were doing in real time. One place I didn’t want live updates was right under your thumb.',
    blocks: [
      'I led the marketplace redesign for NBA Top Shot and NFL ALL DAY. You can buy several copies of the same digital card. Each has its own serial number and price.',
      'Say you want #552. Watch what happens when two cheaper copies go up for sale.',
      { example: 'listings' },
      'If we sorted the list as each offer came in, you could end up tapping the wrong card. So we let you know when there’s something new and let you choose when to refresh the list.',
      { heading: 'Once you tap Buy' },
      'Now you want an update right away. Otherwise, you might tap again.',
      { example: 'checkout' },
      'The app shows that it’s processing your purchase as soon as you tap. It waits for the server to confirm the sale before telling you the card is yours.',
    ],
  },
  {
    slug: 'platform',
    label: 'Platform',
    title: 'Sharing code across products',
    company: 'Dapper Labs',
    context: 'Web & mobile',
    lead: 'Buying a card works the same way on your phone and on the web. We share the checkout code, so a fix in one place covers both.',
    blocks: [
      'Lately I’ve been doing something similar with quests. They’re challenges you complete to earn a reward.',
      'We had two kinds of quests, each with its own way to finish. Both now use the same final step on web and mobile. Once you’ve done one, you know where to go to finish the next.',
    ],
  },
  {
    slug: 'review',
    label: 'Team',
    title: 'Working with coding agents',
    company: 'Dapper Labs',
    context: 'Code review',
    lead: 'A shared component only helps if the next person building a screen knows it exists. The same goes for a coding agent.',
    blocks: [
      'I kept leaving the same comment in code reviews, usually with a link to the component the agent had just rebuilt.',
      'I turned that comment into a skill. It asks the agent to look for existing components before writing any code.',
      'I’ve shared seven of these skills with the team. One checks that we’re collecting the data we’ll need when we roll out a feature.',
    ],
  },
  {
    slug: 'rollouts',
    label: 'Launches',
    title: 'Rolling out a feature',
    company: 'Dapper Labs',
    context: 'Release planning',
    lead: 'When nobody reports a problem, I check how many people actually tried the feature.',
    blocks: [
      'I picked up four projects that had stalled in internal testing. We needed a way to decide when to invite more people, so I proposed a rule the team adopted. We wait until at least half the test group has tried it.',
      'I set up analytics and use a skill I wrote to build a dashboard and post daily updates. I read the feedback alongside the numbers, then recommend expanding access or explain what I’d fix first.',
    ],
  },
]
