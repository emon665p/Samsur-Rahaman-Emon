import React from 'react';
import { motion } from 'motion/react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolioData';
import { Currently } from './Currently';
import { Code2, Network, Palette } from 'lucide-react';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-[#141414]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={sectionHeaderVariants}
          className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#141414]/10 pb-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#A68A56] uppercase font-bold">
                SECTION 01 // IDENTITY
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                THE MAKER
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight max-w-2xl">
              A technical foundation. <br />
              <span className="font-semibold text-[#A68A56]">A business mindset.</span> <br />
              A creative practice.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 text-right uppercase tracking-widest font-medium">
            <span>SAMSUR RAHAMAN EMON</span>
            <div className="text-[10px] text-[#A68A56] font-bold">DHAKA · UIU</div>
          </div>
        </motion.div>

        {/* Two-Column Editorial Layout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer(0.12, 0.05)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left Column: Narrative (6 cols) */}
          <motion.div variants={staggerItem} className="lg:col-span-6 space-y-6">
            <div className="font-serif text-xl sm:text-2xl text-[#141414] font-semibold leading-snug border-l-2 border-[#A68A56] pl-4">
              "I work across the spaces where technical precision, business execution, and visual communication converge."
            </div>

            <div className="space-y-5 text-sm sm:text-base text-[#141414]/75 leading-relaxed font-sans font-normal">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Recurring Theme Callout */}
            <motion.div
              whileHover={{ y: -3, borderColor: '#A68A56' }}
              transition={{ duration: 0.2 }}
              className="mt-8 p-6 bg-[#E8E4DF]/50 border border-[#141414]/10 relative transition-colors"
            >
              <div className="flex items-center gap-2 mb-2 text-[10px] font-mono text-[#A68A56] uppercase tracking-[0.25em] font-bold">
                <span>RECURRING PRINCIPLE</span>
                <span className="text-[#141414]/20">/</span>
                <span>METHODOLOGY</span>
              </div>
              <p className="font-serif text-lg sm:text-xl text-[#141414] font-medium">
                "{PERSONAL_INFO.themeQuote}"
              </p>
            </motion.div>

            {/* Three Pillar Cards with Stagger and Hover */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <motion.div
                whileHover={{ y: -4, borderColor: '#A68A56' }}
                transition={{ duration: 0.2 }}
                className="p-4 bg-[#FAF8F5] border border-[#141414]/10 transition-colors"
              >
                <div className="text-[#A68A56] mb-2">
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Computing
                </div>
                <div className="text-xs text-[#141414]/70 leading-relaxed font-sans">
                  Algorithms, database systems &amp; web architecture.
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, borderColor: '#A68A56' }}
                transition={{ duration: 0.2 }}
                className="p-4 bg-[#FAF8F5] border border-[#141414]/10 transition-colors"
              >
                <div className="text-[#A68A56] mb-2">
                  <Network className="w-5 h-5" />
                </div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Operations
                </div>
                <div className="text-xs text-[#141414]/70 leading-relaxed font-sans">
                  Supply chain, vendor coordination &amp; data pipelines.
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, borderColor: '#A68A56' }}
                transition={{ duration: 0.2 }}
                className="p-4 bg-[#FAF8F5] border border-[#141414]/10 transition-colors"
              >
                <div className="text-[#A68A56] mb-2">
                  <Palette className="w-5 h-5" />
                </div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Design
                </div>
                <div className="text-xs text-[#141414]/70 leading-relaxed font-sans">
                  Editorial identity, typography &amp; visual branding.
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Currently Module (6 cols) */}
          <motion.div variants={staggerItem} className="lg:col-span-6 space-y-6">
            <Currently />

            {/* Education Quick Summary Strip */}
            <motion.div
              whileHover={{ y: -4, borderColor: '#A68A56' }}
              transition={{ duration: 0.2 }}
              className="p-6 bg-[#FAF8F5] border border-[#141414]/10 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3 mb-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#A68A56]">
                  INSTITUTIONAL AFFILIATION
                </span>
                <span className="font-mono text-[9px] text-[#141414]/60 font-semibold">2024 — PRESENT</span>
              </div>
              <h4 className="font-serif text-lg font-semibold text-[#141414]">
                United International University (UIU)
              </h4>
              <p className="text-xs sm:text-sm text-[#141414]/75 mt-1 font-sans">
                BSc in Computer Science &amp; Engineering · School of Science &amp; Engineering
              </p>
              <div className="mt-4 pt-3 border-t border-[#141414]/10 flex items-center justify-between text-[10px] font-mono text-[#A68A56] font-semibold">
                <span>CAMPUS: DHAKA, BANGLADESH</span>
                <span>DEPT OF CSE</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

