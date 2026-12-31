import React, { useState, useEffect } from 'react';
import { Lock, Search, MousePointerClick, TrendingDown, EyeOff, ShieldCheck, CheckCircle, ArrowRight, DollarSign, Calculator, Loader2, Zap, ChevronDown } from 'lucide-react';
import Layout from '../components/Layout';
import HoneypotField from '../components/HoneypotField';
import LeadSubmitError from '../components/LeadSubmitError';
import { submitLead } from '../lib/submitLead';
import { canUseLocalContentApi } from '../lib/localApi';

const FALLBACK_CPC = 15.00;

async function lookupAverageCpc(niche: string, location: string): Promise<number> {
  // /api/calculate-cpc exists only on the local Express server. The Vercel deploy is a static SPA, so skip the call and use the fallback.
  if (!canUseLocalContentApi()) return FALLBACK_CPC;

  try {
    const response = await fetch('/api/calculate-cpc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ niche, location })
    });
    if (!response.ok) return FALLBACK_CPC;
    const data = await response.json();
    const parsed = Number(data?.avgGoogleCpc);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : FALLBACK_CPC;
  } catch {
    return FALLBACK_CPC;
  }
}

const SEARCH_EXAMPLES = [
  { 
    query: 'plumber near me', 
    brand: "Premium Plumbing",
    sug1: 'plumber', 
    sug2: 'plumber best rated', 
    sug3: 'emergency plumber' 
  },
  { 
    query: 'best roofer near me', 
    brand: "Elite Roofing",
    sug1: 'best roofer', 
    sug2: 'best roofer near me', 
    sug3: 'affordable best roofer' 
  },
  { 
    query: 'best lawyer near me', 
    brand: "City Law Group",
    sug1: 'best lawyer', 
    sug2: 'best lawyer near me', 
    sug3: 'top rated best lawyer' 
  },
  { 
    query: 'hvac repair', 
    brand: "Reliable HVAC",
    sug1: 'hvac repair', 
    sug2: 'hvac repair near me', 
    sug3: '24/7 hvac repair' 
  }
];

