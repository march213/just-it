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
    'I lead projects from the first prototype through launch. Sometimes I build that first version. Sometimes a teammate hands me something they’ve been working on and I take it from there.',
  ],
}

export const stories: Story[] = [
  {
    slug: 'ideas',
    label: 'Ideas',
    title: 'Figuring out what to build',
    context: 'Prototyping',
    lead: 'Even on a busy day, collecting cards online could feel like you were the only one there.',
    blocks: [
      'I built a prototype that let you see what other collectors were doing in real time. Once the team tried it, the conversation got specific.',
      'Could you see who else was waiting in line for a release? What would it feel like to open a pack together?',
    ],
  },
  {
    slug: 'ownership',
    label: 'Ownership',
    title: 'Picking up a project',
    context: 'NBA Top Shot',
    lead: 'A designer on our team had a working 3D prototype for opening a pack of digital cards. Three weeks later, the first group of collectors was using it.',
    blocks: [
      'I took over engineering and ran the rollout. On some phones, opening several packs in a row could crash the page. I limited how much memory the scene could use and unloaded older packs as you opened new ones.',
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
    label: 'Team',
    title: 'Working with coding agents',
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
    title: 'Shipping and measuring',
    context: 'Release planning',
    lead: 'Every day during a rollout, I check who’s tried the feature, where people drop off, and what they’re telling us.',
    blocks: [
      'I set up analytics before launch. A skill I wrote builds the dashboard and posts a daily update for the team.',
      'For the four rollouts I took on, I proposed that we wait until at least half the test group had tried the feature before inviting more people. The team adopted that rule.',
      'I bring the team a recommendation on whether to expand access or what to fix first.',
      { heading: 'Where people stop' },
      'When I rebuilt onboarding, I tracked where people left and simplified those steps. First-time conversion went from about 0.4% to 1.6%.',
    ],
  },
  {
    slug: 'details',
    label: 'Design',
    title: 'Getting the details right',
    context: 'Interaction design',
    lead: 'I liked seeing live updates in the prototype. I liked them less when they moved the card I was about to buy.',
    blocks: [
      'I led the marketplace redesign for NBA Top Shot and NFL ALL DAY. Several copies of the same digital card can be up for sale at once. Each has its own serial number and price.',
      'Say you want #552. Watch what happens when two cheaper copies go up for sale.',
      { example: 'listings' },
      'If we sorted the list as each offer came in, you could end up tapping the wrong card. A banner tells you when new cards arrive. You decide when the list moves.',
      { heading: 'Once you tap Buy' },
      'Now you want an update right away. Otherwise, you might tap again.',
      { example: 'checkout' },
      'The app shows that it’s processing your purchase as soon as you tap. It waits for the server to confirm the sale before telling you the card is yours.',
    ],
  },
]
