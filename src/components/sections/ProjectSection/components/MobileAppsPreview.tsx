'use client';

import gsap from 'gsap';
import { type ReactNode, useEffect, useRef } from 'react';

const JOBS = ['Line cook', 'Shift lead', 'Host'];
const PRICES = [46, 72, 58, 84, 63];

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex h-full w-[132px] flex-col rounded-[28px] border border-white/15 bg-[#141414] px-3 pt-3 pb-4 sm:w-[40%]">
      <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-white/20" />
      <p className="mb-3 text-[10px] tracking-wide text-white/40 uppercase">
        {label}
      </p>
      {children}
    </div>
  );
}

export function MobileAppsPreview() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.35 });

      timeline
        .set('[data-job]', { y: 16, opacity: 0 })
        .set('[data-price]', { scaleY: 0.08 })
        .to('[data-job]', {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.12,
          ease: 'power2.out',
        })
        .to(
          '[data-price]',
          {
            scaleY: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '<0.1',
        )
        .to('[data-job]', {
          opacity: 0,
          y: -10,
          duration: 0.4,
          stagger: 0.05,
          delay: 0.9,
          ease: 'power2.in',
        })
        .to(
          '[data-price]',
          {
            scaleY: 0.08,
            duration: 0.4,
            stagger: 0.04,
            ease: 'power2.in',
          },
          '<',
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="flex h-[350px] w-full items-center justify-center gap-6 overflow-hidden rounded-2xl bg-[#202020] px-4 md:h-[450px]"
    >
      <Phone label="Hiring">
        <div className="flex flex-1 flex-col gap-2">
          {JOBS.map(job => (
            <div
              key={job}
              data-job
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs text-white/80"
            >
              {job}
            </div>
          ))}
        </div>
      </Phone>

      <Phone label="Energy">
        <div className="flex min-h-0 flex-1 items-end justify-between gap-1.5 pt-2">
          {PRICES.map(height => (
            <div
              key={height}
              data-price
              className="w-full origin-bottom rounded-sm bg-white/80"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </Phone>
    </div>
  );
}