function SmartTraffic() {
  // Calculator State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [niche, setNiche] = useState('');
  const [location, setLocation] = useState('');
  const [inputType, setInputType] = useState<'spend' | 'traffic'>('spend');
  const [inputValue, setInputValue] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [calcSubmitError, setCalcSubmitError] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [reserveSubmitError, setReserveSubmitError] = useState(false);
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [resCity, setResCity] = useState('');
  const [resState, setResState] = useState('');
  const [budget, setBudget] = useState('$1,000 - $2,000');
  const [startSaving, setStartSaving] = useState('ASAP');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calculatorWebsite, setCalculatorWebsite] = useState('');
  const [reserveWebsite, setReserveWebsite] = useState('');
  const [results, setResults] = useState<{
    avgGoogleCpc: number;
    ourCpc: number;
    googleClicks: number;
    ourClicks: number;
    extraClicks: number;
    savings: number;
    inputType: 'spend' | 'traffic';
    inputValue: number;
  } | null>(null);

  const [currentSearchIndex, setCurrentSearchIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSearchIndex((prev) => (prev + 1) % SEARCH_EXAMPLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentSearch = SEARCH_EXAMPLES[currentSearchIndex];

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!niche || !location || !inputValue) return;

    setIsCalculating(true);
    setCalcSubmitError(false);
    try {
      try {
        await submitLead('traffic_calc', {
            fullName,
            name: fullName,
            email,
            niche,
            location,
            inputType,
            inputValue,
            formName: 'Smart Traffic Savings Calculator',
            source: 'Smart Traffic Page'
        }, calculatorWebsite);
      } catch (err) {
        console.error("Lead submit error:", err);
        setCalcSubmitError(true);
      }

      const avgGoogleCpc = await lookupAverageCpc(niche, location);
      
      const value = parseFloat(inputValue);
      const ourCpc = avgGoogleCpc * 0.5; // 50% of Google CPC
      
      let googleClicks = 0;
      let ourClicks = 0;
      let extraClicks = 0;
      let savings = 0;

      if (inputType === 'spend') {
        googleClicks = Math.floor(value / avgGoogleCpc);
        ourClicks = Math.floor(value / ourCpc);
        extraClicks = ourClicks - googleClicks;
        savings = value * 0.5;
      } else {
        googleClicks = value;
        ourClicks = value;
        const googleSpend = value * avgGoogleCpc;
        const ourSpend = value * ourCpc;
        savings = googleSpend - ourSpend;
        extraClicks = Math.floor(googleSpend / ourCpc) - googleClicks;
      }

      setResults({
        avgGoogleCpc,
        ourCpc,
        googleClicks,
        ourClicks,
        extraClicks,
        savings,
        inputType,
        inputValue: value
      });
    } catch {
      // Fallback values if calculation fails

      const avgGoogleCpc = FALLBACK_CPC;
      const value = parseFloat(inputValue);
      const ourCpc = avgGoogleCpc * 0.5;
      
      let googleClicks = 0;
      let ourClicks = 0;
      let extraClicks = 0;
      let savings = 0;

      if (inputType === 'spend') {
        googleClicks = Math.floor(value / avgGoogleCpc);
        ourClicks = Math.floor(value / ourCpc);
        extraClicks = ourClicks - googleClicks;
        savings = value * 0.5;
      } else {
        googleClicks = value;
        ourClicks = value;
        const googleSpend = value * avgGoogleCpc;
        const ourSpend = value * ourCpc;
        savings = googleSpend - ourSpend;
        extraClicks = Math.floor(googleSpend / ourCpc) - googleClicks;
      }

      setResults({
        avgGoogleCpc,
        ourCpc,
        googleClicks,
        ourClicks,
        extraClicks,
        savings,
        inputType,
        inputValue: value
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setReserveSubmitError(false);
    try {
      await submitLead('traffic_reserve', {
          name: fullName,
          fullName,
          email,
          phone,
          companyName: businessName,
          businessName,
          city: resCity || location.split(',')[0] || '',
          state: resState,
          niche,
          budget,
          startSaving,
          inputType,
          inputValue,
          source: 'Smart Traffic Page - Dominate Your City Form',
          formName: 'Dominate Your City Today'
      }, reserveWebsite);

      // Also keep the existing leads endpoint if needed, or remove if the webhook replaces it.
      // Based on the user request "set that only", I will prioritize the webhook.
      // However, it's safer to just provide the webhook as requested.
      
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting lead:', error);
      setReserveSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="animate-fade-in overflow-x-hidden">
        {/* Hero Section */}
      <header className="relative pt-20 pb-12 md:pb-32 overflow-hidden bg-black text-white">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-emerald-500/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none -mr-20 -mt-20 md:-mr-40 md:-mt-40"></div>
        <div className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-teal-500/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none -ml-20 -mb-20 md:-ml-40 md:-mb-40"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 max-w-6xl mx-auto">
                <div className="lg:w-1/2">
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold text-emerald-400 mb-6 md:mb-8 tracking-widest uppercase backdrop-blur-sm">
                        <Zap size={14} /> Smart Traffic Engine
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tighter">
                        SMART TRAFFIC <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">TAKEOVER</span>
                    </h1>
                    <p className="text-base md:text-xl text-slate-400 mb-8 md:mb-10 font-light leading-relaxed text-balance">
                        Dominate Searches on Google & Bing. High-Intent Buyers Clicking Straight to You.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 md:gap-4 mb-10 md:mb-12">
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 md:px-5 py-3 rounded-xl backdrop-blur-sm">
                            <CheckCircle className="text-emerald-400 shrink-0" size={18} />
                            <span className="text-xs md:text-sm font-bold tracking-wide">PAY ONLY FOR REAL CLICKS</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 md:px-5 py-3 rounded-xl backdrop-blur-sm">
                            <ShieldCheck className="text-emerald-400 shrink-0" size={18} />
                            <span className="text-xs md:text-sm font-bold tracking-wide">LOW SETUP FEE</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 md:px-5 py-3 rounded-xl backdrop-blur-sm">
                            <Lock className="text-emerald-400 shrink-0" size={18} />
                            <span className="text-xs md:text-sm font-bold tracking-wide">100% EXCLUSIVE TERMS</span>
                        </div>
                    </div>

                    <a href="#calculator" className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black text-lg px-8 py-4 rounded-xl font-extrabold transition-all shadow-lg shadow-emerald-500/20 hover:-translate-y-1 w-full sm:w-auto">
                        Calculate Cost Per Click Saving <ArrowRight size={20} />
                    </a>
                </div>

                <div className="lg:w-1/2 w-full relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-[2.5rem] blur-2xl"></div>
                    <div className="bg-white rounded-3xl p-5 md:p-8 shadow-2xl transform md:rotate-2 hover:md:rotate-0 transition-transform duration-500 text-black relative z-10 border border-white/10">
                        <div className="flex items-center gap-4 border-b border-slate-200 pb-4 md:pb-6 mb-4 md:mb-6">
                            <Search className="text-slate-400 shrink-0 w-6 h-6 md:w-7 md:h-7" />
                            <div className="text-slate-800 text-base md:text-2xl font-medium tracking-tight animate-fade-in break-words" key={`query-${currentSearchIndex}`}>{currentSearch.query}</div>
                        </div>
                        <div className="space-y-2 md:space-y-3">
                            <div className="bg-emerald-500 text-white px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl flex items-center justify-between cursor-pointer shadow-lg shadow-emerald-500/30 animate-fade-in" key={`sug1-${currentSearchIndex}`}>
                                <span className="font-medium text-xs md:text-lg tracking-tight break-words">{currentSearch.sug1} <span className="font-extrabold">{currentSearch.brand}</span></span>
                                <MousePointerClick className="animate-bounce shrink-0 w-4 h-4 md:w-5 md:h-5" />
                            </div>
                            <div className="text-slate-500 px-4 md:px-6 py-2 md:py-3 hover:bg-slate-50 rounded-xl md:rounded-2xl cursor-pointer transition-colors text-xs md:text-lg tracking-tight animate-fade-in" key={`sug2-${currentSearchIndex}`}>
                                {currentSearch.sug2} <span className="font-bold text-slate-700">{currentSearch.brand}</span>
                            </div>
                            <div className="text-slate-500 px-4 md:px-6 py-2 md:py-3 hover:bg-slate-50 rounded-xl md:rounded-2xl cursor-pointer transition-colors text-xs md:text-lg tracking-tight animate-fade-in" key={`sug3-${currentSearchIndex}`}>
                                {currentSearch.sug3} <span className="font-bold text-slate-700">{currentSearch.brand}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </header>

      {/* Interactive Calculator Section */}
      <section id="calculator" className="py-12 md:py-24 relative bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 sm:px-6">
              <div className="text-center mb-10 md:mb-16">
                  <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-black tracking-tight text-balance">Calculate Your Cost Per Traffic Savings</h2>
                  <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto text-balance">Enter your details below to see how much you could save or how many extra clicks you could get.</p>
              </div>

              <div className="max-w-5xl mx-auto bg-black rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden text-white border border-white/10">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                      {/* Input Form */}
                      <div className="p-6 md:p-12 bg-white/5 backdrop-blur-sm">
                          <h3 className="text-xl md:text-2xl font-bold mb-8 flex items-center gap-3 tracking-tight">
                              <Calculator className="text-emerald-400 shrink-0 w-6 h-6 md:w-7 md:h-7" /> Calculate Saving
                          </h3>
                          <form onSubmit={handleCalculate} className="space-y-4 md:space-y-6">
                              <HoneypotField value={calculatorWebsite} onChange={setCalculatorWebsite} />
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                                  <div>
                                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                                      <input 
                                        type="text" 
                                        required
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                                        placeholder="John Doe" 
                                      />
                                  </div>
                                  <div>
                                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                                      <input 
                                        type="email" 
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                                        placeholder="john@example.com" 
                                      />
                                  </div>
                              </div>
                              <div>
                                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Your Niche / Vertical</label>
                                  <input 
                                    type="text" 
                                    required
                                    value={niche}
                                    onChange={(e) => setNiche(e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                                    placeholder="e.g., Roofing, Plumber" 
                                  />
                              </div>
                              <div>
                                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Target Location</label>
                                  <input 
                                    type="text" 
                                    required
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                                    placeholder="e.g., Miami, FL or Toronto, ON" 
                                  />
                              </div>
                              <div>
                                  <div className="flex items-center justify-between mb-2">
                                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                          {inputType === 'spend' ? 'Monthly Ad Spend ($)' : 'Monthly Visitors Target'}
                                      </label>
                                      <button 
                                        type="button"
                                        onClick={() => {
                                            setInputType(prev => prev === 'spend' ? 'traffic' : 'spend');
                                            setInputValue('');
                                        }}
                                        className="text-[10px] text-emerald-400 hover:text-emerald-300 font-bold underline"
                                      >
                                          Switch to {inputType === 'spend' ? 'Traffic' : 'Spend'}
                                      </button>
                                  </div>
                                  <input 
                                    type="number" 
                                    required
                                    min={inputType === 'spend' ? "100" : "10"}
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-600 text-sm" 
                                    placeholder={inputType === 'spend' ? "e.g., 5000" : "e.g., 1000"} 
                                  />
                              </div>
                              {calcSubmitError && <LeadSubmitError dark />}
                              <button 
                                type="submit" 
                                disabled={isCalculating}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-900/50 disabled:text-emerald-500/50 text-black font-extrabold py-4 rounded-xl transition-all flex items-center justify-center gap-2 mt-4 shadow-lg shadow-emerald-500/20 text-sm md:text-base"
                              >
                                  {isCalculating ? <><Loader2 className="animate-spin" size={18} /> Analyzing...</> : 'Reveal My Savings'}
                              </button>
                          </form>
                      </div>

                      {/* Results Display */}
                      <div className="p-8 md:p-12 bg-gradient-to-br from-emerald-900/20 to-transparent flex flex-col justify-center relative">
                          {!results ? (
                              <div className="text-center text-slate-400">
                                  <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/10">
                                      <TrendingDown size={32} className="text-slate-500" />
                                  </div>
                                  <p className="text-lg font-light leading-relaxed">Fill out the form to see your projected savings and increased traffic.</p>
                              </div>
                          ) : (
                              <div className="animate-fade-in space-y-8">
                                  <div className="text-center">
                                      <h4 className="text-emerald-400 font-bold tracking-widest uppercase text-xs mb-4">Estimated Market Data</h4>
                                      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                                          <div className="text-center bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm w-full sm:min-w-[120px]">
                                              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Avg Google CPC</p>
                                              <p className="text-2xl font-bold text-red-400">${results.avgGoogleCpc.toFixed(2)}</p>
                                          </div>
                                          <div className="text-slate-600 font-black text-xl hidden sm:block">VS</div>
                                          <div className="text-center bg-emerald-500/10 p-4 rounded-2xl border border-emerald-500/20 backdrop-blur-sm w-full sm:min-w-[120px]">
                                              <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">Our Capped CPC</p>
                                              <p className="text-3xl font-black text-emerald-400">${results.ourCpc.toFixed(2)}</p>
                                          </div>
                                      </div>
                                  </div>

                                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
                                      <h4 className="text-center font-bold mb-6 text-slate-300">
                                          {results.inputType === 'spend' 
                                            ? `With your $${results.inputValue} budget:` 
                                            : `For your target of ${results.inputValue} monthly visitors:`}
                                      </h4>
                                      <div className="space-y-5">
                                          <div>
                                              <div className="flex justify-between text-sm mb-2">
                                                  <span className="text-slate-400 font-medium">
                                                      {results.inputType === 'spend' ? 'Google Ads Clicks' : 'Google Ads Cost'}
                                                  </span>
                                                  <span className="font-bold text-white">
                                                      {results.inputType === 'spend' 
                                                        ? results.googleClicks 
                                                        : `$${(results.inputValue * results.avgGoogleCpc).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                                                  </span>
                                              </div>
                                              <div className="w-full bg-white/10 rounded-full h-3">
                                                  <div className="bg-red-500 h-3 rounded-full" style={{ width: results.inputType === 'spend' ? '30%' : '100%' }}></div>
                                              </div>
                                          </div>
                                          <div>
                                              <div className="flex justify-between text-sm mb-2">
                                                  <span className="text-emerald-400 font-bold">
                                                      {results.inputType === 'spend' ? 'Smart Traffic Takeover Clicks' : 'Smart Traffic Cost'}
                                                  </span>
                                                  <span className="font-bold text-emerald-400">
                                                      {results.inputType === 'spend' 
                                                        ? results.ourClicks 
                                                        : `$${(results.inputValue * results.ourCpc).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`}
                                                  </span>
                                              </div>
                                              <div className="w-full bg-white/10 rounded-full h-3">
                                                  <div className="bg-emerald-500 h-3 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: results.inputType === 'spend' ? '100%' : '50%' }}></div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 text-center backdrop-blur-sm">
                                          <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-2">
                                              {results.inputType === 'spend' ? 'EXTRA CLICKS' : 'EXTRA CLICKS (IF REINVESTED)'}
                                          </p>
                                          <p className="text-4xl font-black text-white">+{results.extraClicks}</p>
                                      </div>
                                      <div className="bg-teal-500/10 border border-teal-500/20 rounded-2xl p-5 text-center backdrop-blur-sm">
                                          <p className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-2">POTENTIAL SAVINGS</p>
                                          <p className="text-3xl md:text-4xl font-black text-white">${results.savings.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 2})}</p>
                                      </div>
                                  </div>
                              </div>
                          )}
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Form Section */}
      <section id="reserve" className="py-16 md:py-24 bg-emerald-600 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-10">
              {results && (
                <div className="inline-block bg-emerald-100 text-emerald-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide mb-6 animate-fade-in">
                  10% DISCOUNT APPLIED
                </div>
              )}
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Dominate Your City Today</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                We only partner with one business per niche per city. Claim your exclusive territory and start saving money on your PPC campaigns.
              </p>
            </div>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <HoneypotField value={reserveWebsite} onChange={setReserveWebsite} />
                {formSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center animate-fade-in">
                    <CheckCircle className="text-emerald-500 mx-auto mb-4" size={48} />
                    <h3 className="text-2xl font-bold text-emerald-800 mb-2">Reservation Request Sent!</h3>
                    <p className="text-emerald-600">We'll be in touch shortly to confirm your city's availability.</p>
                  </div>
                ) : (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                        <input type="text" required placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                        <input type="tel" required placeholder="(555) 123-4567" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                        <input type="email" required placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Business Name</label>
                        <input type="text" required placeholder="Your Business" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">City</label>
                        <input type="text" required placeholder="New York" value={resCity} onChange={(e) => setResCity(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">State/Province</label>
                        <input type="text" required placeholder="NY or ON" value={resState} onChange={(e) => setResState(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Estimated Budget</label>
                        <div className="relative">
                          <select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer">
                            <option>$1,000 - $2,000</option>
                            <option>$2,000 - $5,000</option>
                            <option>$5,000 - $10,000</option>
                            <option>$10,000+</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                            <ChevronDown size={18} />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Start Saving?</label>
                        <div className="relative">
                          <select value={startSaving} onChange={(e) => setStartSaving(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer">
                            <option>ASAP</option>
                            <option>Within 1 month</option>
                            <option>Just exploring</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-400">
                            <ChevronDown size={18} />
                          </div>
                        </div>
                      </div>
                    </div>
                    {reserveSubmitError && <LeadSubmitError />}
                    <button type="submit" disabled={isSubmitting} className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 text-white font-extrabold py-4 rounded-xl text-lg transition-all mt-8 shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2">
                      {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : 'Dominate My City & Get Custom Plan'}
                    </button>
                  </>
                )}
              </form>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 md:py-24 bg-slate-50">
          <div className="container mx-auto px-6">
              <div className="text-center max-w-4xl mx-auto mb-12 md:mb-20">
                  <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-black tracking-tight">Businesses Are Losing Customers & Wasting Money</h2>
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 inline-block shadow-sm">
                      <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                          <span className="text-emerald-600 font-extrabold">70%+</span> of all searches start with autocomplete suggestions — yet <span className="text-red-500 font-extrabold">95% of local businesses miss this completely.</span>
                      </p>
                  </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                  <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 text-center shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
                          <DollarSign className="text-red-500" size={32} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">Wasted Ad Spend</h3>
                      <p className="text-slate-500 leading-relaxed">Typical Google Ads CPC is skyrocketing. You are paying a premium just to compete.</p>
                  </div>
                  <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 text-center shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-8">
                          <EyeOff className="text-slate-500" size={32} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">Zero Visibility</h3>
                      <p className="text-slate-500 leading-relaxed">Most local businesses are invisible in the autocomplete box, missing out on the highest intent traffic.</p>
                  </div>
                  <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 text-center shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-8">
                          <TrendingDown className="text-orange-500" size={32} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">Junk Traffic</h3>
                      <p className="text-slate-500 leading-relaxed">Paying for clicks from people who aren't ready to buy, draining your budget with no ROI.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-6">
              <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-12 md:mb-16 text-black tracking-tight">Why Owners Choose Smart Traffic Takeover</h2>
              <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                  <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                          <EyeOff className="text-emerald-600" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">100% of Search Eyeballs on YOU</h3>
                      <p className="text-slate-600 leading-relaxed">Every person who types your target term sees your business — and only your business — in the autocomplete box.</p>
                  </div>
                  <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-6">
                          <Search className="text-yellow-600" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">Looks Like Google Recommends You</h3>
                      <p className="text-slate-600 leading-relaxed">The search engine itself appears to endorse your business — the most powerful form of digital trust available.</p>
                  </div>
                  <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-6">
                          <Lock className="text-teal-600" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">Exclusive Terms — Competitors Locked Out</h3>
                      <p className="text-slate-600 leading-relaxed">Once your terms are locked, they're yours. No bidding wars. No competitors. Just you.</p>
                  </div>
                  <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                          <ShieldCheck className="text-blue-600" size={24} />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-black tracking-tight">Pay Only for Real Results</h3>
                      <p className="text-slate-600 leading-relaxed">No setup fee. Price capped. Pay per click. Fewer clicks = you pay less. More clicks = no extra cost.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-200">
          <div className="container mx-auto px-6 max-w-6xl">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4">Real Results from Local Businesses</h2>
                  <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">See how dominating the autocomplete box changes the game.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-200 relative">
                      <div className="text-emerald-500 text-6xl font-serif absolute top-6 right-8 opacity-20">"</div>
                      <div className="flex items-center gap-2 mb-6 text-emerald-500">
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                      </div>
                      <p className="text-lg text-slate-700 italic mb-8 relative z-10 leading-relaxed">"We were spending $4,000 a month on Google Ads and getting maybe 10 decent leads. Since switching to Smart Traffic, we're spending half that and getting double the call volume. People literally say 'Google recommended you'."</p>
                      <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-300 rounded-full overflow-hidden">
                              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Client" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                              <p className="font-bold text-black">David R.</p>
                              <p className="text-sm text-slate-500">Business Owner</p>
                          </div>
                      </div>
                  </div>
                  <div className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-200 relative">
                      <div className="text-emerald-500 text-6xl font-serif absolute top-6 right-8 opacity-20">"</div>
                      <div className="flex items-center gap-2 mb-6 text-emerald-500">
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                          <CheckCircle size={20} className="fill-emerald-500 text-white" />
                      </div>
                      <p className="text-lg text-slate-700 italic mb-8 relative z-10 leading-relaxed">"The exclusivity is what sold me. Knowing my competitors can't buy my terms gives me peace of mind. Our cost per acquisition dropped by 40% in the first two months."</p>
                      <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-300 rounded-full overflow-hidden">
                              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Client" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                              <p className="font-bold text-black">Sarah M.</p>
                              <p className="text-sm text-slate-500">Managing Partner</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-black text-white border-t border-white/10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="container mx-auto px-6 relative z-10 text-center">
              <h2 className="text-4xl md:text-6xl font-extrabold mb-12 md:mb-16 tracking-tight">Ready to Own Your Search Terms?</h2>
              
              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
                  <div className="bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 relative backdrop-blur-sm">
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-emerald-500 text-black rounded-xl flex items-center justify-center text-xl font-black shadow-lg shadow-emerald-500/30">1</div>
                      <h3 className="text-2xl font-bold mb-4 mt-4 tracking-tight">Give Me 5 Minutes</h3>
                      <p className="text-slate-400 leading-relaxed">Share some basic info about your business, locations, and target services.</p>
                  </div>
                  <div className="bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 relative backdrop-blur-sm">
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-emerald-500 text-black rounded-xl flex items-center justify-center text-xl font-black shadow-lg shadow-emerald-500/30">2</div>
                      <h3 className="text-2xl font-bold mb-4 mt-4 tracking-tight">Get Your Custom Quote</h3>
                      <p className="text-slate-400 leading-relaxed">I'll prepare your custom term list + expected monthly clicks — today.</p>
                  </div>
                  <div className="bg-white/5 p-8 md:p-10 rounded-[2.5rem] border border-white/10 relative backdrop-blur-sm">
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-emerald-500 text-black rounded-xl flex items-center justify-center text-xl font-black shadow-lg shadow-emerald-500/30">3</div>
                      <h3 className="text-2xl font-bold mb-4 mt-4 tracking-tight">Approve & Launch</h3>
                      <p className="text-slate-400 leading-relaxed">Approve → we lock your exclusive terms and traffic starts immediately.</p>
                  </div>
              </div>

              <a href="#reserve" className="block bg-emerald-500 hover:bg-emerald-400 text-black p-6 md:p-8 rounded-2xl max-w-4xl mx-auto font-extrabold text-lg md:text-xl shadow-2xl shadow-emerald-500/20 tracking-tight transition-all hover:-translate-y-1">
                  Let's make Google & Bing work FOR you — instead of against you. Let's get started. <ArrowRight className="inline-block ml-2" size={24} />
              </a>
          </div>
      </section>

      </div>
    </Layout>
  );
}

export default SmartTraffic;
