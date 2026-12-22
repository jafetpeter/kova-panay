'use client';

import { useState } from 'react';

interface ClosingBookendProps {
  onStartReserve: () => void;
}

const INQUIRY_TEMPLATE =
  'Hi KOVA Panay! I would like to check vehicle availability in Iloilo / Panay Island.\nDates:\nPickup Hub (Cabatuan Airport / Megaworld / Roxas / Caticlan):\nPreferred Vehicle:';

export default function ClosingBookend({
  onStartReserve,
}: ClosingBookendProps) {
  const [copiedNote, setCopiedNote] = useState(false);

  const handleCopyDispatch = async () => {
    try {
      await navigator.clipboard.writeText(INQUIRY_TEMPLATE);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 3200);
    } catch {
      onStartReserve();
    }
  };
  return (
    <footer className="bg-[#151513] px-[clamp(18px,4vw,52px)] pt-[clamp(72px,9vw,124px)] pb-10 text-[#EAE6DE]">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between gap-10">
          <h2 className="max-w-[920px] font-display text-[clamp(40px,7vw,104px)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
            Ready to drive{' '}
            <span className="font-editorial text-[1.12em] text-[#E05A2B]">
              Panay
            </span>{' '}
            on your terms?
          </h2>

          {/* Quiet Architectural Panay Emblem */}
          <div
            aria-hidden="true"
            className="hidden shrink-0 items-center justify-center lg:flex"
          >
            <svg viewBox="0 0 180 180" className="spin-slow h-[156px] w-[156px]">
              <defs>
                <path
                  id="kova-seal-ring"
                  d="M90,90 m-64,0 a64,64 0 1,1 128,0 a64,64 0 1,1 -128,0"
                />
              </defs>
              <circle
                cx="90"
                cy="90"
                r="82"
                fill="none"
                stroke="rgba(234,230,222,0.16)"
                strokeWidth="1"
              />
              <text
                fill="rgba(234,230,222,0.68)"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="3.4"
              >
                <textPath href="#kova-seal-ring" startOffset="0%">
                  KOVA · WESTERN VISAYAS · ILOILO · CAPIZ ·
                </textPath>
              </text>
              <text
                x="90"
                y="97"
                textAnchor="middle"
                fill="#E05A2B"
                fontSize="26"
                fontWeight="700"
              >
                K.
              </text>
            </svg>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--rule-dark)] pt-7">
          <div className="flex flex-col gap-1 text-[14px] text-[#EAE6DE]/72">
            <div>
              <strong className="text-[#EAE6DE]">KOVA.</strong> &nbsp;·&nbsp;
              Iloilo &nbsp;·&nbsp; Roxas City &nbsp;·&nbsp; Capiz &nbsp;·&nbsp;
              Kalibo &nbsp;·&nbsp; Caticlan &nbsp;·&nbsp; All rates in PHP (₱)
            </div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#EAE6DE]/60">
              <button
                type="button"
                onClick={handleCopyDispatch}
                className="cursor-pointer border-b border-[#EAE6DE]/35 pb-[1px] text-[#EAE6DE]/85 transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
              >
                {copiedNote
                  ? 'Copied Viber / Messenger Inquiry ✓'
                  : 'Copy Viber / Messenger Dispatch Note'}
              </button>
              <span aria-hidden="true">·</span>
              <span>Cabatuan Arrival Desk (6:00 AM – 10:00 PM daily)</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onStartReserve}
            className="cursor-pointer bg-[#C84B24] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A53B1A]"
          >
            Start Reservation →
          </button>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule-dark)] pt-6 text-[12.5px] text-[#EAE6DE]/50">
          <div className="flex flex-wrap gap-6">
            <a href="#fleet" className="transition-colors hover:text-[#EAE6DE]">
              Fleet
            </a>
            <a href="#drives" className="transition-colors hover:text-[#EAE6DE]">
              Drives
            </a>
            <a href="#route" className="transition-colors hover:text-[#EAE6DE]">
              Panay Map
            </a>
            <a href="#rates" className="transition-colors hover:text-[#EAE6DE]">
              Rates
            </a>
            <a href="#faq" className="transition-colors hover:text-[#EAE6DE]">
              FAQ
            </a>
          </div>
          <p>
            Interactive frontend showcase · Simulated bookings saved locally on
            this device
          </p>
        </div>
      </div>
    </footer>
  );
}
