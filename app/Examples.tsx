'use client'

import { useState } from 'react'

// Illustrations with sample data, independent of the portfolio narrative.
const offers = [
  { serial: '018', price: 17 },
  { serial: '134', price: 22 },
  { serial: '552', price: 24 },
  { serial: '644', price: 28 },
  { serial: '820', price: 31 },
]

export function Listings() {
  const [updated, setUpdated] = useState(false)
  const start = updated ? 0 : 2
  return <figure className="my-10">
    <div className="bg-(--surface) rounded-xl px-4 lg:px-9 py-8 sm:py-14">
      <div className="max-w-[420px] mx-auto text-[15px] leading-normal tracking-[-.02em]">
        <div className="flex justify-between items-center mb-3">
          <span className="font-medium">Listings</span>
          <button onClick={() => setUpdated(!updated)} className="cursor-pointer min-h-11 text-(--accent) hover:underline">
            {updated ? 'Reset example ↺' : 'Show 2 new listings ↓'}
          </button>
        </div>
        <div className="h-[10.5rem] overflow-hidden tabular-nums bg-white rounded-lg ring-1 ring-black/10">
          <div className="motion-safe:transition-transform duration-200 ease-out" style={{transform: `translateY(${-start * 3.5}rem)`}}>
            {offers.map(({serial,price}, i) =>
              <div key={serial} aria-hidden={i < start || i >= start+3}
                className={`flex h-14 px-4 items-center justify-between border-b border-black/10 ${serial === '552' ? 'bg-(--highlight) text-(--accent)' : ''}`}>
                <span>Serial #{serial}</span>
                <span className="font-medium">${price}.00</span>
              </div>)}
          </div>
        </div>
      </div>
    </div>
    <figcaption aria-live="polite" className="mt-4 text-sm text-[#62636b] text-center text-pretty tracking-[-.01em]">
      {updated ? 'The same tap would now land on the $17 card.' : 'Try it with sample prices. Watch the highlighted row.'}
    </figcaption>
  </figure>
}

const checkoutStates = {
  ready: ['Ready to buy', 'You’ve chosen the $24 card.'],
  pending: ['Checking purchase…', 'Choose a server response to see what happens.'],
  confirmed: ['Purchase confirmed', 'The server confirmed the sale. The card is yours.'],
  failed: ['Purchase declined', 'The sale didn’t go through. You can try again.'],
}

export function Checkout() {
  const [step, setStep] = useState<keyof typeof checkoutStates>('ready')
  const [title, message] = checkoutStates[step]
  const pending = step === 'pending'
  return <figure className="my-10">
    <div className="bg-(--surface) rounded-xl px-5 py-9 sm:py-12">
      <div className="mx-auto max-w-[420px] text-[15px] tracking-[-.02em]">
        <div className="flex justify-between rounded-lg bg-(--highlight) text-(--accent) px-4 h-14 items-center tabular-nums">
          <span>Serial #552</span><span className="font-medium">$24.00</span>
        </div>
        <div role="status" className="my-6">
          <p className="text-[22px] tracking-[-.035em] font-medium flex items-center gap-2">
            {pending && <span aria-hidden className="size-4 rounded-full border-2 border-(--accent) border-r-transparent motion-safe:animate-spin"/>}
            {title}
          </p>
          <p className="min-h-[3.2em] text-[#585962] mt-1">{message}</p>
        </div>
        <div className="flex gap-2 [&_button]:flex-1 [&_button]:min-h-12 [&_button]:rounded-lg [&_button]:cursor-pointer [&_button]:motion-safe:transition-colors">
          <button onClick={() => setStep(step === 'ready' ? 'pending' : pending ? 'confirmed' : 'ready')}
            className="bg-(--accent) text-white hover:brightness-90">
            {step === 'ready' ? 'Simulate purchase' : pending ? 'Confirm' : 'Reset example ↺'}
          </button>
          {pending && <button onClick={() => setStep('failed')} className="bg-white hover:bg-black/5 border border-black/10">Decline</button>}
        </div>
      </div>
    </div>
    <figcaption className="mt-4 text-sm text-[#62636b] text-center">Illustrative checkout · No payment is taken</figcaption>
  </figure>
}
