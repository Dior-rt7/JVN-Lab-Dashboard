"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: 'Mon', engagement: 4000, baseline: 2400 },
  { name: 'Tue', engagement: 6000, baseline: 3398 },
  { name: 'Wed', engagement: 8000, baseline: 5800 },
  { name: 'Thu', engagement: 6200, baseline: 3908 },
  { name: 'Fri', engagement: 4800, baseline: 7800 },
  { name: 'Sat', engagement: 10500, baseline: 1800 },
  { name: 'Sun', engagement: 5000, baseline: 4300 },
];

export function EngagementChart() {
  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 20,
            right: 0,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#001c38" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#001c38" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#74777d' }}
            dy={10}
          />
          <Tooltip 
            contentStyle={{ 
              borderRadius: '8px', 
              border: 'none',
              boxShadow: '0 4px 12px rgba(13, 27, 42, 0.08)'
            }} 
          />
          {/* Baseline dotted line */}
          <Area 
            type="monotone" 
            dataKey="baseline" 
            stroke="#b6d4fe" 
            strokeDasharray="4 4"
            fill="none" 
            strokeWidth={2}
          />
          {/* Main solid line with gradient fill */}
          <Area 
            type="monotone" 
            dataKey="engagement" 
            stroke="#001c38" 
            fillOpacity={1} 
            fill="url(#colorEngagement)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
