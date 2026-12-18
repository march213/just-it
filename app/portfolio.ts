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
  context: string
  lead: string
  blocks: (string | LinkedParagraph | { heading: string } | { example: 'listings' | 'checkout' })[]
}

export const introduction: Story = {
  slug: 'introduction',
  label: 'Introduction',
  title: 'About me',
  context: 'Dapper Labs, 2022–present',
  lead: 'I’m a senior software engineer at Dapper Labs and one of the founding engineers on our platform team.',
  blocks: [
    { parts: [
      'The platform we built powers the websites and React Native apps for ',
      { name: 'NBA Top Shot', href: 'https://nbatopshot.com/' },
      ', ',
      { name: 'NFL ALL DAY', href: 'https://nflallday.com/' },
      ', and ',
      { name: 'Disney Pinnacle', href: 'https://disneypinnacle.com/' },
      '. It also powers the ',
      { name: 'Dapper Market', href: 'https://dapper.market/' },
      ' website.',
    ] },
  ],
}

export const highlights = [
  {
    title: 'Working with AI',
    text: 'I built our review standards into the team’s AI workflow so agents can catch common mistakes before the code reaches a reviewer.',
  },
  {
    title: 'Leading projects',
    text: 'I lead several projects in parallel. While I’m working out what to build with one team, I might be taking another team’s prototype through launch.',
  },
  {
    title: 'After launch',
    text: 'We often roll out several features at once. I automated daily updates so everyone at Dapper can see how each one is doing. I use drop-off data and user feedback to recommend what to improve next or when to roll the feature out more widely.',
  },
]

export const stories: Story[] = [
  {
    slug: 'ideas',
    label: 'Ideas',
    title: 'Figuring out what to build',
    context: 'Prototyping',
    lead: 'How could we make collecting digital cards feel less lonely?',
    blocks: [
      'You could be on the site at the same time as other collectors and never know it. I built a prototype that showed what other people were doing in real time.',
      'Once the team tried it, we started talking about other ways to bring collectors together, like seeing who else was in line for a new release or opening a pack with a friend.',
    ],
  },
  {
    slug: 'ownership',
    label: 'Ownership',
    title: 'Picking up a project',
    context: 'NBA Top Shot',
    lead: 'A designer on our team had prototyped a new way to open packs of digital cards in 3D. I took over engineering and led the rollout to collectors.',
    blocks: [
      'On some phones, opening several packs in a row could crash the page. I limited how much memory the scene could use and unloaded older packs as you opened new ones.',
      'Once people started using it, I checked where they stopped and how often their phones had to switch to the simpler version.',
    ],
  },
  {
    slug: 'platform',
    label: 'Platform',
    title: 'Keeping things familiar',
    context: 'Web & mobile',
    lead: 'You shouldn’t have to learn how to claim a reward every time we add a new challenge.',
    blocks: [
      'We had two kinds of challenges, called quests. Each had its own way to finish.',
      'I’ve been bringing them together. Both now use the same final step on web and mobile, so the second time around you already know what to do.',
    ],
  },
  {
    slug: 'review',
    label: 'AI tools',
    title: 'How I changed our AI workflow',
    context: 'Code review',
    lead: 'I kept leaving the same comment on AI-generated code, usually with a link to the component the agent had just rebuilt.',
    blocks: [
      'By then, the work was already done. I wanted the agent to find the original while it was still planning the change.',
      'So I wrote a skill that asks the agent to go through our shared libraries first and list what it can reuse.',
      { heading: 'What else could we catch earlier?' },
      'I turned the checks I kept making into skills the whole team can use. One looks at what changed and picks which reviews to run.',
      'For a screen, I want to know if someone on a phone can do the same things as someone on the web. For a purchase, I want to know if we can actually see it in the dashboard.',
    ],
  },
  {
    slug: 'rollouts',
    label: 'Launches',
    title: 'Shipping and measuring',
    context: 'Release planning',
    lead: 'Every day during a rollout, I check who’s tried the feature, where people drop off, and what they’re telling us.',
    blocks: [
      'With several features rolling out at once, I wanted anyone at Dapper to be able to follow each release. I set up analytics before launch. An AI skill I wrote builds a dashboard for each feature and automatically posts a daily update on usage and drop-off.',
      'For the four rollouts I took on, I proposed that we wait until at least half the test group had tried the feature before inviting more people. The team adopted that rule.',
      'If people keep dropping off at the same step, I look at their feedback to understand why. I recommend what to change and how we’ll know if it helped. If the feature meets our rollout criteria, I recommend opening it up to the next group.',
      { heading: 'Where people stop' },
      'When I rebuilt onboarding, I tracked where people left and simplified those steps. First-time conversion went from about 0.4% to 1.6%.',
    ],
  },
  {
    slug: 'details',
    label: 'Design',
    title: 'Getting the details right',
    context: 'Interaction design',
    lead: 'If a cheaper card goes up for sale just as you tap, which one do you get?',
    blocks: [
      'I led the marketplace redesign for NBA Top Shot and NFL ALL DAY. Several copies of the same digital card can be up for sale at once. Each has its own serial number and price.',
      'Say you want #552. Watch what happens when two cheaper copies go up for sale.',
      { example: 'listings' },
      'We kept the rows in place and added a banner for new listings. That way, you can still tap #552 or refresh the list to see the cheaper options.',
      { heading: 'Once you tap Buy' },
      'Now you want an update right away. Otherwise, you might tap again.',
      { example: 'checkout' },
      'The app shows that it’s processing your purchase as soon as you tap. It waits for the server to confirm the sale before telling you the card is yours.',
    ],
  },
]
