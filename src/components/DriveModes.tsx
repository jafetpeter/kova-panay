'use client';

interface DriveModesProps {
  onReserveMode: (withDriver: boolean) => void;
}

const SELF_DRIVE_POINTS = [
  'Complete privacy and flexible schedules across all four Panay provinces',
  'Valid Philippine license or foreign license accepted (up to 90 days)',
  '3-minute Viber ID pre-check—skip the airport paperwork queue',
  'Meet directly at Cabatuan Arrival Bay or your Megaworld hotel',
];

const CHAUFFEUR_POINTS = [
  'Relax on long provincial highways from Iloilo straight to Caticlan',
  'Experienced local Ilonggo drivers fluent in Panay roads & shortcuts',
  'Built-in help with Boracay ferry timing, Roxas seafood stops & luggage',
  'Zero stress over parking, navigation, or rainy-season mountain passes',
];

export default function DriveModes({ onReserveMode }: DriveModesProps) {
  return (
    <section
      id="modes"
      className="border-t border-b border-[var(--rule-dark)] bg-[#0F1012] text-[#EAE6DE]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] py-[clamp(72px,9vw,124px)]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule-dark)] pb-5">
          <h2 className="font-display text-[clamp(36px,4.8vw,64px)] font-bold uppercase leading-[0.93] tracking-[-0.03em]">
            Your Way{' '}
            <span className="font-editorial text-[1.12em] text-[#E05A2B]">
              To Drive
            </span>
          </h2>
          <p className="max-w-[420px] text-[15px] text-[#EAE6DE]/65">
            Take the wheel yourself or sit back with a trusted local Panay
            driver—switch freely inside the booking sheet.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-[clamp(36px,5vw,76px)]">
          {/* Self-Drive */}
          <div className="flex flex-col justify-between border-t border-[var(--rule-dark)] pt-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
                  01 · Self-Drive
                </span>
                <span className="text-[13px] font-semibold text-[#EAE6DE]/60">
                  Included in daily rate
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-bold leading-[1.02] tracking-[-0.025em]">
                Keys In Your Hand
              </h3>
              <ul className="mt-6 flex flex-col">
                {SELF_DRIVE_POINTS.map((point) => (
                  <li
                    key={point}
                    className="border-t border-[var(--rule-dark)] py-3.5 text-[15px] leading-[1.55] text-[#EAE6DE]/82 last:border-b"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onReserveMode(false)}
              className="mt-8 cursor-pointer self-start border-b-[1.5px] border-[#EAE6DE] pb-0.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#EAE6DE] transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
            >
              Reserve Self-Drive →
            </button>
          </div>

          {/* With Local Panay Driver */}
          <div className="flex flex-col justify-between border-t border-[var(--rule-dark)] pt-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#E05A2B]">
                  02 · Chauffeured
                </span>
                <span className="text-[13px] font-bold text-[#E05A2B]">
                  +₱1,200 / day
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(28px,3vw,40px)] font-bold leading-[1.02] tracking-[-0.025em]">
                With Local Panay Driver
              </h3>
              <ul className="mt-6 flex flex-col">
                {CHAUFFEUR_POINTS.map((point) => (
                  <li
                    key={point}
                    className="border-t border-[var(--rule-dark)] py-3.5 text-[15px] leading-[1.55] text-[#EAE6DE]/82 last:border-b"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onReserveMode(true)}
              className="mt-8 cursor-pointer self-start border-b-[1.5px] border-[#E05A2B] pb-0.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#E05A2B] transition-opacity hover:opacity-80"
            >
              Reserve With Driver →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
