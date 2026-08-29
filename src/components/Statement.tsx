import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { StitchedMotif } from './StitchedMotif';
import { staggerContainer, staggerItem } from '../lib/motion';

export const Statement: React.FC = () => {
  return (
    <section className="py-16 md:py-24 border-y border-[#141414]/10 bg-[#E8E4DF]/40">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={staggerContainer(0.12, 0.05)}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div variants={staggerItem} className="inline-flex items-center gap-3 mb-6">
          <StitchedMotif variant="wave" className="w-12 h-3.5" color="#A68A56" />
          <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-[#A68A56] uppercase">
            CORE PHILOSOPHY
          </span>
          <StitchedMotif variant="wave" className="w-12 h-3.5" color="#A68A56" />
        </motion.div>

        <motion.h2
          variants={staggerItem}
          className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#141414] tracking-tight leading-[1.2] mb-6"
        >
          {PERSONAL_INFO.statementHeading}
        </motion.h2>

        <motion.p
          variants={staggerItem}
          className="font-sans text-base sm:text-lg md:text-xl text-[#141414]/80 leading-relaxed max-w-3xl mx-auto font-medium"
        >
          "{PERSONAL_INFO.statementCopy}"
        </motion.p>

        <motion.div
          variants={staggerItem}
          className="mt-8 flex items-center justify-center gap-4 text-[10px] font-mono font-semibold tracking-widest text-[#141414]/60"
        >
          <span className="h-px w-8 bg-[#141414]/15" />
          <span>STRUCTURE · UTILITY · CLARITY</span>
          <span className="h-px w-8 bg-[#141414]/15" />
        </motion.div>
      </motion.div>
    </section>
  );
};

