import { Checkout, Listings } from './Examples'
import type { Story } from './portfolio'

const examples = { listings: Listings, checkout: Checkout }

export default function StoryBody({ story }: { story: Story }) {
  return story.blocks.map((block, i) => {
    if (typeof block === 'string') {
      return <p key={i} className="mt-5">{block}</p>
    }
    if ('parts' in block) {
      return <p key={i} className="mt-5">{block.parts.map(part =>
        typeof part === 'string' ? part : <a key={part.href} href={part.href}
          className="whitespace-nowrap underline decoration-current/30 underline-offset-4 hover:text-(--accent) hover:decoration-current focus-visible:text-(--accent)">{part.name}</a>
      )}</p>
    }
    if ('heading' in block) {
      return <h2 key={i} className="mt-12 font-medium text-[1.25em] tracking-[-.04em]">{block.heading}</h2>
    }
    const Example = examples[block.example]
    return <Example key={i} />
  })
}
