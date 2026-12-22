'use client';

interface NavbarProps {
  isHeroInView: boolean;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenReserve: () => void;
}

export default function Navbar({
  isHeroInView,
  savedCount,
  onOpenSaved,
  onOpenReserve,
}: NavbarProps) {
  const bg = isHeroInView ? 'rgba(11, 12, 14, 0.34)' : '#EAE6DE';
  const ink = isHeroInView ? '#F4F1EA' : '#151513';
  const rule = isHeroInView
    ? 'rgba(244, 241, 234, 0.16)'
    : 'rgba(21, 21, 19, 0.14)';
  const accent = isHeroInView ? '#E05A2B' : '#C84B24';

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[clamp(18px,4vw,52px)] py-[15px] transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        backgroundColor: bg,
        color: ink,
        borderBottom: `1px solid ${rule}`,
        viewTransitionName: 'site-header',
      }}
    >
      <a
        href="#hero"
        className="font-display text-[19px] font-bold uppercase tracking-[0.14em]"
      >
        KOVA<span style={{ color: accent }}>.</span>
      </a>

      <nav className="flex items-center gap-5" aria-label="Primary">
        {savedCount > 0 && (
          <button
            type="button"
            onClick={onOpenSaved}
            className="cursor-pointer border-b pb-[1px] text-[12px] font-bold uppercase tracking-[0.06em] transition-opacity hover:opacity-75"
            style={{ color: accent, borderColor: accent }}
          >
            Passes ({savedCount})
          </button>
        )}

        <button
          type="button"
          onClick={onOpenReserve}
          className={`cursor-pointer px-5 py-[9px] text-[12px] font-bold uppercase tracking-[0.08em] transition-colors duration-250 hover:bg-[#C84B24] hover:text-white ${
            !isHeroInView ? 'hidden md:inline-block' : ''
          }`}
          style={{
            backgroundColor: isHeroInView ? '#F4F1EA' : '#151513',
            color: isHeroInView ? '#151513' : '#EAE6DE',
          }}
        >
          Reserve
        </button>
      </nav>
    </header>
  );
}
