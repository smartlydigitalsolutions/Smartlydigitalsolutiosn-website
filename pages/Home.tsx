import React, { useState, useEffect } from 'react';
import { Phone, CheckCircle, Search, MapPin, Zap, Target, MessageSquare, ChevronDown, ArrowRight, Sparkles, BarChart3, Users, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Layout from '../components/Layout';
import HoneypotField from '../components/HoneypotField';
import LeadSubmitError from '../components/LeadSubmitError';
import { submitLead } from '../lib/submitLead';
import { MAIN_PHONE_DISPLAY, MAIN_PHONE_TEL } from '../data/contact';

const searchTerms = [
  "Sustainable Growth",
  "Roofing Contractors",
  "Plumbing Companies",
  "Law Firms",
  "HVAC Businesses",
  "Dental Practices",
  "Mortgage Brokers",
  "Life Insurance Brokers"
];

function Home() {
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoError, setDemoError] = useState(false);
  const [strategySubmitted, setStrategySubmitted] = useState(false);
  const [strategyError, setStrategyError] = useState(false);
  const [strategyStep, setStrategyStep] = useState<1 | 2>(1);
  const [termIndex, setTermIndex] = useState(0);

  // Form state
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [stateProvince, setStateProvince] = useState("");
  const [niche, setNiche] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTermIndex((prev) => (prev + 1) % searchTerms.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const [isSubmittingDemo, setIsSubmittingDemo] = useState(false);
  const [isSubmittingStrategy, setIsSubmittingStrategy] = useState(false);

  const [demoFullName, setDemoFullName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoType, setDemoType] = useState("Voice Call");
  const [demoWebsite, setDemoWebsite] = useState("");
  const [strategyWebsite, setStrategyWebsite] = useState("");

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingDemo(true);
    setDemoError(false);
    
    try {
      await submitLead('demo', {
          name: demoFullName,
          fullName: demoFullName,
          email: demoEmail,
          phone: demoPhone,
          demoType: demoType,
          inputType: 'demo_request',
          inputValue: demoType,
          source: 'Home Page - Live Demo Widget',
          formName: 'Or Test SMS & Web Chat'
      }, demoWebsite);

      setDemoSubmitted(true);
      setDemoFullName("");
      setDemoEmail("");
      setDemoPhone("");
      setTimeout(() => setDemoSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting demo request:', error);
      setDemoError(true);
    } finally {
      setIsSubmittingDemo(false);
    }
  };

  const handleStrategySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (strategyStep === 1) {
      if (businessName && city && stateProvince && niche) {
        setStrategyStep(2);
      }
    } else {
      if (fullName && email && phone) {
        setIsSubmittingStrategy(true);
        setStrategyError(false);
        try {
          await submitLead('audit', {
              name: fullName,
              fullName,
              email,
              phone,
              companyName: businessName,
              businessName,
              city,
              state: stateProvince,
              stateProvince,
              niche,
              inputType: 'strategy_audit',
              inputValue: 'AI Search Audit Request',
              source: 'Home Page - Landing Section',
              formName: 'Is Your Business Invisible to AI?'
          }, strategyWebsite);
          
          setStrategySubmitted(true);
          setTimeout(() => {
            setStrategySubmitted(false);
            setStrategyStep(1);
            setBusinessName("");
            setCity("");
            setStateProvince("");
            setNiche("");
            setFullName("");
            setEmail("");
            setPhone("");
          }, 5000);
        } catch (error) {
          console.error('Error submitting strategy audit:', error);
          setStrategyError(true);
        } finally {
          setIsSubmittingStrategy(false);
        }
      }
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-20 pb-12 lg:pt-32 lg:pb-40 bg-black text-white">
        {/* Background effects */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] md:h-[500px] bg-emerald-500/20 blur-[60px] md:blur-[120px] rounded-full pointer-events-none"
        ></motion.div>
        
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-5xl relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] sm:text-xs md:text-sm font-medium text-slate-300 mb-6 md:mb-10 backdrop-blur-sm"
            >
                <Sparkles className="text-emerald-400" size={16} />
                <span>The Operating System for Local Business Growth</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] mb-6 md:mb-8 tracking-tighter"
            >
                AI Infrastructure for <br/>
                <div className="h-[1.4em] md:h-[1.2em] relative overflow-hidden mt-2 flex justify-center items-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={termIndex}
                      initial={{ y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -40, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 text-2xl sm:text-5xl md:text-7xl lg:text-8xl whitespace-normal md:whitespace-nowrap px-4"
                    >
                      {searchTerms[termIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg md:text-2xl text-slate-400 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed font-light text-balance"
            >
                We don't just run campaigns. We build the system that makes your business visible, responsive, and dominant in your local market.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row justify-center flex-wrap gap-4 mb-8"
            >
                 <Link to="/smart-traffic#reserve" className="bg-emerald-500 hover:bg-emerald-400 text-black text-lg px-8 py-4 rounded-full font-extrabold transition-all hover:-translate-y-1 flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg shadow-emerald-500/20">
                    Dominate My City & Get Custom Plan <ArrowRight size={20} />
                 </Link>
                 <Link to="/growth-ai" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-lg px-8 py-4 rounded-full font-bold transition-all hover:-translate-y-1 flex items-center justify-center gap-2 w-full sm:w-auto backdrop-blur-sm">
                    Explore Our Systems
                 </Link>
            </motion.div>
        </div>
      </header>

      {/* As Seen On */}
      <section className="py-16 border-b border-slate-200 bg-white">
        <div className="container mx-auto px-6 max-w-5xl text-center">
            <div className="flex items-center justify-center gap-6 mb-12">
                <div className="h-px bg-slate-200 flex-1 max-w-[120px]"></div>
                <h2 className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em]">As Seen On</h2>
                <div className="h-px bg-slate-200 flex-1 max-w-[120px]"></div>
            </div>
            
            <div className="flex flex-wrap justify-center items-center gap-x-12 md:gap-x-16 gap-y-10 mb-10 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
                <a href="https://markets.businessinsider.com/news/stocks/smartly-digital-solutions-launches-ai-leadflow-for-broker-appointment-setting-1035243223" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/1/11/Business_Insider_Logo.svg" alt="Business Insider" className="h-6 md:h-8 object-contain" referrerPolicy="no-referrer" />
                </a>
                <a href="https://www.usatoday.com/press-release/story/16212/ai-lead-generation-for-brokers-how-to-win-new-clients-with-instant-follow-up/" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center gap-1.5">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-blue-500"></div>
                    <span className="text-xl md:text-2xl font-black text-slate-800 tracking-tighter">USA TODAY</span>
                </a>
                <a href="https://apnews.com/press-release/marketersmedia/smartly-digital-solutions-launches-ai-leadflow-for-broker-appointment-setting-28c6f833311d91af123e000561ca9db1" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/0c/Associated_Press_logo_2012.svg" alt="AP" className="h-8 md:h-10 object-contain" referrerPolicy="no-referrer" />
                </a>
                <a href="https://www.benzinga.com/pressreleases/25/10/48003768/smartly-digital-solutions-launches-ai-leadflow-for-broker-appointment-setting" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center">
                    <span className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight">BENZINGA</span>
                </a>
                <a href="https://www.barchart.com/story/news/35164048/smartly-digital-solutions-launches-ai-leadflow-for-broker-appointment-setting" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform flex items-center">
                    <span className="text-2xl md:text-3xl font-black text-slate-800 tracking-tighter">barchart</span>
                </a>
            </div>
            
            <p className="text-sm font-medium text-slate-500 tracking-[0.15em] uppercase">And 300+ Sites</p>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-12 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center mb-10 md:mb-16">
                <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight mb-4 text-balance">Everything you need to scale</h2>
                <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto text-balance">A complete ecosystem designed to capture, convert, and retain local customers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {/* Large Card */}
                <div className="md:col-span-2 bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-black rounded-xl flex items-center justify-center mb-6">
                            <Zap className="text-emerald-400" size={24} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-black mb-4">Lightning Fast Sales OS</h3>
                        <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-md mb-8">
                            Never miss a lead again. Our AI-powered Sales OS responds to inquiries instantly via SMS, Web Chat, and Voice, booking appointments while you sleep.
                        </p>
                        <Link to="/sales-os" className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 text-sm">
                            Explore Sales OS <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Small Card 1 */}
                <div className="bg-black text-white rounded-3xl p-6 md:p-10 relative overflow-hidden group">
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl -mr-10 -mb-10 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
                            <BarChart3 className="text-emerald-400" size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Smart Traffic</h3>
                        <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-8">
                            Dominate local search intent. We capture high-intent customers exactly when they are looking for your services.
                        </p>
                        <Link to="/smart-traffic" className="inline-flex items-center gap-2 text-emerald-400 font-bold hover:text-emerald-300 text-xs md:text-sm">
                            Learn More <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                {/* Small Card 2 */}
                <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                        <Shield className="text-emerald-600" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-black mb-4">Market Exclusivity</h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                        We only partner with one business per industry per city. When you win, we win. Your competitors are locked out.
                    </p>
                </div>

                {/* Large Card 2 */}
                <div className="md:col-span-2 bg-emerald-600 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-black/20 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
                            <Users className="text-white" size={24} />
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-4 text-balance">Local Growth AI</h3>
                        <p className="text-emerald-50 text-sm md:text-base leading-relaxed max-w-md mb-8">
                            The complete package. Combine Smart Traffic, Sales OS, and advanced reputation management into one unstoppable growth engine.
                        </p>
                        <Link to="/growth-ai" className="inline-flex items-center gap-2 text-white font-bold hover:text-emerald-100 text-sm">
                            View Full System <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Live Demo Section - Shared */}
      <section id="demo" className="py-16 md:py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-bold text-sm mb-6">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> Live Interactive Demo
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-black tracking-tight">Have You Talked to Our AI Yet?</h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed">
                Experience the instant response engine that powers both our Sales OS and Local Growth AI systems. It's fast, natural, and never sleeps.
              </p>
              
              <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-200 mb-8 inline-block w-full max-w-md">
                 <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-emerald-400 shadow-lg shrink-0">
                        <Phone size={28} />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Call for Demo</p>
                        <a href={`tel:${MAIN_PHONE_TEL}`} className="text-2xl md:text-3xl font-black text-black tracking-tight hover:text-emerald-600 transition-colors">
                          {MAIN_PHONE_DISPLAY}
                        </a>
                    </div>
                 </div>
                 <p className="mt-6 text-slate-600 text-sm bg-white p-4 rounded-xl border border-slate-100">
                    Take just 1 minute to call this number and speak with our advanced AI voice agent right now.
                 </p>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="bg-black rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden text-white">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                  <form onSubmit={handleDemoSubmit} className="relative z-10 space-y-5">
                      <HoneypotField value={demoWebsite} onChange={setDemoWebsite} />
                      <h3 className="text-2xl font-bold mb-8">Or Test SMS & Web Chat</h3>

                      {demoSubmitted ? (
                        <div className="bg-emerald-500/20 border border-emerald-500/50 rounded-xl p-6 text-center animate-fade-in">
                          <CheckCircle className="text-emerald-400 mx-auto mb-3" size={32} />
                          <h4 className="text-emerald-400 font-bold text-lg mb-1">Demo Initiated!</h4>
                          <p className="text-emerald-100/70 text-sm">Check your phone/email shortly.</p>
                        </div>
                      ) : (
                        <>
                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                              <input type="text" required value={demoFullName} onChange={(e) => setDemoFullName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-white placeholder:text-slate-600 transition-all" placeholder="John Doe" />
                          </div>

                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                              <input type="email" required value={demoEmail} onChange={(e) => setDemoEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-white placeholder:text-slate-600 transition-all" placeholder="john@company.com" />
                          </div>

                          <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Phone Number</label>
                              <input type="tel" required value={demoPhone} onChange={(e) => setDemoPhone(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none text-white placeholder:text-slate-600 transition-all" placeholder="(555) 123-4567" />
                          </div>

                          <div className="pt-4">
                              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Choose Demo Type</label>
                              <div className="grid grid-cols-2 gap-4">
                                  <label className="cursor-pointer group">
                                      <input type="radio" name="demoType" value="Voice Call" checked={demoType === 'Voice Call'} onChange={(e) => setDemoType(e.target.value)} className="peer sr-only" />
                                      <div className="border border-white/10 peer-checked:border-emerald-500 peer-checked:bg-emerald-500/10 rounded-xl p-4 flex flex-col items-center gap-3 transition-all group-hover:bg-white/5">
                                          <Phone size={24} className="text-slate-500 peer-checked:text-emerald-400" />
                                          <span className="text-sm font-bold text-slate-400 peer-checked:text-emerald-400">Voice Call</span>
                                      </div>
                                  </label>
                                  <label className="cursor-pointer group">
                                      <input type="radio" name="demoType" value="SMS Chat" checked={demoType === 'SMS Chat'} onChange={(e) => setDemoType(e.target.value)} className="peer sr-only" />
                                      <div className="border border-white/10 peer-checked:border-blue-500 peer-checked:bg-blue-500/10 rounded-xl p-4 flex flex-col items-center gap-3 transition-all group-hover:bg-white/5">
                                          <MessageSquare size={24} className="text-slate-500 peer-checked:text-blue-400" />
                                          <span className="text-sm font-bold text-slate-400 peer-checked:text-blue-400">SMS Chat</span>
                                      </div>
                                  </label>
                              </div>
                          </div>

                          {demoError && <LeadSubmitError dark />}
                          <button type="submit" disabled={isSubmittingDemo} className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-600 text-black font-extrabold py-4 rounded-xl mt-4 transition-all flex items-center justify-center gap-2">
                              {isSubmittingDemo ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <> <Zap size={20} /> Initiate Live Demo </>}
                          </button>
                        </>
                      )}
                  </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA / Contact Form */}
      <section id="contact" className="py-16 md:py-24 bg-black text-white border-t border-white/10">
        <div className="container mx-auto px-6 max-w-5xl text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">Is Your Business Invisible to AI?</h2>
            <p className="text-lg md:text-xl text-slate-400 mb-12 md:mb-16 max-w-2xl mx-auto font-light">
                Find out exactly where you stand against competitors in AI search engines like ChatGPT, Gemini, and Perplexity.
            </p>
            
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl text-black text-left">
                <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div>
                         <h3 className="text-3xl font-extrabold mb-3 tracking-tight">Get Your Free AI Search Audit</h3>
                         <p className="text-slate-500 mb-8">Discover exactly how visible your business is to AI recommendation engines.</p>
                         
                         <form onSubmit={handleStrategySubmit} className="space-y-5">
                            <HoneypotField value={strategyWebsite} onChange={setStrategyWebsite} />
                            {strategySubmitted ? (
                                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center animate-fade-in">
                                  <CheckCircle className="text-emerald-500 mx-auto mb-3" size={32} />
                                  <h4 className="text-emerald-700 font-bold text-lg mb-1">Audit Requested!</h4>
                                  <p className="text-emerald-600/80 text-sm">We will run your AI Search Audit and be in touch shortly.</p>
                                </div>
                            ) : (
                                <>
                                    {strategyStep === 1 ? (
                                        <div className="space-y-5 animate-fade-in">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Step 1 of 2</span>
                                                <div className="flex gap-1">
                                                    <div className="w-8 h-1.5 bg-emerald-500 rounded-full"></div>
                                                    <div className="w-8 h-1.5 bg-slate-200 rounded-full"></div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Business Name</label>
                                                <input type="text" required value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Your Business" />
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">City</label>
                                                    <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="City" />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">State/Province</label>
                                                    <input type="text" required value={stateProvince} onChange={(e) => setStateProvince(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="State or province" />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Niche / Business Category</label>
                                                <input type="text" required value={niche} onChange={(e) => setNiche(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="e.g. Roofing, Plumbing" />
                                            </div>

                                            <button type="submit" className="w-full bg-black hover:bg-slate-800 text-white font-extrabold py-4 rounded-xl text-lg transition-all mt-6 shadow-lg shadow-black/10 hover:-translate-y-0.5 flex items-center justify-center gap-2 group">
                                                Next Step <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="space-y-5 animate-fade-in">
                                            <div className="flex items-center justify-between mb-4">
                                                <button type="button" onClick={() => setStrategyStep(1)} className="text-xs font-bold text-slate-500 hover:text-emerald-600 flex items-center gap-1 transition-colors uppercase tracking-widest">
                                                    &larr; Back
                                                </button>
                                                <div className="flex gap-1">
                                                    <div className="w-8 h-1.5 bg-emerald-500 rounded-full"></div>
                                                    <div className="w-8 h-1.5 bg-emerald-500 rounded-full"></div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                                                <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="John Doe" />
                                            </div>
                                            
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                                                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="john@agency.com" />
                                            </div>
                                            
                                            <div>
                                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                                                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="(555) 123-4567" />
                                            </div>

                                            {strategyError && <LeadSubmitError />}
                                            <button type="submit" disabled={isSubmittingStrategy} className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-600 text-black font-extrabold py-4 rounded-xl text-lg transition-all mt-6 shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 flex items-center justify-center gap-2 group">
                                                {isSubmittingStrategy ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : <> <Zap size={20} className="group-hover:animate-pulse" /> Run a Free AI Search Audit </>}
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                         </form>
                    </div>
                    
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 h-full flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                                <Shield className="text-emerald-600" size={24} />
                            </div>
                            <h4 className="text-2xl font-bold text-black mb-6 tracking-tight">Partner Requirements</h4>
                            <div className="space-y-6 mb-8">
                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-1 rounded-full shadow-sm mt-0.5">
                                        <CheckCircle className="text-emerald-500" size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-black block mb-1">Established Business</span>
                                        <p className="text-sm text-slate-500 leading-relaxed">Proven service with operational capacity to handle new volume.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-1 rounded-full shadow-sm mt-0.5">
                                        <CheckCircle className="text-emerald-500" size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-black block mb-1">High-Value Service</span>
                                        <p className="text-sm text-slate-500 leading-relaxed">Average customer value justifies premium infrastructure investment.</p>
                                    </div>
                                </div>
                                 <div className="flex items-start gap-4">
                                    <div className="bg-white p-1 rounded-full shadow-sm mt-0.5">
                                        <CheckCircle className="text-emerald-500" size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-black block mb-1">Growth Mindset</span>
                                        <p className="text-sm text-slate-500 leading-relaxed">Looking for sustainable systems, not short-term fixes or leads.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Testimonial Injection */}
                            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative">
                                <div className="text-emerald-500 text-4xl font-serif absolute top-4 right-4 opacity-20">"</div>
                                <p className="text-sm text-slate-600 italic mb-4 relative z-10">"Since implementing the Local Growth AI, we've had to hire two new crews just to keep up with the demand. The system literally pays for itself in the first week of every month."</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Client" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-black">Michael T.</p>
                                        <p className="text-xs text-slate-500">Business Owner</p>
                                    </div>
                                </div>
                            </div>

                             <div className="mt-8 pt-6 border-t border-slate-200">
                                 <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                    <strong className="text-black">Note:</strong> We strictly enforce market exclusivity for Growth AI partners. Availability is checked during the call.
                                 </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </Layout>
  );
}

export default Home;
