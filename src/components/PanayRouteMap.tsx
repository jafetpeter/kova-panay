'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLEET, formatPeso, PANAY_STOPS, type Vehicle } from '@/data/fleet';
import {
  buildElevationSvgPath,
  interpolateElevation,
} from '@/lib/routeTelemetry';

gsap.registerPlugin(ScrollTrigger);

const ELEV_W = 520;
const ELEV_H = 48;
const ELEV_PAD_Y = 6;
const ELEVATION_PROFILE = buildElevationSvgPath(
  PANAY_STOPS,
  ELEV_W,
  ELEV_H,
  ELEV_PAD_Y
);

interface PanayRouteMapProps {
  onReserveRecommended: (vehicleId: number, pickupHubId: string) => void;
}

const HIGHWAY_PATH =
  'M332,334 Q312,314 298,292 Q284,262 286,226 Q296,176 346,126 Q292,120 238,112 Q180,100 128,76';

function getRecommendationForStop(stopIdx: number): {
  vehicle: Vehicle;
  why: string;
} {
  if (stopIdx <= 1) {
    return {
      vehicle: FLEET[3], // Toyota Vios G
      why: 'Nimble, economical, and easiest to park for shorter city or Cabatuan airport runs.',
    };
  }
  if (stopIdx === 2) {
    return {
      vehicle: FLEET[5], // Mitsubishi Xpander Cross
      why: '225mm ground clearance and flexible 7-seat space handle inland Panay highways comfortably.',
    };
  }
  if (stopIdx === 3) {
    return {
      vehicle: FLEET[0], // BYD Seal
      why: 'Whisper-quiet EV range covers Iloilo to Roxas City / Capiz effortlessly on a single charge.',
    };
  }
  if (stopIdx === 4) {
    return {
      vehicle: FLEET[4], // Toyota Innova Zenix Hybrid
      why: 'Captain-chair hybrid comfort makes the scenic run up to Kalibo calm and remarkably fuel-efficient.',
    };
  }
  return {
    vehicle: FLEET[2], // Toyota Fortuner LTD
    why: 'Turbo-diesel torque and full luggage room built for the full cross-island run to Caticlan Jetty Port.',
  };
}

