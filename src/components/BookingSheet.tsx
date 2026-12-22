'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  addDaysToIso,
  calculateRentalPricing,
  DRIVER_RATE_PER_DAY,
  FLEET,
  formatPeso,
  FULL_COVER_RATE_PER_DAY,
  getRentalDays,
  PICKUP_HUBS,
  type SavedPass,
} from '@/data/fleet';

interface BookingSheetProps {
  isOpen: boolean;
  vehicleId: number;
  originRect: DOMRect | null;
  hubId: string;
  startDate: string;
  endDate: string;
  defaultWithDriver?: boolean;
  onChangeVehicle: (id: number) => void;
  onChangeHub: (hubId: string) => void;
  onChangeStart: (date: string) => void;
  onChangeEnd: (date: string) => void;
  onSavePass: (pass: SavedPass) => void;
  onClose: () => void;
}

const HOLD_DURATION_SEC = 0.6;

function generatePassCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `KV-${randomDigits}`;
}

export default function BookingSheet({
  isOpen,
  vehicleId,
  originRect,
  hubId,
  startDate,
  endDate,
  defaultWithDriver = false,
  onChangeVehicle,
  onChangeHub,
  onChangeStart,
  onChangeEnd,
  onSavePass,
  onClose,
}: BookingSheetProps) {
  const [withDriver, setWithDriver] = useState(defaultWithDriver);
  const [withFullCover, setWithFullCover] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [flightNote, setFlightNote] = useState('');
  const [confirmedPass, setConfirmedPass] = useState<SavedPass | null>(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [holdHint, setHoldHint] = useState('');
  const [holdLabel, setHoldLabel] = useState('Hold 0.6s to Confirm');

  const sheetRef = useRef<HTMLElement>(null);
  const dockCarRef = useRef<HTMLImageElement>(null);
  const holdFillRef = useRef<HTMLSpanElement>(null);
  const holdBtnRef = useRef<HTMLButtonElement>(null);
  const holdTweenRef = useRef<gsap.core.Tween | null>(null);
  const keyHoldingRef = useRef(false);
  const sheetDragRef = useRef<{ startY: number; dy: number } | null>(null);

  const car = FLEET[vehicleId] ?? FLEET[0];
  const hub = PICKUP_HUBS.find((h) => h.id === hubId) ?? PICKUP_HUBS[0];
  const days = getRentalDays(startDate, endDate);
  const pricing = calculateRentalPricing({
    rate: car.rate,
    days,
    withDriver,
    withFullCover,
    hubFee: hub.fee,
  });

  // Escape key closes sheet + basic Tab focus trap + restore previous focus on close
  useEffect(() => {
    if (!isOpen) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const sheetEl = sheetRef.current;

    const getFocusable = () => {
      if (!sheetEl) return [];
      return Array.from(
        sheetEl.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
    };

    const initialFocusables = getFocusable();
    initialFocusables[0]?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        const items = getFocusable();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocused?.focus?.({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  // React-pure FLIP car arrival
  useLayoutEffect(() => {
    if (!isOpen) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const imgEl = dockCarRef.current;
    const sheetEl = sheetRef.current;

    if (reducedMotion || !imgEl || !sheetEl) return;

    if (originRect && originRect.width > 0 && originRect.height > 0) {
      const targetRect = imgEl.getBoundingClientRect();
      if (targetRect.width > 0 && targetRect.height > 0) {
        const dx =
          originRect.left +
          originRect.width / 2 -
          (targetRect.left + targetRect.width / 2);
        const dy =
          originRect.top +
          originRect.height / 2 -
          (targetRect.top + targetRect.height / 2);
        const scale = Math.min(
          2.8,
          Math.max(0.85, originRect.width / targetRect.width)
        );

        gsap.fromTo(
          imgEl,
          { x: dx, y: dy, scale, transformOrigin: 'center center' },
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.56,
            ease: 'expo.out',
            clearProps: 'transform',
          }
        );
      }
    } else {
      gsap.fromTo(
        imgEl,
        { x: 26, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  }, [isOpen, originRect]);

  // Mobile swipe-down-to-dismiss handle gesture
  const handleSheetDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 768) return;
    sheetDragRef.current = { startY: e.clientY, dy: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without pointer capture
    }
  };

  const handleSheetDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = sheetDragRef.current;
    const sheetEl = sheetRef.current;
    if (!drag || !sheetEl) return;
    const dy = Math.max(0, e.clientY - drag.startY);
    drag.dy = dy;
    sheetEl.style.transform = `translateY(${dy}px)`;
  };

  const handleSheetDragEnd = () => {
    const drag = sheetDragRef.current;
    const sheetEl = sheetRef.current;
    sheetDragRef.current = null;
    if (!drag || !sheetEl) return;

    if (drag.dy > 85) {
      gsap.to(sheetEl, {
        y: '100%',
        duration: 0.28,
        ease: 'power2.in',
        onComplete: onClose,
      });
    } else {
      gsap.to(sheetEl, {
        y: 0,
        duration: 0.34,
        ease: 'expo.out',
        clearProps: 'transform',
      });
    }
  };

  const completeReservation = () => {
    const cleanGuest = guestName.trim() || 'Guest Driver';
    const cleanNote = flightNote.trim();
    const mode = withDriver ? 'With Local Driver' : 'Self-Drive';
    const code = generatePassCode();

    const summaryLines = [
      `KOVA Panay Hold ${code}`,
      `Guest: ${cleanGuest}`,
      `Vehicle: ${car.name} (${mode})`,
      withFullCover
        ? 'Protection: Full Coverage Upgrade'
        : 'Protection: Standard Included',
      `Dates: ${startDate} to ${endDate} (${pricing.days} day${pricing.days > 1 ? 's' : ''})`,
      `Hub: ${hub.shortName}`,
    ];
    if (cleanNote) summaryLines.push(`Arrival Pin: ${cleanNote}`);
    summaryLines.push(
      `Trip Total: ${formatPeso(pricing.total)} (+ ${formatPeso(pricing.deposit)} refundable deposit)`
    );

    const pass: SavedPass = {
      code,
      createdAt: new Date().toISOString(),
      guestName: cleanGuest,
      flightNote: cleanNote || undefined,
      vehicleId: car.id,
      vehicleName: car.name,
      mode,
      withFullCover,
      startDate,
      endDate,
      days: pricing.days,
      hubName: hub.shortName,
      total: pricing.total,
      deposit: pricing.deposit,
      summaryText: summaryLines.join('\n'),
    };

    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([22, 26, 36]);
    }

    setConfirmedPass(pass);
    setCopyStatus('');
    onSavePass(pass);
  };

  const startHold = () => {
    if (confirmedPass) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) {
      completeReservation();
      return;
    }

    if (holdTweenRef.current) holdTweenRef.current.kill();
    setHoldHint('');
    setHoldLabel('Confirming Hold…');
    if (holdBtnRef.current) {
      gsap.to(holdBtnRef.current, {
        scale: 0.98,
        duration: 0.14,
        ease: 'power2.out',
      });
    }

    if (holdFillRef.current) {
      holdTweenRef.current = gsap.to(holdFillRef.current, {
        scaleX: 1,
        duration: HOLD_DURATION_SEC,
        ease: 'none',
        onComplete: completeReservation,
      });
    }
  };

  const cancelHold = () => {
    if (confirmedPass) return;
    if (holdTweenRef.current && holdTweenRef.current.progress() < 1) {
      holdTweenRef.current.kill();
      holdTweenRef.current = null;
      if (holdFillRef.current) {
        gsap.to(holdFillRef.current, {
          scaleX: 0,
          duration: 0.24,
          ease: 'power2.out',
        });
      }
      if (holdBtnRef.current) {
        gsap.to(holdBtnRef.current, { scale: 1, duration: 0.18 });
      }
      setHoldLabel('Hold 0.6s to Confirm');
      setHoldHint('Press & hold for 0.6s to confirm your reservation.');
    }
  };

  const handleCopy = async () => {
    if (!confirmedPass) return;
    try {
      await navigator.clipboard.writeText(confirmedPass.summaryText);
      setCopyStatus('Copied summary — ready to paste in Viber or Messenger.');
    } catch {
      setCopyStatus(
        'Copy blocked by browser — select the code and summary above.'
      );
    }
  };

  const handleReset = () => {
    setConfirmedPass(null);
    setCopyStatus('');
    setHoldHint('');
    setHoldLabel('Hold 0.6s to Confirm');
    if (holdFillRef.current) gsap.set(holdFillRef.current, { scaleX: 0 });
    if (holdBtnRef.current) gsap.set(holdBtnRef.current, { scale: 1 });
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-95 bg-[#151513]/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label="Reserve vehicle"
        className="fixed bottom-0 left-0 right-0 z-110 flex max-h-[92dvh] flex-col border-t border-[var(--rule)] bg-[#EAE6DE] text-[#151513] shadow-[-20px_0_60px_rgba(0,0,0,0.2)] md:top-0 md:left-auto md:max-h-none md:w-[min(100%,500px)] md:border-t-0 md:border-l"
      >
        {/* Mobile Swipe-Down-to-Dismiss Handle & Header */}
        <div
          onPointerDown={handleSheetDragStart}
          onPointerMove={handleSheetDragMove}
          onPointerUp={handleSheetDragEnd}
          onPointerCancel={handleSheetDragEnd}
          className="shrink-0 touch-none border-b border-[var(--rule)] px-6 pt-2.5 pb-3.5 md:pt-4 md:touch-auto"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-3 h-[3px] w-10 bg-[#151513]/25 md:hidden"
          />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
                Panay Quick Hold
              </p>
              <h2 className="font-display text-[24px] font-bold uppercase leading-tight">
                {confirmedPass ? 'Pass Ready' : 'Reserve'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking drawer"
              className="cursor-pointer px-1 text-[28px] leading-none hover:text-[#C84B24]"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-5">
          {/* Docked Vehicle Pair (FLIP target) */}
          <div className="grid grid-cols-[1.28fr_0.72fr] items-center gap-2.5">
            <div className="studio-blend-catalog flex h-[112px] items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={dockCarRef}
                src={car.catalogImage}
                alt={`${car.name} exterior`}
                decoding="async"
              />
            </div>
            <div className="aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={car.cabinImage}
                alt={`${car.name} cabin`}
                className="block h-full w-full object-cover"
                decoding="async"
              />
            </div>
          </div>

          <div className="flex items-baseline justify-between border-b border-[var(--rule)] pb-3">
            <h3 className="font-display text-[22px] font-bold">{car.name}</h3>
            <span className="text-[13.5px] font-bold text-[#C84B24]">
              {formatPeso(car.rate)} / day
            </span>
          </div>

          {!confirmedPass ? (
            <div className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="d-vehicle"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]"
                >
                  Vehicle
                </label>
                <select
                  id="d-vehicle"
                  value={vehicleId}
                  onChange={(e) => onChangeVehicle(Number(e.target.value))}
                  className="w-full border-b-[1.5px] border-[var(--rule)] bg-transparent py-2 text-[14.5px] font-semibold focus:border-[#C84B24]"
                >
                  {FLEET.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {formatPeso(item.rate)}/day
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="d-hub"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]"
                >
                  Pickup &amp; Delivery Hub
                </label>
                <select
                  id="d-hub"
                  value={hubId}
                  onChange={(e) => onChangeHub(e.target.value)}
                  className="w-full border-b-[1.5px] border-[var(--rule)] bg-transparent py-2 text-[14.5px] font-semibold focus:border-[#C84B24]"
                >
                  {PICKUP_HUBS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="d-start"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]"
                  >
                    Pickup Date
                  </label>
                  <input
                    id="d-start"
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeStart(val);
                      if (val && endDate && endDate <= val) {
                        onChangeEnd(addDaysToIso(val, 1));
                      }
                    }}
                    className="w-full border-b-[1.5px] border-[var(--rule)] bg-transparent py-2 text-[14px] font-semibold focus:border-[#C84B24]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="d-end"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]"
                  >
                    Return Date
                  </label>
                  <input
                    id="d-end"
                    type="date"
                    value={endDate}
                    min={startDate ? addDaysToIso(startDate, 1) : undefined}
                    onChange={(e) => onChangeEnd(e.target.value)}
                    className="w-full border-b-[1.5px] border-[var(--rule)] bg-transparent py-2 text-[14px] font-semibold focus:border-[#C84B24]"
                  />
                </div>
              </div>

              <div>
                <label className="flex cursor-pointer items-center justify-between border-b border-[var(--rule)] py-2.5">
                  <div>
                    <strong className="block text-[14px]">
                      With Local Panay Driver
                    </strong>
                    <span className="text-[12.5px] text-[#5C5951]">
                      Optional — instead of self-drive
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[13px] font-bold">
                    <span>+{formatPeso(DRIVER_RATE_PER_DAY)}/d</span>
                    <input
                      type="checkbox"
                      checked={withDriver}
                      onChange={(e) => setWithDriver(e.target.checked)}
                      className="h-[18px] w-[18px] cursor-pointer accent-[#C84B24]"
                    />
                  </div>
                </label>

                <label className="flex cursor-pointer items-center justify-between border-b border-[var(--rule)] py-2.5">
                  <div>
                    <strong className="block text-[14px]">
                      Full Coverage Protection
                    </strong>
                    <span className="text-[12.5px] text-[#5C5951]">
                      Upgrade from Standard Included
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-[13px] font-bold">
                    <span>+{formatPeso(FULL_COVER_RATE_PER_DAY)}/d</span>
                    <input
                      type="checkbox"
                      checked={withFullCover}
                      onChange={(e) => setWithFullCover(e.target.checked)}
                      className="h-[18px] w-[18px] cursor-pointer accent-[#C84B24]"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="d-guest"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]"
                  >
                    Full Name
                  </label>
                  <input
                    id="d-guest"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Rafael Lim"
                    className="w-full border-b-[1.5px] border-[var(--rule)] bg-transparent py-2 text-[14.5px] placeholder:text-[#5C5951]/60 focus:border-[#C84B24]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="d-flight"
                    className="mb-1 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#5C5951]"
                  >
                    Flight / Hotel (Optional)
                  </label>
                  <input
                    id="d-flight"
                    type="text"
                    value={flightNote}
                    onChange={(e) => setFlightNote(e.target.value)}
                    placeholder="e.g. 5J 451 / Richmonde"
                    className="w-full border-b-[1.5px] border-[var(--rule)] bg-transparent py-2 text-[14.5px] placeholder:text-[#5C5951]/60 focus:border-[#C84B24]"
                  />
                </div>
              </div>

              {/* Itemized PHP Pricing Breakdown */}
              <div className="mt-1 flex flex-col gap-1.5 text-[13.5px] text-[#5C5951]">
                <div className="flex justify-between">
                  <span>
                    {pricing.days} day{pricing.days > 1 ? 's' : ''} ×{' '}
                    {formatPeso(car.rate)}
                  </span>
                  <span>{formatPeso(pricing.base)}</span>
                </div>
                {pricing.discount > 0 && (
                  <div className="flex justify-between font-semibold text-[#C84B24]">
                    <span>
                      Multi-day discount (-{Math.round(pricing.discRate * 100)}%)
                    </span>
                    <span>-{formatPeso(pricing.discount)}</span>
                  </div>
                )}
                {pricing.driverCost > 0 && (
                  <div className="flex justify-between">
                    <span>Local Panay driver</span>
                    <span>{formatPeso(pricing.driverCost)}</span>
                  </div>
                )}
                {pricing.coverCost > 0 && (
                  <div className="flex justify-between">
                    <span>Full coverage upgrade</span>
                    <span>{formatPeso(pricing.coverCost)}</span>
                  </div>
                )}
                {pricing.hubFee > 0 && (
                  <div className="flex justify-between">
                    <span>Hub delivery fee</span>
                    <span>{formatPeso(pricing.hubFee)}</span>
                  </div>
                )}
                <div className="mt-1.5 flex justify-between border-t-[1.5px] border-[#151513] pt-2.5 font-display text-[25px] font-bold text-[#151513]">
                  <span>Trip Total</span>
                  <span>{formatPeso(pricing.total)}</span>
                </div>
                <div className="mt-1 flex justify-between border-t border-dashed border-[var(--rule)] pt-2 text-[12px]">
                  <span>Refundable Security Deposit (at handoff)</span>
                  <span className="font-semibold text-[#151513]">
                    {formatPeso(pricing.deposit)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#5C5951]">
                Reservation Pass · Saved Locally
              </p>
              <div className="font-display text-[44px] font-bold leading-none text-[#C84B24]">
                {confirmedPass.code}
              </div>
              <div className="border-t-[1.5px] border-b border-[#151513] py-3.5 text-[14px] leading-[1.65]">
                <strong>{confirmedPass.vehicleName}</strong> ·{' '}
                {confirmedPass.mode}
                <br />
                {confirmedPass.guestName}
                <br />
                {confirmedPass.startDate} → {confirmedPass.endDate} (
                {confirmedPass.days} day{confirmedPass.days > 1 ? 's' : ''})
                <br />
                Handoff: <strong>{confirmedPass.hubName}</strong>
                {confirmedPass.flightNote && (
                  <>
                    <br />
                    Pin: {confirmedPass.flightNote}
                  </>
                )}
                <br />
                Trip Total: <strong>{formatPeso(confirmedPass.total)}</strong> +{' '}
                {formatPeso(confirmedPass.deposit)} refundable deposit
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="cursor-pointer bg-[#C84B24] py-3.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A53B1A]"
              >
                Copy Summary for Viber / Messenger
              </button>
              {copyStatus && (
                <p className="text-center text-[12.5px] font-bold text-[#C84B24]">
                  {copyStatus}
                </p>
              )}
              <p className="text-[12.5px] text-[#5C5951]">
                Frontend showcase mode — no real charge was made. This pass is
                saved in your browser under <strong>Passes</strong>.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer self-start border-b-[1.5px] border-[#151513] pb-0.5 text-[12.5px] font-bold uppercase tracking-[0.06em]"
              >
                Book Another Vehicle
              </button>
            </div>
          )}
        </div>

        {/* Sticky Footer with 0.6s Press-and-Hold Ignition Confirmation */}
        {!confirmedPass && (
          <div className="shrink-0 border-t border-[var(--rule)] px-6 pt-3.5 pb-5">
            <button
              ref={holdBtnRef}
              type="button"
              aria-label="Press and hold 0.6 seconds to confirm reservation"
              onPointerDown={(e) => {
                e.preventDefault();
                startHold();
              }}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              onPointerCancel={cancelHold}
              onKeyDown={(e) => {
                if (
                  (e.key === ' ' || e.key === 'Enter') &&
                  !keyHoldingRef.current
                ) {
                  e.preventDefault();
                  keyHoldingRef.current = true;
                  startHold();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  keyHoldingRef.current = false;
                  cancelHold();
                }
              }}
              className="relative flex h-[56px] w-full cursor-pointer select-none items-center justify-center overflow-hidden bg-[#151513] text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#EAE6DE] touch-none"
            >
              <span
                ref={holdFillRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#C84B24]"
              />
              <span className="relative z-10 text-white mix-blend-difference">
                {holdLabel}
              </span>
            </button>
            <p className="mt-2 min-h-[18px] text-center text-[12px] font-medium text-[#C84B24]">
              {holdHint}
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
