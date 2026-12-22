'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroStageProps {
  introDone: boolean;
  onOpenReserve: () => void;
}

export default function HeroStage({
  introDone,
  onOpenReserve,
}: HeroStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const t1Ref = useRef<HTMLSpanElement>(null);
  const t2Ref = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  // Subtle Ken Burns settle when curtain finishes lifting
  useEffect(() => {
    if (!introDone) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const img = bgImgRef.current;
    const t1 = t1Ref.current;
    const t2 = t2Ref.current;
    const meta = metaRef.current;

    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.07 },
        { scale: 1, duration: 1.45, ease: 'expo.out' }
      );
    }
    if (t1 && t2) {
      gsap.fromTo(
        [t1, t2],
        { yPercent: 85 },
        { yPercent: 0, duration: 0.72, stagger: 0.08, ease: 'expo.out' }
      );
    }
    if (meta) {
      gsap.fromTo(
        meta,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, delay: 0.14, ease: 'expo.out' }
      );
    }
  }, [introDone]);

  // Gentle vertical scroll parallax (no pinning trap!)
  useEffect(() => {
    const section = sectionRef.current;
    const img = bgImgRef.current;
    if (!section || !img) return;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const tween = gsap.to(img, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.4,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full flex-col justify-end overflow-hidden bg-[#0B0C0E] text-[#F4F1EA]"
    >
      {/* Full-Bleed Golden-Hour Panay Coastal Photography */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={bgImgRef}
        src="/images/panay-hero-coastal.webp"
        alt="Pearl-white electric sedan parked along a golden-hour coastal highway overlooking Panay Island"
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[72%_52%] will-change-transform md:object-center"
      />

      {/* Clean Directional Dark Scrims (Zero Glass Cards, Pure Editorial Contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(11,12,14,0.90) 0%, rgba(11,12,14,0.48) 44%, rgba(11,12,14,0.24) 72%, rgba(11,12,14,0.48) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 68% at 14% 88%, rgba(11,12,14,0.58) 0%, transparent 100%)',
        }}
      />

      {/* Editorial Lower Content Stack (Thumb-Native on Mobile) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end gap-8 px-[clamp(18px,4vw,52px)] pt-[120px] pb-[clamp(28px,5vh,58px)] md:flex-row md:items-end md:justify-between">
        <div className="max-w-[760px]">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4F1EA]/80 sm:text-[11.5px]">
            Panay Island Car Rental · Iloilo · Capiz · Aklan
          </p>

          <h1 className="font-display text-[clamp(48px,8.2vw,122px)] font-bold uppercase leading-[0.89] tracking-[-0.04em] text-[#F4F1EA]">
            <span className="mask-line">
              <span ref={t1Ref}>
                Drive{' '}
                <span className="font-editorial text-[1.12em] text-[#E05A2B] drop-shadow-[0_2px_16px_rgba(11,12,14,0.75)]">
                  Panay
                </span>
              </span>
            </span>
            <span className="mask-line">
              <span ref={t2Ref}>Unhurried.</span>
            </span>
          </h1>

          <div ref={metaRef} className="mt-5 md:mt-6">
            <p className="max-w-[520px] text-[15px] leading-[1.58] text-[#F4F1EA]/82 sm:text-[16.5px]">
              Six curated vehicles delivered to Iloilo Airport, Megaworld,
              Roxas City, Kalibo, and Caticlan—self-drive or with a local
              driver.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onOpenReserve}
                className="cursor-pointer bg-[#C84B24] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#A53B1A] sm:px-7"
              >
                Reserve a Car →
              </button>
              <a
                href="#fleet"
                className="inline-flex min-h-[44px] items-center border-b-[1.5px] border-[#F4F1EA]/70 pb-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#F4F1EA] transition-colors hover:border-[#E05A2B] hover:text-[#E05A2B]"
              >
                Explore 6 Vehicles ↓
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Quiet Rate & Scroll Cue */}
        <div className="hidden flex-col items-end gap-2 text-right md:flex">
          <span className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#F4F1EA]">
            From ₱1,950{' '}
            <span className="text-[13px] font-normal text-[#F4F1EA]/65">
              / day · PHP
            </span>
          </span>
          <a
            href="#fleet"
            className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4F1EA]/65 transition-colors hover:text-[#F4F1EA]"
          >
            Scroll ↓
          </a>
        </div>
      </div>
    </section>
  );
}
