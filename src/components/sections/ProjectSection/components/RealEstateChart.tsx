'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const MARKET_DATA = [
  { month: 'Jan', listings: 42, offers: 18 },
  { month: 'Feb', listings: 51, offers: 24 },
  { month: 'Mar', listings: 47, offers: 29 },
  { month: 'Apr', listings: 63, offers: 34 },
  { month: 'May', listings: 58, offers: 41 },
  { month: 'Jun', listings: 72, offers: 46 },
  { month: 'Jul', listings: 69, offers: 52 },
  { month: 'Aug', listings: 81, offers: 57 },
];

export function RealEstateChart() {
  return (
    <div className="relative flex h-[350px] w-full flex-col overflow-hidden rounded-2xl bg-[#202020] p-5 md:h-[450px]">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs tracking-wide text-white/45 uppercase">
            Market analytics
          </p>
          <p className="mt-1 text-sm font-medium text-white/85">
            Buffalo listings vs offers
          </p>
        </div>
        <div className="flex gap-4 text-xs text-white/60">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white" />
            Listings
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white/40" />
            Offers
          </span>
        </div>
      </div>

      <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MARKET_DATA} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="listingsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="offersFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.45)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ stroke: 'rgba(255,255,255,0.2)' }}
              contentStyle={{
                background: '#141414',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 12,
                fontSize: 12,
              }}
              labelStyle={{ color: 'rgba(255,255,255,0.7)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area
              type="monotone"
              dataKey="listings"
              name="Listings"
              stroke="#ffffff"
              strokeWidth={2}
              fill="url(#listingsFill)"
            />
            <Area
              type="monotone"
              dataKey="offers"
              name="Offers"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth={2}
              fill="url(#offersFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
