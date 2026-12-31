import React, { useState } from 'react';
import { Clock, Zap, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const SavingsCalculator: React.FC = () => {
  const [numLeads, setNumLeads] = useState(100);
  const [hourlyWage, setHourlyWage] = useState(20); 
  const [nurtureLevel, setNurtureLevel] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const getNurtureMinutes = (level: string) => {
    switch(level) {
      case 'Low': return 20;
      case 'Medium': return 40;
      case 'High': return 60;
      default: return 40;
    }
  }

  const minutesPerLead = getNurtureMinutes(nurtureLevel);

  // Constants for AI efficiency
  const aiMinutesPerLead = 2; // Monitoring/Reviewing AI time

  // Calculations
  const manualHoursMonthly = Math.round((numLeads * minutesPerLead) / 60);
  const aiHoursMonthly = Math.round((numLeads * aiMinutesPerLead) / 60);
  
  const manualCostMonthly = manualHoursMonthly * hourlyWage;
  const aiCostMonthly = aiHoursMonthly * hourlyWage;

  const hoursSavedMonthly = manualHoursMonthly - aiHoursMonthly;
  const costSavedMonthly = manualCostMonthly - aiCostMonthly;

  const hoursSavedYearly = hoursSavedMonthly * 12;
  const costSavedYearly = costSavedMonthly * 12;

  const data = [
    { name: 'Manual Process', cost: manualCostMonthly, label: `$${manualCostMonthly.toLocaleString()}` },
    { name: 'With Smartly AI', cost: aiCostMonthly, label: `$${aiCostMonthly.toLocaleString()}` },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
      <div className="bg-black p-6 md:p-8 text-white">
        <h3 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
          <Clock className="w-8 h-8 text-emerald-400" />
          Time & Cost Savings Calculator
        </h3>
        <p className="text-slate-300 mt-2 text-lg">
          See how much manual lead follow-up is actually costing your business vs. using AI.
        </p>
      </div>

      <div className="p-6 md:p-8 grid lg:grid-cols-2 gap-8 md:gap-12">
        {/* Input Section */}
        <div className="space-y-6 md:space-y-8">
          <div>
            <label className="flex justify-between items-end mb-4">
              <span className="text-slate-700 font-semibold text-base md:text-lg">Monthly Leads</span>
              <span className="text-emerald-600 font-bold text-xl md:text-2xl">{numLeads}</span>
            </label>
            <input 
              type="range" min="20" max="1000" step="10"
              value={numLeads} onChange={(e) => setNumLeads(Number(e.target.value))}
              className="w-full h-2.5 md:h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 hover:accent-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="flex justify-between items-end mb-4">
              <span className="text-slate-700 font-semibold text-base md:text-lg">Hourly Wage ($)</span>
              <span className="text-emerald-600 font-bold text-xl md:text-2xl">${hourlyWage}<span className="text-sm text-slate-400 font-normal">/hr</span></span>
            </label>
            <input 
              type="range" min="15" max="100" step="1"
              value={hourlyWage} onChange={(e) => setHourlyWage(Number(e.target.value))}
              className="w-full h-2.5 md:h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 hover:accent-emerald-500 transition-all"
            />
            <p className="text-[10px] md:text-sm text-slate-500 mt-2 italic">Based on staff wages or your own time value (Min. Wage approx $15-$20)</p>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold text-base md:text-lg mb-4">
              Manual Follow-Up Intensity
            </label>
            <div className="grid grid-cols-3 gap-2 md:gap-3">
              {(['Low', 'Medium', 'High'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setNurtureLevel(level)}
                  className={`py-2 md:py-3 px-1 md:px-2 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-0.5 md:gap-1
                    ${nurtureLevel === level 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-md transform scale-105' 
                      : 'border-slate-200 bg-white text-slate-500 hover:border-emerald-200 hover:bg-slate-50'
                    }`}
                >
                  <span className="font-bold text-xs md:text-base">{level}</span>
                  <span className="text-[10px] md:text-xs opacity-80">{getNurtureMinutes(level)}m/lead</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-1 text-sm md:text-base">
               <Zap className="w-5 h-5 text-amber-500" />
               Efficiency Reality Check
             </h4>
             <p className="text-slate-700 text-xs md:text-sm">
               At <strong>{nurtureLevel} intensity</strong>, you are spending <strong>{manualHoursMonthly} hours/month</strong> just on follow-up. 
               That's <strong>{Math.round(manualHoursMonthly / 8)} full work days</strong> lost every month.
             </p>
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col gap-4 md:gap-6">
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg flex flex-col justify-center items-center text-center transform transition-all hover:scale-105">
                  <div className="text-emerald-100 font-semibold uppercase tracking-wider text-[10px] mb-2">Projected Annual Savings</div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-1">${costSavedYearly.toLocaleString()}</div>
                  <div className="text-emerald-100 text-xs">in labor costs</div>
              </div>
              <div className="bg-white border-2 border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col justify-center items-center text-center">
                  <div className="text-slate-500 font-semibold uppercase tracking-wider text-[10px] mb-2">Hours Reclaimed / Year</div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 mb-1">{hoursSavedYearly.toLocaleString()}</div>
                  <div className="text-slate-500 text-xs">hours saved</div>
              </div>
           </div>

           <div className="flex-grow bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h4 className="text-center text-slate-600 font-semibold mb-6">Monthly Cost Comparison</h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} />
                    <YAxis hide />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="cost" radius={[8, 8, 0, 0]} barSize={60} animationDuration={1000}>
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#94a3b8' : '#059669'} />
                      ))}
                      <LabelList dataKey="label" position="top" style={{ fill: '#475569', fontWeight: 'bold' }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SavingsCalculator;