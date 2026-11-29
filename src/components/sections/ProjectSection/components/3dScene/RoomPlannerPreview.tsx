'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const RoomCanvas = dynamic(() => import('./RoomCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-sm text-white/50">
      Loading 3D preview...
    </div>
  ),
});

export function RoomPlannerPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        rootMargin: '150px 0px',
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener('change', update);

    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[350px] w-full overflow-hidden rounded-2xl bg-[#202020] md:h-[450px]"
    >
      {visible
        ? (
          <RoomCanvas reducedMotion={reducedMotion} />
        )
        : (
          <div className="flex h-full items-center justify-center text-sm text-white/40">
            Interactive 3D Room Planner
          </div>
        )}

      <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs text-white/70 backdrop-blur-sm">
        Drag to rotate · Click sofa to customize
      </div>
    </div>
  );
}
