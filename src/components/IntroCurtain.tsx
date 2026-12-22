'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IntroCurtainProps {
  onComplete: () => void;
}

const SESSION_KEY = 'kova_intro_seen_v1';

export default function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const [mounted, setMounted] = useState(true);
  const curtainRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      document.documentElement.dataset.introSeen = '1';
      setMounted(false);
      onComplete();
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    if (reducedMotion || alreadySeen) {
      finish();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in private contexts
    }

    const curtain = curtainRef.current;
    const wordmark = wordmarkRef.current;
    if (!curtain || !wordmark) {
      finish();
      return;
    }

    let cancelled = false;
    let tl: gsap.core.Timeline | null = null;

    const runReveal = () => {
      if (cancelled) return;
      tl = gsap.timeline({ onComplete: finish });
      tl.to(wordmark, {
        y: -22,
        opacity: 0,
        duration: 0.34,
        ease: 'power3.in',
      }).to(
        curtain,
        {
          yPercent: -100,
          duration: 0.82,
          ease: 'expo.inOut',
        },
        '-=0.14'
      );
    };

    const maxWait = window.setTimeout(runReveal, 520);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        window.clearTimeout(maxWait);
        window.setTimeout(runReveal, 380);
      });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(maxWait);
      if (tl) tl.kill();
    };
  }, [onComplete]);

  if (!mounted) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="intro-curtain fixed inset-0 z-[200] flex h-[100dvh] w-full items-center justify-center bg-[#C84B24] will-change-transform"
    >
      <span
        ref={wordmarkRef}
        className="font-display text-[clamp(28px,4vw,52px)] font-bold uppercase tracking-[0.24em] text-[#F7F4EC] [text-indent:0.24em]"
      >
        KOVA.
      </span>
    </div>
  );
}
