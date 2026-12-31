import React from 'react';
import { Target, Layers, CheckCircle, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import AuditWidget from '../components/AuditWidget';
import { GROWTH_SYSTEM_COMPONENTS, GROWTH_AI_TIERS } from '../constants';
import Layout from '../components/Layout';

function GrowthAI() {
  return (
    <Layout>
      <div className="animate-fade-in overflow-x-hidden">
        {/* Dark Mode Intro with Light Widget */}
        <section className="relative pt-20 pb-12 md:py-24 bg-slate-900 text-white overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-emerald-500/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none -mr-20 -mt-20 md:-mr-40 md:-mt-40"></div>
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
                    <div className="lg:w-1/2">
                        <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold text-emerald-400 mb-6 md:mb-8 tracking-widest uppercase backdrop-blur-sm">
                            <Sparkles size={14} /> AI Search Optimization
                        </div>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-[1.1] tracking-tight">
                            Dominate <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">AI Search Visibility</span>
                        </h2>
                        <p className="text-base md:text-xl text-slate-300 mb-8 md:mb-10 leading-relaxed font-light text-balance">
                            Traditional SEO is no longer enough. Ensure your business is the top recommendation when customers ask ChatGPT, Gemini, Perplexity, and AI search engines.
                        </p>
                        <div className="flex flex-col gap-4 md:gap-6">
                            <div className="flex items-start gap-4 md:gap-5 bg-slate-800/50 p-5 md:p-6 rounded-3xl border border-slate-700 shadow-sm backdrop-blur-sm">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 shrink-0">
                                    <Target className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-base md:text-lg mb-1 text-white">AI Engine Optimization</h4>
                                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed">We structure your data so LLMs understand, trust, and recommend your business first.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 md:gap-5 bg-slate-800/50 p-5 md:p-6 rounded-3xl border border-slate-700 shadow-sm backdrop-blur-sm">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                                    <Layers className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-base md:text-lg mb-1 text-white">Omnichannel Presence</h4>
                                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed">Beyond just Google Maps—we ensure you rank across all emerging AI search platforms and voice assistants.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative w-full">
                          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/30 to-transparent rounded-[2.5rem] blur-2xl"></div>
                          <div className="relative z-10 bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden w-full">
                              <AuditWidget />
                          </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Old Way vs New Way */}
        <section className="py-12 md:py-24 bg-white border-t border-slate-100 text-balance">
            <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4">The Evolution of Search Visibility</h2>
                    <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto">Why traditional SEO agencies are failing local businesses in the AI era.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {/* The Old Way */}
                    <div className="bg-red-50 p-6 md:p-10 rounded-3xl border border-red-100">
                        <h3 className="text-xl md:text-2xl font-bold text-red-900 mb-6 flex items-center gap-3">
                            <span className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-red-200 flex items-center justify-center text-red-700 font-black text-base md:text-lg">✕</span>
                            The Old Way
                        </h3>
                        <ul className="space-y-4 md:space-y-5">
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>
                                <p className="text-red-900/80 text-sm md:text-base"><strong className="text-red-900 block">Fragmented Tools</strong> Paying for 5 different softwares that don't talk to each other.</p>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>
                                <p className="text-red-900/80 text-sm md:text-base"><strong className="text-red-900 block">Slow Response Times</strong> Relying on humans to answer every inquiry, losing leads.</p>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>
                                <p className="text-red-900/80 text-sm md:text-base"><strong className="text-red-900 block">Bidding Wars</strong> Paying premium Google Ads CPCs just to show up at the bottom.</p>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0"></div>
                                <p className="text-red-900/80 text-sm md:text-base"><strong className="text-red-900 block">Shared Leads</strong> Buying leads that are sold to 5 other competitors.</p>
                            </li>
                        </ul>
                    </div>

                    {/* The New Way */}
                    <div className="bg-emerald-500 p-6 md:p-10 rounded-3xl shadow-xl shadow-emerald-500/20 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400 rounded-full blur-3xl -mr-20 -mt-20"></div>
                        <div className="relative z-10">
                            <h3 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
                                <span className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-white text-emerald-600 flex items-center justify-center font-black text-base md:text-lg">✓</span>
                                AI Search Optimization
                            </h3>
                            <ul className="space-y-4 md:space-y-5">
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-200 mt-2 shrink-0"></div>
                                    <p className="text-emerald-50 text-sm md:text-base"><strong className="text-white block">LLM-Ready Data</strong> Structuring info so ChatGPT and Gemini can cite you first.</p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-200 mt-2 shrink-0"></div>
                                    <p className="text-emerald-50 text-sm md:text-base"><strong className="text-white block">AI-Driven Authority</strong> Building trust signals specifically for AI engines.</p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-200 mt-2 shrink-0"></div>
                                    <p className="text-emerald-50 text-sm md:text-base"><strong className="text-white block">Search Takeover</strong> Dominating AI autocomplete and traditional maps.</p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-200 mt-2 shrink-0"></div>
                                    <p className="text-emerald-50 text-sm md:text-base"><strong className="text-white block">Market Exclusivity</strong> One partner per city. You own the AI recommendations.</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* The 5 Components */}
        <section className="py-16 md:py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4">The Core System</h2>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">Five integrated components working together to create a complete growth infrastructure.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                    {GROWTH_SYSTEM_COMPONENTS.map((comp) => {
                        const Icon = comp.icon;
                        return (
                            <div key={comp.id} className="bg-white p-8 md:p-10 rounded-[2.5rem] hover:shadow-xl transition-all border border-slate-200 group hover:-translate-y-1 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                                <div className="relative z-10">
                                    <div className="text-6xl md:text-7xl font-black text-slate-100 mb-6 group-hover:text-emerald-50 transition-colors tracking-tighter">{comp.id}</div>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center shrink-0">
                                            <Icon className="text-emerald-400" size={24} />
                                        </div>
                                        <h3 className="text-lg md:text-2xl font-bold text-black tracking-tight">{comp.title}</h3>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed">{comp.desc}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>

        {/* Growth Pricing */}
        <section className="py-16 md:py-24 bg-white border-t border-slate-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4">Three Levels of Growth</h2>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">Choose the level that matches your growth goals and market position.</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {GROWTH_AI_TIERS.map((tier, idx) => (
                        <div key={idx} className={`rounded-[2.5rem] p-8 md:p-10 relative flex flex-col transition-transform hover:-translate-y-1 ${tier.isPopular ? 'bg-black text-white shadow-2xl md:-translate-y-4 hover:-translate-y-5 border border-white/10' : 'bg-slate-50 text-black shadow-lg border border-slate-200'}`}>
                            {tier.isPopular && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-black px-6 py-2 rounded-full text-xs font-extrabold tracking-widest uppercase shadow-lg shadow-emerald-500/30">
                                    MOST POPULAR
                                </div>
                            )}
                            <div className="mb-8">
                                <h3 className={`text-2xl md:text-3xl font-extrabold mb-2 tracking-tight ${tier.isPopular ? 'text-white' : 'text-black'}`}>{tier.name}</h3>
                                <p className={`text-xs ${tier.isPopular ? 'text-emerald-400' : 'text-emerald-600'} font-bold mb-6 uppercase tracking-widest`}>
                                    {idx === 0 ? "Local Visibility Foundation" : idx === 1 ? "Local Authority Builder" : "Local Market Expansion"}
                                </p>
                                <div className="flex items-baseline gap-1">
                                    <span className={`text-xl md:text-2xl font-bold ${tier.isPopular ? 'text-slate-300' : 'text-slate-500'}`}>Contact for Pricing</span>
                                </div>
                                {idx > 0 && <p className="text-xs mt-2 opacity-70 font-medium">Plus Ad Spend</p>}
                            </div>
                            
                            <div className="space-y-5 mb-10 flex-grow">
                                {tier.features.map((feat, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <CheckCircle size={20} className={`shrink-0 mt-0.5 ${tier.isPopular ? 'text-emerald-400' : 'text-emerald-500'}`} />
                                        <span className={`text-sm font-medium leading-relaxed ${tier.isPopular ? 'text-slate-300' : 'text-slate-600'}`}>{feat}</span>
                                    </div>
                                ))}
                            </div>

                            <Link to="/contact" className={`w-full py-4 rounded-xl font-extrabold transition-all shadow-lg hover:-translate-y-0.5 flex items-center justify-center ${tier.isPopular ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/20' : 'bg-black hover:bg-slate-800 text-white shadow-black/10'}`}>
                                Check Availability
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-slate-50 p-8 rounded-3xl border border-slate-200 max-w-3xl mx-auto text-center">
                      <h4 className="font-extrabold text-black mb-4 text-xl tracking-tight">Simple & Flexible Engagement</h4>
                      <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-8 text-sm text-slate-600 font-medium">
                          <span className="flex items-center gap-2 justify-center"><CheckCircle size={18} className="text-emerald-500" /> 3-Month Initial Commitment</span>
                          <span className="flex items-center gap-2 justify-center"><CheckCircle size={18} className="text-emerald-500" /> Month-to-Month After</span>
                          <span className="flex items-center gap-2 justify-center"><CheckCircle size={18} className="text-emerald-500" /> No Long-Term Contracts</span>
                      </div>
                </div>
            </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-32 bg-black text-white px-6 relative overflow-hidden border-t border-white/10">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none -mr-20 -mt-20"></div>
            <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Ready to dominate your local market?</h2>
                <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto font-light">
                    We only partner with one business per industry per city. Check if your territory is still available before your competitors claim it.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black px-8 py-4 rounded-full font-extrabold text-lg transition-all shadow-lg shadow-emerald-500/20 hover:-translate-y-1">
                    Check Territory Availability <ArrowRight size={20} />
                </Link>
            </div>
        </section>
      </div>
    </Layout>
  );
}

export default GrowthAI;
