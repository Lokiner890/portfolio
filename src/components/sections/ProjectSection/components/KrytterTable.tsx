'use client';

import { useEffect, useState } from 'react';

const RESERVATIONS = [
  { guest: 'M. Hale', hunt: 'Elk, North Ridge', date: 'Sep 12', status: 'Confirmed', amount: '$2,400' },
  { guest: 'A. Brooks', hunt: 'Whitetail weekend', date: 'Sep 18', status: 'Pending', amount: '$1,150' },
  { guest: 'L. Ortega', hunt: 'Waterfowl morning', date: 'Oct 02', status: 'Paid', amount: '$860' },
  { guest: 'S. Nguyen', hunt: 'Upland birds', date: 'Oct 09', status: 'Confirmed', amount: '$640' },
  { guest: 'J. Keller', hunt: 'Late-season elk', date: 'Oct 21', status: 'Pending', amount: '$3,100' },
];

export function KrytterTable() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      setActive(index => (index + 1) % RESERVATIONS.length);
    }, 1600);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex h-[350px] w-full flex-col overflow-hidden rounded-2xl bg-[#202020] p-5 md:h-[450px] md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs tracking-wide text-white/45 uppercase">
            Operations
          </p>
          <p className="mt-1 text-sm font-medium text-white/85">Reservations</p>
        </div>
        <span className="flex items-center gap-2 text-xs text-white/50">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          Live board
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="text-[11px] tracking-wide text-white/40 uppercase">
              <th className="pb-3 font-medium">Guest</th>
              <th className="pb-3 font-medium">Hunt</th>
              <th className="hidden pb-3 font-medium sm:table-cell">Date</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {RESERVATIONS.map((row, index) => {
              const isActive = index === active;

              return (
                <tr
                  key={row.guest}
                  className={`border-t border-white/8 text-sm transition-colors ${isActive ? 'bg-white/8 text-white' : 'text-white/70'}`}
                >
                  <td className="py-3 pr-3">
                    <span className="flex items-center gap-2">
                      <span className={`h-4 w-0.5 rounded-full ${isActive ? 'bg-white' : 'bg-transparent'}`} />
                      {row.guest}
                    </span>
                  </td>
                  <td className="py-3 pr-3">{row.hunt}</td>
                  <td className="hidden py-3 pr-3 sm:table-cell">{row.date}</td>
                  <td className="py-3 pr-3">
                    <span className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/75">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">{row.amount}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
