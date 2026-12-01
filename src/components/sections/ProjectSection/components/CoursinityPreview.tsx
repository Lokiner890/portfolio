'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';

const COURSES = [
  { title: 'Leadership', meta: '12 modules' },
  { title: 'Digital Strategy', meta: '8 modules' },
  { title: 'Team Coaching', meta: '10 modules' },
];

export function CoursinityPreview() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });

      timeline
        .set('[data-line]', { y: 28, opacity: 0 })
        .set('[data-card]', { y: 18, opacity: 0 })
        .set('[data-bar]', { scaleX: 0 })
        .to('[data-line]', {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        })
        .to('[data-card]', {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
        }, '-=0.25')
        .to('[data-bar]', {
          scaleX: 1,
          duration: 1.05,
          ease: 'power2.inOut',
        }, '-=0.2')
        .to('[data-line], [data-card]', {
          y: -14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.04,
          delay: 0.85,
          ease: 'power2.in',
        });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative flex h-[350px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#202020] p-6 md:h-[450px] md:p-8"
    >
      <div>
        <p className="text-xs tracking-wide text-white/45 uppercase">
          Learning platform
        </p>
        <div className="mt-4 overflow-hidden">
          <p data-line className="text-2xl font-semibold text-white md:text-3xl">
            Courses built
          </p>
        </div>
        <div className="overflow-hidden">
          <p data-line className="text-2xl font-semibold text-white/65 md:text-3xl">
            for teams
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {COURSES.map(course => (
          <div
            key={course.title}
            data-card
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3"
          >
            <span className="text-sm text-white/85">{course.title}</span>
            <span className="text-xs text-white/45">{course.meta}</span>
          </div>
        ))}
      </div>

      <div data-bar className="h-px w-full origin-left bg-white/70" />
    </div>
  );
}
