'use client';

import { useEffect, useRef, useState } from 'react';
import { CURATED_DRIVES, FLEET, formatPeso } from '@/data/fleet';

interface CuratedDrivesProps {
  onSelectDrive: (
    vehicleId: number,
    hubId: string,
    recommendDriver?: boolean
  ) => void;
}

export default function CuratedDrives({ onSelectDrive }: CuratedDrivesProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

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
      setActiveIdx(best);
    };

    rail.addEventListener('scroll', onScroll, { passive: true });
    return () => rail.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="drives"
      className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] pb-[clamp(64px,8vw,112px)]"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule)] pb-5">
        <div>
          <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#C84B24]">
            Western Visayas Roadbook
          </p>
          <h2 className="font-display text-[clamp(34px,4.6vw,62px)] font-bold uppercase leading-[0.93] tracking-[-0.03em]">
            Curated{' '}
            <span className="font-editorial text-[1.12em] text-[#C84B24]">
              Panay Drives
            </span>
          </h2>
        </div>
        <p className="max-w-[420px] text-[15px] text-[#5C5951]">
          Four real routes our guests take most across Iloilo, Capiz, and
          Aklan—paired with the ideal vehicle for the crossing.
        </p>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar -mx-[18px] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[18px] pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-x-[clamp(32px,4.5vw,64px)] md:gap-y-12 md:overflow-visible md:px-0 md:pb-0"
      >
        {CURATED_DRIVES.map((drive, idx) => {
          const car = FLEET[drive.vehicleId] ?? FLEET[0];
          return (
            <article
              key={drive.num}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              role="button"
              tabIndex={0}
              onClick={() =>
                onSelectDrive(
                  drive.vehicleId,
                  drive.hubId,
                  drive.recommendDriver
                )
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDrive(
                    drive.vehicleId,
                    drive.hubId,
                    drive.recommendDriver
                  );
                }
              }}
              className="group flex w-[84vw] shrink-0 snap-center cursor-pointer flex-col justify-between border-t border-[var(--rule)] pt-5 md:w-auto md:shrink"
            >
              <div>
                <div className="mb-3 flex items-baseline justify-between gap-4 text-[12px] font-bold uppercase tracking-[0.1em]">
                  <span className="text-[#C84B24]">{drive.num}</span>
                  <span className="text-[#5C5951]">{drive.routeMeta}</span>
                </div>
                <h3 className="font-display text-[clamp(24px,2.5vw,32px)] font-bold leading-[1.08] tracking-[-0.02em] transition-colors group-hover:text-[#C84B24]">
                  {drive.title}
                </h3>
                <p className="mt-2.5 max-w-[520px] text-[14.5px] leading-[1.6] text-[#5C5951]">
                  {drive.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="studio-blend-catalog flex h-[48px] w-[86px] shrink-0 items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={car.catalogImage}
                      alt={car.name}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="min-w-0">
                    <strong className="block font-display text-[15px] font-bold leading-tight">
                      {car.name.replace('Mitsubishi ', '').replace('Toyota ', '')}
                    </strong>
                    <span className="block text-[12.5px] text-[#5C5951]">
                      {formatPeso(car.rate)} / day
                      {drive.recommendDriver ? ' · Driver optional' : ''}
                    </span>
                  </div>
                </div>

                <span className="shrink-0 border-b-[1.5px] border-[#151513] pb-0.5 text-[11.5px] font-bold uppercase tracking-[0.08em] transition-colors group-hover:border-[#C84B24] group-hover:text-[#C84B24]">
                  Book →
                </span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C5951] md:hidden">
        <span>Swipe drives ⟷</span>
        <span className="tabular-nums text-[#C84B24]">
          0{activeIdx + 1} / 0{CURATED_DRIVES.length}
        </span>
      </div>
    </section>
  );
}
