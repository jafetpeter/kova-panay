'use client';

interface MobileReserveBarProps {
  hidden: boolean;
  onReserve: () => void;
}

export default function MobileReserveBar({
  hidden,
  onReserve,
}: MobileReserveBarProps) {
  if (hidden) return null;

  return (
    <div className="fixed right-0 bottom-0 left-0 z-45 flex items-center justify-between border-t border-[var(--rule-dark)] bg-[#151513] px-5 py-3 text-[#EAE6DE] md:hidden">
      <div>
        <strong className="block font-display text-[15.5px] leading-[1.1]">
          KOVA Panay
        </strong>
        <span className="text-[12px] text-[#EAE6DE]/70">
          6 Vehicles · From ₱1,950 / day
        </span>
      </div>
      <button
        type="button"
        onClick={onReserve}
        className="cursor-pointer bg-[#C84B24] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-white"
      >
        Reserve
      </button>
    </div>
  );
}
