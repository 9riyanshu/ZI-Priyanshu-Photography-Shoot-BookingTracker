import React, { useState } from 'react';
import { Facebook, Instagram, Send, MapPin, Clock, Loader2, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
      // Reset after a few seconds
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto pb-20 animate-fadeIn">
      {/* Decorative background gradient */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-[600px] bg-gradient-to-bl from-[#16B296]/10 to-transparent pointer-events-none -z-10 rounded-bl-[100px]" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start pt-8">
        
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col relative">
          
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-8 bg-[#16B296]"></div>
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#16B296] uppercase">Support</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-display font-medium text-slate-900 dark:text-white leading-[1.1] mb-2 tracking-tight">
              Let's align<br />your<br />
              <span className="italic text-[#16B296]">workflow.</span>
            </h1>
          </div>

          <div className="bg-[#eef2f1] dark:bg-[#131d35] rounded-3xl p-8 mb-6 relative overflow-hidden">
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-1">General Inquiries</h3>
              <a href="mailto:hello@shootflow.sg" className="text-xl font-medium text-[#16B296] hover:underline">hello@shootflow.sg</a>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-2">Headquarters</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                111 Somerset Road,<br />
                #08-01, TripleOne Somerset,<br />
                Singapore 238164
              </p>
              
              <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 font-medium bg-[#e4e9e7] dark:bg-slate-800/50 w-fit px-2.5 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-[#16B296]"></div>
                SGT (UTC+8) 09:00 - 18:00
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-[#e4e9e7] dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#16B296] hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#e4e9e7] dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#16B296] hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="h-48 rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 relative">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800&h=400" 
              alt="Map of Singapore" 
              className="w-full h-full object-cover opacity-60 dark:opacity-40 grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-100/50 dark:from-[#070b14]/50 to-transparent"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-lg">
               <div className="w-3 h-3 bg-[#16B296] rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-7">
          
          <div className="mb-10 lg:pl-10">
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-md mb-6">
              Whether you're scaling a multi-room studio or optimizing freelance logistics, our Singapore-based technical team is ready to assist.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop" alt="Team member" className="w-8 h-8 rounded-full border-2 border-white dark:border-[#070b14] object-cover" />
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" alt="Team member" className="w-8 h-8 rounded-full border-2 border-white dark:border-[#070b14] object-cover" />
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop" alt="Team member" className="w-8 h-8 rounded-full border-2 border-white dark:border-[#070b14] object-cover" />
              </div>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Reply time: &lt; 2 hours
              </span>
            </div>
          </div>

          <div className="bg-white dark:bg-[#131d35] rounded-3xl p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 lg:ml-10 relative">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Jane Doe"
                    className="w-full bg-[#eef2f1] dark:bg-slate-900/50 border border-transparent dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16B296] focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-800 dark:text-white placeholder-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Work Email</label>
                  <input 
                    type="email" 
                    placeholder="jane@studio.com"
                    className="w-full bg-[#eef2f1] dark:bg-slate-900/50 border border-transparent dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16B296] focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-800 dark:text-white placeholder-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Subject</label>
                <div className="relative">
                  <select className="w-full bg-[#eef2f1] dark:bg-slate-900/50 border border-transparent dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16B296] focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-800 dark:text-white appearance-none cursor-pointer">
                    <option>Request a Demo</option>
                    <option>Technical Support</option>
                    <option>Billing Inquiry</option>
                    <option>Partnership</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">Message</label>
                <textarea 
                  rows={5}
                  placeholder="How can we help optimize your studio operations?"
                  className="w-full bg-[#eef2f1] dark:bg-slate-900/50 border border-transparent dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16B296] focus:bg-white dark:focus:bg-slate-900 transition-all text-slate-800 dark:text-white placeholder-slate-400 resize-none"
                ></textarea>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 max-w-[240px] leading-relaxed">
                  By submitting, you agree to our privacy policy regarding data collection.
                </p>
                
                <button 
                  type="submit"
                  disabled={formStatus !== 'idle'}
                  className={`w-full md:w-auto px-8 py-3.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                    formStatus === 'success' 
                      ? 'bg-emerald-600 text-white' 
                      : formStatus === 'submitting'
                      ? 'bg-slate-400 dark:bg-slate-600 text-white cursor-not-allowed'
                      : 'bg-[#0a4c3a] dark:bg-[#16B296] hover:bg-[#083a2d] dark:hover:bg-[#12967e] text-white'
                  }`}
                >
                  {formStatus === 'idle' && (
                    <>
                      Send Transmission
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                  {formStatus === 'submitting' && (
                    <>
                      Transmitting...
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    </>
                  )}
                  {formStatus === 'success' && (
                    <>
                      Transmission Sent
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};
