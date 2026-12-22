'use client';

import { useEffect, useState } from 'react';
import { formatPeso, type SavedPass } from '@/data/fleet';

interface SavedTripsDrawerProps {
  isOpen: boolean;
  passes: SavedPass[];
  onClose: () => void;
  onDelete: (code: string) => void;
  onClearAll: () => void;
}

export default function SavedTripsDrawer({
  isOpen,
  passes,
  onClose,
  onDelete,
  onClearAll,
}: SavedTripsDrawerProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyPass = async (pass: SavedPass) => {
    try {
      await navigator.clipboard.writeText(pass.summaryText);
      setCopiedCode(pass.code);
      window.setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      setCopiedCode(null);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-95 bg-[#151513]/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Saved reservation passes"
        className="fixed top-0 right-0 bottom-0 z-110 flex w-[min(100%,440px)] flex-col border-l border-[var(--rule)] bg-[#EAE6DE] text-[#151513] shadow-[-20px_0_60px_rgba(0,0,0,0.2)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--rule)] px-6 py-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
              Local Browser Storage
            </p>
            <h2 className="font-display text-[24px] font-bold uppercase">
              Saved Passes ({passes.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved passes"
            className="cursor-pointer px-1 text-[28px] leading-none hover:text-[#C84B24]"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
          {passes.length === 0 ? (
            <p className="text-[14.5px] text-[#5C5951]">
              No reservation passes saved yet. Hold to confirm any vehicle to
              generate a Viber/Messenger-ready pass.
            </p>
          ) : (
            passes.map((pass) => (
              <div
                key={pass.code}
                className="border-t border-[var(--rule)] pt-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <strong className="font-display text-[26px] font-bold text-[#C84B24]">
                    {pass.code}
                  </strong>
                  <span className="text-[13px] font-bold">
                    {formatPeso(pass.total)}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] leading-[1.55]">
                  <strong>{pass.vehicleName}</strong> · {pass.mode}
                  <br />
                  {pass.startDate} → {pass.endDate} ({pass.days}d)
                  <br />
                  <span className="text-[#5C5951]">{pass.hubName}</span>
                </p>
                <div className="mt-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => copyPass(pass)}
                    className="cursor-pointer border-b-[1.5px] border-[#C84B24] pb-0.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#C84B24]"
                  >
                    {copiedCode === pass.code
                      ? 'Copied!'
                      : 'Copy for Viber / Messenger'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(pass.code)}
                    className="cursor-pointer text-[12px] text-[#5C5951] hover:text-[#151513]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {passes.length > 0 && (
          <div className="border-t border-[var(--rule)] px-6 py-4">
            <button
              type="button"
              onClick={onClearAll}
              className="cursor-pointer text-[12px] font-bold uppercase tracking-[0.08em] text-[#5C5951] hover:text-[#C84B24]"
            >
              Clear All Saved Passes
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
