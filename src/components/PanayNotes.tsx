'use client';

import { PANAY_NOTES } from '@/data/fleet';

export default function PanayNotes() {
  return (
    <section className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] pb-[clamp(64px,8vw,108px)]">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule)] pb-5">
        <h2 className="font-display text-[clamp(34px,4.4vw,58px)] font-bold uppercase leading-[0.94] tracking-[-0.03em]">
          Panay{' '}
          <span className="font-editorial text-[1.12em] text-[#C84B24]">
            Notes
          </span>
        </h2>
        <p className="max-w-[400px] text-[15px] text-[#5C5951]">
          Recent trips across Iloilo, Roxas City, and Northern Panay.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[clamp(24px,3.5vw,48px)] md:grid-cols-3">
        {PANAY_NOTES.map((note) => (
          <article
            key={note.author}
            className="flex flex-col justify-between gap-[18px] border-t border-[var(--rule)] pt-5"
          >
            <p className="text-[15.5px] leading-[1.6] text-[#151513]">
              {note.quote}
            </p>
            <div>
              <strong className="block text-[14px] text-[#151513]">
                {note.author}
              </strong>
              <span className="text-[13px] text-[#5C5951]">{note.trip}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
