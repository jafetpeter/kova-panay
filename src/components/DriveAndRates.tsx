'use client';

import { useState } from 'react';
import { INCLUDED_BENEFITS, RATE_LEDGER, RENTAL_FAQS } from '@/data/fleet';

interface DriveAndRatesProps {
  onReserveMode: (withDriver: boolean) => void;
}

export default function DriveAndRates({ onReserveMode }: DriveAndRatesProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="rates"
      className="border-t border-[var(--rule-dark)] bg-[#0F1012] text-[#EAE6DE]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] py-[clamp(56px,7vw,96px)]">
        {/* Section Heading */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule-dark)] pb-5">
          <h2 className="font-display text-[clamp(36px,4.8vw,64px)] font-bold uppercase leading-[0.93] tracking-[-0.03em]">
            Drive &amp;{' '}
            <span className="font-editorial text-[1.12em] text-[#E05A2B]">
              Rates
            </span>
          </h2>
          <p className="max-w-[440px] text-[15px] text-[#EAE6DE]/65">
            Self-drive or chauffeured across Western Visayas—transparent PHP
            terms, zero airport counters.
          </p>
        </div>

        {/* Row 1: Compact 2-Column Drive Mode Contrast */}
        <div
          id="modes"
          className="grid grid-cols-1 gap-8 border-b border-[var(--rule-dark)] pb-10 md:grid-cols-2 md:gap-12"
        >
          <div className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
                  01 · Self-Drive
                </span>
                <span className="text-[12.5px] font-semibold text-[#EAE6DE]/60">
                  Included
                </span>
              </div>
              <p className="mt-2.5 max-w-[520px] text-[15.5px] leading-[1.55] text-[#EAE6DE]/82">
                Valid PH or foreign license with 3-minute Viber pre-check,
                unlimited Panay mileage, and Arrival Bay handoff.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onReserveMode(false)}
              className="cursor-pointer self-start border-b-[1.5px] border-[#EAE6DE] pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#EAE6DE] transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
            >
              Reserve Self-Drive →
            </button>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[var(--rule-dark)] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-12">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
                  02 · With Local Panay Driver
                </span>
                <span className="text-[12.5px] font-bold text-[#E05A2B]">
                  +₱1,200 / day
                </span>
              </div>
              <p className="mt-2.5 max-w-[520px] text-[15.5px] leading-[1.55] text-[#EAE6DE]/82">
                Experienced local Ilonggo driver handling mountain passes,
                parking, Roxas stops, and Boracay ferry timing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onReserveMode(true)}
              className="cursor-pointer self-start border-b-[1.5px] border-[#E05A2B] pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#E05A2B] transition-opacity hover:opacity-80"
            >
              Reserve With Driver →
            </button>
          </div>
        </div>

        {/* Row 2: One-Line Included + Collapsed FAQ | Transparent PHP Rate Ledger */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-[clamp(36px,5vw,76px)]">
          <div>
            <h3 className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
              Included With Every Rental
            </h3>
            <ul className="flex flex-col">
              {INCLUDED_BENEFITS.map((item, i) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-3 border-t border-[var(--rule-dark)] py-2.5 text-[14.5px] font-medium text-[#EAE6DE]/88 ${
                    i === INCLUDED_BENEFITS.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <span aria-hidden="true" className="text-[#E05A2B]">
                    —
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <div id="faq" className="mt-9">
              <h3 className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
                Quick FAQ
              </h3>
              <div className="flex flex-col">
                {RENTAL_FAQS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div
                      key={item.question}
                      data-open={isOpen ? 'true' : 'false'}
                      className={`faq-item border-t border-[var(--rule-dark)] ${
                        idx === RENTAL_FAQS.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left"
                      >
                        <span className="font-display text-[16.5px] font-bold leading-[1.25] tracking-[-0.01em] text-[#EAE6DE]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="faq-plus shrink-0 text-[22px] font-light leading-none text-[#EAE6DE]/75"
                        >
                          +
                        </span>
                      </button>
                      <div className="faq-answer-wrap">
                        <div className="faq-answer-inner">
                          <p className="pb-4 text-[14px] leading-[1.6] text-[#EAE6DE]/70">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
              Transparent Rate Ledger (PHP)
            </h3>
            <dl className="flex flex-col">
              {RATE_LEDGER.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-baseline justify-between gap-4 border-t border-[var(--rule-dark)] py-3 ${
                    i === RATE_LEDGER.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <dt className="text-[14.5px] text-[#EAE6DE]/80">
                    {row.label}
                  </dt>
                  <dd
                    className={`shrink-0 text-right font-display text-[15px] font-bold ${
                      row.value.includes('Free') || row.value.includes('off')
                        ? 'text-[#E05A2B]'
                        : 'text-[#EAE6DE]'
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
