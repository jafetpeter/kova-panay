'use client';

import { useRef } from 'react';
import { formatPeso, type SavedPass } from '@/data/fleet';
import { buildSerialBars } from '@/lib/passFormat';
import { getHubStamp } from '@/lib/routeTelemetry';

interface KeyPassCardProps {
  pass: SavedPass;
}

export default function KeyPassCard({ pass }: KeyPassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const bars = buildSerialBars(pass.code, 34);
  const totalUnits = bars.reduce((sum, w) => sum + w + 1.6, -1.6);
  const barRects = bars.reduce<Array<{ x: number; width: number }>>(
    (acc, width) => {
      const prev = acc[acc.length - 1];
      const x = prev ? prev.x + prev.width + 1.6 : 0;
      acc.push({ x, width });
      return acc;
    },
    []
  );
  const hubStamp = getHubStamp(pass.hubName || '');

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const rotateY = px * 5;
    const rotateX = -py * 5;
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative border border-[var(--rule)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
    >
      {/* Top Dark Asphalt Stub */}
      <div className="bg-[#151513] px-5 pt-4 pb-5 text-[#F4F1EA]">
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-[17px] font-bold uppercase tracking-[0.14em]">
            KOVA<span className="text-[#E05A2B]">.</span>
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F4F1EA]/72">
            {hubStamp}
          </span>
        </div>
        <p className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F4F1EA]/55">
          Western Visayas · Panay Key Pass
        </p>
        <div className="mt-1 font-display text-[40px] font-bold leading-none tracking-[-0.03em] text-[#E05A2B]">
          {pass.code}
        </div>
      </div>

      {/* Perforated Divider with Semicircular Background Cutouts */}
      <div
        aria-hidden="true"
        className="relative flex h-0 items-center justify-between"
      >
        <span className="absolute -left-[9px] h-[18px] w-[18px] rounded-full border-r border-[var(--rule)] bg-[#EAE6DE]" />
        <div className="w-full border-t border-dashed border-[#151513]/25" />
        <span className="absolute -right-[9px] h-[18px] w-[18px] rounded-full border-l border-[var(--rule)] bg-[#EAE6DE]" />
      </div>

      {/* Warm Limestone Body */}
      <div className="bg-[#F4F1EA] px-5 pt-5 pb-4 text-[#151513]">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
          {pass.mode}
        </p>
        <h3 className="mt-0.5 font-display text-[24px] font-bold leading-[1.1] tracking-[-0.02em]">
          {pass.vehicleName}
        </h3>

        <dl className="mt-4 flex flex-col gap-2 border-t border-[var(--rule)] pt-3 text-[13px]">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]">
              Guest
            </dt>
            <dd className="text-right font-semibold">{pass.guestName}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]">
              Dates
            </dt>
            <dd className="text-right font-medium">
              {pass.startDate} → {pass.endDate} ({pass.days}d)
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]">
              Handoff
            </dt>
            <dd className="text-right font-medium">{pass.hubName}</dd>
          </div>
          {pass.flightNote && (
            <div className="flex items-baseline justify-between gap-3">
              <dt className="shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]">
                Pin
              </dt>
              <dd className="text-right font-medium">{pass.flightNote}</dd>
            </div>
          )}
        </dl>

        <div className="mt-4 border-t-[1.5px] border-[#151513] pt-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.1em]">
              Trip Total
            </span>
            <span className="font-display text-[24px] font-bold leading-none text-[#C84B24]">
              {formatPeso(pass.total)}
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2 text-[12px] text-[#5C5951]">
            <span>Refundable deposit (at handoff)</span>
            <span className="font-semibold text-[#151513]">
              {formatPeso(pass.deposit)}
            </span>
          </div>
        </div>

        {/* Deterministic Serial Barcode Strip */}
        <div className="mt-4 border-t border-[var(--rule)] pt-3">
          <svg
            viewBox={`0 0 ${totalUnits.toFixed(1)} 28`}
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block h-[26px] w-full"
          >
            {barRects.map((rect, i) => (
              <rect
                key={`${pass.code}-${i}`}
                x={rect.x.toFixed(1)}
                y={0}
                width={rect.width}
                height={28}
                fill="#151513"
              />
            ))}
          </svg>
          <p className="mt-1.5 text-center text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#5C5951]">
            KOVA-PANAY-{pass.code}
          </p>
        </div>
      </div>
    </div>
  );
}
