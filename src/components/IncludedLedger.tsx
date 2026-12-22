'use client';

import { INCLUDED_BENEFITS, RATE_LEDGER } from '@/data/fleet';

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Reserve Online',
    desc: 'Pick your vehicle, dates, and Panay hub in under a minute—no paperwork queue.',
  },
  {
    num: '02',
    title: 'Arrival Bay Handoff',
    desc: 'Meet our team at Cabatuan Airport, Megaworld, Roxas City, or Caticlan Jetty Port.',
  },
  {
    num: '03',
    title: 'Clear PHP Return',
    desc: 'Automatic multi-day discounts applied upfront; ₱3,000 deposit refunded right after check.',
  },
];

export default function IncludedLedger() {
  return (
    <section
      id="rates"
      className="border-t border-b border-[var(--rule)] bg-[#E2DDD3]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] py-[clamp(64px,8vw,108px)]">
        {/* Integrated 3-Step Strip (Replaces Duplicate Standalone How It Works Section) */}
        <div
          id="promise"
          className="mb-14 grid grid-cols-1 gap-6 border-b border-[var(--rule)] pb-12 md:grid-cols-3 md:gap-10"
        >
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.num} className="border-t border-[var(--rule)] pt-4 md:border-t-0 md:pt-0">
              <span className="text-[12px] font-bold tracking-[0.12em] text-[#C84B24]">
                {step.num}
              </span>
              <h3 className="mt-1.5 font-display text-[22px] font-bold leading-[1.15] tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#5C5951]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule)] pb-5">
          <h2 className="font-display text-[clamp(34px,4.6vw,62px)] font-bold uppercase leading-[0.93] tracking-[-0.03em]">
            Included &amp;{' '}
            <span className="font-editorial text-[1.12em] text-[#C84B24]">
              Rates
            </span>
          </h2>
          <p className="max-w-[420px] text-[15px] text-[#5C5951]">
            Everything you need to know upfront—no hidden airport surcharges,
            no mileage surprises, and clear PHP terms.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-[clamp(36px,5vw,76px)]">
          <div>
            <h3 className="mb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
              Included With Every Rental
            </h3>
            <dl className="flex flex-col">
              {INCLUDED_BENEFITS.map((item, i) => (
                <div
                  key={item.label}
                  className={`border-t border-[var(--rule)] py-4 ${
                    i === INCLUDED_BENEFITS.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <dt className="font-display text-[19px] font-bold leading-[1.2]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-[14.5px] leading-[1.55] text-[#5C5951]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="mb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
              Transparent Rate Ledger (PHP)
            </h3>
            <dl className="flex flex-col">
              {RATE_LEDGER.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-baseline justify-between gap-4 border-t border-[var(--rule)] py-3.5 ${
                    i === RATE_LEDGER.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <dt className="text-[15px] text-[#151513]">{row.label}</dt>
                  <dd
                    className={`shrink-0 text-right font-display text-[15.5px] font-bold ${
                      row.value.includes('Free') || row.value.includes('off')
                        ? 'text-[#C84B24]'
                        : 'text-[#151513]'
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
