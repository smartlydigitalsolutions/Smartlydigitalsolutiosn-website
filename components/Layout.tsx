import React, { useState, useEffect } from 'react';
import { Menu, X, Lock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { MAIN_PHONE_DISPLAY, MAIN_PHONE_TEL } from '../data/contact';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-emerald-500/30 flex flex-col overflow-x-hidden">
      {/* Top Urgent Banner */}
      <div className="bg-black text-white text-center py-2.5 px-4 text-[10px] sm:text-xs md:text-sm font-medium flex justify-center items-center gap-2">
            <Lock size={14} className="text-emerald-400 shrink-0" />
            <span className="opacity-90 tracking-wide">Market Exclusivity Active: One Partner Per City. Per Industry.</span>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrollPosition > 20 ? 'bg-white/90 backdrop-blur-md border-slate-200 shadow-sm py-3 md:py-4' : 'bg-white border-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          <Link to="/" aria-label="Smartly Digital Solutions home" className="group scale-90 sm:scale-100 origin-left">
            <Logo />
          </Link>

          <div className="hidden md:flex items-center gap-8 bg-slate-50/80 px-6 py-2 rounded-full border border-slate-100">
            <Link to="/sales-os" className={`text-sm font-semibold transition-colors whitespace-nowrap ${isActive('/sales-os') ? 'text-emerald-600' : 'text-slate-600 hover:text-black'}`}>
                Sales OS
            </Link>
             <Link to="/growth-ai" className={`text-sm font-semibold transition-colors whitespace-nowrap ${isActive('/growth-ai') ? 'text-emerald-600' : 'text-slate-600 hover:text-black'}`}>
                Local Growth AI
            </Link>
            <Link to="/smart-traffic" className={`text-sm font-semibold transition-colors whitespace-nowrap ${isActive('/smart-traffic') ? 'text-emerald-600' : 'text-slate-600 hover:text-black'}`}>
                Smart Traffic
            </Link>
            <Link to="/free-marketing-plan" className={`text-sm font-semibold transition-colors whitespace-nowrap ${isActive('/free-marketing-plan') ? 'text-emerald-600' : 'text-slate-600 hover:text-black'}`}>
                Free Marketing Plan
            </Link>
            <Link to="/blog" className={`text-sm font-semibold transition-colors whitespace-nowrap ${isActive('/blog') || location.pathname.startsWith('/blog/') ? 'text-emerald-600' : 'text-slate-600 hover:text-black'}`}>
                Blog
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${MAIN_PHONE_TEL}`} className="text-sm font-semibold text-slate-600 hover:text-black transition-colors whitespace-nowrap shrink-0">
              {MAIN_PHONE_DISPLAY}
            </a>
            <Link to="/#demo" className="text-sm font-semibold text-slate-600 hover:text-black transition-colors whitespace-nowrap">Live Demo</Link>
            <Link to="/smart-traffic#reserve" className="bg-black hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5 whitespace-nowrap">
              Dominate My City
            </Link>
          </div>

          <button type="button" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} className="md:hidden text-black p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 absolute w-full px-6 py-6 shadow-2xl flex flex-col gap-4 animate-fade-in-down">
             <Link to="/sales-os" onClick={() => setIsMenuOpen(false)} className={`py-3 border-b border-slate-50 text-lg ${isActive('/sales-os') ? 'text-emerald-600 font-bold' : 'text-slate-600 font-medium'}`}>Sales OS</Link>
             <Link to="/growth-ai" onClick={() => setIsMenuOpen(false)} className={`py-3 border-b border-slate-50 text-lg ${isActive('/growth-ai') ? 'text-emerald-600 font-bold' : 'text-slate-600 font-medium'}`}>Local Growth AI</Link>
            <Link to="/smart-traffic" onClick={() => setIsMenuOpen(false)} className={`py-3 border-b border-slate-50 text-lg ${isActive('/smart-traffic') ? 'text-emerald-600 font-bold' : 'text-slate-600 font-medium'}`}>Smart Traffic</Link>
            <Link to="/free-marketing-plan" onClick={() => setIsMenuOpen(false)} className={`py-3 border-b border-slate-50 text-lg ${isActive('/free-marketing-plan') ? 'text-emerald-600 font-bold' : 'text-slate-600 font-medium'}`}>Free Marketing Plan</Link>
            <Link to="/blog" onClick={() => setIsMenuOpen(false)} className={`py-3 border-b border-slate-50 text-lg ${isActive('/blog') || location.pathname.startsWith('/blog/') ? 'text-emerald-600 font-bold' : 'text-slate-600 font-medium'}`}>Blog</Link>
            <a href={`tel:${MAIN_PHONE_TEL}`} onClick={() => setIsMenuOpen(false)} className="block py-3 text-lg text-slate-600 font-medium">
              {MAIN_PHONE_DISPLAY}
            </a>
            <Link to="/#demo" onClick={() => setIsMenuOpen(false)} className="block py-3 text-lg text-slate-600 font-medium">Live Demo</Link>
            <Link to="/smart-traffic#reserve" onClick={() => setIsMenuOpen(false)} className="w-full bg-black text-white py-4 rounded-xl font-bold mt-2 shadow-lg shadow-black/10 text-center block">
              Dominate My City
            </Link>
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black text-slate-400 py-12 md:py-16 border-t border-slate-900 mt-auto">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                <div>
                    <div className="mb-4">
                        <Logo color="white" />
                    </div>
                    <p className="text-sm max-w-xs text-slate-500 leading-relaxed">The operating system for local business growth. AI-powered infrastructure for the modern era.</p>
                    <a href={`tel:${MAIN_PHONE_TEL}`} className="mt-4 inline-block text-sm font-medium text-slate-400 hover:text-white transition-colors">
                      {MAIN_PHONE_DISPLAY}
                    </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium">
                    <Link to="/sales-os" className="hover:text-white transition-colors">Sales OS</Link>
                    <Link to="/growth-ai" className="hover:text-white transition-colors">Growth AI</Link>
                    <Link to="/smart-traffic" className="hover:text-white transition-colors">Smart Traffic</Link>
                    <Link to="/free-marketing-plan" className="hover:text-white transition-colors">Free Marketing Plan</Link>
                    <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
                    <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
                    <Link to="/#demo" className="hover:text-white transition-colors">Live Demo</Link>
                </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-slate-800/50 text-xs text-slate-600">
                <div className="flex flex-wrap justify-center gap-6">
                    <Link to="/terms-of-use" className="hover:text-white transition-colors">Terms of Use</Link>
                    <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link to="/disclaimer" className="hover:text-white transition-colors">Disclaimer</Link>
                </div>
                <div className="text-center md:text-right">
                    &copy; {new Date().getFullYear()} Smartly Digital. All rights reserved.
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