export default function PanayRouteMap({
  onReserveRecommended,
}: PanayRouteMapProps) {
  const [activeStopIdx, setActiveStopIdx] = useState(3); // Roxas default before scroll scrub takes over
  const [pinnedStopIdx, setPinnedStopIdx] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const elevLineRef = useRef<SVGLineElement>(null);
  const elevDotRef = useRef<SVGCircleElement>(null);
  const elevValRef = useRef<HTMLSpanElement>(null);
  const totalLenRef = useRef<number>(0);
  const currentFracRef = useRef<number>(0.5);
  const kmRef = useRef<HTMLElement>(null);
  const timeRef = useRef<HTMLElement>(null);
  const fuelRef = useRef<HTMLElement>(null);
  const stopRef = useRef<number>(3);
  const pinnedRef = useRef<number | null>(null);

  useEffect(() => {
    pinnedRef.current = pinnedStopIdx;
  }, [pinnedStopIdx]);

  const stop = PANAY_STOPS[activeStopIdx] ?? PANAY_STOPS[3];
  const { vehicle: rec, why } = getRecommendationForStop(activeStopIdx);

  const applyMetrics = (distKm: number, energyPerKm: number) => {
    const safeKm = Math.max(0, Math.round(distKm));
    const mins = Math.round(safeKm * 1.26);
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (kmRef.current) kmRef.current.textContent = `${safeKm} km`;
    if (timeRef.current) {
      timeRef.current.textContent =
        safeKm === 0 ? 'Start' : `${h}h ${String(m).padStart(2, '0')}m`;
    }
    if (fuelRef.current) {
      fuelRef.current.textContent = formatPeso(Math.round(safeKm * energyPerKm));
    }
  };

  const moveMarkerToFraction = (frac: number) => {
    const activePath = activePathRef.current;
    const marker = markerRef.current;
    const totalLen = totalLenRef.current;
    const clamped = Number.isFinite(frac) ? Math.max(0, Math.min(1, frac)) : 0;
    currentFracRef.current = clamped;

    if (activePath && marker && totalLen > 0) {
      const pt = activePath.getPointAtLength(clamped * totalLen);
      marker.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
      );
    }

    const elev = interpolateElevation(clamped, PANAY_STOPS);
    const ex = Number((clamped * ELEV_W).toFixed(1));
    const usableH = Math.max(1, ELEV_H - ELEV_PAD_Y * 2);
    const ey = Number(
      (
        ELEV_H -
        ELEV_PAD_Y -
        (elev / ELEVATION_PROFILE.maxElevation) * usableH
      ).toFixed(1)
    );

    if (elevLineRef.current) {
      elevLineRef.current.setAttribute('x1', String(ex));
      elevLineRef.current.setAttribute('x2', String(ex));
    }
    if (elevDotRef.current) {
      elevDotRef.current.setAttribute('cx', String(ex));
      elevDotRef.current.setAttribute('cy', String(ey));
    }
    if (elevValRef.current) {
      elevValRef.current.textContent = `${elev}m`;
    }
  };

  // Scroll-drawn curved Panay highway from Iloilo Business Park -> Caticlan
  useEffect(() => {
    const section = sectionRef.current;
    const activePath = activePathRef.current;
    if (!section || !activePath) return;

    const totalLen = activePath.getTotalLength();
    totalLenRef.current = totalLen;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) {
      activePath.style.strokeDasharray = `${totalLen * 0.5} ${totalLen}`;
      activePath.style.strokeDashoffset = '0';
      moveMarkerToFraction(0.5);
      return;
    }

    activePath.style.strokeDasharray = `${totalLen}`;
    activePath.style.strokeDashoffset = `${totalLen * 0.5}`;
    moveMarkerToFraction(0.5);

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 66%',
      end: 'bottom 76%',
      scrub: 0.35,
      onUpdate: (self) => {
        if (pinnedRef.current !== null) return;
        const p = Math.max(0.08, Math.min(1, self.progress));
        const dashOffset = p >= 0.99 ? 0 : totalLen * (1 - p);
        activePath.style.strokeDasharray = `${totalLen + 4}`;
        activePath.style.strokeDashoffset = `${dashOffset}`;
        moveMarkerToFraction(p);

        // Find nearest Panay stop along highway progress
        let nearestIdx = 0;
        let bestDiff = Infinity;
        PANAY_STOPS.forEach((s, i) => {
          const diff = Math.abs(s.pathFrac - p);
          if (diff < bestDiff) {
            bestDiff = diff;
            nearestIdx = i;
          }
        });

        const { vehicle } = getRecommendationForStop(nearestIdx);
        applyMetrics(p * 226, vehicle.energyPerKm);

        if (nearestIdx !== stopRef.current) {
          stopRef.current = nearestIdx;
          setActiveStopIdx(nearestIdx);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  // Optional direct pin tap to jump cleanly to any Panay hub
  const handlePinTap = (idx: number) => {
    setPinnedStopIdx(idx);
    stopRef.current = idx;
    setActiveStopIdx(idx);

    const targetStop = PANAY_STOPS[idx];
    const { vehicle } = getRecommendationForStop(idx);
    const activePath = activePathRef.current;
    const totalLen = totalLenRef.current || activePath?.getTotalLength() || 0;

    if (activePath && totalLen > 0) {
      const targetFrac = Math.max(0.04, targetStop.pathFrac);
      const dashOffset = targetFrac >= 0.99 ? 0 : totalLen * (1 - targetFrac);
      gsap.to(activePath, {
        strokeDasharray: `${totalLen + 4}`,
        strokeDashoffset: dashOffset,
        duration: 0.72,
        ease: 'expo.out',
      });

      const tweenFrac = { f: currentFracRef.current };
      gsap.to(tweenFrac, {
        f: targetFrac,
        duration: 0.72,
        ease: 'expo.out',
        onUpdate: () => moveMarkerToFraction(tweenFrac.f),
      });
    }

    applyMetrics(targetStop.km, vehicle.energyPerKm);
  };

  const handleResumeScroll = () => {
    setPinnedStopIdx(null);
    pinnedRef.current = null;
    ScrollTrigger.refresh();
  };

  return (
    <section
      id="route"
      ref={sectionRef}
      className="border-t border-b border-[var(--rule)] bg-[#E2DDD3]"
    >
      <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,52px)] py-[clamp(56px,7vw,92px)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--rule)] pb-4">
          <h2 className="font-display text-[clamp(36px,4.8vw,66px)] font-bold uppercase leading-[0.93] tracking-[-0.03em]">
            Panay Route{' '}
            <span className="font-editorial text-[1.12em] text-[#C84B24]">
              Map
            </span>
          </h2>
          <p className="max-w-[420px] text-[15px] text-[#5C5951]">
            Keep scrolling to trace the island highway from Iloilo City to
            Caticlan Jetty Port—or tap any hub pin directly.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-[clamp(28px,4.5vw,56px)] lg:grid-cols-[1.15fr_0.85fr]">
          {/* Scroll-Drawn Panay Island SVG Map */}
          <div
            className="relative border border-[var(--rule)] p-[clamp(16px,2.5vw,28px)]"
            style={{
              background:
                'radial-gradient(ellipse 80% 75% at 50% 50%, #F1EDE5 0%, #E0DBD0 100%)',
            }}
          >
            <div className="mb-2 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C5951] sm:absolute sm:top-3.5 sm:right-4.5 sm:left-4.5 sm:mb-0">
              <span>
                {pinnedStopIdx !== null
                  ? `Pinned: ${stop.shortLabel}`
                  : 'Scroll draws highway · Tap any pin'}
              </span>
              {pinnedStopIdx !== null && (
                <button
                  type="button"
                  onClick={handleResumeScroll}
                  className="cursor-pointer border-b border-[#C84B24] text-[#C84B24]"
                >
                  Resume scroll
                </button>
              )}
            </div>

            <svg
              className="block h-auto w-full"
              viewBox="0 0 560 440"
              role="img"
              aria-label="Scroll-drawn Panay Island Route Map from Iloilo Business Park to Caticlan"
            >
              <g pointerEvents="none">
                <line
                  x1="20"
                  y1="115"
                  x2="540"
                  y2="115"
                  stroke="#151513"
                  strokeOpacity="0.06"
                  strokeDasharray="3 5"
                />
                <line
                  x1="20"
                  y1="225"
                  x2="540"
                  y2="225"
                  stroke="#151513"
                  strokeOpacity="0.06"
                  strokeDasharray="3 5"
                />
                <line
                  x1="20"
                  y1="335"
                  x2="540"
                  y2="335"
                  stroke="#151513"
                  strokeOpacity="0.06"
                  strokeDasharray="3 5"
                />

                {/* Panay Island Silhouette */}
                <path
                  d="M122,68 C158,64 186,86 226,104 C264,116 306,112 346,116 C384,120 422,138 456,158 C482,172 486,192 464,210 C440,232 414,264 388,296 C364,324 342,344 316,348 C286,352 260,368 228,388 C206,400 186,396 176,374 C162,334 156,288 144,244 C128,192 106,144 106,102 C106,82 110,70 122,68 Z"
                  fill="#EAE6DE"
                  stroke="rgba(21,21,19,0.22)"
                  strokeWidth="1.5"
                />
                <path
                  d="M168,142 C202,146 232,162 252,190 C268,214 270,248 250,282 C232,312 204,320 192,292 C176,256 164,214 156,174 C154,158 158,140 168,142 Z"
                  fill="none"
                  stroke="rgba(21,21,19,0.08)"
                  strokeWidth="1.2"
                />
                <path
                  d="M366,356 C384,352 396,368 388,388 C382,404 364,408 354,394 C346,382 350,360 366,356 Z"
                  fill="#E6E1D7"
                  stroke="rgba(21,21,19,0.16)"
                  strokeWidth="1.1"
                />
                <text x="396" y="388" fontSize="10.5" fill="#5C5951" opacity="0.72">
                  Guimaras
                </text>
                <text
                  x="152"
                  y="256"
                  fontSize="11"
                  fill="#5C5951"
                  opacity="0.55"
                  letterSpacing="0.14em"
                >
                  ANTIQUE
                </text>
                <text
                  x="410"
                  y="102"
                  fontSize="10.5"
                  fill="#5C5951"
                  opacity="0.55"
                  letterSpacing="0.1em"
                >
                  SIBUYAN SEA
                </text>

                {/* Base dotted highway */}
                <path
                  d={HIGHWAY_PATH}
                  fill="none"
                  stroke="rgba(21,21,19,0.18)"
                  strokeWidth="2.5"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />

                {/* Scroll-drawn terracotta highway */}
                <path
                  ref={activePathRef}
                  d={HIGHWAY_PATH}
                  fill="none"
                  stroke="#C84B24"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Active traveler telemetry beacon along Panay highway */}
                <g ref={markerRef} transform="translate(346, 126)">
                  <circle
                    r="11"
                    fill="#C84B24"
                    fillOpacity="0.16"
                  />
                  <circle
                    r="4.5"
                    fill="#EAE6DE"
                    stroke="#C84B24"
                    strokeWidth="2.5"
                  />
                </g>
              </g>

              {/* Tappable & keyboard-focusable hub pins */}
              {PANAY_STOPS.map((pin, idx) => {
                const isEndpoint = idx === 0 || idx === activeStopIdx;
                return (
                  <g
                    key={pin.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Jump to ${pin.name} on Panay map`}
                    className={`pin-group ${isEndpoint ? 'is-endpoint' : ''}`}
                    onClick={() => handlePinTap(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handlePinTap(idx);
                      }
                    }}
                  >
                    <circle cx={pin.cx} cy={pin.cy} r="22" fill="transparent" />
                    <circle className="pin-ring" cx={pin.cx} cy={pin.cy} r="14" />
                    <circle className="pin-dot" cx={pin.cx} cy={pin.cy} r="6" />
                    <text
                      className="pin-label"
                      x={pin.labelX}
                      y={pin.labelY}
                      textAnchor={pin.textAnchor ?? 'start'}
                    >
                      {pin.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Synchronized Panay Elevation Profile & Road-Surface Telemetry */}
            <div className="mt-3 border-t border-[var(--rule)] pt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.1em]">
                <span className="text-[#151513]">
                  Elevation Profile ·{' '}
                  <span
                    ref={elevValRef}
                    className="tabular-nums text-[#C84B24]"
                  >
                    {stop.elevationM}m
                  </span>
                </span>
                <span className="text-[#5C5951]">
                  {stop.routeTag} · {stop.roadNote}
                </span>
              </div>
              <svg
                viewBox={`0 0 ${ELEV_W} ${ELEV_H}`}
                aria-hidden="true"
                className="mt-1.5 block h-[44px] w-full overflow-visible"
              >
                <path
                  d={ELEVATION_PROFILE.areaPath}
                  fill="#C84B24"
                  fillOpacity="0.1"
                />
                <path
                  d={ELEVATION_PROFILE.linePath}
                  fill="none"
                  stroke="#C84B24"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {ELEVATION_PROFILE.points.map((pt, i) => (
                  <circle
                    key={PANAY_STOPS[i]?.id ?? i}
                    cx={pt.x}
                    cy={pt.y}
                    r="2"
                    fill="#151513"
                    fillOpacity="0.35"
                  />
                ))}
                <line
                  ref={elevLineRef}
                  x1={ELEVATION_PROFILE.points[3]?.x ?? ELEV_W * 0.5}
                  y1={2}
                  x2={ELEVATION_PROFILE.points[3]?.x ?? ELEV_W * 0.5}
                  y2={ELEV_H}
                  stroke="#C84B24"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  ref={elevDotRef}
                  cx={ELEVATION_PROFILE.points[3]?.x ?? ELEV_W * 0.5}
                  cy={ELEVATION_PROFILE.points[3]?.y ?? ELEV_H - ELEV_PAD_Y}
                  r="3.5"
                  fill="#EAE6DE"
                  stroke="#C84B24"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Live Route Readout & Recommended Car (Zero Dropdowns) */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C84B24]">
                Iloilo Business Park →
              </p>
              <h3 className="mt-1 font-display text-[clamp(28px,3.2vw,42px)] font-bold uppercase leading-[0.98] tracking-[-0.03em]">
                {stop.name}
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-b border-[var(--rule)] py-[18px]">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C5951]">
                  Distance
                </span>
                <strong
                  ref={kmRef}
                  className="mt-1 block whitespace-nowrap font-display text-[clamp(24px,2.8vw,38px)] font-bold leading-[1.05] tracking-[-0.03em] text-[#C84B24]"
                >
                  {stop.km} km
                </strong>
              </div>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C5951]">
                  Drive Time
                </span>
                <strong
                  ref={timeRef}
                  className="mt-1 block whitespace-nowrap font-display text-[clamp(24px,2.8vw,38px)] font-bold leading-[1.05] tracking-[-0.03em]"
                >
                  {stop.km === 0
                    ? 'Start'
                    : `${Math.floor(Math.round(stop.km * 1.26) / 60)}h ${String(
                        Math.round(stop.km * 1.26) % 60
                      ).padStart(2, '0')}m`}
                </strong>
              </div>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5C5951]">
                  {rec.energyUnitLabel}
                </span>
                <strong
                  ref={fuelRef}
                  className="mt-1 block whitespace-nowrap font-display text-[clamp(24px,2.8vw,38px)] font-bold leading-[1.05] tracking-[-0.03em]"
                >
                  {formatPeso(Math.round(stop.km * rec.energyPerKm))}
                </strong>
              </div>
            </div>

            {/* Recommended Vehicle Preview (Click to reserve) */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onReserveRecommended(rec.id, stop.pickupHubId)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onReserveRecommended(rec.id, stop.pickupHubId);
                }
              }}
              className="group flex cursor-pointer flex-col gap-3.5"
            >
              <small className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#C84B24]">
                Best vehicle for this leg
              </small>
              <div className="grid grid-cols-[1.25fr_0.75fr] items-center gap-3">
                <div className="studio-blend-catalog flex aspect-[16/9] items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rec.catalogImage}
                    alt={`${rec.name} recommended exterior`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={rec.cabinImage}
                    alt={`${rec.name} recommended cabin`}
                    className="block h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <h4 className="font-display text-[clamp(22px,2.4vw,30px)] font-bold leading-[1.05] transition-colors group-hover:text-[#C84B24]">
                {rec.name} — {formatPeso(rec.rate)}/day
              </h4>
              <p className="text-[14px] text-[#5C5951]">{why}</p>
              <span className="self-start bg-[#C84B24] px-6 py-3 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors group-hover:bg-[#A53B1A]">
                Reserve Recommended →
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
