'use client';

import { ViewTransition, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLEET, formatPeso } from '@/data/fleet';

gsap.registerPlugin(ScrollTrigger);

interface FleetCatalogProps {
  onReserve: (id: number) => void;
}

export default function FleetCatalog({ onReserve }: FleetCatalogProps) {
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const cabinFrameRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cabinImgRefs = useRef<Array<HTMLImageElement | null>>([]);

  // Desktop (>=768px): Gentle lightbox cabin unveil + vertical parallax (zero car slicing)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (reducedMotion) return;

      const tweens: gsap.core.Tween[] = [];
      cardRefs.current.forEach((card, idx) => {
        const frame = cabinFrameRefs.current[idx];
        const img = cabinImgRefs.current[idx];
        if (!card || !img) return;

        if (frame) {
          tweens.push(
            gsap.fromTo(
              frame,
              { clipPath: 'inset(10% 0% 0% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.9,
                ease: 'expo.out',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 86%',
                  once: true,
                },
              }
            )
          );
        }

        tweens.push(
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              },
            }
          )
        );
      });

      return () => {
        tweens.forEach((t) => {
          t.scrollTrigger?.kill();
          t.kill();
        });
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Mobile (<768px): Track centered horizontal swipe card index cleanly
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const onScroll = () => {
      if (window.innerWidth >= 768) return;
      const railRect = rail.getBoundingClientRect();
      const railCenter = railRect.left + railRect.width / 2;
      let best = 0;
      let bestDist = Infinity;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - railCenter);
        if (dist < bestDist) {
          bestDist = dist;
          best = idx;
        }
      });
      setActiveMobileIdx(best);
    };

    rail.addEventListener('scroll', onScroll, { passive: true });
    return () => rail.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="fleet"
      className="mx-auto max-w-[1440px] bg-[#EAE6DE] px-[clamp(18px,4vw,52px)] py-[clamp(64px,8vw,116px)]"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 pb-5 md:mb-4">
        <div>
          <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#C84B24]">
            {FLEET.length} Vehicles &nbsp;·&nbsp; 3+ Days: 10% Off &nbsp;·&nbsp;
            7+ Days: 18% Off
          </p>
          <h2 className="font-display text-[clamp(36px,4.8vw,66px)] font-bold uppercase leading-[0.93] tracking-[-0.03em]">
            Panay{' '}
            <span className="font-editorial text-[1.12em] text-[#C84B24]">
              Fleet
            </span>
          </h2>
        </div>
        <p className="max-w-[440px] text-[15px] text-[#5C5951]">
          <span className="md:hidden">
            Swipe through all six vehicles—full exterior and cabin shown cleanly
            together. Tap Reserve or open any dossier.
          </span>
          <span className="hidden md:inline">
            Every vehicle in Iloilo, Capiz, and Aklan—shown side by side with
            its full Philippine left-hand-drive cabin. Open a dossier or reserve
            in one click.
          </span>
        </p>
      </div>

      {/* Mobile: Horizontal Snap-Swipe Lookbook | Desktop: Alternating Editorial Magazine Spreads */}
      <div
        ref={railRef}
        className="no-scrollbar -mx-[18px] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[18px] pb-2 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0 md:pb-0"
      >
        {FLEET.map((car, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <article
              key={car.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`group flex w-[86vw] shrink-0 snap-center flex-col border-t border-[var(--rule)] pt-5 md:grid md:w-full md:grid-cols-12 md:items-center md:gap-12 md:py-[clamp(42px,5vw,68px)] ${
                idx === FLEET.length - 1 ? 'md:border-b' : ''
              }`}
            >
              {/* Exterior Studio Profile (Alternates left/right on desktop for magazine rhythm) */}
              <Link
                href={`/fleet/${car.slug}`}
                transitionTypes={['nav-forward']}
                aria-label={`Inspect ${car.name} dossier`}
                className={`studio-blend-catalog flex aspect-[16/9] items-center justify-center md:col-span-7 ${
                  isEven ? 'md:order-2 md:pl-4' : 'md:order-1 md:pr-4'
                } ${
                  car.slug === 'toyota-innova-zenix-hybrid'
                    ? 'studio-blend-zenix'
                    : ''
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={car.catalogImage}
                  alt={`${car.name} side profile`}
                  loading="lazy"
                  decoding="async"
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </Link>

              {/* Interior Cabin + Editorial Specs */}
              <div
                className={`relative mt-3 flex flex-col gap-4 md:col-span-5 md:mt-0 ${
                  isEven ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <Link
                  href={`/fleet/${car.slug}`}
                  transitionTypes={['nav-forward']}
                  aria-label={`View ${car.name} interior cabin and specs`}
                  className="block"
                >
                  <ViewTransition
                    name={`cabin-${car.slug}`}
                    share="morph"
                    default="none"
                  >
                    <div
                      ref={(el) => {
                        cabinFrameRefs.current[idx] = el;
                      }}
                      className="editorial-cabin-frame aspect-[16/10] w-full bg-[#1C1B19]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        ref={(el) => {
                          cabinImgRefs.current[idx] = el;
                        }}
                        src={car.cabinImage}
                        alt={`${car.name} interior cabin`}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full scale-[1.12] object-cover object-center"
                      />
                    </div>
                  </ViewTransition>
                </Link>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-5 right-0 hidden select-none font-display text-[84px] font-bold leading-none tracking-[-0.04em] text-[#151513]/[0.055] md:block"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative flex items-baseline justify-between gap-3">
                    <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
                      0{idx + 1} · {car.category}
                    </span>
                    <span className="whitespace-nowrap text-[16px] font-bold text-[#C84B24]">
                      {formatPeso(car.rate)}{' '}
                      <span className="text-[13px] font-normal text-[#5C5951]">
                        / day
                      </span>
                    </span>
                  </div>

                  <h3 className="relative mt-1 font-display text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] transition-colors group-hover:text-[#C84B24]">
                    <Link
                      href={`/fleet/${car.slug}`}
                      transitionTypes={['nav-forward']}
                    >
                      {car.name}
                    </Link>
                  </h3>

                  <p className="relative mt-1.5 text-[14px] leading-[1.5] text-[#5C5951]">
                    {car.bestFor}
                  </p>

                  <p className="relative mt-2 text-[13px] font-medium text-[#151513]/75">
                    {car.seatsLabel} &nbsp;·&nbsp; {car.bagsLabel} &nbsp;·&nbsp;{' '}
                    {car.gear} &nbsp;·&nbsp; {car.spec}
                  </p>

                  <div className="relative mt-4 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onReserve(car.id)}
                      className="cursor-pointer border-b-[1.5px] border-[#151513] pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#151513] transition-colors hover:border-[#C84B24] hover:text-[#C84B24]"
                    >
                      Reserve Vehicle →
                    </button>
                    <Link
                      href={`/fleet/${car.slug}`}
                      transitionTypes={['nav-forward']}
                      className="border-b border-[#5C5951]/45 pb-0.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5C5951] transition-colors hover:border-[#C84B24] hover:text-[#C84B24]"
                    >
                      View Specs
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Whisper-quiet Mobile Swipe Indicator (clears sticky Reserve bar) */}
      <div className="mt-5 mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C5951] md:hidden">
        <span>Swipe fleet ⟷</span>
        <span className="tabular-nums text-[#C84B24]">
          0{activeMobileIdx + 1} / 0{FLEET.length}
        </span>
      </div>
    </section>
  );
}
