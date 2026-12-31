import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, PieChart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const RoiCalculator: React.FC = () => {
  const [leads, setLeads] = useState(100);
  const [closeRate, setCloseRate] = useState(15);
  const [commission, setCommission] = useState(1200);
  const [cost, setCost] = useState(5200); // Pro Package 6-month default

  const deals = Math.floor(leads * (closeRate / 100));
  const revenue = deals * commission;
  const profit = revenue - cost;
  const roi = Math.round(((revenue - cost) / cost) * 100);
  const breakEven = (cost / commission).toFixed(1);

  const data = [
    { name: 'Cost', value: cost },
    { name: 'Revenue', value: revenue },
    { name: 'Profit', value: profit > 0 ? profit : 0 },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="bg-black p-6 text-white">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-emerald-400" />
          Your Investment vs. Return
        </h3>
        <p className="text-slate-300 mt-2">Calculate your potential earnings with Smartly AI LeadFlow</p>
      </div>
      
      <div className="p-6 md:p-8 grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Monthly Exclusive Leads</label>
            <input 
              type="range" 
              min="50" 
              max="300" 
              step="10"
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between mt-1">
              <span className="text-slate-500 font-mono">50</span>
              <span className="text-emerald-700 font-bold text-lg">{leads} Leads</span>
              <span className="text-slate-500 font-mono">300</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Close Rate (%)</label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="1" 
                max="50" 
                value={closeRate}
                onChange={(e) => setCloseRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <span className="w-16 p-2 border rounded text-center font-bold bg-slate-50">{closeRate}%</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Average industry conservative rate: 15%</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Avg. Commission per Deal ($)</label>
            <div className="relative rounded-md shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="text-slate-500 sm:text-sm">$</span>
              </div>
              <input
                type="number"
                value={commission}
                onChange={(e) => setCommission(Number(e.target.value))}
                className="block w-full rounded-md border-slate-300 pl-7 py-2 border focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Program Cost (Est. Monthly)</label>
             <div className="relative rounded-md shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="text-slate-500 sm:text-sm">$</span>
              </div>
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(Number(e.target.value))}
                className="block w-full rounded-md border-slate-300 pl-7 py-2 border focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm"
              />
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 rounded-xl p-6 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-slate-500 text-sm mb-1">Deals Closed</p>
                    <p className="text-2xl font-bold text-slate-800">{deals} <span className="text-sm font-normal text-slate-400">/mo</span></p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <p className="text-slate-500 text-sm mb-1">Break-Even</p>
                    <p className="text-2xl font-bold text-slate-800">{breakEven} <span className="text-sm font-normal text-slate-400">deals</span></p>
                </div>
            </div>

            <div className="space-y-2 mb-6">
                 <div className="flex justify-between items-end">
                    <span className="text-slate-600">Monthly Revenue</span>
                    <span className="text-2xl font-bold text-black">${revenue.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between items-end">
                    <span className="text-slate-600">ROI Percentage</span>
                    <span className="text-2xl font-bold text-emerald-600">+{roi}%</span>
                 </div>
            </div>

            <div className="mt-auto bg-emerald-600 text-white p-6 rounded-xl text-center shadow-lg transform transition-all hover:scale-105">
                <p className="text-emerald-100 text-sm uppercase tracking-wider font-semibold mb-1">Estimated Monthly Profit</p>
                <p className="text-4xl font-extrabold">${profit.toLocaleString()}</p>
            </div>
            
             <div className="h-48 mt-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: 'transparent'}}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 2 ? '#059669' : index === 1 ? '#34d399' : '#94a3b8'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RoiCalculator;