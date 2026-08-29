import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { StitchedMotif } from './StitchedMotif';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'work', label: 'WORK' },
  { id: 'writing', label: 'WRITING' },
  { id: 'leadership', label: 'LEADERSHIP' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'contact', label: 'CONTACT' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F2ED]/95 backdrop-blur-md border-b border-[#141414]/10 py-3.5 shadow-xs'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 text-[#141414] focus:outline-none"
            aria-label="Samsur Rahaman Emon - Back to Top"
          >
            <span className="font-serif tracking-tight text-xl sm:text-2xl font-bold uppercase">
              EMON
            </span>
            <div className="flex items-center text-[#A68A56] transition-transform duration-300 group-hover:scale-110">
              <StitchedMotif variant="wave" className="w-9 h-3.5" color="#A68A56" />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative font-mono text-[11px] uppercase tracking-widest font-semibold transition-colors py-1 ${
                    isActive
                      ? 'text-[#141414] underline decoration-[#A68A56] underline-offset-8'
                      : 'text-[#141414]/70 hover:text-[#A68A56]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => scrollTo('contact')}
              className="font-mono text-[10px] bg-[#141414] text-white px-5 py-2.5 uppercase tracking-widest font-bold flex items-center group hover:bg-[#A68A56] transition-colors"
            >
              <span>Let's Talk</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => scrollTo('contact')}
              className="px-3 py-1.5 border border-[#141414] text-[10px] font-mono font-bold uppercase tracking-wider text-[#141414]"
            >
              TALK →
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#141414] hover:bg-[#E8E4DF] transition-colors"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F5F2ED] border-b border-[#141414]/10 px-4 pt-4 pb-6 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left font-mono text-xs uppercase tracking-wider py-2 px-3 border-l-2 transition-colors ${
                    isActive
                      ? 'border-[#A68A56] text-[#141414] bg-[#E8E4DF] font-semibold'
                      : 'border-transparent text-[#141414]/70 hover:text-[#141414] hover:bg-[#E8E4DF]/50'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                onClick={() => scrollTo('contact')}
                className="w-full text-center py-2.5 bg-[#141414] hover:bg-[#A68A56] text-white text-[10px] font-mono font-bold uppercase tracking-widest transition-colors"
              >
                LET'S TALK →
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
