import React from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { staggerContainer, staggerItem, sectionHeaderVariants } from '../lib/motion';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 border-b border-[#141414]/10 bg-[#F5F2ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
                SECTION 06 // CAPABILITIES
              </span>
              <span className="text-[#141414]/20">/</span>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#141414]/60 uppercase font-semibold">
                THE TOOLKIT
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#141414] tracking-tight">
              Skills &amp; Methodologies.
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 font-mono text-[10px] text-[#141414]/60 tracking-wider">
            <span>TYPOGRAPHIC TAXONOMY · ZERO ARTIFICIAL BARS</span>
          </div>
        </motion.div>

        {/* Categorized Typographic Chips Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={staggerContainer(0.1, 0.05)}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {SKILL_CATEGORIES.map((cat, index) => (
            <motion.div
              variants={staggerItem}
              whileHover={{
                y: -5,
                boxShadow: '0 12px 24px -6px rgba(20, 20, 20, 0.07), 0 4px 10px -2px rgba(166, 138, 86, 0.05)',
                borderColor: '#A68A56',
              }}
              whileTap={{ scale: 0.995 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              key={cat.category}
              className="bg-[#FAF8F5] border border-[#141414]/10 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#141414]/10 pb-3 mb-4">
                  <span className="font-mono text-[10px] font-bold text-[#A68A56]">
                    0{index + 1} //
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#141414]/60 font-semibold">
                    DISCIPLINE
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#141414] mb-2">
                  {cat.category}
                </h3>
                <p className="text-xs sm:text-sm text-[#141414]/70 mb-6 font-sans font-normal">
                  {cat.description}
                </p>

                {/* Chips */}
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1.5 bg-[#F5F2ED] text-[#141414] border border-[#141414]/10 font-mono text-[10px] font-medium hover:border-[#A68A56] hover:bg-[#E8E4DF] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

