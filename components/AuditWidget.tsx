import React, { useState } from "react";
import { Zap, Scan, Lock, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import HoneypotField from "./HoneypotField";
import LeadSubmitError from "./LeadSubmitError";
import { submitLead } from "../lib/submitLead";

const AuditWidget: React.FC = () => {
  const [status, setStatus] = useState<"idle" | "scanning" | "complete">("idle");
  const [submitError, setSubmitError] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 fields
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [stateProvince, setStateProvince] = useState("");
  const [niche, setNiche] = useState("");

  // Step 2 fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (businessName && city && stateProvince && niche) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && email && phone) {
      setStatus("scanning");
      setSubmitError(false);

      try {
        await submitLead('audit', {
            fullName,
            name: fullName,
            email,
            phone,
            businessName,
            companyName: businessName,
            city,
            state: stateProvince,
            stateProvince,
            niche,
            inputType: 'strategy_audit_webhook',
            inputValue: 'AI Search Audit Request (Interactive Widget)',
            formName: 'Is Your Business Invisible to AI?',
            source: 'Growth AI Page'
        }, website);
        
        // Simulate a scan/submission process for UX
        setTimeout(() => {
          setStatus("complete");
        }, 2000);
      } catch (error) {
        console.error('Error submitting audit request:', error);
        setSubmitError(true);
        setStatus("idle");
      }
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setSubmitError(false);
    setStep(1);
    setBusinessName("");
    setCity("");
    setStateProvince("");
    setNiche("");
    setFullName("");
    setEmail("");
    setPhone("");
    setWebsite("");
  };

  return (
    <div className="relative group w-full max-w-2xl mx-auto">
      {/* Glow Effects */}
      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>

      <div className="relative bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden min-h-[500px] flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-200 backdrop-blur-sm z-20">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          </div>
          <div className="text-xs font-mono text-slate-500 flex items-center gap-2 tracking-widest uppercase">
            <Lock size={10} /> SECURE AUDIT PROTOCOL // V.2.1
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8 md:p-10 flex-grow flex flex-col justify-center relative z-10">
          {status === "idle" && (
            <div className="animate-fade-in space-y-8">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-emerald-600 text-xs font-bold border border-slate-200 shadow-sm mb-2 tracking-widest uppercase backdrop-blur-sm">
                  <Zap size={12} /> FREE AI SEARCH AUDIT
                </div>
                <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                  Is Your Business{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">
                    Invisible to AI?
                  </span>
                </h3>
                <p className="text-slate-600 text-lg max-w-md mx-auto font-light leading-relaxed">
                  Run a real-time diagnostic to see if AI engines recommend your business. Discover exactly how ChatGPT, Gemini, Perplexity, and AI Search rank you against competitors.
                </p>
              </div>

              {step === 1 ? (
                <form
                  onSubmit={handleNext}
                  className="space-y-4 max-w-md mx-auto mt-8 animate-fade-in"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Step 1 of 2</span>
                    <div className="flex gap-1">
                      <div className="w-8 h-1.5 bg-emerald-500 rounded-full"></div>
                      <div className="w-8 h-1.5 bg-slate-200 rounded-full"></div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Business Name
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                      placeholder="Apex Services"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                        placeholder="Austin"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        State/Province
                      </label>
                      <input
                        type="text"
                        required
                        value={stateProvince}
                        onChange={(e) => setStateProvince(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                        placeholder="TX or ON"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Niche / Business Category
                    </label>
                    <input
                      type="text"
                      required
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                      placeholder="e.g. Roofing, Plumbing, Law Firm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-4 rounded-xl shadow-lg transform transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 group mt-6"
                  >
                    Next Step <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 max-w-md mx-auto mt-8 animate-fade-in"
                >
                  <HoneypotField value={website} onChange={setWebsite} />
                  <div className="flex items-center justify-between mb-6">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)}
                      className="text-xs font-bold text-slate-500 hover:text-emerald-600 flex items-center gap-1 transition-colors uppercase tracking-widest"
                    >
                      <ArrowLeft size={14} /> Back
                    </button>
                    <div className="flex gap-1">
                      <div className="w-8 h-1.5 bg-emerald-500 rounded-full"></div>
                      <div className="w-8 h-1.5 bg-emerald-500 rounded-full"></div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 text-black"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  {submitError && <LeadSubmitError />}
                  <button
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-4 rounded-xl shadow-lg shadow-emerald-500/20 transform transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 group mt-6"
                  >
                    <Scan size={20} className="group-hover:animate-pulse" />
                    Get a FREE AI Search Audit
                  </button>
                </form>
              )}
            </div>
          )}

          {status === "scanning" && (
            <div className="text-center space-y-6 animate-fade-in py-12">
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
                <Scan
                  className="absolute inset-0 m-auto text-emerald-500 animate-pulse"
                  size={32}
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Running AI Search Audit...
                </h3>
                <p className="text-slate-500">
                  Querying ChatGPT, Gemini, Perplexity, Claude, and AI Search Engines.
                </p>
              </div>
            </div>
          )}

          {status === "complete" && (
            <div className="text-center space-y-6 animate-fade-in py-12">
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-emerald-500" size={48} />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">
                  Request Received
                </h3>
                <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
                  Our team is compiling your custom AI Search Audit. We will
                  contact you shortly at the phone number provided.
                </p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="mt-8 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-xl transition-all"
              >
                Run Another Audit
              </button>
            </div>
          )}
        </div>

        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none z-0"></div>
      </div>

      {/* Reflection effect at bottom */}
      <div className="absolute -bottom-4 left-4 right-4 h-4 bg-slate-200/50 blur-xl rounded-full"></div>
    </div>
  );
};

export default AuditWidget;
