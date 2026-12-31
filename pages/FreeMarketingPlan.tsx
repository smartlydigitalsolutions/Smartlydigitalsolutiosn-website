import React, { useState } from 'react';
import { CheckCircle, Zap, Shield, Sparkles, Phone, MessageSquare, ArrowRight, UserCheck, Star, Users, Briefcase, MousePointer2, Megaphone, PhoneCall, Monitor, MapPin, Search, Target } from 'lucide-react';
import { motion } from 'motion/react';
import Layout from '../components/Layout';
import HoneypotField from '../components/HoneypotField';
import LeadSubmitError from '../components/LeadSubmitError';
import { submitLead } from '../lib/submitLead';

const stats = [
  { label: 'Google Locations Managed', value: '500+', icon: Users },
  { label: 'Marketing Plan Duration', value: '12 Months', icon: Briefcase },
  { label: 'Avg Response Time', value: '5 Mins', icon: Zap },
  { label: 'Done-For-You Service', value: '100%', icon: CheckCircle }
];

const testimonials = [
  {
    name: "Michael T.",
    role: "Business Owner",
    content: "The demand was immediate and outperformed our traditional campaigns within the first month. The system proved its value much faster than we anticipated.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  },
  {
    name: "Sarah L.",
    role: "Director of Marketing",
    content: "The level of precision in their AI targeting is something I've never seen before. Our cost per acquisition dropped by 40% in three months.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  },
  {
    name: "David R.",
    role: "Managing Partner",
    content: "We were skeptical about AI marketing at first, but the custom plan showed us exactly where we were losing money. Implementation was seamless and the results speak for themselves.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
  }
];

const faqs = [
  {
    q: "What kind of marketing services do you provide?",
    a: "We provide the marketing needed to get you to your goal. All the services a local business needs - website building and revision, conversion optimization, SEO, GEO, Google PPC Ads, Google Local Service Ads, Facebook Advertising, Chat bot implementation, Voice bots implementation, CRM implementation, tracking implementation, everything A-Z to get you high-intent leads and help you convert them to clients."
  },
  {
    q: "How do you project the results?",
    a: "Projections are based on historical performance data, market search volume, and competitor analysis within your specific industry and territory. We use conservative modelling to show a clear path to ROI."
  },
  {
    q: "How fast will I see results?",
    a: "Most partners see a significant increase in lead response speed and conversion within the first 14 days of the Sales OS being live. Full search dominance typically builds over the first 90 days."
  },
  {
    q: "Why shouldn't I work with a human centric agency?",
    a: "Human-centric agencies often struggle with the speed and volume of data required for modern AI Search Optimization. Our hybrid approach uses AI for scale and speed, while human experts provide the strategic oversight and nuance that AI alone can't replicate."
  },
  {
    q: "What if you don't hit the targets you project?",
    a: "Marketing is inherently dynamic. If we don't hit projections, we double down on optimization and refinement. Our plan is a living document that adjusts based on real-world market feedback."
  },
  {
    q: "Can you estimate how much it would cost to get me a client?",
    a: "Yes. Part of your custom Gap Analysis includes Modelled Customer Acquisition Costs (CAC) based on current market auction prices and conversion averages."
  },
  {
    q: "How much does it cost? (Pricing)",
    a: "Pricing is customized based on your goals and the territory size. We offer various implementation levels from setup-only to fully managed monthly precision marketing."
  },
  {
    q: "I'm worried about working with your system on my own - can you help?",
    a: "We offer 100% Done-For-You services. You don't need to push any buttons or learn any software. We handle the infrastructure, you handle the customers."
  },
  {
    q: "What if I need to reach a human?",
    a: "You will have a dedicated local advisor and access to our support team. We value human relationships as much as we value AI efficiency."
  },
  {
    q: "Do you work with partners and marketing agencies on a white label basis?",
    a: "Yes, we have a partner program for agencies looking to offer AI Precision infrastructure to their own clients. Please mention this during your audit."
  }
];

export default function FreeMarketingPlan() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [businessName, setBusinessName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    
    try {
      await submitLead('audit', {
          fullName,
          name: fullName,
          email,
          phone,
          businessName,
          companyName: businessName,
          source: 'Precision Marketing Offer Page',
          formName: 'Gap Analysis & 12 Month Plan Request',
          inputType: 'precision_marketing_offer'
      }, website);

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setBusinessName("");
      setFullName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="bg-white overflow-hidden">
        {/* Hero Section */}
        <section className="relative pt-20 pb-12 lg:pt-32 lg:pb-32 bg-slate-900 text-white">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-3 mb-8"
            >
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 rounded-full text-xs font-bold text-emerald-400 tracking-widest uppercase">
                <Sparkles size={14} /> NEW: 2026 AI PRECISION PROTOCOL
              </div>
              <div className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] bg-red-500/10 px-3 py-1 rounded-full border border-red-500/30">
                Available across the US and Canada
              </div>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-extrabold mb-8 tracking-tight leading-[1.1]"
            >
              Get Your <span className="text-emerald-400">Full AI Visibility Audit</span> <br className="hidden md:block" /> & Marketing Plan.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-2xl text-slate-400 mb-12 font-light leading-relaxed max-w-3xl mx-auto"
            >
              Take <span className="text-white font-bold underline decoration-emerald-500 underline-offset-4">5 minutes or less</span> to decide your goals, and our AI system will design your <span className="text-emerald-400 font-medium">Comprehensive Visibility Audit</span> and custom roadmap within minutes.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <a href="https://app.mplannerpro.com/fb56cf2da4/chat?pg=d512717831" target="_blank" rel="noopener noreferrer" className="bg-emerald-500 hover:bg-emerald-400 text-black px-8 py-4 rounded-full font-extrabold text-lg transition-all shadow-lg shadow-emerald-500/20 hover:-translate-y-1 flex items-center justify-center gap-2">
                Start My 5-Minute Plan <ArrowRight size={18} />
              </a>
              <a href="#how-it-works" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                How it Works
              </a>
            </motion.div>
          </div>
        </section>

        {/* Video Section */}
        <section id="how-it-works" className="bg-slate-900 pb-20 -mt-1">
          <div className="container mx-auto px-6 max-w-4xl relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-500/20 border border-slate-800 aspect-video bg-black z-10"
            >
              <iframe
                src="https://player.vimeo.com/video/1192599301?badge=0&autopause=0&player_id=0&app_id=58479&loop=1"
                className="absolute inset-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                title="SMARTLY DIGITAL SOLUTIONS"
              ></iframe>
            </motion.div>

            {/* Floating Precision Score Badge */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-black/80 backdrop-blur-md border border-slate-700 p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
                <CheckCircle size={24} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Precision Score</p>
                <p className="text-2xl font-black text-white leading-none">99.4%</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-white border-b border-slate-100 py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-5xl mx-auto">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                        <Icon size={20} />
                      </div>
                    </div>
                    <div className="text-2xl md:text-3xl font-black text-black mb-1 tracking-tight">{stat.value}</div>
                    <div className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest leading-tight">{stat.label}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Holistic Strategy Sections */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Everything You Need To <span className="text-emerald-600 underline">Dominate</span> Your Market</h2>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                We combine the best of design, search, advertising, and AI to build a marketing infrastructure that works for you 24/7.
              </p>
            </div>

            {/* Core Infrastructure */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Web Design */}
              <div className="group bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                    <Monitor size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">High-Conversion Web Design</h3>
                  <p className="text-slate-500 leading-relaxed font-light">
                    Professional, mobile-optimized websites built to convert — engineered to turn visitors into high-quality leads and inbound calls consistently.
                  </p>
                </div>
                <div className="md:w-1/2 bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-center relative overflow-hidden">
                  <div className="w-full h-32 bg-white rounded-lg shadow-sm border border-slate-100 p-4 space-y-2">
                    <div className="w-1/2 h-2 bg-slate-100 rounded-full"></div>
                    <div className="w-3/4 h-2 bg-slate-50 rounded-full"></div>
                    <div className="flex gap-2 mt-4">
                      <div className="w-full h-12 bg-blue-50 rounded-md border border-blue-100"></div>
                      <div className="w-full h-12 bg-blue-50 rounded-md border border-blue-100"></div>
                      <div className="w-full h-12 bg-blue-50 rounded-md border border-blue-100"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Local SEO */}
              <div className="group bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                  <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600 mb-6 group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Local "Near Me" SEO</h3>
                  <p className="text-slate-500 leading-relaxed font-light">
                    Dominate the Google Map Pack — capture 35%+ of local traffic searching "near me" with high intent to buy.
                  </p>
                </div>
                <div className="md:w-1/2 bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-center gap-2 relative overflow-hidden">
                  <div className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full w-fit ml-auto">↗ 35%+ Growth</div>
                  <div className="w-full h-24 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center">
                    <div className="w-6 h-6 bg-rose-500 rounded-full animate-ping absolute"></div>
                    <div className="w-4 h-4 bg-rose-600 rounded-full relative"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* GEO & SERP */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
               {/* SERP Authority */}
               <div className="group bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center justify-between">
                <div className="max-w-xs">
                  <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                    <Search size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Evergreen SERP Authority</h3>
                  <p className="text-sm text-slate-500 font-light">Secure your authority on Page 1 of Google to capture the remaining local search volume and build long-term brand equity.</p>
                </div>
                <div className="flex items-end gap-1 px-4">
                   <div className="w-2 h-4 bg-indigo-100 rounded-t-sm"></div>
                   <div className="w-2 h-8 bg-indigo-200 rounded-t-sm"></div>
                   <div className="w-2 h-6 bg-indigo-300 rounded-t-sm"></div>
                   <div className="w-2 h-12 bg-indigo-500 rounded-t-sm"></div>
                </div>
              </div>

               {/* GEO */}
               <div className="group bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center justify-between">
                <div className="max-w-xs">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                    <Sparkles size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Generative Engine Optimization (GEO)</h3>
                  <p className="text-sm text-slate-500 font-light">Future-proof your business. We optimize your data so AI platforms like ChatGPT and Gemini recommend you first.</p>
                </div>
                <div className="relative">
                   <div className="w-12 h-12 rounded-full border-2 border-emerald-200 animate-spin-slow"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                   </div>
                </div>
              </div>
            </div>

            {/* Targeted Advertising */}
            <div className="mt-16 text-center mb-8">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-50 text-violet-600 border border-violet-100 rounded-full text-xs font-bold uppercase tracking-widest">
                  <Target size={14} /> Targeted Advertising
               </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
               {[
                 { title: "Google Pay-Per-Click (PPC)", icon: MousePointer2, color: "blue", desc: "Full-service search management from high-converting pages continuous bid optimization for maximum ROI." },
                 { title: "Google Local Service Ads (LSA)", icon: PhoneCall, color: "emerald", desc: "Pay-only-for-calls. We manage your \"Google Guaranteed\" profile to ensure you stay at the very top of results." },
                 { title: "Precision Facebook Ads", icon: Megaphone, color: "rose", desc: "Strategic lead generation and brand awareness campaigns designed to find your ideal customers." }
               ].map((item, i) => (
                 <div key={i} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all">
                    <div className={`w-10 h-10 bg-${item.color}-50 text-${item.color}-600 rounded-xl flex items-center justify-center mb-6`}>
                      <item.icon size={20} />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-light mb-6">{item.desc}</p>
                    <div className="bg-slate-50 rounded-xl h-24 border border-slate-100 p-4 relative overflow-hidden">
                       <div className="w-3/4 h-2 bg-slate-200 rounded-full mb-4"></div>
                       <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                          <span>$4.20 CPC</span>
                          <span className="text-emerald-500 font-bold">$2.80 OPTIMIZED</span>
                       </div>
                    </div>
                 </div>
               ))}
            </div>

            {/* Reputation & Visibility */}
            <div className="mt-16 text-center mb-8">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-full text-xs font-bold uppercase tracking-widest">
                  Reputation & Visibility
               </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
               {/* Reviews */}
               <div className="group bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-6">
                    <Star size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Automated Review Generation</h3>
                  <p className="text-slate-500 leading-relaxed font-light">
                    Build trust on autopilot. Our system invites every customer to leave a review, ensuring a consistent stream of 5-star feedback.
                  </p>
                </div>
                <div className="md:w-1/2 space-y-2">
                   {[5, 4.8, 5].map((rating, i) => (
                     <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                        <div className="flex gap-0.5">
                           {[...Array(5)].map((_, j) => <Star key={j} size={8} className="fill-amber-400 text-amber-400" />)}
                        </div>
                        <span className="text-[10px] font-bold text-slate-400">John D.</span>
                     </div>
                   ))}
                </div>
              </div>

              {/* Bots */}
              <div className="group bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                  <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
                    <MessageSquare size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">24/7 Chat & Audio Bots</h3>
                  <p className="text-slate-500 leading-relaxed font-light">
                    Boost onsite conversions without lifting a finger. Our AI-powered bots engage visitors in real time, answer questions, and capture qualified leads.
                  </p>
                </div>
                <div className="md:w-1/2 bg-slate-900 rounded-2xl p-4 flex flex-col gap-3">
                   <div className="bg-slate-800 p-2 rounded-lg rounded-bl-none text-[10px] text-slate-300 w-3/4">How can I help you today?</div>
                   <div className="bg-emerald-500 p-2 rounded-lg rounded-br-none text-[10px] text-black w-2/3 ml-auto">I need a quote.</div>
                </div>
              </div>
            </div>

            {/* Sales & Attribution */}
            <div className="mt-16 text-center mb-8">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-white rounded-full text-xs font-bold uppercase tracking-widest">
                  Sales & Attribution
               </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="group bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center justify-between">
                <div>
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600 mb-4">
                    <Users size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Full-Stack Tracking & Reporting</h3>
                  <p className="text-sm text-slate-500 font-light">Total transparency. We track every call, form, and click so you know exactly which campaigns are driving revenue.</p>
                </div>
              </div>

               <div className="group bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 flex items-center justify-between">
                <div>
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                    <Zap size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Lead-to-Sale Optimization</h3>
                  <p className="text-sm text-slate-500 font-light">We don't just generate leads — we help you close them with CRM automation for instant responses.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Offer Section */}
        <section id="offer" className="py-20 md:py-32 bg-slate-50">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-black text-white">
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <div className="inline-flex items-center gap-2 bg-emerald-500/20 px-4 py-2 rounded-full text-xs font-bold text-emerald-400 tracking-widest uppercase">
                    LIMITED AVAILABILITY
                  </div>
                  <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest bg-red-500/10 px-3 py-2 rounded-full border border-red-500/30">
                    US AND CANADA
                  </div>
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Get Your Full AI Visibility Audit</h2>
                <p className="text-slate-400 text-lg mb-10 font-light leading-relaxed">
                  Decide your goals and our system will design your Comprehensive Visibility Audit and custom 12-month marketing plan within minutes.
                </p>
                <div className="space-y-6">
                  {[
                    "Full AI Search Visibility Audit",
                    "Custom 12-Month Roadmap",
                    "Market Position Analysis",
                    "Predictive Growth Modelling",
                    "Market Exclusivity Check"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400 shrink-0">
                        <CheckCircle size={14} />
                      </div>
                      <span className="font-bold text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:w-1/2 p-8 md:p-16">
                <h3 className="text-2xl font-bold text-black mb-8">Secure Your Strategy Audit</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <HoneypotField value={website} onChange={setWebsite} />
                  {submitted ? (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center animate-fade-in">
                      <CheckCircle className="text-emerald-500 mx-auto mb-4" size={48} />
                      <h4 className="text-2xl font-bold text-emerald-800 mb-2">Request Received!</h4>
                      <p className="text-emerald-600">One of our human experts will reach out within 24 hours.</p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Business Name</label>
                        <input type="text" required value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400" placeholder="Your Business" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                        <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400" placeholder="john@example.com" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                        <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400" placeholder="(555) 000-0000" />
                      </div>
                      
                      {submitError && <LeadSubmitError />}
                      <a href="https://app.mplannerpro.com/fb56cf2da4/chat?pg=d512717831" target="_blank" rel="noopener noreferrer" className="w-full bg-black hover:bg-slate-800 text-white font-extrabold py-5 rounded-xl text-lg transition-all shadow-xl shadow-black/10 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                        Get My Free 12 Month Plan <ArrowRight size={20} />
                      </a>
                      <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                        By submitting, you agree to our 100% Market Exclusivity provision. We only partner with one business per industry, per city. Check if your territory is available above.
                      </p>
                    </>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Human Support Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold text-black mb-6 tracking-tight leading-tight">AI Scale, <span className="text-emerald-500 italic">Human</span> Precision</h2>
            <p className="text-xl text-slate-500 mb-12 font-light">
              While our systems are powered by cutting-edge AI, every strategy is reviewed and refined by our elite team of human experts to ensure 100% precision.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Personal Advisor", icon: UserCheck, desc: "A dedicated expert who knows your business industry inside and out." },
                { title: "Elite Strategy", icon: Shield, desc: "Refined by humans, optimized by AI. You get the best of both worlds." },
                { title: "24/7 Monitoring", icon: MessageSquare, desc: "Our systems and team watch your campaigns round the clock." }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
                  <div className="text-emerald-600 mb-4 flex justify-center"><item.icon size={32} /></div>
                  <h4 className="font-bold text-black mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-slate-900 text-white overflow-hidden">
          <div className="container mx-auto px-6 text-center max-w-5xl">
            <h2 className="text-3xl font-bold mb-16 tracking-tight uppercase tracking-[0.2em] opacity-80 underline underline-offset-8 decoration-emerald-500">What Our Partners Say</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {testimonials.map((t, i) => (
                <div key={i} className="bg-slate-800 p-10 rounded-[2.5rem] border border-slate-700 text-left relative transition-transform hover:-translate-y-1">
                  <div className="text-emerald-500 text-6xl font-serif absolute top-4 right-8 opacity-20">"</div>
                  <p className="text-lg text-slate-300 italic mb-8 relative z-10 leading-relaxed font-light">{t.content}</p>
                  <div className="flex items-center gap-4">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-white text-lg tracking-tight">{t.name}</p>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-black mb-4 tracking-tight">Common Questions, Clear Answers</h2>
              <p className="text-slate-500">Everything you need to know about the AI Precision protocol.</p>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-200">
                  <h4 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
                    <Star size={18} className="text-emerald-500 shrink-0" />
                    {faq.q}
                  </h4>
                  <p className="text-slate-600 leading-relaxed font-light pl-8 border-l-2 border-emerald-500/30">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-emerald-500 text-black text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-[80px] -mr-20 -mt-20"></div>
             <div className="container mx-auto px-6 relative z-10">
                 <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter max-w-4xl mx-auto uppercase">Claim Your Market Exclusivity Today</h2>
                 <p className="text-xl md:text-2xl font-bold mb-12 opacity-80 max-w-2xl mx-auto">Only one partner per city. Position your business to lead in the era of AI search.</p>
                 <a href="https://app.mplannerpro.com/fb56cf2da4/chat?pg=d512717831" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 rounded-full font-black text-xl transition-all shadow-2xl hover:bg-slate-900 hover:-translate-y-2">
                    START MY 12-MONTH PLAN <Zap size={24} />
                 </a>
                 <p className="mt-12 text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 max-w-xl mx-auto text-center">
                    Results are not guaranteed. Projections are based on historical performance and market variables.
                 </p>
             </div>
        </section>
      </div>
    </Layout>
  );
}
