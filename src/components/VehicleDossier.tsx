'use client';

import { ViewTransition, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  calculateRentalPricing,
  CURATED_DRIVES,
  FLEET,
  formatPeso,
  getDefaultTripDates,
  PICKUP_HUBS,
  SECURITY_DEPOSIT,
  type SavedPass,
} from '@/data/fleet';
import BookingSheet from './BookingSheet';
import SavedTripsDrawer from './SavedTripsDrawer';
import MobileReserveBar from './MobileReserveBar';

interface VehicleDossierProps {
  vehicleId: number;
}

const PASSES_STORAGE_KEY = 'kova_panay_passes_v1';

export default function VehicleDossier({ vehicleId }: VehicleDossierProps) {
  const idx = FLEET.findIndex((v) => v.id === vehicleId);
  const car = idx >= 0 ? FLEET[idx] : FLEET[0];
  const prevCar = FLEET[(idx - 1 + FLEET.length) % FLEET.length];
  const nextCar = FLEET[(idx + 1) % FLEET.length];

  const matchedDrives = CURATED_DRIVES.filter((d) => d.vehicleId === car.id);
  const samplePricing3 = calculateRentalPricing({
    rate: car.rate,
    days: 3,
    withDriver: false,
    withFullCover: false,
    hubFee: 0,
  });
  const samplePricing7 = calculateRentalPricing({
    rate: car.rate,
    days: 7,
    withDriver: false,
    withFullCover: false,
    hubFee: 0,
  });

  const [selectedVehicleId, setSelectedVehicleId] = useState(car.id);
  const [bookingWithDriver, setBookingWithDriver] = useState(false);
  const [hubId, setHubId] = useState(PICKUP_HUBS[0].id);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [savedPasses, setSavedPasses] = useState<SavedPass[]>([]);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSessionKey, setBookingSessionKey] = useState(0);
  const [savedOpen, setSavedOpen] = useState(false);

  const overlayOpen = bookingOpen || savedOpen;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const defaults = getDefaultTripDates();
      setStartDate(defaults.startDate);
      setEndDate(defaults.endDate);

      try {
        const raw = window.localStorage.getItem(PASSES_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as SavedPass[];
          if (Array.isArray(parsed)) setSavedPasses(parsed);
        }
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.classList.add('has-mobile-bar');
    return () => document.body.classList.remove('has-mobile-bar');
  }, []);

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [overlayOpen]);

  const persistPasses = (next: SavedPass[]) => {
    setSavedPasses(next);
    try {
      window.localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const openBooking = (nextHubId?: string, withDriver = false) => {
    setSavedOpen(false);
    setSelectedVehicleId(car.id);
    setBookingWithDriver(withDriver);
    if (nextHubId) setHubId(nextHubId);
    setBookingSessionKey((k) => k + 1);
    setBookingOpen(true);
  };

  return (
    <>
      <a
        href="#dossier-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:bg-[#151513] focus:px-4 focus:py-2.5 focus:text-[12px] focus:font-bold focus:uppercase focus:tracking-[0.08em] focus:text-[#F4F1EA]"
      >
        Skip to vehicle details
      </a>
      <div className="film-grain" aria-hidden="true" />

      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-[var(--rule)] bg-[#EAE6DE] px-[clamp(18px,4vw,52px)] py-[15px] text-[#151513]"
        style={{ viewTransitionName: 'site-header' }}
      >
        <div className="flex items-center gap-5">
          <Link
            href="/"
            transitionTypes={['nav-back']}
            className="font-display text-[19px] font-bold uppercase tracking-[0.14em]"
          >
            KOVA<span className="text-[#C84B24]">.</span>
          </Link>
          <Link
            href="/#fleet"
            transitionTypes={['nav-back']}
            className="hidden border-l border-[var(--rule)] pl-5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#5C5951] transition-colors hover:text-[#C84B24] sm:inline-block"
          >
            ← All {FLEET.length} Vehicles
          </Link>
        </div>

        <nav className="flex items-center gap-5" aria-label="Vehicle navigation">
          {savedPasses.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setBookingOpen(false);
                setSavedOpen(true);
              }}
              className="cursor-pointer border-b border-[#C84B24] pb-[1px] text-[12px] font-bold uppercase tracking-[0.06em] text-[#C84B24] transition-opacity hover:opacity-75"
            >
              Passes ({savedPasses.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => openBooking()}
            className="hidden cursor-pointer bg-[#151513] px-5 py-[9px] text-[12px] font-bold uppercase tracking-[0.08em] text-[#EAE6DE] transition-colors hover:bg-[#C84B24] hover:text-white md:inline-block"
          >
            Reserve
          </button>
        </nav>
      </header>

      <main
        id="dossier-main"
        className="min-h-[100dvh] bg-[#EAE6DE] pt-[76px] text-[#151513]"
      >
        {/* Top Hero Spread */}
        <section className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] pt-[clamp(36px,5vw,68px)] pb-[clamp(48px,6vw,84px)]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4">
            <Link
              href="/#fleet"
              transitionTypes={['nav-back']}
              className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#5C5951] transition-colors hover:text-[#C84B24] sm:hidden"
            >
              ← Panay Fleet
            </Link>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#C84B24]">
              0{idx + 1} · {car.heroKicker}
            </p>
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5C5951]">
              Available across Iloilo · Capiz · Aklan
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-[clamp(42px,6.4vw,92px)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
                {car.line1}{' '}
                <span className="font-editorial text-[1.12em] text-[#C84B24]">
                  {car.line2}
                </span>
              </h1>
              <p className="mt-5 max-w-[580px] text-[16.5px] leading-[1.6] text-[#5C5951]">
                {car.tagline}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 border-t border-[var(--rule)] pt-5 lg:col-span-5 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C5951]">
                  Daily Standard Rate
                </span>
                <div className="mt-1 font-display text-[clamp(32px,3.6vw,48px)] font-bold leading-none text-[#C84B24]">
                  {formatPeso(car.rate)}{' '}
                  <span className="text-[14px] font-normal text-[#5C5951]">
                    / day · PHP
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openBooking()}
                className="cursor-pointer bg-[#C84B24] px-7 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#A53B1A]"
              >
                Reserve {car.name} →
              </button>
            </div>
          </div>

          {/* Unobstructed Studio Profile + Philippine LHD Cabin Side-by-Side */}
          <div className="mt-[clamp(36px,5vw,64px)] grid grid-cols-1 items-center gap-8 border-t border-[var(--rule)] pt-8 lg:grid-cols-12 lg:gap-12">
            <div
              className={`studio-blend-catalog flex aspect-[16/9] items-center justify-center lg:col-span-7 ${
                car.slug === 'toyota-innova-zenix-hybrid'
                  ? 'studio-blend-zenix'
                  : ''
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={car.catalogImage}
                alt={`${car.name} studio exterior profile`}
                decoding="async"
                fetchPriority="high"
              />
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <ViewTransition
                name={`cabin-${car.slug}`}
                share="morph"
                default="none"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1C1B19]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={car.cabinImage}
                    alt={`${car.name} Philippine LHD interior cabin`}
                    decoding="async"
                    className="block h-full w-full object-cover object-center"
                  />
                </div>
              </ViewTransition>
              <p className="text-[12px] font-semibold uppercase tracking-[0.09em] text-[#5C5951]">
                {car.cabinCaption}
              </p>
            </div>
          </div>
        </section>

        {/* Technical & Rate Ledger Band */}
        <section className="border-t border-b border-[var(--rule)] bg-[#E2DDD3] px-[clamp(18px,4vw,52px)] py-[clamp(56px,7vw,92px)]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-[clamp(36px,5vw,76px)]">
            <div>
              <h2 className="mb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
                Vehicle Specification
              </h2>
              <dl className="flex flex-col">
                {[
                  { label: 'Passenger Capacity', value: car.seatsLabel },
                  { label: 'Luggage Allowance', value: car.bagsLabel },
                  { label: 'Transmission', value: car.gear },
                  { label: 'Powertrain / Setup', value: car.spec },
                  {
                    label: car.energyUnitLabel,
                    value: `${formatPeso(car.energyPerKm)} / km est.`,
                  },
                  { label: 'Best Suited For', value: car.bestFor },
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    className={`flex items-baseline justify-between gap-6 border-t border-[var(--rule)] py-3.5 ${
                      i === arr.length - 1 ? 'border-b' : ''
                    }`}
                  >
                    <dt className="shrink-0 text-[14.5px] text-[#5C5951]">
                      {row.label}
                    </dt>
                    <dd className="text-right font-display text-[15.5px] font-bold text-[#151513]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="mb-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
                Multi-Day PHP Estimates (Self-Drive)
              </h2>
              <dl className="flex flex-col">
                {[
                  {
                    label: '1 Day (Iloilo Airport / Megaworld)',
                    value: `${formatPeso(car.rate)} total`,
                  },
                  {
                    label: '3 Days (10% Multi-Day Savings)',
                    value: `${formatPeso(samplePricing3.total)} total`,
                  },
                  {
                    label: '7 Days (18% Weekly Savings)',
                    value: `${formatPeso(samplePricing7.total)} total`,
                  },
                  {
                    label: 'With Local Ilonggo Driver (Optional)',
                    value: '+₱1,200 / day',
                  },
                  {
                    label: 'Refundable Security Deposit',
                    value: `${formatPeso(SECURITY_DEPOSIT)} at handoff`,
                  },
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    className={`flex items-baseline justify-between gap-6 border-t border-[var(--rule)] py-3.5 ${
                      i === arr.length - 1 ? 'border-b' : ''
                    }`}
                  >
                    <dt className="text-[14.5px] text-[#5C5951]">
                      {row.label}
                    </dt>
                    <dd className="shrink-0 text-right font-display text-[15.5px] font-bold text-[#151513]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {matchedDrives.length > 0 && (
                <div className="mt-8 border-t border-[var(--rule)] pt-5">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
                    Paired Panay Crossing
                  </p>
                  {matchedDrives.map((drive) => (
                    <div
                      key={drive.num}
                      className="mt-2 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div>
                        <strong className="font-display text-[19px] font-bold">
                          {drive.title}
                        </strong>
                        <p className="text-[13.5px] text-[#5C5951]">
                          {drive.routeMeta} · {drive.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openBooking(
                            drive.hubId,
                            Boolean(drive.recommendDriver)
                          )
                        }
                        className="cursor-pointer border-b-[1.5px] border-[#151513] pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] hover:border-[#C84B24] hover:text-[#C84B24]"
                      >
                        Book This Route →
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Prev / Next Fleet Stepper */}
        <section className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] py-[clamp(44px,6vw,72px)]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Link
              href={`/fleet/${prevCar.slug}`}
              transitionTypes={['nav-back']}
              className="group flex flex-col border-t border-[var(--rule)] pt-4"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C5951]">
                ← Previous Vehicle
              </span>
              <span className="mt-1 font-display text-[24px] font-bold transition-colors group-hover:text-[#C84B24]">
                {prevCar.name}
              </span>
              <span className="text-[13.5px] text-[#5C5951]">
                {formatPeso(prevCar.rate)} / day · {prevCar.category}
              </span>
            </Link>

            <Link
              href={`/fleet/${nextCar.slug}`}
              transitionTypes={['nav-forward']}
              className="group flex flex-col border-t border-[var(--rule)] pt-4 sm:items-end sm:text-right"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C5951]">
                Next Vehicle →
              </span>
              <span className="mt-1 font-display text-[24px] font-bold transition-colors group-hover:text-[#C84B24]">
                {nextCar.name}
              </span>
              <span className="text-[13.5px] text-[#5C5951]">
                {formatPeso(nextCar.rate)} / day · {nextCar.category}
              </span>
            </Link>
          </div>
        </section>
      </main>

      <BookingSheet
        key={bookingSessionKey}
        isOpen={bookingOpen}
        vehicleId={selectedVehicleId}
        originRect={null}
        hubId={hubId}
        startDate={startDate}
        endDate={endDate}
        defaultWithDriver={bookingWithDriver}
        onChangeVehicle={setSelectedVehicleId}
        onChangeHub={setHubId}
        onChangeStart={setStartDate}
        onChangeEnd={setEndDate}
        onSavePass={(pass) => persistPasses([pass, ...savedPasses].slice(0, 12))}
        onClose={() => setBookingOpen(false)}
      />

      <SavedTripsDrawer
        isOpen={savedOpen}
        passes={savedPasses}
        onClose={() => setSavedOpen(false)}
        onDelete={(code) =>
          persistPasses(savedPasses.filter((p) => p.code !== code))
        }
        onClearAll={() => persistPasses([])}
      />

      <MobileReserveBar
        hidden={overlayOpen}
        onReserve={() => openBooking()}
      />
    </>
  );
}
