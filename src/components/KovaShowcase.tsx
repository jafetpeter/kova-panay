'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  getDefaultTripDates,
  PICKUP_HUBS,
  type SavedPass,
} from '@/data/fleet';
import IntroCurtain from './IntroCurtain';
import Navbar from './Navbar';
import HeroStage from './HeroStage';
import BrandManifesto from './BrandManifesto';
import FleetCatalog from './FleetCatalog';
import CuratedDrives from './CuratedDrives';
import PanayRouteMap from './PanayRouteMap';
import DriveModes from './DriveModes';
import IncludedLedger from './IncludedLedger';
import RentalFaq from './RentalFaq';
import PanayNotes from './PanayNotes';
import ClosingBookend from './ClosingBookend';
import BookingSheet from './BookingSheet';
import SavedTripsDrawer from './SavedTripsDrawer';
import MobileReserveBar from './MobileReserveBar';

gsap.registerPlugin(ScrollTrigger);

const PASSES_STORAGE_KEY = 'kova_panay_passes_v1';

export default function KovaShowcase() {
  const [bookingVehicleId, setBookingVehicleId] = useState(0);
  const [bookingWithDriver, setBookingWithDriver] = useState(false);

  const [hubId, setHubId] = useState(PICKUP_HUBS[0].id);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [savedPasses, setSavedPasses] = useState<SavedPass[]>([]);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSessionKey, setBookingSessionKey] = useState(0);
  const [savedOpen, setSavedOpen] = useState(false);

  const [introDone, setIntroDone] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const scrollBarRef = useRef<HTMLDivElement>(null);

  const overlayOpen = bookingOpen || savedOpen;

  // Hydrate default trip dates and saved passes safely on the client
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
        // Ignore corrupt or blocked localStorage
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Track mobile sticky bar padding class
  useEffect(() => {
    document.body.classList.add('has-mobile-bar');
    return () => document.body.classList.remove('has-mobile-bar');
  }, []);

  // Lock body scroll while any modal or drawer is open
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [overlayOpen]);

  // Refresh ScrollTrigger positions cleanly once intro finishes
  useEffect(() => {
    if (!introDone) return;
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(id);
  }, [introDone]);

  // Adapt topbar theme, mobile bar & whisper-quiet 2px scroll hairline cleanly
  useEffect(() => {
    const syncScrollUI = () => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        setIsHeroInView(heroEl.getBoundingClientRect().bottom > 80);
      }
      const bar = scrollBarRef.current;
      if (bar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          docHeight > 0
            ? Math.max(0, Math.min(1, window.scrollY / docHeight))
            : 0;
        bar.style.transform = `scaleX(${progress})`;
      }
    };
    syncScrollUI();
    window.addEventListener('scroll', syncScrollUI, { passive: true });
    window.addEventListener('resize', syncScrollUI, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScrollUI);
      window.removeEventListener('resize', syncScrollUI);
    };
  }, []);

  const persistPasses = (next: SavedPass[]) => {
    setSavedPasses(next);
    try {
      window.localStorage.setItem(PASSES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSavePass = (pass: SavedPass) => {
    persistPasses([pass, ...savedPasses].slice(0, 12));
  };

  const handleDeletePass = (code: string) => {
    persistPasses(savedPasses.filter((p) => p.code !== code));
  };

  const handleClearPasses = () => {
    persistPasses([]);
  };

  const openBooking = useCallback(
    (vehicleId = 0, nextHubId?: string, withDriver = false) => {
      setSavedOpen(false);
      setBookingVehicleId(vehicleId);
      setBookingWithDriver(withDriver);
      if (nextHubId) setHubId(nextHubId);
      setBookingSessionKey((k) => k + 1);
      setBookingOpen(true);
    },
    []
  );

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:bg-[#151513] focus:px-4 focus:py-2.5 focus:text-[12px] focus:font-bold focus:uppercase focus:tracking-[0.08em] focus:text-[#F4F1EA]"
      >
        Skip to main content
      </a>
      <div className="film-grain" aria-hidden="true" />
      <div
        ref={scrollBarRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left scale-x-0 bg-[#C84B24]"
      />
      <IntroCurtain onComplete={handleIntroComplete} />

      <Navbar
        isHeroInView={isHeroInView}
        savedCount={savedPasses.length}
        onOpenSaved={() => {
          setBookingOpen(false);
          setSavedOpen(true);
        }}
        onOpenReserve={() => openBooking(0)}
      />

      <main id="main-content" className="bg-[#EAE6DE] text-[#151513]">
        {/* Act 1: Full-Bleed Golden-Hour Panay Coastal Opening Hero */}
        <HeroStage
          introDone={introDone}
          onOpenReserve={() => openBooking(0)}
        />

        {/* Scroll-Lit Brand Manifesto */}
        <BrandManifesto />

        {/* Act 2: Alternating 6-Car Editorial Panay Fleet */}
        <FleetCatalog onReserve={(id) => openBooking(id)} />

        {/* Act 3: Curated Panay Drives Roadbook */}
        <CuratedDrives
          onSelectDrive={(vehicleId, nextHubId, recommendDriver) =>
            openBooking(vehicleId, nextHubId, Boolean(recommendDriver))
          }
        />

        {/* Act 4: Scroll-Drawn Panay Route Map */}
        <PanayRouteMap
          onReserveRecommended={(vehicleId, nextHubId) =>
            openBooking(vehicleId, nextHubId)
          }
        />

        {/* Act 5: Mid-Page Dark Obsidian Room — Self-Drive vs. Local Driver */}
        <DriveModes
          onReserveMode={(withDriver) => openBooking(0, undefined, withDriver)}
        />

        {/* Act 6: Unified 3-Step Handoff + Included Benefits & Rate Ledger */}
        <IncludedLedger />

        {/* Act 7: FAQ, Traveler Notes & Dark Closing Bookend */}
        <RentalFaq />
        <PanayNotes />
        <ClosingBookend onStartReserve={() => openBooking(0)} />
      </main>

      <BookingSheet
        key={bookingSessionKey}
        isOpen={bookingOpen}
        vehicleId={bookingVehicleId}
        originRect={null}
        hubId={hubId}
        startDate={startDate}
        endDate={endDate}
        defaultWithDriver={bookingWithDriver}
        onChangeVehicle={setBookingVehicleId}
        onChangeHub={setHubId}
        onChangeStart={setStartDate}
        onChangeEnd={setEndDate}
        onSavePass={handleSavePass}
        onClose={() => setBookingOpen(false)}
      />

      <SavedTripsDrawer
        isOpen={savedOpen}
        passes={savedPasses}
        onClose={() => setSavedOpen(false)}
        onDelete={handleDeletePass}
        onClearAll={handleClearPasses}
      />

      <MobileReserveBar
        hidden={overlayOpen || isHeroInView}
        onReserve={() => openBooking(0)}
      />
    </>
  );
}
