import React, { useState } from 'react';
import { Logo } from './Logo';
import { LegalPage } from './legal/LegalPage';
import { ThemeToggle } from './ThemeToggle';
import visionBg from '../assets/images/bright_vision_bg_1786431232884.jpg';
import workflowBg from '../assets/images/bright_workflow_bg_1786431248525.jpg';
import capabilitiesBg from '../assets/images/bright_capabilities_bg_1786431266449.jpg';
import ctaBg from '../assets/images/bright_studio_cta_bg_1786431110219.jpg';
import {
  Eye,
  Route,
  CalendarCheck,
  Camera,
  Send,
  Workflow,
  Handshake,
  Kanban,
  Lock,
  ArrowRight,
  Check,
  Sparkles,
  X
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'mission-vision' | 'how-it-works' | 'capabilities'>('home');
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  if (legalTab) {
    return (
      <LegalPage
        initialTab={legalTab}
        onBack={() => setLegalTab(null)}
        onGetStarted={onGetStarted}
      />
    );
  }

  const scrollToSection = (id: string, tab: 'home' | 'mission-vision' | 'how-it-works' | 'capabilities') => {
    setActiveTab(tab);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#f8faf9] font-[#Montserrat,sans-serif] text-[#0f172a] antialiased min-h-screen flex flex-col selection:bg-[#16b296] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0] z-50 transition-all duration-300">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
          <div className="flex items-center gap-12">
            <button 
              onClick={() => scrollToSection('hero', 'home')}
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <Logo size="lg" />
            </button>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-1.5 p-1 rounded-2xl border shadow-sm backdrop-blur-xs navbar-option-wrapper">
            <button
              onClick={() => scrollToSection('hero', 'home')}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTab === 'home'
                  ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                  : 'border-transparent nav-item-inactive'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('mission-vision', 'mission-vision')}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTab === 'mission-vision'
                  ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                  : 'border-transparent nav-item-inactive'
              }`}
            >
              Mission & Vision
            </button>
            <button
              onClick={() => scrollToSection('how-it-works', 'how-it-works')}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTab === 'how-it-works'
                  ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                  : 'border-transparent nav-item-inactive'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('capabilities', 'capabilities')}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeTab === 'capabilities'
                  ? 'bg-[#16b296] text-white border-[#16b296] shadow-2xs'
                  : 'border-transparent nav-item-inactive'
              }`}
            >
              Capabilities
            </button>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <ThemeToggle />
            <button
              onClick={onGetStarted}
              className="font-semibold text-sm text-[#475569] hover:text-[#0f172a] px-4 py-2 transition-colors rounded-md"
            >
              Sign In
            </button>
            <button
              onClick={onGetStarted}
              className="font-semibold text-sm bg-[#16b296] text-white px-5 py-2.5 rounded-lg hover:bg-[#006b59] transition-all shadow-xs hover:shadow-md active:scale-95"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 flex-1">
        {/* Hero Section */}
        <section id="hero" className="relative w-full min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-white pb-24 border-b border-[#e2e8f0]">
          <div className="absolute inset-0 bg-gradient-to-b from-[#16b296]/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#f8faf9] border border-[#e2e8f0] text-xs font-bold uppercase tracking-widest text-[#475569]">
              <Sparkles className="w-4 h-4 text-[#16b296]" />
              The Ultimate Studio Management Platform
            </div>

            <h1 className="font-black text-4xl sm:text-6xl md:text-7xl text-[#0f172a] leading-tight mb-8 tracking-tighter">
              Elevate your studio with <br />
              <span className="text-[#16b296]">Zimozi ShootFlow</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#475569] max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              From booking to delivery, all in one seamless workflow. Meticulously crafted for professional visual storytellers to scale their business with ease.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="bg-[#16b296] text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-[#006b59] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group active:scale-98 cursor-pointer"
              >
                Start Your Flow
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Hero Image Preview */}
          <div className="w-full max-w-[1024px] mx-auto px-6 mt-16 relative z-10">
            <div className="bg-white p-3 rounded-2xl border border-[#e2e8f0] shadow-2xl relative overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy_wNKLPTDnfp-yIe_vcwKgSz6bnjdK4dGYZSwrR1ORX0WRfU6ezUW8qBNnebrXkwOgtlkivR9gQ7mETubDvSyiXh9XVfHIHWxWqg3Kr8rvp5Bh5EnV3Aefjbc3RD-vwVL11KiPPu8Ru6EAPUf7TGxZBZRHn1qOrdF1CiqayDuK2YhV712sqxueNV0QOBcIJ2TOkoyF6PlcEaM736b-AaufKEnMKP_LlWLNtaTVeowB0ILPxK6w0LjhA"
                alt="Modern Photography Studio Dashboard"
                className="w-full h-auto aspect-[16/9] object-cover rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section id="mission-vision" className="relative py-24 px-6 lg:px-8 bg-[#eef7f5] border-b border-[#e2e8f0] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 transform scale-105"
            style={{ backgroundImage: `url(${visionBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f0f8f6]/85 via-[#e8f5f2]/70 to-[#f0f8f6]/85 backdrop-blur-3xs" />
          
          <div className="relative z-10 max-w-[1024px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl border border-slate-200/80 shadow-lg hover:shadow-2xl hover:border-[#16b296]/40 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-[#16b296]/10 border border-[#16b296]/20 shadow-2xs flex items-center justify-center mb-8 text-[#16b296] group-hover:scale-110 transition-transform">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-2xl text-[#0f172a] mb-4 tracking-tight">Our Vision</h3>
              <p className="text-[#475569] leading-relaxed font-medium">
                To empower visual storytellers by streamlining the business of photography, transforming chaotic operations into predictable, scalable success.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-white/90 backdrop-blur-md p-10 rounded-3xl border border-slate-200/80 shadow-lg hover:shadow-2xl hover:border-[#16b296]/40 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-[#16b296]/10 border border-[#16b296]/20 shadow-2xs flex items-center justify-center mb-8 text-[#16b296] group-hover:scale-110 transition-transform">
                <Route className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-2xl text-[#0f172a] mb-4 tracking-tight">Our Mission</h3>
              <p className="text-[#475569] leading-relaxed font-medium">
                Providing a seamless workflow that bridges the gap between client booking and final delivery, ensuring reliability at every touchpoint.
              </p>
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" className="relative py-28 px-6 lg:px-8 bg-[#f8fbfb] border-b border-[#e2e8f0] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 transform scale-105"
            style={{ backgroundImage: `url(${workflowBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-[#f2f9f8]/75 to-white/90 backdrop-blur-3xs" />

          <div className="relative z-10 max-w-3xl mx-auto text-center mb-20">
            <span className="font-bold text-xs text-[#16b296] uppercase tracking-widest block mb-3">How It Works</span>
            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] tracking-tight">
              From Booking to Delivery
            </h2>
          </div>

          <div className="max-w-[1024px] mx-auto relative z-10">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#16b296]/30 -translate-y-1/2 z-0" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {/* Step 1 */}
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 text-center shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
                <div className="w-16 h-16 rounded-full bg-[#16b296] text-white flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-white">
                  <CalendarCheck className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-xl text-[#0f172a] mb-3">1. Effortless Booking</h4>
                <p className="text-[#475569] text-sm leading-relaxed font-medium">
                  Clients can easily view availability and book sessions through branded online portals.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 text-center shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
                <div className="w-16 h-16 rounded-full bg-[#16b296] text-white flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-white">
                  <Camera className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-xl text-[#0f172a] mb-3">2. Shoot & Manage</h4>
                <p className="text-[#475569] text-sm leading-relaxed font-medium">
                  Track progress with visual pipelines, handle contracts, and manage invoices in one place.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 text-center shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all">
                <div className="w-16 h-16 rounded-full bg-[#16b296] text-white flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-white">
                  <Send className="w-7 h-7" />
                </div>
                <h4 className="font-bold text-xl text-[#0f172a] mb-3">3. Secure Delivery</h4>
                <p className="text-[#475569] text-sm leading-relaxed font-medium">
                  Share high-resolution galleries securely with controlled access and beautiful presentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="capabilities" className="relative py-28 px-6 lg:px-8 bg-[#eef7f5] border-b border-[#e2e8f0] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 transform scale-105"
            style={{ backgroundImage: `url(${capabilitiesBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f0f8f6]/85 via-[#e8f5f2]/70 to-[#f0f8f6]/85 backdrop-blur-3xs" />

          <div className="relative z-10 max-w-3xl mx-auto text-center mb-16">
            <span className="font-bold text-xs text-[#16b296] uppercase tracking-widest block mb-3">Capabilities</span>
            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] tracking-tight">Core Qualities</h2>
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Cap 1 */}
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#16b296]/10 text-[#16b296] flex items-center justify-center mb-6">
                <Workflow className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-[#0f172a] mb-3">Streamlined Workflow</h4>
              <p className="text-[#475569] text-sm leading-relaxed font-medium">
                Automate repetitive tasks and maintain momentum from inquiry to invoice.
              </p>
            </div>

            {/* Cap 2 */}
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#16b296]/10 text-[#16b296] flex items-center justify-center mb-6">
                <Handshake className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-[#0f172a] mb-3">Client-Centric Experience</h4>
              <p className="text-[#475569] text-sm leading-relaxed font-medium">
                Deliver professional portals and frictionless communication for your clients.
              </p>
            </div>

            {/* Cap 3 */}
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#16b296]/10 text-[#16b296] flex items-center justify-center mb-6">
                <Kanban className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-[#0f172a] mb-3">Visual Pipeline</h4>
              <p className="text-[#475569] text-sm leading-relaxed font-medium">
                Track every shoot's progress intuitively with customizable Kanban boards.
              </p>
            </div>

            {/* Cap 4 */}
            <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#16b296]/10 text-[#16b296] flex items-center justify-center mb-6">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-lg text-[#0f172a] mb-3">Secure Deliverables</h4>
              <p className="text-[#475569] text-sm leading-relaxed font-medium">
                Safeguard client assets with encrypted storage and controlled access links.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 px-6 lg:px-8 bg-[#eef7f5] border-t border-[#e2e8f0] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transform scale-105"
            style={{ backgroundImage: `url(${ctaBg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f0f8f6]/85 via-[#e8f5f2]/70 to-[#f0f8f6]/85 backdrop-blur-3xs" />

          <div className="relative z-10 max-w-[1024px] mx-auto bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-3xl p-12 sm:p-16 lg:p-20 text-center shadow-xl">
            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-6 tracking-tight">
              Ready to streamline your studio?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-[#475569] mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
              Join leading photographers who trust ShootFlow to manage their business logistics.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="bg-[#16b296] text-white px-10 py-4 rounded-xl font-bold text-base hover:bg-[#006b59] transition-all shadow-md hover:shadow-lg w-full sm:w-auto cursor-pointer active:scale-98"
              >
                Start your flow today
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#16b296] border-t border-[#12937c] py-12 px-6 lg:px-8 text-[#05251f]">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-shrink-0">
            <button onClick={() => scrollToSection('hero', 'home')} className="focus:outline-none">
              <Logo variant="mono" size="lg" />
            </button>
          </div>

          <div className="text-center">
            <span className="text-[#05251f]/80 text-sm font-semibold">
              © 2026 Zimozi ShootFlow. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-8 text-[#05251f]/80 text-sm font-semibold">
            <button onClick={() => setLegalTab('privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => setLegalTab('terms')} className="hover:text-white transition-colors">
              Terms of Service
            </button>
            <button onClick={() => setShowContactModal(true)} className="hover:text-white transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </footer>

      {/* Contact / Quick Info Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-[#e2e8f0] relative">
            <button
              onClick={() => {
                setShowContactModal(false);
                setContactSubmitted(false);
              }}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-extrabold text-[#0f172a] mb-2">Get in Touch</h3>
            <p className="text-sm text-[#475569] mb-6 font-medium">
              Have questions about Zimozi ShootFlow? Send us a message or request a studio tour.
            </p>

            {contactSubmitted ? (
              <div className="p-6 bg-emerald-50 rounded-2xl text-center space-y-2">
                <div className="w-10 h-10 bg-[#16b296] text-white rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-[#0f172a]">Message Received!</h4>
                <p className="text-xs text-[#475569]">Our studio team will get back to you within 24 hours.</p>
                <button
                  onClick={() => {
                    setShowContactModal(false);
                    setContactSubmitted(false);
                  }}
                  className="mt-4 px-4 py-2 bg-[#0f172a] text-white rounded-xl text-xs font-bold"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-[#0f172a] uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e2e8f0] text-sm focus:outline-none focus:ring-2 focus:ring-[#16b296]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0f172a] uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="alex@studio.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e2e8f0] text-sm focus:outline-none focus:ring-2 focus:ring-[#16b296]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0f172a] uppercase tracking-wider mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your studio operations..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#e2e8f0] text-sm focus:outline-none focus:ring-2 focus:ring-[#16b296]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#16b296] text-white rounded-xl font-bold text-sm hover:bg-[#006b59] transition-colors shadow-sm"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
