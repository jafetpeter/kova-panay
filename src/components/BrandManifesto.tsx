'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WORDS = [
  { text: 'Six' },
  { text: 'curated' },
  { text: 'vehicles.' },
  { text: 'Four' },
  { text: 'Panay' },
  { text: 'provinces.' },
  { text: 'Zero' },
  { text: 'airport' },
  { text: 'counters' },
  { text: '—' },
  { text: 'built' },
  { text: 'for' },
  { text: 'unhurried', serif: true },
  { text: 'island' },
  { text: 'drives.' },
];

export default function BrandManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const targets = wordRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            end: 'bottom 52%',
            scrub: 0.35,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1440px] border-t border-[var(--rule)] bg-[#EAE6DE] px-[clamp(18px,4vw,52px)] py-[clamp(48px,6.5vw,88px)]"
    >
      <p className="mb-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#C84B24]">
        KOVA · Western Visayas
      </p>

      <p className="max-w-[1080px] font-display text-[clamp(30px,4.6vw,64px)] font-bold leading-[1.08] tracking-[-0.03em] text-[#151513]">
        {WORDS.map((word, idx) => (
          <span
            key={`${word.text}-${idx}`}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            className={`mr-[0.26em] inline-block ${
              word.serif
                ? 'font-editorial text-[1.12em] font-normal text-[#C84B24]'
                : ''
            }`}
          >
            {word.text}
          </span>
        ))}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--rule)] pt-5 text-[12.5px] font-semibold uppercase tracking-[0.09em] text-[#5C5951]">
        <span>6 Panay Vehicles</span>
        <span aria-hidden="true">·</span>
        <span>4 Delivery Hubs</span>
        <span aria-hidden="true">·</span>
        <span>₱3,000 Flat Refundable Deposit</span>
      </div>
    </section>
  );
}
