import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';
import HoneypotField from '../components/HoneypotField';
import LeadSubmitError from '../components/LeadSubmitError';
import { submitLead } from '../lib/submitLead';
import { MAIN_PHONE_DISPLAY, MAIN_PHONE_TEL } from '../data/contact';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    try {
      await submitLead('contact', {
          firstName,
          lastName,
          name: `${firstName} ${lastName}`.trim(),
          email,
          phone,
          message,
          inputValue: message, // keeping for compatibility
          inputType: 'contact_form',
          source: 'Contact Page',
          formName: 'Send us a message'
      }, website);

      setSubmitted(true);
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="bg-slate-50 min-h-screen pt-24 pb-16 md:pb-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-6 tracking-tight">Let's Chat</h1>
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
              Have a question? We’re here to help. Send us a message and we’ll get back to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                  <Phone className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-black mb-2">Support Hotline</h3>
                <p className="text-slate-500 mb-4">Mon-Fri from 9am to 6pm.</p>
                <a href={`tel:${MAIN_PHONE_TEL}`} className="text-lg font-bold text-black hover:text-emerald-600 transition-colors">
                  {MAIN_PHONE_DISPLAY}
                </a>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                  <Mail className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-black mb-2">Email Support</h3>
                <p className="text-slate-500 mb-4">We'll get back to you within 24h.</p>
                <a href="mailto:support@smartlydigitalsolutions.com" className="text-lg font-bold text-black hover:text-emerald-600 transition-colors break-all">
                  support@smartlydigitalsolutions.com
                </a>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                  <MapPin className="text-emerald-600" size={24} />
                </div>
                <h3 className="text-xl font-bold text-black mb-2">Office</h3>
                <p className="text-slate-500">
                  5343 Dundas St W Ste 601 #103<br />
                  Etobicoke, ON M9B 6H8
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2 bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-200 shadow-lg">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-8">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <HoneypotField value={website} onChange={setWebsite} />
                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center animate-fade-in">
                    <CheckCircle className="text-emerald-500 mx-auto mb-4" size={48} />
                    <h3 className="text-2xl font-bold text-emerald-800 mb-2">Message Sent!</h3>
                    <p className="text-emerald-600">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">First Name</label>
                        <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="John" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Last Name</label>
                        <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="Doe" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="john@company.com" />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone Number</label>
                      <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="+1 (555) 000-0000" />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Message</label>
                      <textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                    </div>

                    {submitError && <LeadSubmitError />}
                    <button type="submit" disabled={isSubmitting} className="w-full bg-black hover:bg-slate-800 disabled:bg-slate-600 text-white font-extrabold py-4 rounded-xl text-lg transition-all shadow-lg shadow-black/10 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                      {isSubmitting ? <Loader2 className="animate-spin" size={24} /> : <>Send Message <Send size={18} /></>}
                    </button>
                  </>
                )}
              </form>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-24 md:mt-32 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-black mb-4">Frequently Asked Questions</h2>
              <p className="text-slate-500">Quick answers to common questions about our services.</p>
            </div>
            <div className="space-y-4">
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-3">
                  <MessageSquare className="text-emerald-500" size={20} />
                  How does market exclusivity work?
                </h3>
                <p className="text-slate-600 leading-relaxed ml-8">We only partner with one business per industry in a specific city or geographic radius. Once you sign with us, we will not work with your direct competitors in that area. This ensures our incentives are 100% aligned with your growth.</p>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-3">
                  <MessageSquare className="text-emerald-500" size={20} />
                  Do you require long-term contracts?
                </h3>
                <p className="text-slate-600 leading-relaxed ml-8">No. We require an initial 3-month commitment to properly build and optimize your infrastructure. After that, we operate on a month-to-month basis. We believe in earning your business every single month through measurable ROI.</p>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-black mb-2 flex items-center gap-3">
                  <MessageSquare className="text-emerald-500" size={20} />
                  How quickly can we get started?
                </h3>
                <p className="text-slate-600 leading-relaxed ml-8">After our initial strategy call, if we determine we're a good fit and your territory is available, we can typically have your core Sales OS infrastructure live within 7-10 business days.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
