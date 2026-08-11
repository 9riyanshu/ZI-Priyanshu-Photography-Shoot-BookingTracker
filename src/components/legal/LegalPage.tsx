import React, { useState } from 'react';
import { Logo } from '../Logo';
import { Shield, ArrowRight, Download, Mail, ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  initialTab?: 'privacy' | 'terms';
  onBack: () => void;
  onGetStarted: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  initialTab = 'privacy',
  onBack,
  onGetStarted,
}) => {
  const [activePage, setActivePage] = useState<'privacy' | 'terms'>(initialTab);
  const [activeSection, setActiveSection] = useState<string>('intro');

  return (
    <div className="bg-[#f8faf9] min-h-screen flex flex-col font-sans text-[#0f172a] selection:bg-[#16b296] selection:text-white">
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/95 backdrop-blur-md border-b border-[#e2e8f0] z-50 transition-all duration-300">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm font-bold text-[#475569] hover:text-[#16b296] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back
            </button>
            <div className="h-5 w-px bg-[#e2e8f0]" />
            <button onClick={onBack} className="focus:outline-none">
              <Logo size="lg" />
            </button>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-8">
            <button
              onClick={onBack}
              className="text-sm font-medium text-[#475569] hover:text-[#16b296] transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => setActivePage('privacy')}
              className={`text-sm font-semibold transition-colors ${
                activePage === 'privacy' ? 'text-[#16b296]' : 'text-[#475569] hover:text-[#16b296]'
              }`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActivePage('terms')}
              className={`text-sm font-semibold transition-colors ${
                activePage === 'terms' ? 'text-[#16b296]' : 'text-[#475569] hover:text-[#16b296]'
              }`}
            >
              Terms of Service
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={onGetStarted}
              className="font-semibold text-sm text-[#475569] hover:text-[#0f172a] px-4 py-2 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={onGetStarted}
              className="font-semibold text-sm bg-[#16b296] text-white px-5 py-2.5 rounded-lg hover:bg-[#006b59] transition-all shadow-xs hover:shadow-md"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-28 pb-20 flex-1">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          {activePage === 'privacy' ? (
            /* Privacy Policy Layout */
            <div>
              {/* Header Title */}
              <div className="mb-10">
                <span className="font-bold text-xs text-[#16b296] uppercase tracking-widest block mb-2">
                  Legal & Compliance
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0f172a] tracking-tight mb-3">
                  Privacy Policy
                </h1>
                <p className="text-sm sm:text-base text-[#475569] max-w-3xl leading-relaxed font-medium">
                  Effective Date: October 24, 2024. Your privacy is critical to us. This policy outlines how ShootFlow manages and protects your studio data.
                </p>
              </div>

              {/* Grid: Left Sidebar + Right Article Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Sidebar Table of Contents */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-xs sticky top-28">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#0f172a] mb-4">
                    Contents
                  </h3>
                  <nav className="space-y-1">
                    {[
                      { id: 'intro', label: '1. Introduction' },
                      { id: 'collection', label: '2. Data Collection' },
                      { id: 'usage', label: '3. How We Use Data' },
                      { id: 'sharing', label: '4. Data Sharing' },
                      { id: 'rights', label: '5. Your Rights' },
                      { id: 'contact', label: '6. Contact Us' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveSection(item.id);
                          const el = document.getElementById(`sec-${item.id}`);
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${
                          activeSection === item.id
                            ? 'bg-[#16b296]/10 text-[#16b296] font-bold'
                            : 'text-[#475569] hover:bg-[#f8faf9] hover:text-[#0f172a]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {activeSection === item.id && <ArrowRight className="w-4 h-4 text-[#16b296]" />}
                      </button>
                    ))}
                  </nav>

                  <div className="mt-8 pt-6 border-t border-[#e2e8f0]">
                    <button
                      onClick={() => alert('Downloading ShootFlow Privacy Policy PDF...')}
                      className="w-full py-2.5 px-4 rounded-xl border border-[#e2e8f0] text-xs font-bold text-[#475569] hover:text-[#0f172a] hover:bg-[#f8faf9] transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4 text-[#16b296]" />
                      Download PDF Version
                    </button>
                  </div>
                </div>

                {/* Right Content */}
                <div className="lg:col-span-8 bg-white p-8 sm:p-12 rounded-3xl border border-[#e2e8f0] shadow-xs space-y-12">
                  {/* 01 Introduction */}
                  <section id="sec-intro" className="scroll-mt-32">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-black text-[#16b296] bg-[#16b296]/10 px-2.5 py-1 rounded-md">
                        01
                      </span>
                      <h2 className="text-2xl font-bold text-[#0f172a]">Introduction</h2>
                    </div>
                    <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-4 font-medium">
                      Welcome to ShootFlow. We respect your privacy and are committed to protecting your personal data and the sensitive client information you manage through our platform.
                    </p>
                    <p className="text-[#475569] leading-relaxed text-sm sm:text-base font-medium">
                      This privacy policy will inform you as to how we look after your personal data when you visit our website or use our photography studio management software (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.
                    </p>
                  </section>

                  {/* 02 Data Collection */}
                  <section id="sec-collection" className="scroll-mt-32 pt-6 border-t border-[#e2e8f0]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-black text-[#16b296] bg-[#16b296]/10 px-2.5 py-1 rounded-md">
                        02
                      </span>
                      <h2 className="text-2xl font-bold text-[#0f172a]">Data Collection</h2>
                    </div>
                    <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-6 font-medium">
                      We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f8faf9] border border-[#e2e8f0]">
                        <div className="font-bold text-xs uppercase tracking-wider text-[#0f172a] w-28 flex-shrink-0 pt-0.5">
                          Identity Data
                        </div>
                        <div className="text-sm text-[#475569] font-medium">
                          Includes first name, last name, username or similar identifier.
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f8faf9] border border-[#e2e8f0]">
                        <div className="font-bold text-xs uppercase tracking-wider text-[#0f172a] w-28 flex-shrink-0 pt-0.5">
                          Contact Data
                        </div>
                        <div className="text-sm text-[#475569] font-medium">
                          Includes billing address, studio address, email address and telephone numbers.
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f8faf9] border border-[#e2e8f0]">
                        <div className="font-bold text-xs uppercase tracking-wider text-[#0f172a] w-28 flex-shrink-0 pt-0.5">
                          Financial Data
                        </div>
                        <div className="text-sm text-[#475569] font-medium">
                          Includes bank account and payment card details (processed securely via Stripe).
                        </div>
                      </div>

                      <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f8faf9] border border-[#e2e8f0]">
                        <div className="font-bold text-xs uppercase tracking-wider text-[#0f172a] w-28 flex-shrink-0 pt-0.5">
                          Platform Data
                        </div>
                        <div className="text-sm text-[#475569] font-medium">
                          Includes the client data, shoot details, and images you upload to manage your studio workflow.
                        </div>
                      </div>
                    </div>

                    {/* Note Box */}
                    <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 flex items-start gap-3">
                      <Shield className="w-5 h-5 text-[#16b296] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-sm text-[#0f172a] mb-1">A note on your client data</h4>
                        <p className="text-xs text-[#475569] leading-relaxed font-medium">
                          ShootFlow acts as a data processor for the client information you input into the system. You remain the data controller for your clients' personal data. We will never use your client data for our own marketing purposes.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 03 How We Use Data */}
                  <section id="sec-usage" className="scroll-mt-32 pt-6 border-t border-[#e2e8f0]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-black text-[#16b296] bg-[#16b296]/10 px-2.5 py-1 rounded-md">
                        03
                      </span>
                      <h2 className="text-2xl font-bold text-[#0f172a]">How We Use Data</h2>
                    </div>
                    <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-6 font-medium">
                      We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-5 rounded-2xl bg-[#f8faf9] border border-[#e2e8f0]">
                        <h4 className="font-bold text-sm text-[#0f172a] mb-2">Service Provision</h4>
                        <p className="text-xs text-[#475569] leading-relaxed font-medium">
                          To register you as a new studio, manage payments, and provide the core ShootFlow functionality.
                        </p>
                      </div>

                      <div className="p-5 rounded-2xl bg-[#f8faf9] border border-[#e2e8f0]">
                        <h4 className="font-bold text-sm text-[#0f172a] mb-2">Platform Improvement</h4>
                        <p className="text-xs text-[#475569] leading-relaxed font-medium">
                          To use data analytics to improve our website, products/services, marketing, customer relationships and experiences.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 04 Data Sharing */}
                  <section id="sec-sharing" className="scroll-mt-32 pt-6 border-t border-[#e2e8f0]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-black text-[#16b296] bg-[#16b296]/10 px-2.5 py-1 rounded-md">
                        04
                      </span>
                      <h2 className="text-2xl font-bold text-[#0f172a]">Data Sharing</h2>
                    </div>
                    <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-4 font-medium">
                      We require all third parties to respect the security of your personal data and to treat it in accordance with the law. We do not allow our third-party service providers to use your personal data for their own purposes.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-sm text-[#475569] font-medium">
                      <li>Cloud service providers hosting our platform (e.g., AWS/Google Cloud).</li>
                      <li>Payment processing platforms (e.g., Stripe).</li>
                      <li>Email delivery services for essential platform notifications.</li>
                    </ul>
                  </section>

                  {/* 05 Your Rights */}
                  <section id="sec-rights" className="scroll-mt-32 pt-6 border-t border-[#e2e8f0]">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-black text-[#16b296] bg-[#16b296]/10 px-2.5 py-1 rounded-md">
                        05
                      </span>
                      <h2 className="text-2xl font-bold text-[#0f172a]">Your Rights</h2>
                    </div>
                    <p className="text-[#475569] leading-relaxed text-sm sm:text-base mb-6 font-medium">
                      Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {['Request Access', 'Request Correction', 'Request Erasure', 'Object to Processing', 'Data Portability'].map(
                        (chip) => (
                          <span
                            key={chip}
                            className="px-3 py-1.5 rounded-xl bg-[#f8faf9] border border-[#e2e8f0] text-xs font-bold text-[#0f172a]"
                          >
                            {chip}
                          </span>
                        )
                      )}
                    </div>
                    <p className="text-xs text-[#475569] font-medium">
                      To exercise any of these rights, please contact our Data Protection Officer.
                    </p>
                  </section>

                  {/* Need Clarification */}
                  <section id="sec-contact" className="pt-6 border-t border-[#e2e8f0]">
                    <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <h4 className="font-bold text-base text-[#0f172a] mb-1">Need Clarification?</h4>
                        <p className="text-xs text-[#475569] font-medium">
                          Our privacy team is available to answer any questions regarding how we handle your studio's data.
                        </p>
                      </div>
                      <button
                        onClick={() => alert('Connecting with Privacy Team: privacy@shootflow.com')}
                        className="px-5 py-2.5 bg-[#16b296] text-white rounded-xl text-xs font-bold hover:bg-[#006b59] transition-colors whitespace-nowrap flex items-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        Contact Privacy Team
                      </button>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          ) : (
            /* Terms of Service Layout */
            <div className="max-w-4xl mx-auto bg-white p-8 sm:p-14 rounded-3xl border border-[#e2e8f0] shadow-xs">
              <div className="mb-10 pb-8 border-b border-[#e2e8f0]">
                <span className="font-bold text-xs text-[#16b296] uppercase tracking-widest block mb-2">
                  Legal & Terms
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0f172a] tracking-tight mb-3">
                  Terms of Service
                </h1>
                <p className="text-sm text-[#475569] font-medium">
                  Last updated: October 24, 2024
                </p>
              </div>

              <div className="space-y-8 text-[#475569]">
                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">1. Introduction</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    Welcome to ShootFlow. By accessing or using our photography studio management software, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">2. User Accounts</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">3. Service Usage</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    You agree to use the Service only for lawful purposes and in accordance with these Terms. You are responsible for all activities that occur under your account, whether authorized or unauthorized.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">4. Intellectual Property</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    The Service and its original content, features, and functionality are and will remain the exclusive property of ShootFlow and its licensors. The Service is protected by copyright, trademark, and other laws of both Singapore and foreign countries.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">5. Privacy</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    Your use of the Service is also governed by our Privacy Policy. Please review our Privacy Policy, which also governs the Site and informs users of our data collection practices.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">6. Termination</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0f172a] mb-3">7. Governing Law</h3>
                  <p className="text-sm leading-relaxed font-medium">
                    These Terms shall be governed and construed in accordance with the laws of Singapore, without regard to its conflict of law provisions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#16b296] border-t border-[#12937c] py-8 px-6 lg:px-8 text-[#05251f]">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <button onClick={onBack} className="focus:outline-none">
            <Logo variant="mono" size="md" />
          </button>          <span className="text-xs font-semibold text-[#05251f]/80">
            © 2026 Zimozi ShootFlow. All rights reserved.
          </span>
          <div className="flex items-center gap-6 text-xs font-semibold text-[#05251f]/80">
            <button onClick={() => setActivePage('privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => setActivePage('terms')} className="hover:text-white transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
