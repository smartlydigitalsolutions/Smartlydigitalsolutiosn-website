import React from 'react';
import { CheckCircle, ArrowRight, Target, Globe, Zap, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import SavingsCalculator from '../components/SavingsCalculator';
import { SALES_OS_TIERS } from '../constants';
import Layout from '../components/Layout';

function SalesOS() {
  return (
    <Layout>
      <div className="animate-fade-in overflow-x-hidden">
        {/* Sales OS Hero */}
        <section className="relative pt-20 pb-12 lg:pt-32 lg:pb-40 overflow-hidden bg-black text-white">
          <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-emerald-500/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none -mr-20 -mt-20 md:-mr-40 md:-mt-40"></div>
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
              <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
                  <div className="lg:w-1/2">
                      <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold text-emerald-400 mb-6 md:mb-8 tracking-widest uppercase backdrop-blur-sm">
                          <Zap size={14} /> The Conversion Engine
                      </div>
                      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-[1.1]">Smartly AI <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Sales OS</span></h1>
                      <p className="text-base md:text-xl text-slate-400 mb-8 md:mb-10 font-light leading-relaxed text-balance">
                          An AI-powered system that responds, follows up, and books appointments automatically. Perfect for businesses that already have leads but are losing them to slow response times.
                      </p>
                        <ul className="space-y-5 mb-10">
                          {[
                              "Responds in under 60 seconds 24/7",
                              "Follows up automatically via SMS & Email",
                              "Books appointments directly to your calendar",
                              "Reactivates old dead leads"
                          ].map((item, i) => (
                              <li key={i} className="flex items-start gap-4">
                                  <div className="bg-emerald-500/20 p-1 rounded-full mt-0.5 shrink-0">
                                      <CheckCircle className="text-emerald-400 shrink-0" size={18} />
                                  </div>
                                  <span className="text-slate-300 font-medium">{item}</span>
                              </li>
                          ))}
                        </ul>
                  </div>
                  <div className="lg:w-1/2 relative w-full">
                      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-[2.5rem] blur-2xl"></div>
                      <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Sales OS Dashboard" className="rounded-[2.5rem] shadow-2xl relative z-10 border border-white/10 w-full h-auto" referrerPolicy="no-referrer" />
                  </div>
              </div>
          </div>
        </section>

        {/* Speed to Lead Stats */}
        <section className="py-12 bg-emerald-600 text-white">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-emerald-500/50">
                    <div className="py-6 md:p-4">
                        <div className="text-4xl md:text-5xl font-black mb-2 animate-fade-in">391%</div>
                        <p className="text-emerald-100 font-bold uppercase tracking-widest text-[10px] md:text-xs">Conversion Spike</p>
                        <p className="text-sm mt-2 opacity-80 px-4">Increase in conversions when responding within 1 minute.</p>
                    </div>
                    <div className="py-6 md:p-4">
                        <div className="text-4xl md:text-5xl font-black mb-2 animate-fade-in">78%</div>
                        <p className="text-emerald-100 font-bold uppercase tracking-widest text-[10px] md:text-xs">Consumer Loyalty</p>
                        <p className="text-sm mt-2 opacity-80 px-4">Of customers buy from the company that responds first.</p>
                    </div>
                    <div className="py-6 md:p-4">
                        <div className="text-4xl md:text-5xl font-black mb-2 animate-fade-in">5 min</div>
                        <p className="text-emerald-100 font-bold uppercase tracking-widest text-[10px] md:text-xs">The Critical Window</p>
                        <p className="text-sm mt-2 opacity-80 px-4">The window before lead qualification drops by 80%.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Sales OS Plans */}
        <section className="py-12 md:py-24 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4 text-balance">The Foundation for Automated Sales</h2>
                    <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto text-balance">Deploy the system that turns interest into appointments while you sleep.</p>
                </div>
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start">
                    {/* Foundation Card */}
                    <div className="bg-white rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-200 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 bg-black text-white px-4 md:px-6 py-2 rounded-bl-2xl font-bold text-[10px] md:text-xs tracking-widest uppercase z-10">CORE SYSTEM</div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-2xl md:text-3xl font-extrabold text-black mb-2 tracking-tight">Sales OS Foundation</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-lg md:text-2xl font-bold text-slate-400 tracking-tight">Investment Options Available</span>
                            </div>
                            <p className="text-slate-600 mb-8 border-b border-slate-100 pb-8 leading-relaxed text-sm md:text-base">
                                The complete AI operating system. We provide the infrastructure, you secure the results.
                            </p>
                            <div className="space-y-4 md:space-y-5 mb-10">
                                {SALES_OS_TIERS[0].features.map((feat, i) => (
                                    <div key={i} className="flex items-start gap-3 md:gap-4">
                                        <CheckCircle className="text-emerald-500 shrink-0 mt-0.5 w-4 h-4 md:w-5 md:h-5" />
                                        <span className="text-slate-700 font-medium text-sm md:text-base leading-snug">{feat}</span>
                                    </div>
                                ))}
                            </div>
                            <Link to="/contact" className="w-full bg-black hover:bg-slate-800 text-white font-extrabold py-4 rounded-xl transition-all shadow-lg hover:-translate-y-0.5 flex items-center justify-center text-sm md:text-base">
                                Get a Quote
                            </Link>
                        </div>
                    </div>

                    {/* Growth Options Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4 md:gap-6 w-full">
                        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                                <ArrowRight className="text-blue-600" size={24} />
                            </div>
                            <h4 className="font-bold text-lg md:text-xl text-black mb-2 tracking-tight">Option A: Your Leads</h4>
                            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">Plug your existing lead sources (Referrals, Ads, Social) into our system for instant response.</p>
                        </div>
                        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                                <Target className="text-emerald-600" size={24} />
                            </div>
                            <h4 className="font-bold text-lg md:text-xl text-black mb-2 tracking-tight">Option B: Exclusive Leads</h4>
                            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">We provide high-intent, exclusive leads directly fed into your Sales OS system.</p>
                        </div>
                        <div className="sm:col-span-2 md:col-span-1 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                                <Globe className="text-purple-600" size={24} />
                            </div>
                            <h4 className="font-bold text-lg md:text-xl text-black mb-2 tracking-tight text-balance">Option C: Full Ad Management</h4>
                            <p className="text-slate-600 text-xs md:text-sm leading-relaxed">We manage your ad budget to strategically drive high-intent traffic to the OS.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        {/* Savings Calc */}
        <section className="py-16 md:py-24 bg-white border-t border-slate-100">
          <div className="container mx-auto px-6">
              <div className="text-center mb-12 md:mb-16">
                  <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4">Efficiency Calculator</h2>
                  <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">How much is manual follow-up costing you?</p>
              </div>
              <div className="max-w-5xl mx-auto">
                  <SavingsCalculator />
              </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-32 bg-emerald-600 text-white text-center px-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500 rounded-full blur-[80px] pointer-events-none -mr-20 -mt-20"></div>
            <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Stop losing leads to slow response times.</h2>
                <p className="text-xl text-emerald-50 mb-10 max-w-2xl mx-auto">
                    Implement Sales OS today and watch your conversion rates double without spending an extra dime on ads.
                </p>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-black hover:bg-slate-900 text-white text-lg px-8 py-4 rounded-xl font-extrabold transition-all shadow-xl hover:-translate-y-1">
                    Book Your Strategy Call <ArrowRight size={20} />
                </Link>
            </div>
        </section>
      </div>
    </Layout>
  );
}


export default SalesOS;
