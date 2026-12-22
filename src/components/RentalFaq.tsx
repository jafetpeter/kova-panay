'use client';

import { useState } from 'react';
import { RENTAL_FAQS } from '@/data/fleet';

export default function RentalFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] pb-[clamp(64px,8vw,108px)]"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule)] pb-5">
        <h2 className="font-display text-[clamp(34px,4.4vw,58px)] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
          Rental{' '}
          <span className="font-editorial text-[1.12em] text-[#C84B24]">
            FAQ
          </span>
        </h2>
        <p className="max-w-[400px] text-[15px] text-[#5C5951]">
          Quick answers on IDs, deposits, EV charging, and cross-island returns
          around Panay.
        </p>
      </div>

      <div className="flex flex-col">
        {RENTAL_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              data-open={isOpen ? 'true' : 'false'}
              className={`faq-item border-t border-[var(--rule)] ${
                idx === RENTAL_FAQS.length - 1 ? 'border-b' : ''
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
              >
                <span className="font-display text-[clamp(19px,2vw,24px)] font-bold leading-[1.2] tracking-[-0.015em]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="faq-plus shrink-0 text-[26px] font-light leading-none text-[#151513]"
                >
                  +
                </span>
              </button>
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  <p className="max-w-[740px] pb-6 text-[15px] leading-[1.65] text-[#5C5951]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
