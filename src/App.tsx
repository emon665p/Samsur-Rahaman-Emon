/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Statement } from './components/Statement';
import { About } from './components/About';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ProjectGrid } from './components/ProjectGrid';
import { WritingSection } from './components/WritingSection';
import { LeadershipGrid } from './components/LeadershipGrid';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { Marquee } from './components/Marquee';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Track active section on scroll
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'experience', 'work', 'writing', 'leadership', 'skills', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 70;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#141414] flex flex-col selection:bg-[#A68A56]/25 selection:text-[#141414]">
      {/* Sticky Editorial Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero
          onExploreWork={() => scrollToSection('work')}
          onConnect={() => scrollToSection('contact')}
        />

        <Statement />

        <About />

        <ExperienceTimeline />

        <ProjectGrid />

        <WritingSection />

        <LeadershipGrid />

        <EducationSection />

        <SkillsSection />

        <Marquee />

        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
