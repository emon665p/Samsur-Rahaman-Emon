import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { StitchedMotif } from './StitchedMotif';
import { ArrowUp, Check, ArrowRight, Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    // Capture user email state
    setIsSubscribed(true);
  };

  return (
    <footer className="bg-[#141414] text-[#F5F2ED] border-t border-[#2A2A2A] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar: Brand & Quick Navigation */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-[#2A2A2A]">
          {/* Brand & Identity */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#F5F2ED]">
                EMON
              </span>
              <span className="text-[#A68A56]">
                <StitchedMotif variant="wave" className="w-10 h-3" color="#A68A56" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#F5F2ED]/60 font-semibold">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="font-mono text-[10px] text-[#F5F2ED]/60 tracking-wider">
              {PERSONAL_INFO.secondaryPositioning}
            </p>
          </div>

          {/* Social Links (Stitch Design Language) & Direct Actions */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[10px] font-mono tracking-widest uppercase font-semibold">
            {/* Branded Social Links with Stitch Border */}
            <div className="flex items-center gap-2.5">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-linkedin-link"
                className="group inline-flex items-center gap-2 px-3 py-1.5 bg-[#1B1B1B] border border-dashed border-[#A68A56]/40 hover:border-[#A68A56] text-[#F5F2ED]/80 hover:text-[#A68A56] transition-all duration-200"
                aria-label="Visit Samsur Rahaman Emon's LinkedIn profile"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#A68A56] group-hover:scale-110 transition-transform" />
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3 h-3 text-[#F5F2ED]/40 group-hover:text-[#A68A56] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-github-link"
                className="group inline-flex items-center gap-2 px-3 py-1.5 bg-[#1B1B1B] border border-dashed border-[#A68A56]/40 hover:border-[#A68A56] text-[#F5F2ED]/80 hover:text-[#A68A56] transition-all duration-200"
                aria-label="Visit Samsur Rahaman Emon's GitHub profile"
              >
                <Github className="w-3.5 h-3.5 text-[#A68A56] group-hover:scale-110 transition-transform" />
                <span>GITHUB</span>
                <ArrowUpRight className="w-3 h-3 text-[#F5F2ED]/40 group-hover:text-[#A68A56] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="hidden sm:flex items-center gap-4 text-[#F5F2ED]/60">
              <span className="text-[#2A2A2A]">/</span>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hover:text-[#A68A56] transition-colors"
              >
                EMAIL
              </a>
              <span className="text-[#2A2A2A]">/</span>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="hover:text-[#A68A56] transition-colors"
              >
                PHONE
              </a>
            </div>

            <span className="text-[#2A2A2A] hidden sm:inline">/</span>

            <button
              onClick={scrollToTop}
              id="back-to-top-btn"
              className="inline-flex items-center gap-1.5 text-[#A68A56] hover:text-[#C2A977] transition-colors cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Newsletter Signup: Stay in the loop */}
        <div className="py-10 border-b border-[#2A2A2A] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#A68A56] font-bold">
                DISPATCHES // RESEARCH NOTES
              </span>
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#F5F2ED]">
              Stay in the loop.
            </h4>
            <p className="text-xs text-[#F5F2ED]/60 font-sans leading-relaxed">
              Occasional dispatches on supply chain architecture, technology leadership, and design research.
            </p>
          </div>

          <div className="lg:col-span-7">
            {isSubscribed ? (
              <div
                id="newsletter-success-message"
                className="p-4 bg-[#1F1F1F] border border-[#A68A56]/60 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-[#A68A56]/20 text-[#A68A56] rounded-none">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-[#A68A56] uppercase tracking-wider font-bold">
                      SUBSCRIPTION CONFIRMED
                    </div>
                    <div className="text-xs text-[#F5F2ED]/80 font-sans">
                      Thank you for subscribing with <span className="text-[#F5F2ED] font-medium">{email}</span>. You will receive upcoming dispatches.
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsSubscribed(false);
                    setEmail('');
                  }}
                  id="newsletter-reset-btn"
                  className="text-[9px] font-mono uppercase text-[#F5F2ED]/50 hover:text-[#A68A56] tracking-wider transition-colors cursor-pointer shrink-0"
                >
                  CHANGE EMAIL
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#F5F2ED]/40">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      id="newsletter-email-input"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email address..."
                      aria-label="Email address for newsletter"
                      className="w-full pl-10 pr-4 py-3 bg-[#1B1B1B] border border-[#2A2A2A] focus:border-[#A68A56] text-[#F5F2ED] text-xs font-sans placeholder-[#F5F2ED]/30 focus:outline-none transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    id="newsletter-submit-btn"
                    className="px-6 py-3 bg-[#A68A56] hover:bg-[#C2A977] text-[#141414] font-mono text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                  >
                    <span>JOIN DISPATCHES</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {error && (
                  <p id="newsletter-error-msg" className="text-[11px] font-mono text-[#D97706] pt-1">
                    {error}
                  </p>
                )}
                <div className="flex items-center gap-2 text-[9px] font-mono text-[#F5F2ED]/40">
                  <span>NO SPAM · UNSUBSCRIBE ANYTIME · DISPATCHED QUARTERLY</span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Row: Motto & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[10px] font-mono text-[#F5F2ED]/60">
          <div className="flex items-center gap-2">
            <span className="text-[#A68A56] italic font-serif text-sm font-light">
              "{PERSONAL_INFO.footerMotto}"
            </span>
          </div>

          <div className="font-medium tracking-wider">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
