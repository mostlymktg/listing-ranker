import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const data = [
  { name: 'Day 1', scans: 100, leads: 40, onboarding: 24, paid: 12 },
  { name: 'Day 2', scans: 150, leads: 65, onboarding: 45, paid: 20 },
  { name: 'Day 3', scans: 220, leads: 98, onboarding: 70, paid: 35 },
  { name: 'Day 4', scans: 310, leads: 140, onboarding: 110, paid: 58 },
  { name: 'Day 5', scans: 450, leads: 210, onboarding: 160, paid: 90 },
  { name: 'Day 6', scans: 600, leads: 300, onboarding: 240, paid: 140 },
  { name: 'Day 7', scans: 850, leads: 450, onboarding: 380, paid: 210 },
];

const StatsProjection: React.FC = () => {
  return (
    <div className="flex gap-6 h-[200px]">
        
      <div className="flex-1 bg-white rounded-lg border border-slate-100 p-2 shadow-sm flex flex-col">
         <div className="mb-2 px-2">
            <h4 className="text-xs font-semibold text-slate-600 uppercase">Conversion Funnel Velocity</h4>
            <p className="text-[10px] text-slate-400">Scan Volume vs Paid Conversions</p>
         </div>
         <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                data={data}
                margin={{
                    top: 5,
                    right: 0,
                    left: 0,
                    bottom: 0,
                }}
                >
                <defs>
                    <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                    contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '4px', fontSize: '12px', color: '#fff'}}
                    itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="scans" stroke="#818cf8" fillOpacity={1} fill="url(#colorScans)" name="Scans (Traffic)" />
                <Area type="monotone" dataKey="paid" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPaid)" name="Paid Clients" />
                </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      <div className="w-1/3 bg-white rounded-lg border border-slate-100 p-2 shadow-sm flex flex-col">
         <div className="mb-2 px-2">
            <h4 className="text-xs font-semibold text-slate-600 uppercase">Drop-off Analysis</h4>
            <p className="text-[10px] text-slate-400">Funnel Leaks</p>
         </div>
         <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={[
                    { name: 'Scans', value: 100, fill: '#6366f1' },
                    { name: 'Lead', value: 60, fill: '#3b82f6' }, 
                    { name: 'Onboard', value: 45, fill: '#60a5fa' },
                    { name: 'Paid', value: 35, fill: '#2563eb' }
                ]}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                barSize={12}
            >
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={{fontSize: 10}} width={50} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{fontSize: '12px'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} background={{ fill: '#f1f5f9' }} />
            </BarChart>
            </ResponsiveContainer>
         </div>
      </div>

    </div>
  );
};

export default StatsProjection;